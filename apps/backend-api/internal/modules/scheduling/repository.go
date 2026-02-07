package scheduling

import (
	"my-go-fiber-project/internal/modules/user"
	"time"

	"gorm.io/gorm"
)

type Repository interface {
	GetToday() ([]Appointment, error)
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) GetToday() ([]Appointment, error) {
	// For now, return mock data aligned with the frontend's expectations
	return []Appointment{
		{
			ID:        1,
			Status:    "COMPLETED",
			StartTime: time.Now().Add(-2 * time.Hour),
			User:      &user.User{Name: "Pimchanok S."},
			Service:   &MedicalService{Name: "IV Drip Luxury Silk"},
		},
		{
			ID:        2,
			Status:    "PENDING",
			StartTime: time.Now().Add(1 * time.Hour),
			User:      &user.User{Name: "Thanawat P."},
			Service:   &MedicalService{Name: "Facial Contouring Pro"},
		},
	}, nil
}
