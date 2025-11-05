import { Publication, Mentor, MentorMatch, Message, Annotation, PublicationStatus } from '../types';
import { mentors, publications } from './mockData';

// SIMULATING mentorship & collaboration service

export const mentorshipService = {
  findBestMentors: async (keywords: string[]): Promise<MentorMatch[]> => {
    console.log(`Finding mentors for keywords: ${keywords.join(', ')}`);
    await new Promise(res => setTimeout(res, 1200));

    const matches: MentorMatch[] = mentors
        .filter(mentor => mentor.availability === 'Available')
        .map(mentor => {
            const matchingTags = mentor.expertiseTags.filter(tag => keywords.includes(tag));
            const confidenceScore = Math.round((matchingTags.length / keywords.length) * 100);
            return { mentor, confidenceScore };
        })
        .filter(match => match.confidenceScore > 0)
        .sort((a, b) => b.confidenceScore - a.confidenceScore);

    return matches;
  },
  
  requestMentor: async (publicationId: string, mentorId: string): Promise<Publication> => {
    console.log(`Assigning mentor ${mentorId} to publication ${publicationId}`);
    await new Promise(res => setTimeout(res, 1000));
    
    const pub = publications.find(p => p.id === publicationId);
    const mentor = mentors.find(m => m.id === mentorId);

    if (!pub || !mentor) throw new Error("Publication or Mentor not found");

    pub.mentorId = mentorId;
    pub.mentorName = mentor.name;
    pub.status = PublicationStatus.UNDER_REVIEW;
    
    return {...pub};
  },

  getAssignedPublications: async (mentorId: string): Promise<Publication[]> => {
    console.log(`Fetching publications for mentor ${mentorId}`);
    await new Promise(res => setTimeout(res, 800));
    return publications.filter(p => p.mentorId === mentorId);
  },

  getMessages: async (publicationId: string): Promise<Message[]> => {
    // Polling this simulates real-time chat
    await new Promise(res => setTimeout(res, 200));
    const pub = publications.find(p => p.id === publicationId);
    return pub ? pub.messages : [];
  },

  sendMessage: async (publicationId: string, senderId: string, senderName: string, content: string): Promise<Message> => {
    console.log(`Sending message from ${senderName} for pub ${publicationId}`);
    await new Promise(res => setTimeout(res, 400));
    const pub = publications.find(p => p.id === publicationId);
    if (!pub) throw new Error("Publication not found");

    const newMessage: Message = {
        id: `msg${Date.now()}`,
        senderId,
        senderName,
        content,
        timestamp: new Date().toISOString()
    };
    pub.messages.push(newMessage);
    return newMessage;
  },

  getAnnotations: async (publicationId: string): Promise<Annotation[]> => {
    await new Promise(res => setTimeout(res, 200));
    const pub = publications.find(p => p.id === publicationId);
    return pub ? pub.annotations : [];
  },
  
  // FIX: Changed return type to Promise<Publication> and the return value to the full, updated publication object.
  // This resolves a type error in the consuming component which expected an object with a 'status' property.
  addAnnotation: async (publicationId: string, authorId: string, authorName: string, content: string, section: string): Promise<Publication> => {
    console.log(`Adding annotation from ${authorName} for pub ${publicationId}`);
    await new Promise(res => setTimeout(res, 600));
    const pub = publications.find(p => p.id === publicationId);
    if (!pub) throw new Error("Publication not found");

    const newAnnotation: Annotation = {
        id: `anno${Date.now()}`,
        authorId,
        authorName,
        content,
        section,
        timestamp: new Date().toISOString()
    };
    pub.annotations.push(newAnnotation);
    pub.status = PublicationStatus.FEEDBACK_PROVIDED;
    return {...pub};
  }
};