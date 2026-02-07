package inventory

type Service interface {
	CreateCategory(req CreateCategoryRequest) (*Category, error)
	GetCategories() ([]Category, error)
	CreateProduct(req CreateProductRequest) (*Product, error)
	GetProducts() ([]Product, error)
}

type service struct {
	repo Repository
}

func NewService(repo Repository) Service {
	return &service{repo: repo}
}

func (s *service) CreateCategory(req CreateCategoryRequest) (*Category, error) {
	category := &Category{
		Name:        req.Name,
		Description: req.Description,
		ParentID:    req.ParentID,
	}
	if err := s.repo.CreateCategory(category); err != nil {
		return nil, err
	}
	return category, nil
}

func (s *service) GetCategories() ([]Category, error) {
	return s.repo.GetCategories()
}

func (s *service) CreateProduct(req CreateProductRequest) (*Product, error) {
	product := &Product{
		Name:          req.Name,
		SKU:           req.SKU,
		Description:   req.Description,
		Price:         req.Price,
		StockQuantity: req.StockQuantity,
		CategoryID:    req.CategoryID,
		ImageURL:      req.ImageURL,
		IsActive:      true,
	}
	if err := s.repo.CreateProduct(product); err != nil {
		return nil, err
	}
	return product, nil
}

func (s *service) GetProducts() ([]Product, error) {
	return s.repo.GetProducts()
}
