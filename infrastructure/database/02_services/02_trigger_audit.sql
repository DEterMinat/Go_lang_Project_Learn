-- Apply the shared update_timestamp function
DROP TRIGGER IF EXISTS trg_services_updated_at ON services;

CREATE TRIGGER trg_services_updated_at
BEFORE UPDATE ON services
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
