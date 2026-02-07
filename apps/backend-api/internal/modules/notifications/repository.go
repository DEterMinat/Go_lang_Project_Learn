package notifications

import "gorm.io/gorm"

type Repository interface {
	Create(notification *Notification) error
	GetByUser(userID uint) ([]Notification, error)
	MarkAsRead(id uint) error
	MarkAllAsRead(userID uint) error
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) Create(notification *Notification) error {
	return r.db.Create(notification).Error
}

func (r *repository) GetByUser(userID uint) ([]Notification, error) {
	var notifications []Notification
	err := r.db.Where("user_id = ?", userID).Order("created_at desc").Find(&notifications).Error
	return notifications, err
}

func (r *repository) MarkAsRead(id uint) error {
	return r.db.Model(&Notification{}).Where("id = ?", id).Update("is_read", true).Error
}

func (r *repository) MarkAllAsRead(userID uint) error {
	return r.db.Model(&Notification{}).Where("user_id = ?", userID).Update("is_read", true).Error
}
