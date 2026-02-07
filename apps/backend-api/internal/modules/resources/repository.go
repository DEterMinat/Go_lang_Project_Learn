package resources

import "gorm.io/gorm"

type Repository interface {
	Create(resource *Resource) error
	GetAll() ([]Resource, error)
	GetByID(id uint) (*Resource, error)
	Update(resource *Resource) error
	Delete(id uint) error
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) Create(resource *Resource) error {
	return r.db.Create(resource).Error
}

func (r *repository) GetAll() ([]Resource, error) {
	var resources []Resource
	err := r.db.Find(&resources).Error
	return resources, err
}

func (r *repository) GetByID(id uint) (*Resource, error) {
	var resource Resource
	err := r.db.First(&resource, id).Error
	return &resource, err
}

func (r *repository) Update(resource *Resource) error {
	return r.db.Save(resource).Error
}

func (r *repository) Delete(id uint) error {
	return r.db.Delete(&Resource{}, id).Error
}
