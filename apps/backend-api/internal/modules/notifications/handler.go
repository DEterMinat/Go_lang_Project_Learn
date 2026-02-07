package notifications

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
	notifs := router.Group("/notifications")
	notifs.Get("/user/:userID", h.GetUserNotifications)
	notifs.Post("/send", h.Send)
	notifs.Put("/:id/read", h.MarkRead)
	notifs.Put("/user/:userID/read-all", h.MarkAllRead)
}

// GetUserNotifications godoc
// @Summary Get user notifications
// @Description List notifications for a user
// @Tags Notifications
// @Produce json
// @Param userID path int true "User ID"
// @Success 200 {array} Notification
// @Router /api/notifications/user/{userID} [get]
func (h *Handler) GetUserNotifications(c *fiber.Ctx) error {
	userID, err := strconv.Atoi(c.Params("userID"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid User ID"})
	}

	notifs, err := h.service.GetUserNotifications(uint(userID))
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch notifications"})
	}

	return c.JSON(notifs)
}

type SendRequest struct {
	UserID  uint   `json:"user_id"`
	Title   string `json:"title"`
	Message string `json:"message"`
	Type    string `json:"type"`
}

// Send godoc
// @Summary Send notification
// @Description Send a notification to a user
// @Tags Notifications
// @Accept json
// @Produce json
// @Param request body SendRequest true "Notification Data"
// @Success 200 {object} map[string]string
// @Router /api/notifications/send [post]
func (h *Handler) Send(c *fiber.Ctx) error {
	var req SendRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if err := h.service.SendNotification(req.UserID, req.Title, req.Message, req.Type); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to send notification"})
	}

	return c.JSON(fiber.Map{"message": "Notification sent successfully"})
}

// MarkRead godoc
// @Summary Mark notification as read
// @Description Mark a single notification as read
// @Tags Notifications
// @Produce json
// @Param id path int true "Notification ID"
// @Success 200 {object} map[string]string
// @Router /api/notifications/{id}/read [put]
func (h *Handler) MarkRead(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	if err := h.service.ReadNotification(uint(id)); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to mark as read"})
	}

	return c.JSON(fiber.Map{"message": "Marked as read"})
}

// MarkAllRead godoc
// @Summary Mark all notifications as read
// @Description Mark all notifications for a user as read
// @Tags Notifications
// @Produce json
// @Param userID path int true "User ID"
// @Success 200 {object} map[string]string
// @Router /api/notifications/user/{userID}/read-all [put]
func (h *Handler) MarkAllRead(c *fiber.Ctx) error {
	userID, err := strconv.Atoi(c.Params("userID"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid User ID"})
	}

	if err := h.service.ReadAll(uint(userID)); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to mark all as read"})
	}

	return c.JSON(fiber.Map{"message": "All marked as read"})
}
