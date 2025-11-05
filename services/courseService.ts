
import { Course } from '../types';
import { courses } from './mockData';

// SIMULATING course data service

export const courseService = {
  getAllCourses: async (): Promise<Course[]> => {
    console.log("Fetching all courses");
    await new Promise(res => setTimeout(res, 600));
    return courses;
  }
};
