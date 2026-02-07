package scheduling

import (
	"my-go-fiber-project/internal/modules/user"
	"time"
)

type Appointment struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	UserID    uint      `json:"user_id"`
	DoctorID  uint      `json:"doctor_id"`
	ServiceID uint      `json:"service_id"`
	StartTime time.Time `json:"start_time"`
	EndTime   time.Time `json:"end_time"`
	Status    string    `json:"status"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`

	// Relations
	User    *user.User      `json:"user" gorm:"foreignKey:UserID"`
	Service *MedicalService `json:"service" gorm:"foreignKey:ServiceID"`
}

type MedicalService struct {
	ID    uint    `json:"id" gorm:"primaryKey"`
	Name  string  `json:"name"`
	Price float64 `json:"price"`
}

func (Appointment) TableName() string {
	return "appointments"
}
