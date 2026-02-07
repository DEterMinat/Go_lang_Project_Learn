package resources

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
	resources := router.Group("/resources")
	resources.Post("/", h.Create)
	resources.Get("/", h.GetAll)
	resources.Get("/:id", h.GetByID)
	resources.Put("/:id", h.Update)
	resources.Delete("/:id", h.Delete)
}

// Create godoc
// @Summary Create a resource
// @Description Create a new clinic resource (room, machine, etc.)
// @Tags Resources
// @Accept json
// @Produce json
// @Param resource body Resource true "Resource Data"
// @Success 201 {object} Resource
// @Router /api/resources [post]
func (h *Handler) Create(c *fiber.Ctx) error {
	var resource Resource
	if err := c.BodyParser(&resource); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if err := h.service.CreateResource(&resource); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to create resource"})
	}

	return c.Status(fiber.StatusCreated).JSON(resource)
}

// GetAll godoc
// @Summary Get all resources
// @Description List all clinic resources
// @Tags Resources
// @Produce json
// @Success 200 {array} Resource
// @Router /api/resources [get]
func (h *Handler) GetAll(c *fiber.Ctx) error {
	resources, err := h.service.GetAllResources()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to fetch resources"})
	}
	return c.JSON(resources)
}

// GetByID godoc
// @Summary Get resource by ID
// @Description Get details of a resource
// @Tags Resources
// @Produce json
// @Param id path int true "Resource ID"
// @Success 200 {object} Resource
// @Router /api/resources/{id} [get]
func (h *Handler) GetByID(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	resource, err := h.service.GetResourceByID(uint(id))
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Resource not found"})
	}

	return c.JSON(resource)
}

// Update godoc
// @Summary Update resource
// @Description Update a resource
// @Tags Resources
// @Accept json
// @Produce json
// @Param id path int true "Resource ID"
// @Param resource body Resource true "Resource Data"
// @Success 200 {object} Resource
// @Router /api/resources/{id} [put]
func (h *Handler) Update(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	var resource Resource
	if err := c.BodyParser(&resource); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}
	resource.ID = uint(id)

	if err := h.service.UpdateResource(&resource); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to update resource"})
	}

	return c.JSON(resource)
}

// Delete godoc
// @Summary Delete resource
// @Description Remove a resource
// @Tags Resources
// @Produce json
// @Param id path int true "Resource ID"
// @Success 200 {object} map[string]string
// @Router /api/resources/{id} [delete]
func (h *Handler) Delete(c *fiber.Ctx) error {
	id, err := strconv.Atoi(c.Params("id"))
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid ID"})
	}

	if err := h.service.DeleteResource(uint(id)); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Failed to delete resource"})
	}

	return c.JSON(fiber.Map{"message": "Resource deleted successfully"})
}
