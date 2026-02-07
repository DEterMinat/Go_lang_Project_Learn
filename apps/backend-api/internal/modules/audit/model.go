package audit

import (
	"encoding/json"
	"time"
)

type AuditLog struct {
	ID          uint            `json:"id" gorm:"primaryKey"`
	EntityTable string          `json:"table_name" gorm:"column:table_name"` // Renamed from TableName to avoid method conflict
	RecordID    uint            `json:"record_id"`
	Action      string          `json:"action"` // INSERT, UPDATE, DELETE
	OldValues   json.RawMessage `json:"old_values" gorm:"type:jsonb"`
	NewValues   json.RawMessage `json:"new_values" gorm:"type:jsonb"`
	ChangedBy   *uint           `json:"changed_by"`
	IPAddress   string          `json:"ip_address"`
	CreatedAt   time.Time       `json:"created_at"`
}

func (AuditLog) TableName() string {
	return "audit_logs"
}
