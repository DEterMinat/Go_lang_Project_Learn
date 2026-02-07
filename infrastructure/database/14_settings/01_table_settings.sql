CREATE TABLE IF NOT EXISTS system_settings (
    id BIGSERIAL PRIMARY KEY,
    key_name VARCHAR(100) UNIQUE NOT NULL, -- e.g. 'clinic_tax_rate', 'maintenance_mode'
    value TEXT NOT NULL,
    description TEXT,
    updated_by BIGINT REFERENCES users(id),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed initial settings
INSERT INTO system_settings (key_name, value, description) VALUES
('clinic_name', 'LuxeAura Clinic', 'Display name of the clinic'),
('tax_rate', '7', 'VAT Percentage'),
('currency', 'THB', 'Default Currency'),
('maintenance_mode', 'false', 'System wide maintenance flag')
ON CONFLICT (key_name) DO NOTHING;
