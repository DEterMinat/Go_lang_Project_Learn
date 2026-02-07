package orders

import (
	"time"
)

type Order struct {
	ID              uint        `json:"id" gorm:"primaryKey"`
	UserID          uint        `json:"user_id"`
	TotalAmount     float64     `json:"total_amount"`
	Status          string      `json:"status"` // PENDING, PAID, SHIPPED, COMPLETED, CANCELLED
	PaymentID       *uint       `json:"payment_id"`
	ShippingAddress string      `json:"shipping_address"`
	CreatedAt       time.Time   `json:"created_at"`
	UpdatedAt       time.Time   `json:"updated_at"`
	Items           []OrderItem `json:"items" gorm:"foreignKey:OrderID"`
}

func (Order) TableName() string {
	return "orders"
}

type OrderItem struct {
	ID           uint    `json:"id" gorm:"primaryKey"`
	OrderID      uint    `json:"order_id"`
	ProductID    *uint   `json:"product_id"`
	Quantity     int     `json:"quantity"`
	PricePerUnit float64 `json:"price_per_unit"`
	TotalPrice   float64 `json:"total_price" gorm:"->;type:DECIMAL(10,2) GENERATED ALWAYS AS (quantity * price_per_unit) STORED"`
}

func (OrderItem) TableName() string {
	return "order_items"
}
