package cms

import "time"

type ServiceInterface interface {
	AddBanner(banner *Banner) error
	GetActiveBanners() ([]Banner, error)
	RemoveBanner(id uint) error

	CreatePromotion(promo *Promotion) error
	ValidatePromotion(code string, cartTotal float64) (*Promotion, error)
	GetAllPromotions() ([]Promotion, error)
}

type service struct {
	repo Repository
}

func NewService(repo Repository) ServiceInterface {
	return &service{repo: repo}
}

func (s *service) AddBanner(banner *Banner) error {
	if banner.ValidFrom.IsZero() {
		banner.ValidFrom = time.Now()
	}
	return s.repo.CreateBanner(banner)
}

func (s *service) GetActiveBanners() ([]Banner, error) {
	return s.repo.ListBanners()
}

func (s *service) RemoveBanner(id uint) error {
	return s.repo.DeleteBanner(id)
}

func (s *service) CreatePromotion(promo *Promotion) error {
	if promo.ValidFrom.IsZero() {
		promo.ValidFrom = time.Now()
	}
	return s.repo.CreatePromotion(promo)
}

func (s *service) ValidatePromotion(code string, cartTotal float64) (*Promotion, error) {
	// Simple validation logic
	return s.repo.GetPromotionByCode(code)
}

func (s *service) GetAllPromotions() ([]Promotion, error) {
	return s.repo.ListPromotions()
}
