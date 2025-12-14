import { LeadData } from '../types';

// In-memory storage for the demo. In production, this would be a database call.
class LeadService {
  private leads: LeadData[] = [
    {
      id: 'mock_1',
      name: 'Sarah Jenkins',
      email: 'sarah.j@example.com',
      interest: 'Gorilla Trekking Uganda',
      budget: '$5000',
      status: 'captured',
      source: 'AI_CHAT',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2) // 2 hours ago
    }
  ];

  addLead(lead: Omit<LeadData, 'id' | 'timestamp' | 'status' | 'source'>) {
    const newLead: LeadData = {
      ...lead,
      id: `lead_${Date.now()}`,
      timestamp: new Date(),
      status: 'captured',
      source: 'AI_CHAT'
    };
    
    this.leads = [newLead, ...this.leads];
    
    // Simulate API call logging
    console.log('[LeadService] Lead captured and stored:', newLead);
    
    return newLead;
  }

  getLeads(): LeadData[] {
    return this.leads;
  }

  getStats() {
    return {
      total: this.leads.length,
      today: this.leads.filter(l => l.timestamp.toDateString() === new Date().toDateString()).length
    };
  }
}

export const leadService = new LeadService();