-- Membership Tiers
CREATE TABLE IF NOT EXISTS membership_tiers (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE, -- Silver, Gold, Platinum
    min_spend_required DECIMAL(10, 2) NOT NULL DEFAULT 0,
    discount_percent DECIMAL(5, 2) DEFAULT 0, -- e.g. 5.00 for 5%
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- User Loyalty Points
CREATE TABLE IF NOT EXISTS user_loyalty (
    user_id BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    current_tier_id BIGINT REFERENCES membership_tiers(id),
    current_points INT DEFAULT 0,
    lifetime_points INT DEFAULT 0,
    last_updated TIMESTAMPTZ DEFAULT NOW()
);

-- Point Ledger
CREATE TABLE IF NOT EXISTS point_transactions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    amount INT NOT NULL, -- Positive for earn, Negative for redeem
    transaction_type VARCHAR(20) NOT NULL CHECK (transaction_type IN ('EARN', 'REDEEM', 'EXPIRE', 'ADJUST')),
    reference_id VARCHAR(100), -- Order ID or Booking ID
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
