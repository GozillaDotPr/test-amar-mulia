package service

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"sync"
	"time"

	"github.com/app/gin-postgres-api/dto"
	"github.com/app/gin-postgres-api/internal/models"
	"github.com/app/gin-postgres-api/internal/repository"
	"github.com/redis/go-redis/v9"
	"gorm.io/gorm"
)

type TaskService interface {
	GetAll(page, limit int, status, search string) (*dto.TaskListResponse, error)
	GetByID(id string) (*models.Task, error)
	Create(title, description, status string, dueDate time.Time) (*models.Task, error)
	Update(id, title, description, status string, dueDate *time.Time) (*models.Task, error)
	Delete(id string) error
}

type TaskServiceImpl struct {
	repo repository.TaskRepository
	rdb  *redis.Client
}

func NewTaskService(repo repository.TaskRepository, rdb *redis.Client) TaskService {
	return &TaskServiceImpl{repo: repo, rdb: rdb}
}

func (s *TaskServiceImpl) invalidateCache() {
	ctx := context.Background()
	iter := s.rdb.Scan(ctx, 0, "tasks:*", 0).Iterator()
	for iter.Next(ctx) {
		err := s.rdb.Del(ctx, iter.Val()).Err()
		if err != nil {
			log.Printf("[ERROR] [REDIS] Failed to delete cache key %s: %v", iter.Val(), err)
		}
	}
	if err := iter.Err(); err != nil {
		log.Printf("[ERROR] [REDIS] Failed to scan cache keys: %v", err)
	}
}

func (s *TaskServiceImpl) GetAll(page, limit int, status, search string) (*dto.TaskListResponse, error) {
	ctx := context.Background()
	cacheKey := fmt.Sprintf("tasks:status=%s&page=%d&limit=%d&search=%s", status, page, limit, search)

	// 1. Check Redis
	cachedData, err := s.rdb.Get(ctx, cacheKey).Result()
	if err == nil {
		var response dto.TaskListResponse
		if err := json.Unmarshal([]byte(cachedData), &response); err == nil {
			return &response, nil
		}
		log.Printf("[ERROR] [REDIS] Failed to unmarshal cache: %v", err)
	} else if err != redis.Nil {
		log.Printf("[ERROR] [REDIS] Failed to get cache: %v", err)
	}

	// 3. If not exist, query db concurrently
	var wg sync.WaitGroup
	var count int64
	var countErr error
	var tasks []models.Task
	var tasksErr error

	wg.Add(2)
	go func() {
		defer wg.Done()
		count, countErr = s.repo.Count(status, search)
	}()
	go func() {
		defer wg.Done()
		tasks, tasksErr = s.repo.FindAll(page, limit, status, search)
	}()

	wg.Wait()

	if countErr != nil {
		return nil, countErr
	}
	if tasksErr != nil {
		return nil, tasksErr
	}

	totalPages := 0
	if limit > 0 {
		totalPages = int(count) / limit
		if int(count)%limit > 0 {
			totalPages++
		}
	}

	response := &dto.TaskListResponse{
		Tasks: tasks,
		Pagination: dto.PaginationMeta{
			CurrentPage: page,
			TotalPages:  totalPages,
			TotalTasks:  count,
		},
	}

	// 4. Save to Redis
	responseBytes, err := json.Marshal(response)
	if err == nil {
		err = s.rdb.Set(ctx, cacheKey, responseBytes, 5*time.Minute).Err()
		if err != nil {
			log.Printf("[ERROR] [REDIS] Failed to set cache: %v", err)
		}
	} else {
		log.Printf("[ERROR] [REDIS] Failed to marshal cache data: %v", err)
	}

	return response, nil
}

func (s *TaskServiceImpl) GetByID(id string) (*models.Task, error) {
	task, err := s.repo.FindByID(id)
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, errors.New("task not found")
	}
	return task, err
}

func (s *TaskServiceImpl) Create(title, description, status string, dueDate time.Time) (*models.Task, error) {
	task := &models.Task{
		Title:       title,
		Description: description,
		Status:      status,
		DueDate:     dueDate,
	}
	if err := s.repo.Create(task); err != nil {
		log.Printf("[ERROR] [INTERNAL] Failed to create task: %v", err)
		return nil, err
	}

	// Invalidate cache after create
	go s.invalidateCache()

	return task, nil
}

func (s *TaskServiceImpl) Update(id, title, description, status string, dueDate *time.Time) (*models.Task, error) {
	task, err := s.repo.FindByID(id)
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, errors.New("task not found")
	}
	if err != nil {
		return nil, err
	}

	if title != "" {
		task.Title = title
	}
	if description != "" {
		task.Description = description
	}
	if status != "" {
		task.Status = status
	}
	if dueDate != nil {
		task.DueDate = *dueDate
	}

	if err := s.repo.Update(task); err != nil {
		log.Printf("[ERROR] [INTERNAL] Failed to update task: %v", err)
		return nil, err
	}

	// Invalidate cache after update
	go s.invalidateCache()

	return task, nil
}

func (s *TaskServiceImpl) Delete(id string) error {
	_, err := s.repo.FindByID(id)
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return errors.New("task not found")
	}
	if err != nil {
		return err
	}
	
	if err := s.repo.Delete(id); err != nil {
		log.Printf("[ERROR] [INTERNAL] Failed to delete task: %v", err)
		return err
	}

	// Invalidate cache after delete
	go s.invalidateCache()

	return nil
}
