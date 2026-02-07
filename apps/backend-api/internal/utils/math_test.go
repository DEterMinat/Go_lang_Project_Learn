package utils

import "testing"

func TestAdd(t *testing.T) {
	result := Add(2, 3)
	expected := 5

	if result != expected {
		t.Errorf("Add(2, 3) FAILED. Expected %d, got %d", expected, result)
	} else {
		t.Logf("Add(2, 3) PASSED.")
	}
}
