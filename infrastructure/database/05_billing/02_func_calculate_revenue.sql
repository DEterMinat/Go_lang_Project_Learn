-- Function to calculate monthly revenue
CREATE OR REPLACE FUNCTION get_monthly_revenue(year_input INT, month_input INT)
RETURNS DECIMAL(10, 2) AS $$
DECLARE
    total_revenue DECIMAL(10, 2);
BEGIN
    SELECT COALESCE(SUM(amount), 0)
    INTO total_revenue
    FROM transactions
    WHERE status = 'PAID'
    AND EXTRACT(YEAR FROM transaction_date) = year_input
    AND EXTRACT(MONTH FROM transaction_date) = month_input;
    
    RETURN total_revenue;
END;
$$ LANGUAGE plpgsql;
