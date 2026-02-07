package orders

type ServiceInterface interface {
	PlaceOrder(order *Order) error
	GetOrderDetails(id uint) (*Order, error)
	GetUserOrders(userID uint) ([]Order, error)
	CancelOrder(id uint) error
}

type service struct {
	repo Repository
}

func NewService(repo Repository) ServiceInterface {
	return &service{repo: repo}
}

func (s *service) PlaceOrder(order *Order) error {
	// Calculate total amount if not set (simple logic)
	var total float64
	for _, item := range order.Items {
		total += float64(item.Quantity) * item.PricePerUnit
	}
	if order.TotalAmount == 0 {
		order.TotalAmount = total
	}
	order.Status = "PENDING"
	return s.repo.Create(order)
}

func (s *service) GetOrderDetails(id uint) (*Order, error) {
	return s.repo.GetByID(id)
}

func (s *service) GetUserOrders(userID uint) ([]Order, error) {
	return s.repo.ListByUser(userID)
}

func (s *service) CancelOrder(id uint) error {
	return s.repo.UpdateStatus(id, "CANCELLED")
}
