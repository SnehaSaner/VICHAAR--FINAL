
// SIMULATING admin-specific data fetching service
import { publications, mentors } from './mockData';

export const adminService = {
  getDashboardMetrics: async (): Promise<any> => {
    console.log("Fetching admin dashboard metrics");
    await new Promise(res => setTimeout(res, 1000));

    const statusCounts = publications.reduce((acc, pub) => {
        acc[pub.status] = (acc[pub.status] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const mentorWorkload = mentors.map(mentor => ({
        name: mentor.name,
        workload: publications.filter(p => p.mentorId === mentor.id).length,
    }));

    return {
        totalPublications: publications.length,
        totalMentors: mentors.length,
        statusCounts,
        mentorWorkload,
        // Mocked data for "average time"
        avgTimeToPublication: 125, // days
    };
  }
};
