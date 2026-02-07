package billing

import "time"

type Transaction struct {
	ID              uint      `json:"id" gorm:"primaryKey"`
	AppointmentID   uint      `json:"appointment_id"`
	Amount          float64   `json:"amount"`
	PaymentMethod   string    `json:"payment_method"` // CREDIT_CARD, CASH, TRANSFER, INSURANCE
	Status          string    `json:"status"`         // PENDING, PAID, REFUNDED, FAILED
	TransactionDate time.Time `json:"transaction_date"`
	CreatedAt       time.Time `json:"created_at"`
	UpdatedAt       time.Time `json:"updated_at"`
}

func (Transaction) TableName() string {
	return "transactions"
}

type Invoice struct {
	ID              uint       `json:"id" gorm:"primaryKey"`
	InvoiceNumber   string     `json:"invoice_number"`
	TransactionID   *uint      `json:"transaction_id"`
	UserID          uint       `json:"user_id"`
	CustomerName    string     `json:"customer_name"`
	CustomerAddress string     `json:"customer_address"`
	CustomerTaxID   string     `json:"customer_tax_id"`
	SubtotalAmount  float64    `json:"subtotal_amount"`
	TaxAmount       float64    `json:"tax_amount"`
	DiscountAmount  float64    `json:"discount_amount"`
	TotalAmount     float64    `json:"total_amount"`
	Status          string     `json:"status"` // DRAFT, ISSUED, VOID, PAID
	IssuedDate      time.Time  `json:"issued_date"`
	DueDate         *time.Time `json:"due_date"`
	PDFUrl          string     `json:"pdf_url"`
	CreatedAt       time.Time  `json:"created_at"`
	UpdatedAt       time.Time  `json:"updated_at"`
}

func (Invoice) TableName() string {
	return "invoices"
}
