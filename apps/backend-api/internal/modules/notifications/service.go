package notifications

import "time"

type ServiceInterface interface {
	SendNotification(userID uint, title, message, notifType string) error
	GetUserNotifications(userID uint) ([]Notification, error)
	ReadNotification(id uint) error
	ReadAll(userID uint) error
}

type service struct {
	repo Repository
}

func NewService(repo Repository) ServiceInterface {
	return &service{repo: repo}
}

func (s *service) SendNotification(userID uint, title, message, notifType string) error {
	notif := &Notification{
		UserID:    userID,
		Title:     title,
		Message:   message,
		Type:      notifType,
		CreatedAt: time.Now(),
	}
	return s.repo.Create(notif)
}

func (s *service) GetUserNotifications(userID uint) ([]Notification, error) {
	return s.repo.GetByUser(userID)
}

func (s *service) ReadNotification(id uint) error {
	return s.repo.MarkAsRead(id)
}

func (s *service) ReadAll(userID uint) error {
	return s.repo.MarkAllAsRead(userID)
}
