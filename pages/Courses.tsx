
import React, { useState, useEffect } from 'react';
import { Course } from '../types';
import { courseService } from '../services/courseService';
import { Spinner } from '../components/common/Spinner';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';

export const Courses = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        courseService.getAllCourses()
            .then(setCourses)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Spinner />;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Course Catalog</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map(course => (
                    <Card key={course.id}>
                        <CardHeader>
                            <CardTitle>{course.title}</CardTitle>
                            <p className="text-sm text-gray-400 mt-1">Instructor: {course.instructor}</p>
                        </CardHeader>
                        <CardContent>
                            <p>{course.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};
