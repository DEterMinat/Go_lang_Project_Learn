package billing

import "gorm.io/gorm"

type Repository interface {
	CreateInvoice(invoice *Invoice) error
	GetInvoiceByNumber(invoiceNumber string) (*Invoice, error)
	CreateTransaction(transaction *Transaction) error
	GetTransactionByID(id uint) (*Transaction, error)
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) CreateInvoice(invoice *Invoice) error {
	return r.db.Create(invoice).Error
}

func (r *repository) GetInvoiceByNumber(invoiceNumber string) (*Invoice, error) {
	var invoice Invoice
	err := r.db.Where("invoice_number = ?", invoiceNumber).First(&invoice).Error
	return &invoice, err
}

func (r *repository) CreateTransaction(transaction *Transaction) error {
	return r.db.Create(transaction).Error
}

func (r *repository) GetTransactionByID(id uint) (*Transaction, error) {
	var transaction Transaction
	err := r.db.First(&transaction, id).Error
	return &transaction, err
}
