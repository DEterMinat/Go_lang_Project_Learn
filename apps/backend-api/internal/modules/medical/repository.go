package medical

import (
	"gorm.io/gorm"
)

type Repository interface {
	Create(record *MedicalRecord) error
	FindAll(page, limit int) ([]MedicalRecord, int64, error)
	FindOne(id uint) (*MedicalRecord, error)
	FindByPatient(patientID uint) ([]MedicalRecord, error)
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) Create(record *MedicalRecord) error {
	return r.db.Create(record).Error
}

func (r *repository) FindAll(page, limit int) ([]MedicalRecord, int64, error) {
	var records []MedicalRecord
	var total int64
	offset := (page - 1) * limit

	err := r.db.Model(&MedicalRecord{}).Count(&total).Error
	if err != nil {
		return nil, 0, err
	}

	err = r.db.Preload("Prescriptions").Offset(offset).Limit(limit).Order("created_at desc").Find(&records).Error
	return records, total, err
}

func (r *repository) FindOne(id uint) (*MedicalRecord, error) {
	var record MedicalRecord
	err := r.db.Preload("Prescriptions").First(&record, id).Error
	if err != nil {
		return nil, err
	}
	return &record, nil
}

func (r *repository) FindByPatient(patientID uint) ([]MedicalRecord, error) {
	var records []MedicalRecord
	err := r.db.Preload("Prescriptions").Where("user_id = ?", patientID).Order("created_at desc").Find(&records).Error
	return records, err
}
