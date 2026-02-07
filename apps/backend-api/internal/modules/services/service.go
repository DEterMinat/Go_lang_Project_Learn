package services

type ServiceInterface interface {
	CreateService(service *Service) error
	GetAllServices() ([]Service, error)
	GetServiceByID(id uint) (*Service, error)
	UpdateService(id uint, service *Service) error
	DeleteService(id uint) error
}

type service struct {
	repo Repository
}

func NewService(repo Repository) ServiceInterface {
	return &service{repo: repo}
}

func (s *service) CreateService(service *Service) error {
	return s.repo.Create(service)
}

func (s *service) GetAllServices() ([]Service, error) {
	return s.repo.FindAll()
}

func (s *service) GetServiceByID(id uint) (*Service, error) {
	return s.repo.FindByID(id)
}

func (s *service) UpdateService(id uint, updateData *Service) error {
	existing, err := s.repo.FindByID(id)
	if err != nil {
		return err
	}

	// Update fields
	existing.Name = updateData.Name
	existing.Description = updateData.Description
	existing.Price = updateData.Price
	existing.DurationMinutes = updateData.DurationMinutes
	existing.Category = updateData.Category
	existing.ImageURL = updateData.ImageURL
	existing.IsActive = updateData.IsActive

	return s.repo.Update(existing)
}

func (s *service) DeleteService(id uint) error {
	return s.repo.Delete(id)
}
