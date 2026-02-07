package crm

import (
	"errors"
	"time"

	"gorm.io/gorm"
)

type ServiceInterface interface {
	GetLoyalty(userID uint) (*UserLoyalty, error)
	AddPoints(userID uint, amount int, refID, desc string) error
	RedeemPoints(userID uint, amount int, refID, desc string) error
	GetAllTiers() ([]MembershipTier, error)
}

type service struct {
	repo Repository
}

func NewService(repo Repository) ServiceInterface {
	return &service{repo: repo}
}

func (s *service) GetLoyalty(userID uint) (*UserLoyalty, error) {
	profile, err := s.repo.GetLoyaltyProfile(userID)
	if errors.Is(err, gorm.ErrRecordNotFound) {
		// Create default profile if not exists
		newProfile := &UserLoyalty{
			UserID:         userID,
			CurrentPoints:  0,
			LifetimePoints: 0,
			LastUpdated:    time.Now(),
		}
		if err := s.repo.CreateLoyaltyProfile(newProfile); err != nil {
			return nil, err
		}
		return newProfile, nil
	}
	return profile, err
}

func (s *service) AddPoints(userID uint, amount int, refID, desc string) error {
	profile, err := s.GetLoyalty(userID)
	if err != nil {
		return err
	}

	// Create transaction
	tx := &PointTransaction{
		UserID:          userID,
		Amount:          amount,
		TransactionType: "EARN",
		ReferenceID:     refID,
		Description:     desc,
		CreatedAt:       time.Now(),
	}
	if err := s.repo.CreatePointTransaction(tx); err != nil {
		return err
	}

	// Update profile
	profile.CurrentPoints += amount
	profile.LifetimePoints += amount
	profile.LastUpdated = time.Now()

	// Check for tier upgrade logic here (omitted for brevity)

	return s.repo.UpdateLoyaltyProfile(profile)
}

func (s *service) RedeemPoints(userID uint, amount int, refID, desc string) error {
	profile, err := s.GetLoyalty(userID)
	if err != nil {
		return err
	}

	if profile.CurrentPoints < amount {
		return errors.New("insufficient points")
	}

	// Create transaction
	tx := &PointTransaction{
		UserID:          userID,
		Amount:          -amount,
		TransactionType: "REDEEM",
		ReferenceID:     refID,
		Description:     desc,
		CreatedAt:       time.Now(),
	}
	if err := s.repo.CreatePointTransaction(tx); err != nil {
		return err
	}

	// Update profile
	profile.CurrentPoints -= amount
	profile.LastUpdated = time.Now()

	return s.repo.UpdateLoyaltyProfile(profile)
}

func (s *service) GetAllTiers() ([]MembershipTier, error) {
	return s.repo.ListTiers()
}
