package medical

import (
	"time"
)

// MedicalRecord represents a patient's medical history entry
type MedicalRecord struct {
	ID             uint           `json:"id" gorm:"primaryKey"`
	UserID         uint           `json:"user_id"`
	DoctorID       *uint          `json:"doctor_id"`
	CheckInDate    time.Time      `json:"check_in_date"`
	Diagnosis      string         `json:"diagnosis"`
	TreatmentNotes string         `json:"treatment_notes"`
	Symptoms       string         `json:"symptoms"`
	FollowUpDate   *time.Time     `json:"follow_up_date"`
	CreatedAt      time.Time      `json:"created_at"`
	UpdatedAt      time.Time      `json:"updated_at"`
	Prescriptions  []Prescription `json:"prescriptions" gorm:"foreignKey:RecordID"`
}

// TableName overrides the table name used by User to `patient_records`
func (MedicalRecord) TableName() string {
	return "patient_records"
}

// Prescription represents a medicine prescribed in a medical record
type Prescription struct {
	ID           uint      `json:"id" gorm:"primaryKey"`
	RecordID     uint      `json:"record_id"`
	MedicineName string    `json:"medicine_name"`
	Dosage       string    `json:"dosage"`
	Instructions string    `json:"instructions"`
	Quantity     int       `json:"quantity"`
	CreatedAt    time.Time `json:"created_at"`
}

type CreateRecordRequest struct {
	UserID         uint                        `json:"user_id" validate:"required"`
	DoctorID       *uint                       `json:"doctor_id"`
	Diagnosis      string                      `json:"diagnosis"`
	TreatmentNotes string                      `json:"treatment_notes"`
	Symptoms       string                      `json:"symptoms"`
	Prescriptions  []CreatePrescriptionRequest `json:"prescriptions"`
}

type CreatePrescriptionRequest struct {
	MedicineName string `json:"medicine_name" validate:"required"`
	Dosage       string `json:"dosage" validate:"required"`
	Instructions string `json:"instructions"`
	Quantity     int    `json:"quantity" validate:"min=1"`
}
