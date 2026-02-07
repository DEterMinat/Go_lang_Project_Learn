-- Formal Tax Invoices
CREATE TABLE IF NOT EXISTS invoices (
    id BIGSERIAL PRIMARY KEY,
    invoice_number VARCHAR(50) UNIQUE NOT NULL, -- e.g. INV-2024-00001
    transaction_id BIGINT REFERENCES transactions(id),
    user_id BIGINT NOT NULL REFERENCES users(id),
    
    -- Snapshot of customer details at time of invoice (Tax Requirement)
    customer_name VARCHAR(255) NOT NULL,
    customer_address TEXT,
    customer_tax_id VARCHAR(50),
    
    subtotal_amount DECIMAL(10, 2) NOT NULL,
    tax_amount DECIMAL(10, 2) NOT NULL, -- VAT 7%
    discount_amount DECIMAL(10, 2) DEFAULT 0,
    total_amount DECIMAL(10, 2) NOT NULL,
    
    status VARCHAR(20) DEFAULT 'ISSUED' CHECK (status IN ('DRAFT', 'ISSUED', 'VOID', 'PAID')),
    issued_date TIMESTAMPTZ DEFAULT NOW(),
    due_date TIMESTAMPTZ,
    
    pdf_url TEXT, -- Link to generated PDF
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_invoices_number ON invoices(invoice_number);
