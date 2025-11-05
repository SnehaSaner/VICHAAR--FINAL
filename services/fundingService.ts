
import { GrantProposal, GrantStatus } from '../types';
import { grantProposals } from './mockData';

// SIMULATING funding/grant service

export const fundingService = {
  getProposalsForUser: async (studentId: string): Promise<GrantProposal[]> => {
    console.log(`Fetching grant proposals for user ${studentId}`);
    await new Promise(res => setTimeout(res, 700));
    return grantProposals.filter(p => p.studentId === studentId);
  },
  
  getAllProposals: async (): Promise<GrantProposal[]> => {
    console.log("Fetching all grant proposals (Admin)");
    await new Promise(res => setTimeout(res, 700));
    return grantProposals;
  },

  createProposal: async (proposalData: Omit<GrantProposal, 'id' | 'status'>): Promise<GrantProposal> => {
    console.log("Creating new grant proposal");
    await new Promise(res => setTimeout(res, 1000));
    const newProposal: GrantProposal = {
        ...proposalData,
        id: `grant${Date.now()}`,
        status: GrantStatus.SUBMITTED,
    };
    grantProposals.push(newProposal);
    return newProposal;
  }
};
