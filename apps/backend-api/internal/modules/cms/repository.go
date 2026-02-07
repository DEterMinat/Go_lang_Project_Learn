package cms

import "gorm.io/gorm"

type Repository interface {
	CreateBanner(banner *Banner) error
	ListBanners() ([]Banner, error)
	DeleteBanner(id uint) error

	CreatePromotion(promo *Promotion) error
	GetPromotionByCode(code string) (*Promotion, error)
	ListPromotions() ([]Promotion, error)
}

type repository struct {
	db *gorm.DB
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db: db}
}

func (r *repository) CreateBanner(banner *Banner) error {
	return r.db.Create(banner).Error
}

func (r *repository) ListBanners() ([]Banner, error) {
	var banners []Banner
	err := r.db.Where("is_active = ?", true).Order("display_order asc").Find(&banners).Error
	return banners, err
}

func (r *repository) DeleteBanner(id uint) error {
	return r.db.Delete(&Banner{}, id).Error
}

func (r *repository) CreatePromotion(promo *Promotion) error {
	return r.db.Create(promo).Error
}

func (r *repository) GetPromotionByCode(code string) (*Promotion, error) {
	var promo Promotion
	err := r.db.Where("code = ?", code).First(&promo).Error
	return &promo, err
}

func (r *repository) ListPromotions() ([]Promotion, error) {
	var promos []Promotion
	err := r.db.Find(&promos).Error
	return promos, err
}
