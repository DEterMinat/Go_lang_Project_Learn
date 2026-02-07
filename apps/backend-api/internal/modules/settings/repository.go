package settings

import "gorm.io/gorm"

type Repository interface {
	GetAll() ([]SystemSetting, error)
	GetByKey(key string) (*SystemSetting, error)
	Update(setting *SystemSetting) error
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) GetAll() ([]SystemSetting, error) {
	var settings []SystemSetting
	err := r.db.Find(&settings).Error
	return settings, err
}

func (r *repository) GetByKey(key string) (*SystemSetting, error) {
	var setting SystemSetting
	err := r.db.Where("key_name = ?", key).First(&setting).Error
	return &setting, err
}

func (r *repository) Update(setting *SystemSetting) error {
	// Upsert based on key_name
	var existing SystemSetting
	err := r.db.Where("key_name = ?", setting.KeyName).First(&existing).Error
	if err == nil {
		setting.ID = existing.ID
		return r.db.Save(setting).Error
	}
	return r.db.Create(setting).Error
}
