package main

import (
	"log"
	"time"

	"my-go-fiber-project/internal/core"
	"my-go-fiber-project/internal/middleware"
	"my-go-fiber-project/internal/modules/audit"
	"my-go-fiber-project/internal/modules/auth"
	"my-go-fiber-project/internal/modules/billing"
	"my-go-fiber-project/internal/modules/cms"
	"my-go-fiber-project/internal/modules/crm"
	"my-go-fiber-project/internal/modules/file"
	"my-go-fiber-project/internal/modules/inventory"
	"my-go-fiber-project/internal/modules/medical"
	"my-go-fiber-project/internal/modules/notifications"
	"my-go-fiber-project/internal/modules/orders"
	"my-go-fiber-project/internal/modules/resources"
	"my-go-fiber-project/internal/modules/scheduling"
	"my-go-fiber-project/internal/modules/services"
	"my-go-fiber-project/internal/modules/settings"
	"my-go-fiber-project/internal/modules/stats"
	"my-go-fiber-project/internal/modules/user"

	_ "my-go-fiber-project/docs"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/helmet"
	"github.com/gofiber/fiber/v2/middleware/limiter"
	"github.com/gofiber/fiber/v2/middleware/recover"
	"github.com/gofiber/swagger"
)

// @title Go Fiber API
// @version 1.0
// @description Modular Go Fiber App.
// @host localhost
// @BasePath /api
func main() {
	// 1. Load Config
	cfg := core.LoadConfig()

	// 1.1 Init Logger
	core.InitLogger()

	// 2. Setup Core Infrastructure
	if err := core.ConnectDB(cfg); err != nil {
		log.Fatalf("Failed to connect to DB: %v", err)
	}
	if err := core.ConnectRedis(cfg); err != nil {
		log.Printf("Failed to connect to Redis: %v", err)
	}

	// 3. Initialize Fiber App
	app := fiber.New(fiber.Config{
		ErrorHandler: func(c *fiber.Ctx, err error) error {
			code := fiber.StatusInternalServerError
			if e, ok := err.(*fiber.Error); ok {
				code = e.Code
			}
			return c.Status(code).JSON(fiber.Map{"status": "error", "message": err.Error()})
		},
	})

	// 4. Global Middleware
	app.Use(recover.New()) // Recover from panics first
	app.Use(helmet.New())  // Security Headers
	app.Use(cors.New(cors.Config{
		AllowOrigins: "*", // TODO: Restrict in production
		AllowHeaders: "Origin, Content-Type, Accept, Authorization",
		AllowMethods: "GET, POST, HEAD, PUT, DELETE, PATCH",
	}))
	app.Use(limiter.New(limiter.Config{
		Max:        100,             // 100 reqs
		Expiration: 1 * time.Minute, // per minute
	}))
	app.Use(middleware.RequestLogger()) // Structured Logger

	// 5. Initialize Modules (Dependency Injection)
	// User Module
	userRepo := user.NewRepository()
	userService := user.NewService(userRepo)
	userHandler := user.NewHandler(userService)

	// Auth Module
	authHandler := auth.NewHandler(cfg)

	// File Module
	fileHandler := file.NewHandler()

	// Inventory Module
	inventoryRepo := inventory.NewRepository(core.DB)
	inventoryService := inventory.NewService(inventoryRepo)
	inventoryHandler := inventory.NewHandler(inventoryService)

	// Medical Module
	medicalRepo := medical.NewRepository(core.DB)
	medicalService := medical.NewService(medicalRepo)
	medicalHandler := medical.NewHandler(medicalService)

	// Scheduling Module
	schedulingRepo := scheduling.NewRepository(core.DB)
	schedulingService := scheduling.NewService(schedulingRepo)
	schedulingHandler := scheduling.NewHandler(schedulingService)

	// Stats Module
	statsRepo := stats.NewRepository(core.DB)
	statsService := stats.NewService(statsRepo)
	statsHandler := stats.NewHandler(statsService)

	// Services Module
	servicesRepo := services.NewRepository(core.DB)
	servicesService := services.NewService(servicesRepo)
	servicesHandler := services.NewHandler(servicesService)

	// Billing Module
	billingRepo := billing.NewRepository(core.DB)
	billingService := billing.NewService(billingRepo)
	billingHandler := billing.NewHandler(billingService)

	// Orders Module
	ordersRepo := orders.NewRepository(core.DB)
	ordersService := orders.NewService(ordersRepo)
	ordersHandler := orders.NewHandler(ordersService)

	// CRM Module
	crmRepo := crm.NewRepository(core.DB)
	crmService := crm.NewService(crmRepo)
	crmHandler := crm.NewHandler(crmService)

	// Resources Module
	resourcesRepo := resources.NewRepository(core.DB)
	resourcesService := resources.NewService(resourcesRepo)
	resourcesHandler := resources.NewHandler(resourcesService)

	// CMS Module
	cmsRepo := cms.NewRepository(core.DB)
	cmsService := cms.NewService(cmsRepo)
	cmsHandler := cms.NewHandler(cmsService)

	// Settings Module
	settingsRepo := settings.NewRepository(core.DB)
	settingsService := settings.NewService(settingsRepo)
	settingsHandler := settings.NewHandler(settingsService)

	// Notifications Module
	notifsRepo := notifications.NewRepository(core.DB)
	notifsService := notifications.NewService(notifsRepo)
	notifsHandler := notifications.NewHandler(notifsService)

	// Audit Module
	auditRepo := audit.NewRepository(core.DB)
	auditService := audit.NewService(auditRepo)
	auditHandler := audit.NewHandler(auditService)

	// 6. Setup Routes
	// Public Routes
	app.Post("/login", authHandler.Login)
	app.Get("/", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{"message": "Welcome to Modular Go Fiber API 🚀"})
	})

	// Health Check Endpoint (for Load Balancer / Kubernetes)
	app.Get("/health", func(c *fiber.Ctx) error {
		// Check Database
		sqlDB, err := core.DB.DB()
		dbStatus := "healthy"
		if err != nil || sqlDB.Ping() != nil {
			dbStatus = "unhealthy"
		}

		// Check Redis
		redisStatus := "healthy"
		if core.RedisClient != nil {
			_, err := core.RedisClient.Ping(c.Context()).Result()
			if err != nil {
				redisStatus = "unhealthy"
			}
		} else {
			redisStatus = "not_configured"
		}

		status := "healthy"
		if dbStatus != "healthy" {
			status = "degraded"
		}

		return c.JSON(fiber.Map{
			"status": status,
			"components": fiber.Map{
				"database": dbStatus,
				"redis":    redisStatus,
			},
		})
	})

	// Protected Routes
	api := app.Group("/api", middleware.Protected(cfg))
	api.Get("/users", userHandler.GetUsers)
	api.Post("/users", userHandler.CreateUser)
	api.Post("/upload", fileHandler.UploadFile)

	// Inventory Routes
	inventoryHandler.RegisterRoutes(api)

	// Medical Routes
	medicalHandler.RegisterRoutes(api)

	// Scheduling Routes
	schedulingHandler.RegisterRoutes(api)

	// Stats Routes
	statsHandler.RegisterRoutes(api)

	// Services Routes
	servicesHandler.RegisterRoutes(api)

	// Billing Routes
	billingHandler.RegisterRoutes(api)

	// Orders Routes
	ordersHandler.RegisterRoutes(api)

	// CRM Routes
	crmHandler.RegisterRoutes(api)

	// Resources Routes
	resourcesHandler.RegisterRoutes(api)

	// CMS Routes
	cmsHandler.RegisterRoutes(api)

	// Settings Routes
	settingsHandler.RegisterRoutes(api)

	// Notifications Routes
	notifsHandler.RegisterRoutes(api)

	// Audit Routes
	auditHandler.RegisterRoutes(api)

	// Static Files
	app.Static("/public", "./uploads")

	// Swagger Docs
	app.Get("/docs/*", swagger.HandlerDefault)

	// 7. Start Server
	log.Fatal(app.Listen(":" + cfg.AppPort))
}
