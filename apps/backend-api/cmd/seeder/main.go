package main

import (
	"log"
	"time"

	"my-go-fiber-project/internal/core"
	"my-go-fiber-project/internal/modules/medical"
	"my-go-fiber-project/internal/modules/user"

	"gorm.io/gorm"
)

func main() {
	cfg := core.LoadConfig()
	if err := core.ConnectDB(cfg); err != nil {
		log.Fatalf("Failed to connect to DB: %v", err)
	}

	db := core.DB

	// Migrations
	log.Println("Running Migrations...")
	db.AutoMigrate(&user.User{}, &medical.MedicalRecord{}, &medical.Prescription{})

	// Seed Users (Patients & Doctors)
	log.Println("Seeding Users...")
	doctor := user.User{Name: "Dr. Amara S.", Email: "dr.amara@luxeaura.com"}
	patient1 := user.User{Name: "Khun Tanaka", Email: "tanaka@example.com"}
	patient2 := user.User{Name: "Priya V.", Email: "priya@example.com"}

	// Use FirstOrCreate to avoid duplicates
	db.Where(user.User{Email: doctor.Email}).FirstOrCreate(&doctor)
	db.Where(user.User{Email: patient1.Email}).FirstOrCreate(&patient1)
	db.Where(user.User{Email: patient2.Email}).FirstOrCreate(&patient2)

	// Seed Medical Records
	log.Println("Seeding Medical Records...")

	// Record 1 for Tanaka
	record1 := medical.MedicalRecord{
		UserID:         patient1.ID,
		DoctorID:       &doctor.ID,
		CheckInDate:    time.Now().AddDate(0, 0, -5), // 5 days ago
		Diagnosis:      "Mild Skin Dehydration",
		TreatmentNotes: "Administered HydraFacial Elite. Skin response was positive. Recommended daily moisturizing.",
		Symptoms:       "Dry skin, slight redness",
		Prescriptions: []medical.Prescription{
			{MedicineName: "LuxeAura Hydrating Serum", Dosage: "5ml", Instructions: "Apply twice daily", Quantity: 1},
			{MedicineName: "Vitamin C Booster", Dosage: "1 tablet", Instructions: "Take with breakfast", Quantity: 30},
		},
	}

	// Record 2 for Tanaka (Old)
	record2 := medical.MedicalRecord{
		UserID:         patient1.ID,
		DoctorID:       &doctor.ID,
		CheckInDate:    time.Now().AddDate(0, -2, 0), // 2 months ago
		Diagnosis:      "Routine Checkup",
		TreatmentNotes: "Skin analysis shows improved elasticity. Continue current regimen.",
		Symptoms:       "None",
	}

	createRecord(db, &record1)
	createRecord(db, &record2)

	log.Println("Seeding Completed Successfully! ✨")
}

func createRecord(db *gorm.DB, record *medical.MedicalRecord) {
	// Simple check to see if record exists logic could be complex, assuming we just add new ones for demo
	// But let's check duplicates by CheckInDate roughly
	var count int64
	db.Model(&medical.MedicalRecord{}).Where("user_id = ? AND error_check_in_date = ?", record.UserID, record.CheckInDate).Count(&count)
	// Actually, just create implies simple seeding. To avoid duplicates on re-run, strict checks needed.
	// For now, let's just create.
	if err := db.Create(record).Error; err != nil {
		log.Printf("Error creating record: %v", err)
	}
}
