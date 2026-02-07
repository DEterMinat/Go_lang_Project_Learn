package resources

import (
	"time"
)

type Resource struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	Name        string    `json:"name"`
	Type        string    `json:"type"`   // ROOM, MACHINE, CHAIR
	Status      string    `json:"status"` // AVAILABLE, OCCUPIED, MAINTENANCE
	Description string    `json:"description"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

func (Resource) TableName() string {
	return "resources"
}
