// Mock API for email extraction (simulates backend behavior)
import { EmailExtractionService } from '@/services/emailExtraction';

export const mockEmailExtractionAPI = async (company: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

  try {
    // Use the actual extraction method with API key management
    const result = await EmailExtractionService.extractEmailsForCompany(company);
    
    return {
      success: result.success,
      emails: result.emails,
      error: result.error,
    };
  } catch (error) {
    return {
      success: false,
      emails: [],
      error: 'Failed to extract emails',
    };
  }
};