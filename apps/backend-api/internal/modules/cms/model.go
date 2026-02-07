package cms

import (
	"time"
)

type Banner struct {
	ID           uint       `json:"id" gorm:"primaryKey"`
	Title        string     `json:"title"`
	ImageURL     string     `json:"image_url"`
	LinkURL      string     `json:"link_url"`
	DisplayOrder int        `json:"display_order"`
	IsActive     bool       `json:"is_active" gorm:"default:true"`
	ValidFrom    time.Time  `json:"valid_from"`
	ValidUntil   *time.Time `json:"valid_until"`
	CreatedAt    time.Time  `json:"created_at"`
	UpdatedAt    time.Time  `json:"updated_at"`
}

func (Banner) TableName() string {
	return "banners"
}

type Promotion struct {
	ID                uint       `json:"id" gorm:"primaryKey"`
	Code              string     `json:"code"`
	Description       string     `json:"description"`
	DiscountType      string     `json:"discount_type"` // PERCENT, FIXED_AMOUNT
	DiscountValue     float64    `json:"discount_value"`
	MinSpend          float64    `json:"min_spend"`
	MaxDiscountAmount *float64   `json:"max_discount_amount"`
	MaxUsageLimit     *int       `json:"max_usage_limit"`
	UsageCount        int        `json:"usage_count"`
	ValidFrom         time.Time  `json:"valid_from"`
	ValidUntil        *time.Time `json:"valid_until"`
	IsActive          bool       `json:"is_active" gorm:"default:true"`
	CreatedAt         time.Time  `json:"created_at"`
	UpdatedAt         time.Time  `json:"updated_at"`
}

func (Promotion) TableName() string {
	return "promotions"
}
