package stats

type Service interface {
	GetDashboardOverview() (*DashboardStats, error)
}

type service struct {
	repo Repository
}

func NewService(repo Repository) Service {
	return &service{repo: repo}
}

func (s *service) GetDashboardOverview() (*DashboardStats, error) {
	return s.repo.GetOverviewStats()
}
