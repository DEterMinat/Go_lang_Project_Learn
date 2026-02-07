package user

import (
	"my-go-fiber-project/internal/core"
	"my-go-fiber-project/internal/utils"

	"github.com/gofiber/fiber/v2"
)

type Repository interface {
	GetAll(c *fiber.Ctx) ([]User, error)
	Create(user *User) error
}

type repository struct{}

func NewRepository() Repository {
	return &repository{}
}

func (r *repository) GetAll(c *fiber.Ctx) ([]User, error) {
	var users []User
	// Use GORM to find all users with Pagination
	result := core.DB.Scopes(utils.Paginate(c)).Find(&users)
	return users, result.Error
}

func (r *repository) Create(user *User) error {
	return core.DB.Create(user).Error
}
