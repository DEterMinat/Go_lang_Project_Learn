package cms

import (
	"strconv"

	"github.com/gofiber/fiber/v2"
)

type Handler struct {
	service ServiceInterface
}

func NewHandler(service ServiceInterface) *Handler {
	return &Handler{service: service}
}

func (h *Handler) RegisterRoutes(router fiber.Router) {
	cms := router.Group("/cms")
	cms.Get("/banners", h.GetBanners)
	cms.Post("/banners", h.AddBanner)
	cms.Delete("/banners/:id", h.RemoveBanner)

	cms.Get("/promotions", h.GetPromotions)
	cms.Post("/promotions", h.CreatePromotion)
	cms.Post("/promotions/validate", h.ValidatePromotion)
}

// GetBanners godoc
// @Summary Get active banners
// @Description List active banners for homepage
// @Tags CMS
// @Produce json
// @Success 200 {array} Banner
// @Router /api/cms/banners [get]
func (h *Handler) GetBanners(c *fiber.Ctx) error {
	banners, err := h.service.GetActiveBanners()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch banners"})
	}
	return c.JSON(banners)
}

// AddBanner godoc
// @Summary Add a banner
// @Description Create a new banner
// @Tags CMS
// @Accept json
// @Produce json
// @Param banner body Banner true "Banner Data"
// @Success 201 {object} Banner
// @Router /api/cms/banners [post]
func (h *Handler) AddBanner(c *fiber.Ctx) error {
	var banner Banner
	if err := c.BodyParser(&banner); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if err := h.service.AddBanner(&banner); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to create banner"})
	}

	return c.Status(fiber.StatusCreated).JSON(banner)
}

// RemoveBanner godoc
// @Summary Remove a banner
// @Description Delete a banner by ID
// @Tags CMS
// @Produce json
// @Param id path int true "Banner ID"
// @Success 200 {object} map[string]string
// @Router /api/cms/banners/{id} [delete]
func (h *Handler) RemoveBanner(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	if err := h.service.RemoveBanner(uint(id)); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to delete banner"})
	}

	return c.JSON(fiber.Map{"message": "Banner deleted successfully"})
}

// GetPromotions godoc
// @Summary Get all promotions
// @Description List all promo codes
// @Tags CMS
// @Produce json
// @Success 200 {array} Promotion
// @Router /api/cms/promotions [get]
func (h *Handler) GetPromotions(c *fiber.Ctx) error {
	promos, err := h.service.GetAllPromotions()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch promotions"})
	}
	return c.JSON(promos)
}

// CreatePromotion godoc
// @Summary Create a promotion
// @Description Create a new promo code
// @Tags CMS
// @Accept json
// @Produce json
// @Param promo body Promotion true "Promotion Data"
// @Success 201 {object} Promotion
// @Router /api/cms/promotions [post]
func (h *Handler) CreatePromotion(c *fiber.Ctx) error {
	var promo Promotion
	if err := c.BodyParser(&promo); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if err := h.service.CreatePromotion(&promo); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to create promotion"})
	}

	return c.Status(fiber.StatusCreated).JSON(promo)
}

type ValidatePromoRequest struct {
	Code      string  `json:"code"`
	CartTotal float64 `json:"cart_total"`
}

// ValidatePromotion godoc
// @Summary Validate a promotion
// @Description Check if a promo code is valid
// @Tags CMS
// @Accept json
// @Produce json
// @Param request body ValidatePromoRequest true "Validation Data"
// @Success 200 {object} Promotion
// @Router /api/cms/promotions/validate [post]
func (h *Handler) ValidatePromotion(c *fiber.Ctx) error {
	var req ValidatePromoRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	promo, err := h.service.ValidatePromotion(req.Code, req.CartTotal)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Invalid promotion code"})
	}

	return c.JSON(promo)
}
