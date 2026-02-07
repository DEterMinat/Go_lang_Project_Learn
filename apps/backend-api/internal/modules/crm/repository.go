package crm

import "gorm.io/gorm"

type Repository interface {
	GetLoyaltyProfile(userID uint) (*UserLoyalty, error)
	UpdateLoyaltyProfile(profile *UserLoyalty) error
	CreatePointTransaction(tx *PointTransaction) error
	ListTiers() ([]MembershipTier, error)
	GetTierByID(id uint) (*MembershipTier, error)
	CreateLoyaltyProfile(profile *UserLoyalty) error
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) GetLoyaltyProfile(userID uint) (*UserLoyalty, error) {
	var profile UserLoyalty
	err := r.db.First(&profile, userID).Error
	return &profile, err
}

func (r *repository) CreateLoyaltyProfile(profile *UserLoyalty) error {
	return r.db.Create(profile).Error
}

func (r *repository) UpdateLoyaltyProfile(profile *UserLoyalty) error {
	return r.db.Save(profile).Error
}

func (r *repository) CreatePointTransaction(tx *PointTransaction) error {
	return r.db.Create(tx).Error
}

func (r *repository) ListTiers() ([]MembershipTier, error) {
	var tiers []MembershipTier
	err := r.db.Find(&tiers).Error
	return tiers, err
}

func (r *repository) GetTierByID(id uint) (*MembershipTier, error) {
	var tier MembershipTier
	err := r.db.First(&tier, id).Error
	return &tier, err
}
