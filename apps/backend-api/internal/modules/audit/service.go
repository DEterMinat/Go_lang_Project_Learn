package audit

import "time"

type ServiceInterface interface {
	LogChange(tableName string, recordID uint, action string, oldVal, newVal []byte, userID uint, ip string) error
	GetLogs(limit, offset int) ([]AuditLog, error)
	GetRecordHistory(tableName string, recordID uint) ([]AuditLog, error)
}

type service struct {
	repo Repository
}

func NewService(repo Repository) ServiceInterface {
	return &service{repo: repo}
}

func (s *service) LogChange(tableName string, recordID uint, action string, oldVal, newVal []byte, userID uint, ip string) error {
	log := &AuditLog{
		EntityTable: tableName,
		RecordID:    recordID,
		Action:      action,
		OldValues:   oldVal,
		NewValues:   newVal,
		ChangedBy:   &userID,
		IPAddress:   ip,
		CreatedAt:   time.Now(),
	}
	return s.repo.Create(log)
}

func (s *service) GetLogs(limit, offset int) ([]AuditLog, error) {
	if limit <= 0 {
		limit = 50
	}
	return s.repo.GetList(limit, offset)
}

func (s *service) GetRecordHistory(tableName string, recordID uint) ([]AuditLog, error) {
	return s.repo.GetByTable(tableName, recordID)
}
