package user

import (
	"context"
	"encoding/json"
	"fmt"
	"time"

	"my-go-fiber-project/internal/core"

	"github.com/gofiber/fiber/v2"
)

type Service interface {
	GetUsers(c *fiber.Ctx) ([]User, error)
	CreateUser(req *CreateUserRequest) (*User, error)
}

type service struct {
	repo Repository
}

func NewService(repo Repository) Service {
	return &service{repo: repo}
}

func (s *service) GetUsers(c *fiber.Ctx) ([]User, error) {
	ctx := context.Background()
	page := c.Query("page", "1")
	limit := c.Query("limit", "10")
	cacheKey := fmt.Sprintf("users:page:%s:limit:%s", page, limit)

	// 1. Check Redis Cache
	val, err := core.RedisClient.Get(ctx, cacheKey).Result()
	if err == nil {
		var users []User
		if err := json.Unmarshal([]byte(val), &users); err == nil {
			return users, nil
		}
	}

	// 2. Fetch from Database
	users, err := s.repo.GetAll(c)
	if err != nil {
		return nil, err
	}

	// 3. Save to Redis
	if jsonUsers, err := json.Marshal(users); err == nil {
		core.RedisClient.Set(ctx, cacheKey, jsonUsers, 10*time.Minute)
	}

	return users, nil
}

func (s *service) CreateUser(req *CreateUserRequest) (*User, error) {
	user := &User{
		Name:  req.Name,
		Email: req.Email,
		// Password hashing should happen here
	}

	if err := s.repo.Create(user); err != nil {
		return nil, err
	}

	// Clear Cache
	core.RedisClient.Del(context.Background(), "users:all") // Consider pattern match invalidation

	return user, nil
}
