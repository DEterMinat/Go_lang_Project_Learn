package resources

type ServiceInterface interface {
	CreateResource(resource *Resource) error
	GetAllResources() ([]Resource, error)
	GetResourceByID(id uint) (*Resource, error)
	UpdateResource(resource *Resource) error
	DeleteResource(id uint) error
}

type service struct {
	repo Repository
}

func NewService(repo Repository) ServiceInterface {
	return &service{repo: repo}
}

func (s *service) CreateResource(resource *Resource) error {
	if resource.Status == "" {
		resource.Status = "AVAILABLE"
	}
	return s.repo.Create(resource)
}

func (s *service) GetAllResources() ([]Resource, error) {
	return s.repo.GetAll()
}

func (s *service) GetResourceByID(id uint) (*Resource, error) {
	return s.repo.GetByID(id)
}

func (s *service) UpdateResource(resource *Resource) error {
	return s.repo.Update(resource)
}

func (s *service) DeleteResource(id uint) error {
	return s.repo.Delete(id)
}
