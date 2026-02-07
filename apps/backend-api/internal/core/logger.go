package core

import (
	"log/slog"
	"os"
)

var Logger *slog.Logger

// InitLogger initializes the global structured logger
func InitLogger() {
	opts := &slog.HandlerOptions{
		Level: slog.LevelDebug, // Can be configured via env
		// AddSource: true, // Uncomment for file:line info (expensive)
	}

	// JSON Handler for structured logging (ideal for Cloud/Docker)
	handler := slog.NewJSONHandler(os.Stdout, opts)
	Logger = slog.New(handler)

	// Set as default global logger
	slog.SetDefault(Logger)

	Logger.Info("Global Structured Logger Initialized")
}
