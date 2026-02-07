package crm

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
	crm := router.Group("/crm")
	crm.Get("/loyalty/:userID", h.GetLoyalty)
	crm.Post("/points/add", h.AddPoints)
	crm.Post("/points/redeem", h.RedeemPoints)
	crm.Get("/tiers", h.GetTiers)
}

// GetLoyalty godoc
// @Summary Get user loyalty profile
// @Description Get points and tier for a user
// @Tags CRM
// @Produce json
// @Param userID path int true "User ID"
// @Success 200 {object} UserLoyalty
// @Router /api/crm/loyalty/{userID} [get]
func (h *Handler) GetLoyalty(c *fiber.Ctx) error {
	userID, err := strconv.Atoi(c.Params("userID"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid User ID"})
	}

	profile, err := h.service.GetLoyalty(uint(userID))
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch loyalty profile"})
	}

	return c.JSON(profile)
}

type PointRequest struct {
	UserID      uint   `json:"user_id"`
	Amount      int    `json:"amount"`
	ReferenceID string `json:"reference_id"`
	Description string `json:"description"`
}

// AddPoints godoc
// @Summary Add loyalty points
// @Description Add points to user account
// @Tags CRM
// @Accept json
// @Produce json
// @Param request body PointRequest true "Points Data"
// @Success 200 {object} map[string]string
// @Router /api/crm/points/add [post]
func (h *Handler) AddPoints(c *fiber.Ctx) error {
	var req PointRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if err := h.service.AddPoints(req.UserID, req.Amount, req.ReferenceID, req.Description); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to add points"})
	}

	return c.JSON(fiber.Map{"message": "Points added successfully"})
}

// RedeemPoints godoc
// @Summary Redeem loyalty points
// @Description Redeem points from user account
// @Tags CRM
// @Accept json
// @Produce json
// @Param request body PointRequest true "Points Data"
// @Success 200 {object} map[string]string
// @Router /api/crm/points/redeem [post]
func (h *Handler) RedeemPoints(c *fiber.Ctx) error {
	var req PointRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if err := h.service.RedeemPoints(req.UserID, req.Amount, req.ReferenceID, req.Description); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}

	return c.JSON(fiber.Map{"message": "Points redeemed successfully"})
}

// GetTiers godoc
// @Summary Get membership tiers
// @Description List all membership tiers
// @Tags CRM
// @Produce json
// @Success 200 {array} MembershipTier
// @Router /api/crm/tiers [get]
func (h *Handler) GetTiers(c *fiber.Ctx) error {
	tiers, err := h.service.GetAllTiers()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch tiers"})
	}
	return c.JSON(tiers)
}
