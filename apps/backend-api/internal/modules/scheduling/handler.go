package scheduling

import "github.com/gofiber/fiber/v2"

type Handler struct {
	service Service
}

func NewHandler(service Service) *Handler {
	return &Handler{service: service}
}

func (h *Handler) RegisterRoutes(router fiber.Router) {
	apt := router.Group("/appointments")
	apt.Get("/today", h.GetToday)
}

func (h *Handler) GetToday(c *fiber.Ctx) error {
	apts, err := h.service.GetToday()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch appointments"})
	}

	return c.JSON(apts)
}
