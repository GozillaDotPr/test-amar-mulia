package container

import (
	"github.com/app/gin-postgres-api/internal/config"
	"github.com/app/gin-postgres-api/internal/handler"
	"github.com/app/gin-postgres-api/internal/models"
	"github.com/app/gin-postgres-api/internal/repository"
	"github.com/app/gin-postgres-api/internal/service"
	"github.com/redis/go-redis/v9"
	"gorm.io/gorm"
)

type Container struct {
	DB             *gorm.DB
	Redis          *redis.Client
	AuthService    service.AuthService
	TaskService    service.TaskService
	AuthHandler    handler.AuthHandler
	TaskHandler    handler.TaskHandler
}

func New(cfg *config.Config) *Container {
	db := config.NewDB(cfg)
	rdb := config.NewRedisClient(cfg)

	// Auto migrate
	db.AutoMigrate(&models.Task{})

	// Wire up
	taskRepo := repository.NewTaskRepository(db)
	authSvc := service.NewAuthService(cfg)
	taskSvc := service.NewTaskService(taskRepo, rdb)

	return &Container{
		DB:          db,
		Redis:       rdb,
		AuthService: authSvc,
		TaskService: taskSvc,
		AuthHandler: handler.NewAuthHandler(authSvc),
		TaskHandler: handler.NewTaskHandler(taskSvc),
	}
}
