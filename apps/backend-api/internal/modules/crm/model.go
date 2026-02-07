package crm

import (
	"time"
)

type MembershipTier struct {
	ID               uint      `json:"id" gorm:"primaryKey"`
	Name             string    `json:"name"`
	MinSpendRequired float64   `json:"min_spend_required"`
	DiscountPercent  float64   `json:"discount_percent"`
	CreatedAt        time.Time `json:"created_at"`
	UpdatedAt        time.Time `json:"updated_at"`
}

func (MembershipTier) TableName() string {
	return "membership_tiers"
}

type UserLoyalty struct {
	UserID         uint      `json:"user_id" gorm:"primaryKey"`
	CurrentTierID  *uint     `json:"current_tier_id"`
	CurrentPoints  int       `json:"current_points"`
	LifetimePoints int       `json:"lifetime_points"`
	LastUpdated    time.Time `json:"last_updated"`
}

func (UserLoyalty) TableName() string {
	return "user_loyalty"
}

type PointTransaction struct {
	ID              uint      `json:"id" gorm:"primaryKey"`
	UserID          uint      `json:"user_id"`
	Amount          int       `json:"amount"`           // Positive for earn, Negative for redeem
	TransactionType string    `json:"transaction_type"` // EARN, REDEEM, EXPIRE, ADJUST
	ReferenceID     string    `json:"reference_id"`
	Description     string    `json:"description"`
	CreatedAt       time.Time `json:"created_at"`
}

func (PointTransaction) TableName() string {
	return "point_transactions"
}
