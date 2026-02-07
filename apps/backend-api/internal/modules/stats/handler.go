package stats

import "github.com/gofiber/fiber/v2"

type Handler struct {
	service Service
}

func NewHandler(service Service) *Handler {
	return &Handler{service: service}
}

func (h *Handler) RegisterRoutes(router fiber.Router) {
	stats := router.Group("/stats")
	stats.Get("/overview", h.GetOverview)
}

func (h *Handler) GetOverview(c *fiber.Ctx) error {
	stats, err := h.service.GetDashboardOverview()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch stats"})
	}

	return c.JSON(stats)
}
