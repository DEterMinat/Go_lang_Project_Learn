package file

import (
	"fmt"
	"path/filepath"

	"github.com/gofiber/fiber/v2"
	"github.com/google/uuid"
)

type Handler struct{}

func NewHandler() *Handler {
	return &Handler{}
}

func (h *Handler) UploadFile(c *fiber.Ctx) error {
	file, err := c.FormFile("file")
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "File upload failed"})
	}

	uniqueId := uuid.New()
	filename := fmt.Sprintf("%s-%s", uniqueId.String(), file.Filename)

	savePath := filepath.Join("./uploads", filename)
	if err := c.SaveFile(file, savePath); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": "Could not save file"})
	}

	url := fmt.Sprintf("/public/%s", filename)

	return c.JSON(fiber.Map{
		"message": "File uploaded successfully",
		"url":     url,
	})
}
