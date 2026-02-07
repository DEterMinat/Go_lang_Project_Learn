package services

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
	services := router.Group("/services")
	services.Post("/", h.Create)
	services.Get("/", h.GetAll)
	services.Get("/:id", h.GetByID)
	services.Put("/:id", h.Update)
	services.Delete("/:id", h.Delete)
}

// Create godoc
// @Summary Create a new service
// @Description Create a new clinical service
// @Tags Services
// @Accept json
// @Produce json
// @Param service body Service true "Service Data"
// @Success 201 {object} Service
// @Router /api/services [post]
func (h *Handler) Create(c *fiber.Ctx) error {
	var service Service
	if err := c.BodyParser(&service); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if err := h.service.CreateService(&service); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to create service"})
	}

	return c.Status(fiber.StatusCreated).JSON(service)
}

// GetAll godoc
// @Summary Get all services
// @Description Get a list of all clinical services
// @Tags Services
// @Produce json
// @Success 200 {array} Service
// @Router /api/services [get]
func (h *Handler) GetAll(c *fiber.Ctx) error {
	services, err := h.service.GetAllServices()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch services"})
	}
	return c.JSON(services)
}

// GetByID godoc
// @Summary Get service by ID
// @Description Get details of a specific service
// @Tags Services
// @Produce json
// @Param id path int true "Service ID"
// @Success 200 {object} Service
// @Router /api/services/{id} [get]
func (h *Handler) GetByID(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	service, err := h.service.GetServiceByID(uint(id))
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Service not found"})
	}

	return c.JSON(service)
}

// Update godoc
// @Summary Update service
// @Description Update an existing service
// @Tags Services
// @Accept json
// @Produce json
// @Param id path int true "Service ID"
// @Param service body Service true "Service Data"
// @Success 200 {object} Service
// @Router /api/services/{id} [put]
func (h *Handler) Update(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	var updateData Service
	if err := c.BodyParser(&updateData); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if err := h.service.UpdateService(uint(id), &updateData); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to update service"})
	}

	return c.JSON(fiber.Map{"message": "Service updated successfully"})
}

// Delete godoc
// @Summary Delete service
// @Description Delete a service by ID
// @Tags Services
// @Produce json
// @Param id path int true "Service ID"
// @Success 200 {object} map[string]string
// @Router /api/services/{id} [delete]
func (h *Handler) Delete(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	if err := h.service.DeleteService(uint(id)); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to delete service"})
	}

	return c.JSON(fiber.Map{"message": "Service deleted successfully"})
}
