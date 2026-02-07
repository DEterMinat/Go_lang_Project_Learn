package inventory

type CreateCategoryRequest struct {
	Name        string `json:"name" validate:"required,min=2"`
	Description string `json:"description"`
	ParentID    *uint  `json:"parent_id"`
}

type CreateProductRequest struct {
	Name          string  `json:"name" validate:"required,min=2"`
	SKU           string  `json:"sku" validate:"required,min=3"`
	Description   string  `json:"description"`
	Price         float64 `json:"price" validate:"required,min=0"`
	StockQuantity int     `json:"stock_quantity" validate:"min=0"`
	CategoryID    *uint   `json:"category_id"`
	ImageURL      string  `json:"image_url"`
}

type UpdateProductRequest struct {
	Name          string   `json:"name"`
	Description   string   `json:"description"`
	Price         *float64 `json:"price"`
	StockQuantity *int     `json:"stock_quantity"`
	CategoryID    *uint    `json:"category_id"`
	ImageURL      string   `json:"image_url"`
	IsActive      *bool    `json:"is_active"`
}
