
import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Role } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { AdminReportChart } from '../components/dashboard/AdminReportChart';
import { adminService } from '../services/adminService';
import { Spinner } from '../components/common/Spinner';

const AdminDashboard = () => {
    const [metrics, setMetrics] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMetrics = async () => {
            setLoading(true);
            try {
                const data = await adminService.getDashboardMetrics();
                setMetrics(data);
            } catch (error) {
                console.error("Failed to fetch admin metrics", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMetrics();
    }, []);

    if (loading) return <Spinner />;
    if (!metrics) return <p>Could not load admin data.</p>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-1">
                <CardHeader><CardTitle>Total Publications</CardTitle></CardHeader>
                <CardContent><p className="text-4xl font-bold">{metrics.totalPublications}</p></CardContent>
            </Card>
            <Card className="md:col-span-1">
                <CardHeader><CardTitle>Active Mentors</CardTitle></CardHeader>
                <CardContent><p className="text-4xl font-bold">{metrics.totalMentors}</p></CardContent>
            </Card>
            <Card className="md:col-span-1">
                <CardHeader><CardTitle>Avg. Time to Publication</CardTitle></CardHeader>
                <CardContent><p className="text-4xl font-bold">{metrics.avgTimeToPublication} <span className="text-lg">days</span></p></CardContent>
            </Card>
             <Card className="md:col-span-3">
                <CardHeader><CardTitle>Mentor Workload</CardTitle></CardHeader>
                <CardContent>
                    <AdminReportChart data={metrics.mentorWorkload} />
                </CardContent>
            </Card>
        </div>
    );
};

const StudentDashboard = () => {
    const { user } = useAuth();
    return (
        <Card>
            <CardHeader><CardTitle>Welcome, {user?.name}!</CardTitle></CardHeader>
            <CardContent>
                <p>This is your personal dashboard. Here you'll find quick links and notifications about your publications.</p>
                <p className="mt-4">Use the sidebar to navigate to your publications, find a mentor, or explore courses.</p>
            </CardContent>
        </Card>
    );
};

const MentorDashboard = () => {
    const { user } = useAuth();
    return (
        <Card>
            <CardHeader><CardTitle>Welcome, {user?.name}!</CardTitle></CardHeader>
            <CardContent>
                <p>Here you can see an overview of your mentorship activities.</p>
                <p className="mt-4">Navigate to the Mentorship section to view your assigned publications and provide feedback.</p>
            </CardContent>
        </Card>
    );
};


export const Dashboard = () => {
  const { user } = useAuth();

  const renderDashboard = () => {
    switch(user?.role) {
        case Role.ADMIN: return <AdminDashboard />;
        case Role.STUDENT: return <StudentDashboard />;
        case Role.MENTOR: return <MentorDashboard />;
        default: return <p>No dashboard available for this role.</p>;
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      {renderDashboard()}
    </div>
  );
};
