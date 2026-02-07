package orders

import "gorm.io/gorm"

type Repository interface {
	Create(order *Order) error
	GetByID(id uint) (*Order, error)
	ListByUser(userID uint) ([]Order, error)
	UpdateStatus(id uint, status string) error
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) Create(order *Order) error {
	return r.db.Create(order).Error
}

func (r *repository) GetByID(id uint) (*Order, error) {
	var order Order
	err := r.db.Preload("Items").First(&order, id).Error
	return &order, err
}

func (r *repository) ListByUser(userID uint) ([]Order, error) {
	var orders []Order
	err := r.db.Preload("Items").Where("user_id = ?", userID).Find(&orders).Error
	return orders, err
}

func (r *repository) UpdateStatus(id uint, status string) error {
	return r.db.Model(&Order{}).Where("id = ?", id).Update("status", status).Error
}
