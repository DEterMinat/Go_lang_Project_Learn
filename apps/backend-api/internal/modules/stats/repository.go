package stats

import "gorm.io/gorm"

type Repository interface {
	GetOverviewStats() (*DashboardStats, error)
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) GetOverviewStats() (*DashboardStats, error) {
	// For now, return mock data aligned with the frontend's expectations
	// In a real scenario, this would involve complex SQL queries across several tables
	return &DashboardStats{
		TotalRevenue:    1240000,
		NewPatients:     124,
		OccupancyHeader: 92,
		Growth: Growth{
			Revenue:  14.2,
			Patients: 5.2,
		},
	}, nil
}
