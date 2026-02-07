package middleware

import (
	"log/slog"
	"time"

	"github.com/gofiber/fiber/v2"
)

// RequestLogger logs incoming HTTP requests details
func RequestLogger() fiber.Handler {
	return func(c *fiber.Ctx) error {
		start := time.Now()

		err := c.Next()

		// Calculate duration
		duration := time.Since(start)

		// Get status code
		status := c.Response().StatusCode()

		// Log using structured logger
		// Level depends on status code
		var level slog.Level
		if status >= 500 {
			level = slog.LevelError
		} else if status >= 400 {
			level = slog.LevelWarn
		} else {
			level = slog.LevelInfo
		}

		slog.Log(c.Context(), level, "HTTP Request",
			slog.String("method", c.Method()),
			slog.String("path", c.Path()),
			slog.Int("status", status),
			slog.String("ip", c.IP()),
			slog.Duration("latency", duration),
			slog.String("user_agent", c.Get("User-Agent")),
			// Log error if one existed in the chain
			slog.Any("error", err),
		)

		return err
	}
}
