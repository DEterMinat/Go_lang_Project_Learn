import { DynamicTool } from "@langchain/core/tools";

/**
 * Tool to checking doctor schedules from the Go Backend.
 */
export const checkScheduleTool = new DynamicTool({
  name: "check_doctor_schedule",
  description: "Use this to check if a doctor is available on a specific date. Input should be the doctor's name or date (e.g., 'Dr. Somchai' or 'tomorrow').",
  func: async (input) => {
    try {
      console.log(`[AI Tool] Checking schedule for: ${input}`);
      
      // In production, this would call the real Go Backend
      // const res = await fetch(`http://localhost:8080/api/schedules?query=${encodeURIComponent(input)}`);
      // const data = await res.json();
      
      // Mock Data for Demo
      const mockData = {
        doctor: "Dr. Somchai",
        date: "2024-05-25",
        status: "Available",
        slots: ["10:00", "14:00", "16:30"]
      };
      
      return JSON.stringify(mockData);
    } catch {
      return "Error connecting to the clinic database.";
    }
  },
});
