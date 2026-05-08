package handler

import (
	"log"
	"net/http"
	"strconv"
	"time"

	"github.com/app/gin-postgres-api/dto"
	"github.com/app/gin-postgres-api/internal/service"
	"github.com/app/gin-postgres-api/pkg/response"
	"github.com/gin-gonic/gin"
)

type TaskHandler interface {
	GetAll(c *gin.Context)
	GetByID(c *gin.Context)
	Create(c *gin.Context)
	Update(c *gin.Context)
	Delete(c *gin.Context)
}

type TaskHandlerImpl struct {
	taskService service.TaskService
}

func NewTaskHandler(taskService service.TaskService) TaskHandler {
	return &TaskHandlerImpl{taskService: taskService}
}

func (h *TaskHandlerImpl) GetAll(c *gin.Context) {
	pageStr := c.DefaultQuery("page", "1")
	limitStr := c.DefaultQuery("limit", "10")
	status := c.Query("status")
	search := c.Query("search")

	page, err := strconv.Atoi(pageStr)
	if err != nil || page < 1 {
		page = 1
	}

	limit, err := strconv.Atoi(limitStr)
	if err != nil || limit < 1 {
		limit = 10
	}

	responseBody, err := h.taskService.GetAll(page, limit, status, search)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	// Note: response.Success usually wraps data inside {"success": true, "data": ...}
	// The requirement specifies a specific response format, but also says "Gunakan response format existing project"
	// So we will just pass the responseBody as data.
	response.Success(c, http.StatusOK, responseBody)
}

func (h *TaskHandlerImpl) GetByID(c *gin.Context) {
	task, err := h.taskService.GetByID(c.Param("id"))
	if err != nil {
		response.Error(c, http.StatusNotFound, err.Error())
		return
	}
	response.Success(c, http.StatusOK, task)
}

func (h *TaskHandlerImpl) Create(c *gin.Context) {
	var body dto.TaskCreateRequest

	if err := c.ShouldBindJSON(&body); err != nil {
		log.Printf("[ERROR] [VALIDATION] Create task validation failed: %v", err)
		response.Error(c, http.StatusBadRequest, err.Error())
		return
	}

	dueDate, err := time.Parse("2006-01-02", body.DueDate)
	if err != nil {
		log.Printf("[ERROR] [VALIDATION] Invalid due date format: %v", err)
		response.Error(c, http.StatusBadRequest, "Invalid due_date format, must be YYYY-MM-DD")
		return
	}

	task, err := h.taskService.Create(body.Title, body.Description, body.Status, dueDate)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}

	response.Success(c, http.StatusCreated, task)
}

func (h *TaskHandlerImpl) Update(c *gin.Context) {
	var body dto.TaskUpdateRequest

	if err := c.ShouldBindJSON(&body); err != nil {
		log.Printf("[ERROR] [VALIDATION] Update task validation failed: %v", err)
		response.Error(c, http.StatusBadRequest, err.Error())
		return
	}

	var parsedDueDate *time.Time
	if body.DueDate != "" {
		d, err := time.Parse("2006-01-02", body.DueDate)
		if err != nil {
			log.Printf("[ERROR] [VALIDATION] Invalid due date format: %v", err)
			response.Error(c, http.StatusBadRequest, "Invalid due_date format, must be YYYY-MM-DD")
			return
		}
		parsedDueDate = &d
	}

	task, err := h.taskService.Update(c.Param("id"), body.Title, body.Description, body.Status, parsedDueDate)
	if err != nil {
		status := http.StatusInternalServerError
		if err.Error() == "task not found" {
			status = http.StatusNotFound
		}
		response.Error(c, status, err.Error())
		return
	}

	response.Success(c, http.StatusOK, task)
}

func (h *TaskHandlerImpl) Delete(c *gin.Context) {
	if err := h.taskService.Delete(c.Param("id")); err != nil {
		status := http.StatusInternalServerError
		if err.Error() == "task not found" {
			status = http.StatusNotFound
		}
		response.Error(c, status, err.Error())
		return
	}
	response.Success(c, http.StatusOK, map[string]interface{}{
		"message": "Task deleted successfully",
	})
}
