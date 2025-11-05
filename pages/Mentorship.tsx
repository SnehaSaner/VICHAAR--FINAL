
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Role, MentorMatch, Publication } from '../types';
import { mentorshipService } from '../services/mentorshipService';
import { documentService } from '../services/documentService';
import { Spinner } from '../components/common/Spinner';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Button } from '../components/common/Button';

const StudentMentorshipView = () => {
    const [publications, setPublications] = useState<Publication[]>([]);
    const [selectedPub, setSelectedPub] = useState<Publication | null>(null);
    const [matches, setMatches] = useState<MentorMatch[]>([]);
    const [loading, setLoading] = useState(false);
    const [assigning, setAssigning] = useState<string | null>(null);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            documentService.getPublicationsForUser(user.id)
                .then(pubs => setPublications(pubs.filter(p => p.status === 'Submitted for Review' && !p.mentorId)));
        }
    }, [user]);

    const handleFindMentors = async () => {
        if (!selectedPub) return;
        setLoading(true);
        setMatches([]);
        try {
            const results = await mentorshipService.findBestMentors(selectedPub.keywords);
            setMatches(results);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleRequestMentor = async (mentorId: string) => {
        if (!selectedPub) return;
        setAssigning(mentorId);
        try {
            await mentorshipService.requestMentor(selectedPub.id, mentorId);
            // Refresh publications list
            if (user) {
                 documentService.getPublicationsForUser(user.id)
                .then(pubs => setPublications(pubs.filter(p => p.status === 'Submitted for Review' && !p.mentorId)));
            }
            setSelectedPub(null);
            setMatches([]);
        } catch(e) {
            console.error(e);
        } finally {
            setAssigning(null);
        }
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader><CardTitle>Find a Mentor</CardTitle></CardHeader>
                <CardContent>
                    <p className="mb-4">Select one of your submitted publications to find a suitable mentor based on keywords.</p>
                    <div className="flex gap-4 items-center">
                        <select
                            onChange={(e) => setSelectedPub(publications.find(p => p.id === e.target.value) || null)}
                            className="flex-1 bg-gray-700 p-2 rounded-md"
                            value={selectedPub?.id || ''}
                        >
                            <option value="">-- Select a Publication --</option>
                            {publications.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                        </select>
                        <Button onClick={handleFindMentors} disabled={!selectedPub || loading}>Find Mentors</Button>
                    </div>
                </CardContent>
            </Card>

            {loading && <Spinner />}

            {matches.length > 0 && (
                <Card>
                    <CardHeader><CardTitle>Recommended Mentors for "{selectedPub?.title}"</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        {matches.map(({ mentor, confidenceScore }) => (
                            <div key={mentor.id} className="flex items-center justify-between p-4 bg-gray-800 rounded-md">
                                <div className="flex items-center gap-4">
                                    <img src={mentor.avatarUrl} alt={mentor.name} className="w-12 h-12 rounded-full"/>
                                    <div>
                                        <p className="font-bold text-lg">{mentor.name}</p>
                                        <p className="text-sm text-gray-400">Expertise: {mentor.expertiseTags.join(', ')}</p>
                                    </div>
                                </div>
                                <div className="text-center">
                                    <p className="font-bold text-2xl text-cyan-400">{confidenceScore}%</p>
                                    <p className="text-sm text-gray-400">Match</p>
                                </div>
                                <Button onClick={() => handleRequestMentor(mentor.id)} isLoading={assigning === mentor.id} disabled={!!assigning}>Request</Button>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

const MentorMentorshipView = ({ setPage }: { setPage: (page: string, context?: any) => void }) => {
    const [publications, setPublications] = useState<Publication[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            mentorshipService.getAssignedPublications(user.id)
                .then(setPublications)
                .finally(() => setLoading(false));
        }
    }, [user]);

    if (loading) return <Spinner />;

    return (
        <Card>
            <CardHeader><CardTitle>Your Assigned Publications</CardTitle></CardHeader>
            <CardContent>
                {publications.length > 0 ? (
                    <ul className="space-y-3">
                        {publications.map(pub => (
                            <li key={pub.id} className="flex justify-between items-center p-3 bg-gray-800 rounded-md">
                                <div>
                                    <p className="font-bold">{pub.title}</p>
                                    <p className="text-sm text-gray-400">By {pub.authorName} - Status: {pub.status}</p>
                                </div>
                                <Button onClick={() => setPage('PublicationDetail', {id: pub.id})}>Review</Button>
                            </li>
                        ))}
                    </ul>
                ) : <p>You have no assigned publications.</p>}
            </CardContent>
        </Card>
    );
};

export const Mentorship = ({ setPage }: { setPage: (page: string, context?: any) => void }) => {
    const { user } = useAuth();
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Mentorship</h1>
            {user?.role === Role.STUDENT && <StudentMentorshipView />}
            {user?.role === Role.MENTOR && <MentorMentorshipView setPage={setPage} />}
            {user?.role === Role.ADMIN && <p>Admin mentorship overview coming soon.</p>}
        </div>
    );
};
