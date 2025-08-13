import { projectId, publicAnonKey } from './supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-e4b4d3e9`;

class PortfolioService {
  private async makeRequest(endpoint: string, options: RequestInit = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
          ...options.headers,
        },
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`Portfolio API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Track page visits
  async trackPageVisit(page: string) {
    try {
      await this.makeRequest('/analytics/visit', {
        method: 'POST',
        body: JSON.stringify({
          page,
          userAgent: navigator.userAgent,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      // Silent fail for analytics to not interrupt user experience
      console.warn('Failed to track page visit:', error);
    }
  }

  // Submit contact form
  async submitContactForm(formData: {
    name: string;
    email: string;
    message: string;
    heroName?: string;
    mission?: string;
  }) {
    return await this.makeRequest('/contact/submit', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
  }

  // Track resume downloads
  async trackResumeDownload() {
    try {
      await this.makeRequest('/resume/download', {
        method: 'POST',
        body: JSON.stringify({
          userAgent: navigator.userAgent,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.warn('Failed to track resume download:', error);
    }
  }

  // Track skill interactions
  async trackSkillInteraction(skillName: string, action: 'view' | 'hover' | 'click') {
    try {
      await this.makeRequest('/skills/interact', {
        method: 'POST',
        body: JSON.stringify({
          skillName,
          action,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.warn('Failed to track skill interaction:', error);
    }
  }

  // Get analytics data (for potential admin dashboard)
  async getAnalytics() {
    return await this.makeRequest('/analytics/dashboard');
  }

  // Health check
  async healthCheck() {
    return await this.makeRequest('/health');
  }
}

export const portfolioService = new PortfolioService();