package audit

import "gorm.io/gorm"

type Repository interface {
	Create(log *AuditLog) error
	GetList(limit, offset int) ([]AuditLog, error)
	GetByTable(tableName string, recordID uint) ([]AuditLog, error)
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) Create(log *AuditLog) error {
	return r.db.Create(log).Error
}

func (r *repository) GetList(limit, offset int) ([]AuditLog, error) {
	var logs []AuditLog
	err := r.db.Order("created_at desc").Limit(limit).Offset(offset).Find(&logs).Error
	return logs, err
}

func (r *repository) GetByTable(tableName string, recordID uint) ([]AuditLog, error) {
	var logs []AuditLog
	err := r.db.Where("table_name = ? AND record_id = ?", tableName, recordID).Order("created_at desc").Find(&logs).Error
	return logs, err
}
