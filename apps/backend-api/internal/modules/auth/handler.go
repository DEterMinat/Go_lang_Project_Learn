package auth

import (
	"log"
	"time"

	"my-go-fiber-project/internal/core"

	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
)

type Handler struct {
	Config *core.Config
}

func NewHandler(cfg *core.Config) *Handler {
	return &Handler{Config: cfg}
}

// Login handles user authentication
func (h *Handler) Login(c *fiber.Ctx) error {
	req := new(LoginRequest)
	if err := c.BodyParser(req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request"})
	}

	// Mock Authentication (Replace with Service call later)
	if req.Email != "admin@admin.com" || req.Password != "password" {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{"error": "Invalid credentials"})
	}

	// Create Token
	claims := jwt.MapClaims{
		"name":  "Admin User",
		"admin": true,
		"exp":   time.Now().Add(time.Hour * 72).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	// Sign Token using Config Secret
	t, err := token.SignedString([]byte(h.Config.JWTSecret))
	if err != nil {
		log.Printf("Token creation error: %v", err)
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Could not generate token"})
	}

	return c.JSON(AuthResponse{Token: t})
}
