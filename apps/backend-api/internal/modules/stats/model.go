package stats

type DashboardStats struct {
	TotalRevenue    float64 `json:"totalRevenue"`
	NewPatients     int     `json:"newPatients"`
	OccupancyHeader int     `json:"occupancyHeader"`
	Growth          Growth  `json:"growth"`
}

type Growth struct {
	Revenue  float64 `json:"revenue"`
	Patients float64 `json:"patients"`
}
