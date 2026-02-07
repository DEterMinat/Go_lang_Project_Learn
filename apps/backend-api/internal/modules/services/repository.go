package services

import "gorm.io/gorm"

type Repository interface {
	Create(service *Service) error
	FindAll() ([]Service, error)
	FindByID(id uint) (*Service, error)
	Update(service *Service) error
	Delete(id uint) error
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) Create(service *Service) error {
	return r.db.Create(service).Error
}

func (r *repository) FindAll() ([]Service, error) {
	var services []Service
	err := r.db.Find(&services).Error
	return services, err
}

func (r *repository) FindByID(id uint) (*Service, error) {
	var service Service
	err := r.db.First(&service, id).Error
	return &service, err
}

func (r *repository) Update(service *Service) error {
	return r.db.Save(service).Error
}

func (r *repository) Delete(id uint) error {
	return r.db.Delete(&Service{}, id).Error
}
