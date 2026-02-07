package orders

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
	orders := router.Group("/orders")
	orders.Post("/", h.PlaceOrder)
	orders.Get("/:id", h.GetDetails)
	orders.Get("/user/:userID", h.GetUserOrders)
	orders.Post("/:id/cancel", h.CancelOrder)
}

// PlaceOrder godoc
// @Summary Place a new order
// @Description Create a new product order
// @Tags Orders
// @Accept json
// @Produce json
// @Param order body Order true "Order Data"
// @Success 201 {object} Order
// @Router /api/orders [post]
func (h *Handler) PlaceOrder(c *fiber.Ctx) error {
	var order Order
	if err := c.BodyParser(&order); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if err := h.service.PlaceOrder(&order); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to place order"})
	}

	return c.Status(fiber.StatusCreated).JSON(order)
}

// GetDetails godoc
// @Summary Get order details
// @Description Get full details of an order
// @Tags Orders
// @Produce json
// @Param id path int true "Order ID"
// @Success 200 {object} Order
// @Router /api/orders/{id} [get]
func (h *Handler) GetDetails(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	order, err := h.service.GetOrderDetails(uint(id))
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Order not found"})
	}

	return c.JSON(order)
}

// GetUserOrders godoc
// @Summary Get user orders
// @Description List all orders for a user
// @Tags Orders
// @Produce json
// @Param userID path int true "User ID"
// @Success 200 {array} Order
// @Router /api/orders/user/{userID} [get]
func (h *Handler) GetUserOrders(c *fiber.Ctx) error {
	userID, err := strconv.Atoi(c.Params("userID"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid User ID"})
	}

	orders, err := h.service.GetUserOrders(uint(userID))
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch orders"})
	}

	return c.JSON(orders)
}

// CancelOrder godoc
// @Summary Cancel an order
// @Description Cancel a pending order
// @Tags Orders
// @Produce json
// @Param id path int true "Order ID"
// @Success 200 {object} map[string]string
// @Router /api/orders/{id}/cancel [post]
func (h *Handler) CancelOrder(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	if err := h.service.CancelOrder(uint(id)); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to cancel order"})
	}

	return c.JSON(fiber.Map{"message": "Order cancelled successfully"})
}
