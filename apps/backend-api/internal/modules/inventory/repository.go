package inventory

import (
	"gorm.io/gorm"
)

type Repository interface {
	CreateCategory(category *Category) error
	GetCategories() ([]Category, error)
	CreateProduct(product *Product) error
	GetProducts() ([]Product, error)
	GetProductByID(id uint) (*Product, error)
	UpdateProduct(product *Product) error
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) CreateCategory(category *Category) error {
	return r.db.Create(category).Error
}

func (r *repository) GetCategories() ([]Category, error) {
	var categories []Category
	err := r.db.Find(&categories).Error
	return categories, err
}

func (r *repository) CreateProduct(product *Product) error {
	return r.db.Create(product).Error
}

func (r *repository) GetProducts() ([]Product, error) {
	var products []Product
	err := r.db.Preload("Category").Find(&products).Error
	return products, err
}

func (r *repository) GetProductByID(id uint) (*Product, error) {
	var product Product
	err := r.db.Preload("Category").First(&product, id).Error
	return &product, err
}

func (r *repository) UpdateProduct(product *Product) error {
	return r.db.Save(product).Error
}
