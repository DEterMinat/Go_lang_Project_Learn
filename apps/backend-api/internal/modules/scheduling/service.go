package scheduling

type Service interface {
	GetToday() ([]Appointment, error)
}

type service struct {
	repo Repository
}

func NewService(repo Repository) Service {
	return &service{repo: repo}
}

func (s *service) GetToday() ([]Appointment, error) {
	return s.repo.GetToday()
}
