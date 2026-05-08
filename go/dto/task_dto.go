package dto

import "github.com/app/gin-postgres-api/internal/models"

type TaskCreateRequest struct {
	Title       string `json:"title" binding:"required"`
	Description string `json:"description"`
	Status      string `json:"status" binding:"required,oneof=pending completed"`
	DueDate     string `json:"due_date" binding:"required,datetime=2006-01-02"`
}

type TaskUpdateRequest struct {
	Title       string `json:"title"`
	Description string `json:"description"`
	Status      string `json:"status" binding:"omitempty,oneof=pending completed"`
	DueDate     string `json:"due_date" binding:"omitempty,datetime=2006-01-02"`
}

type PaginationMeta struct {
	CurrentPage int   `json:"current_page"`
	TotalPages  int   `json:"total_pages"`
	TotalTasks  int64 `json:"total_tasks"`
}

type TaskListResponse struct {
	Tasks      []models.Task  `json:"tasks"`
	Pagination PaginationMeta `json:"pagination"`
}
