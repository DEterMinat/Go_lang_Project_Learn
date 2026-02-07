package billing

import (
	"fmt"
	"time"
)

type ServiceInterface interface {
	GenerateInvoice(data *Invoice) (*Invoice, error)
	ProcessPayment(data *Transaction) (*Transaction, error)
}

type service struct {
	repo Repository
}

func NewService(repo Repository) ServiceInterface {
	return &service{repo: repo}
}

func (s *service) GenerateInvoice(data *Invoice) (*Invoice, error) {
	// Generate unique invoice number logic could be complex, simplifying for now
	if data.InvoiceNumber == "" {
		data.InvoiceNumber = fmt.Sprintf("INV-%d", time.Now().Unix())
	}
	data.IssuedDate = time.Now()
	data.Status = "ISSUED"

	err := s.repo.CreateInvoice(data)
	return data, err
}

func (s *service) ProcessPayment(data *Transaction) (*Transaction, error) {
	data.TransactionDate = time.Now()
	// In a real app, integrate with Stripe/Payment Gateway here
	data.Status = "PAID" // Simulating success

	err := s.repo.CreateTransaction(data)
	return data, err
}
