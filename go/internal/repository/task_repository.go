package repository

import (
	"log"

	"github.com/app/gin-postgres-api/internal/models"
	"gorm.io/gorm"
)

type TaskRepository interface {
	Count(status, search string) (int64, error)
	FindAll(page, limit int, status, search string) ([]models.Task, error)
	FindByID(id string) (*models.Task, error)
	Create(task *models.Task) error
	Update(task *models.Task) error
	Delete(id string) error
}

type TaskRepositoryImpl struct {
	db *gorm.DB
}

func NewTaskRepository(db *gorm.DB) TaskRepository {
	return &TaskRepositoryImpl{db: db}
}

func buildQuery(db *gorm.DB, status, search string) *gorm.DB {
	query := db.Model(&models.Task{})
	if status != "" {
		query = query.Where("status = ?", status)
	}
	if search != "" {
		searchTerm := "%" + search + "%"
		query = query.Where("title ILIKE ? OR description ILIKE ?", searchTerm, searchTerm)
	}
	return query
}

func (r *TaskRepositoryImpl) Count(status, search string) (int64, error) {
	var count int64
	query := buildQuery(r.db, status, search)
	err := query.Count(&count).Error
	if err != nil {
		log.Printf("[ERROR] [DB] Failed to count tasks: %v", err)
	}
	return count, err
}

func (r *TaskRepositoryImpl) FindAll(page, limit int, status, search string) ([]models.Task, error) {
	var tasks []models.Task
	query := buildQuery(r.db, status, search)
	
	offset := (page - 1) * limit
	err := query.Order("created_at desc").Limit(limit).Offset(offset).Find(&tasks).Error
	if err != nil {
		log.Printf("[ERROR] [DB] Failed to find tasks: %v", err)
	}
	return tasks, err
}

func (r *TaskRepositoryImpl) FindByID(id string) (*models.Task, error) {
	var task models.Task
	err := r.db.Where("id = ?", id).First(&task).Error
	if err != nil {
		if err != gorm.ErrRecordNotFound {
			log.Printf("[ERROR] [DB] Failed to find task by id %s: %v", id, err)
		}
		return nil, err
	}
	return &task, nil
}

func (r *TaskRepositoryImpl) Create(task *models.Task) error {
	err := r.db.Create(task).Error
	if err != nil {
		log.Printf("[ERROR] [DB] Failed to create task: %v", err)
	}
	return err
}

func (r *TaskRepositoryImpl) Update(task *models.Task) error {
	err := r.db.Save(task).Error
	if err != nil {
		log.Printf("[ERROR] [DB] Failed to update task %s: %v", task.ID, err)
	}
	return err
}

func (r *TaskRepositoryImpl) Delete(id string) error {
	err := r.db.Where("id = ?", id).Delete(&models.Task{}).Error
	if err != nil {
		log.Printf("[ERROR] [DB] Failed to delete task %s: %v", id, err)
	}
	return err
}
