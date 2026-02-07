package settings

type ServiceInterface interface {
	GetSettings() (map[string]string, error)
	GetSettingValue(key string) (string, error)
	UpdateSetting(key, value string, userID uint) error
}

type service struct {
	repo Repository
}

func NewService(repo Repository) ServiceInterface {
	return &service{repo: repo}
}

func (s *service) GetSettings() (map[string]string, error) {
	list, err := s.repo.GetAll()
	if err != nil {
		return nil, err
	}

	result := make(map[string]string)
	for _, setting := range list {
		result[setting.KeyName] = setting.Value
	}
	return result, nil
}

func (s *service) GetSettingValue(key string) (string, error) {
	setting, err := s.repo.GetByKey(key)
	if err != nil {
		return "", err
	}
	return setting.Value, nil
}

func (s *service) UpdateSetting(key, value string, userID uint) error {
	setting := &SystemSetting{
		KeyName:   key,
		Value:     value,
		UpdatedBy: &userID,
	}
	return s.repo.Update(setting)
}
