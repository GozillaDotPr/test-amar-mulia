package routes

import (
	"github.com/app/gin-postgres-api/internal/handler"
	"github.com/app/gin-postgres-api/internal/middleware"
	"github.com/app/gin-postgres-api/internal/service"
	"github.com/gin-gonic/gin"
)

func Register(r *gin.Engine, authHandler handler.AuthHandler, taskHandler handler.TaskHandler, authService service.AuthService) {
	r.POST("/api/v1/login", authHandler.Login)

	tasksPublic := r.Group("/api/v1/tasks")
	{
		tasksPublic.GET("", taskHandler.GetAll)
		tasksPublic.GET("/:id", taskHandler.GetByID)
	}

	tasksProtected := r.Group("/api/v1/tasks", middleware.JWTAuth(authService))
	{
		tasksProtected.POST("", taskHandler.Create)
		tasksProtected.PUT("/:id", taskHandler.Update)
		tasksProtected.DELETE("/:id", taskHandler.Delete)
	}
}
