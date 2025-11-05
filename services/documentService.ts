
import { Publication, PublicationStatus, PlagiarismReport } from '../types';
import { publications } from './mockData';
import { getAIFeedbackForPublication } from './geminiService';

// SIMULATING a document and LLM microservice

export const documentService = {
  getPublicationsForUser: async (userId: string): Promise<Publication[]> => {
    console.log(`Fetching publications for user ${userId}`);
    await new Promise(res => setTimeout(res, 800));
    return publications.filter(p => p.authorId === userId);
  },

  getAllPublications: async (): Promise<Publication[]> => {
    console.log('Fetching all publications (Admin)');
    await new Promise(res => setTimeout(res, 800));
    return publications;
  },

  getPublicationById: async (id: string): Promise<Publication | undefined> => {
    console.log(`Fetching publication ${id}`);
    await new Promise(res => setTimeout(res, 500));
    return publications.find(p => p.id === id);
  },

  submitPublication: async (id: string): Promise<Publication> => {
    console.log(`Submitting publication ${id}`);
    await new Promise(res => setTimeout(res, 1000));
    const pub = publications.find(p => p.id === id);
    if (!pub) throw new Error("Publication not found");

    pub.status = PublicationStatus.SUBMITTED;
    
    // Trigger AI feedback generation
    pub.aiFeedback = await getAIFeedbackForPublication(pub.title, pub.keywords);

    return { ...pub };
  },
  
  runSemanticPlagiarismCheck: async (id: string): Promise<PlagiarismReport> => {
    console.log(`Running plagiarism check for ${id}`);
    await new Promise(res => setTimeout(res, 2500)); // Simulate long-running task
    const pub = publications.find(p => p.id === id);
    if (!pub) throw new Error("Publication not found");

    const report: PlagiarismReport = {
        lexicalScore: Math.floor(Math.random() * 15) + 1, // 1-15%
        semanticScore: Math.floor(Math.random() * 25) + 5, // 5-30%
        checkedDate: new Date().toISOString(),
    };
    pub.plagiarismReport = report;
    return report;
  },

  uploadNewVersion: async (id:string, changeSummary: string): Promise<Publication> => {
    console.log(`Uploading new version for ${id}`);
    await new Promise(res => setTimeout(res, 1200));
    const pub = publications.find(p => p.id === id);
    if (!pub) throw new Error("Publication not found");

    const newVersionNumber = pub.versions.length + 1;
    pub.versions.push({
        versionNumber: newVersionNumber,
        date: new Date().toISOString(),
        changeSummary: changeSummary,
        fileUrl: '#'
    });
    pub.status = PublicationStatus.UNDER_REVIEW;
    
    // As a new version is uploaded, maybe re-run checks
    pub.plagiarismReport = null;
    pub.aiFeedback = [];
    
    return {...pub};
  }
};
