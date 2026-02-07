package medical

import "time"

type Service interface {
	CreateRecord(req CreateRecordRequest) (*MedicalRecord, error)
	GetRecords(page, limit int) ([]MedicalRecord, int64, error)
	GetRecordByID(id uint) (*MedicalRecord, error)
	GetPatientHistory(patientID uint) ([]MedicalRecord, error)
}

type service struct {
	repo Repository
}

func NewService(repo Repository) Service {
	return &service{repo: repo}
}

func (s *service) CreateRecord(req CreateRecordRequest) (*MedicalRecord, error) {
	var prescriptions []Prescription
	for _, p := range req.Prescriptions {
		prescriptions = append(prescriptions, Prescription{
			MedicineName: p.MedicineName,
			Dosage:       p.Dosage,
			Instructions: p.Instructions,
			Quantity:     p.Quantity,
		})
	}

	record := &MedicalRecord{
		UserID:         req.UserID,
		DoctorID:       req.DoctorID,
		CheckInDate:    time.Now(),
		Diagnosis:      req.Diagnosis,
		TreatmentNotes: req.TreatmentNotes,
		Symptoms:       req.Symptoms,
		Prescriptions:  prescriptions,
	}

	if err := s.repo.Create(record); err != nil {
		return nil, err
	}

	return record, nil
}

func (s *service) GetRecords(page, limit int) ([]MedicalRecord, int64, error) {
	return s.repo.FindAll(page, limit)
}

func (s *service) GetRecordByID(id uint) (*MedicalRecord, error) {
	return s.repo.FindOne(id)
}

func (s *service) GetPatientHistory(patientID uint) ([]MedicalRecord, error) {
	return s.repo.FindByPatient(patientID)
}
