package notifications

import (
	"time"
)

type Notification struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	UserID    uint      `json:"user_id"`
	Title     string    `json:"title"`
	Message   string    `json:"message"`
	Type      string    `json:"type"` // INFO, WARNING, SUCCESS, ERROR, PROMOTION
	IsRead    bool      `json:"is_read" gorm:"default:false"`
	LinkURL   string    `json:"link_url"`
	CreatedAt time.Time `json:"created_at"`
}

func (Notification) TableName() string {
	return "notifications"
}
