-- Detailed Patient Records (EMR)
CREATE TABLE IF NOT EXISTS patient_records (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    doctor_id BIGINT REFERENCES users(id),
    check_in_date TIMESTAMPTZ DEFAULT NOW(),
    diagnosis TEXT,
    treatment_notes TEXT,
    symptoms TEXT,
    follow_up_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Prescriptions linked to a record
CREATE TABLE IF NOT EXISTS prescriptions (
    id BIGSERIAL PRIMARY KEY,
    record_id BIGINT NOT NULL REFERENCES patient_records(id) ON DELETE CASCADE,
    medicine_name VARCHAR(255) NOT NULL,
    dosage VARCHAR(100) NOT NULL, -- e.g. "500mg"
    instructions TEXT NOT NULL,   -- e.g. "Take twice a day after meals"
    quantity INT NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
