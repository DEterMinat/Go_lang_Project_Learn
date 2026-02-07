CREATE TABLE IF NOT EXISTS resources (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('ROOM', 'MACHINE', 'CHAIR')),
    status VARCHAR(20) DEFAULT 'AVAILABLE' CHECK (status IN ('AVAILABLE', 'OCCUPIED', 'MAINTENANCE')),
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Resource allocation for appointments
CREATE TABLE IF NOT EXISTS appointment_resources (
    appointment_id BIGINT REFERENCES appointments(id) ON DELETE CASCADE,
    resource_id BIGINT REFERENCES resources(id),
    PRIMARY KEY (appointment_id, resource_id)
);
