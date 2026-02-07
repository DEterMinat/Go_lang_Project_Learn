package settings

import "github.com/gofiber/fiber/v2"

type Handler struct {
	service ServiceInterface
}

func NewHandler(service ServiceInterface) *Handler {
	return &Handler{service: service}
}

func (h *Handler) RegisterRoutes(router fiber.Router) {
	settings := router.Group("/settings")
	settings.Get("/", h.GetAll)
	settings.Put("/", h.Update)
}

// GetAll godoc
// @Summary Get all system settings
// @Description List active system configurations
// @Tags Settings
// @Produce json
// @Success 200 {object} map[string]string
// @Router /api/settings [get]
func (h *Handler) GetAll(c *fiber.Ctx) error {
	settings, err := h.service.GetSettings()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch settings"})
	}
	return c.JSON(settings)
}

type UpdateSettingRequest struct {
	Key   string `json:"key"`
	Value string `json:"value"`
}

// Update godoc
// @Summary Update a setting
// @Description Update system configuration
// @Tags Settings
// @Accept json
// @Produce json
// @Param request body UpdateSettingRequest true "Setting Data"
// @Success 200 {object} map[string]string
// @Router /api/settings [put]
func (h *Handler) Update(c *fiber.Ctx) error {
	var req UpdateSettingRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	// Assuming UserID 1 for now (Admin)
	if err := h.service.UpdateSetting(req.Key, req.Value, 1); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to update setting"})
	}

	return c.JSON(fiber.Map{"message": "Setting updated successfully"})
}
