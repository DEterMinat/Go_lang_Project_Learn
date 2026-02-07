package billing

import "github.com/gofiber/fiber/v2"

type Handler struct {
	service ServiceInterface
}

func NewHandler(service ServiceInterface) *Handler {
	return &Handler{service: service}
}

func (h *Handler) RegisterRoutes(router fiber.Router) {
	billing := router.Group("/billing")
	billing.Post("/invoices", h.GenerateInvoice)
	billing.Post("/pay", h.ProcessPayment)
}

// GenerateInvoice godoc
// @Summary Generate an invoice
// @Description Create a new invoice record
// @Tags Billing
// @Accept json
// @Produce json
// @Param invoice body Invoice true "Invoice Data"
// @Success 201 {object} Invoice
// @Router /api/billing/invoices [post]
func (h *Handler) GenerateInvoice(c *fiber.Ctx) error {
	var invoice Invoice
	if err := c.BodyParser(&invoice); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	result, err := h.service.GenerateInvoice(&invoice)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to generate invoice"})
	}

	return c.Status(fiber.StatusCreated).JSON(result)
}

// ProcessPayment godoc
// @Summary Process a payment
// @Description Record a transaction
// @Tags Billing
// @Accept json
// @Produce json
// @Param transaction body Transaction true "Transaction Data"
// @Success 201 {object} Transaction
// @Router /api/billing/pay [post]
func (h *Handler) ProcessPayment(c *fiber.Ctx) error {
	var transaction Transaction
	if err := c.BodyParser(&transaction); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	result, err := h.service.ProcessPayment(&transaction)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to process payment"})
	}

	return c.Status(fiber.StatusCreated).JSON(result)
}
