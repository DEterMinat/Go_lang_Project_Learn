package settings

import (
	"time"
)

type SystemSetting struct {
	ID          uint      `json:"id" gorm:"primaryKey"`
	KeyName     string    `json:"key_name" gorm:"unique"`
	Value       string    `json:"value"`
	Description string    `json:"description"`
	UpdatedBy   *uint     `json:"updated_by"`
	UpdatedAt   time.Time `json:"updated_at"`
}

func (SystemSetting) TableName() string {
	return "system_settings"
}
