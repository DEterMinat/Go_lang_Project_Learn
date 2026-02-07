package audit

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
	audit := router.Group("/audit")
	audit.Get("/", h.GetLogs) // Admin only usually
	audit.Get("/history", h.GetRecordHistory)
}

// GetLogs godoc
// @Summary Get audit logs
// @Description List recent system changes
// @Tags Audit
// @Produce json
// @Param limit query int false "Limit"
// @Param offset query int false "Offset"
// @Success 200 {array} AuditLog
// @Router /api/audit [get]
func (h *Handler) GetLogs(c *fiber.Ctx) error {
	limit, _ := strconv.Atoi(c.Query("limit", "50"))
	offset, _ := strconv.Atoi(c.Query("offset", "0"))

	logs, err := h.service.GetLogs(limit, offset)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch audit logs"})
	}

	return c.JSON(logs)
}

// GetRecordHistory godoc
// @Summary Get record history
// @Description Get change history for a specific record
// @Tags Audit
// @Produce json
// @Param table query string true "Table Name"
// @Param record_id query int true "Record ID"
// @Success 200 {array} AuditLog
// @Router /api/audit/history [get]
func (h *Handler) GetRecordHistory(c *fiber.Ctx) error {
	tableName := c.Query("table")
	recordID, err := strconv.Atoi(c.Query("record_id"))

	if tableName == "" || err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid parameters"})
	}

	logs, err := h.service.GetRecordHistory(tableName, uint(recordID))
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch history"})
	}

	return c.JSON(logs)
}
