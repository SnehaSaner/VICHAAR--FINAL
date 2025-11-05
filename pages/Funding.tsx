
import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { GrantProposal, Publication, Role } from '../types';
import { fundingService } from '../services/fundingService';
import { documentService } from '../services/documentService';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Spinner } from '../components/common/Spinner';

const GrantProposalBuilder = () => {
    const [publications, setPublications] = useState<Publication[]>([]);
    const [selectedPubId, setSelectedPubId] = useState('');
    const [methodology, setMethodology] = useState('');
    const [timeline, setTimeline] = useState('');
    const [budget, setBudget] = useState({ personnel: 0, equipment: 0, travel: 0, other: 0 });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        if(user) {
            documentService.getPublicationsForUser(user.id).then(setPublications);
        }
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if(!user || !selectedPubId) return;
        setLoading(true);
        const selectedPub = publications.find(p => p.id === selectedPubId);
        if(!selectedPub) return;
        
        try {
            await fundingService.createProposal({
                publicationId: selectedPubId,
                publicationTitle: selectedPub.title,
                studentId: user.id,
                studentName: user.name,
                methodology,
                timeline,
                budget
            });
            setSubmitted(true);
        } catch(err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    if(submitted) return <Card><CardContent><p className="text-xl text-green-400">Grant proposal submitted successfully!</p></CardContent></Card>;

    return (
        <Card>
            <CardHeader><CardTitle>Grant Proposal Builder</CardTitle></CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block mb-1">Select Publication</label>
                        <select value={selectedPubId} onChange={e => setSelectedPubId(e.target.value)} required className="w-full bg-gray-700 p-2 rounded-md">
                            <option value="">-- Select --</option>
                            {publications.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block mb-1">Methodology</label>
                        <textarea value={methodology} onChange={e => setMethodology(e.target.value)} required className="w-full bg-gray-700 p-2 rounded-md h-32"></textarea>
                    </div>
                     <div>
                        <label className="block mb-1">Timeline</label>
                        <input type="text" value={timeline} onChange={e => setTimeline(e.target.value)} placeholder="e.g., 6 months" required className="w-full bg-gray-700 p-2 rounded-md" />
                    </div>
                    <div>
                        <label className="block mb-1 font-bold">Budget</label>
                        <div className="grid grid-cols-2 gap-4">
                            <input type="number" value={budget.personnel} onChange={e => setBudget(b => ({...b, personnel: +e.target.value}))} placeholder="Personnel ($)" className="w-full bg-gray-700 p-2 rounded-md" />
                            <input type="number" value={budget.equipment} onChange={e => setBudget(b => ({...b, equipment: +e.target.value}))} placeholder="Equipment ($)" className="w-full bg-gray-700 p-2 rounded-md" />
                            <input type="number" value={budget.travel} onChange={e => setBudget(b => ({...b, travel: +e.target.value}))} placeholder="Travel ($)" className="w-full bg-gray-700 p-2 rounded-md" />
                            <input type="number" value={budget.other} onChange={e => setBudget(b => ({...b, other: +e.target.value}))} placeholder="Other ($)" className="w-full bg-gray-700 p-2 rounded-md" />
                        </div>
                    </div>
                    <Button type="submit" isLoading={loading}>Submit Proposal</Button>
                </form>
            </CardContent>
        </Card>
    );
}

const ProposalsList = () => {
    const [proposals, setProposals] = useState<GrantProposal[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        if(!user) return;
        const fetchProposals = user.role === Role.ADMIN ? fundingService.getAllProposals() : fundingService.getProposalsForUser(user.id);
        fetchProposals.then(setProposals).finally(() => setLoading(false));
    }, [user]);

    if (loading) return <Spinner />;

    return (
        <Card>
            <CardHeader><CardTitle>Your Grant Proposals</CardTitle></CardHeader>
            <CardContent>
                {proposals.length === 0 ? <p>No proposals found.</p> : (
                    <ul className="space-y-3">
                        {proposals.map(p => (
                            <li key={p.id} className="p-3 bg-gray-800 rounded-md">
                                <p className="font-bold">{p.publicationTitle}</p>
                                <p>Student: {p.studentName}</p>
                                <p>Status: <span className="font-semibold text-cyan-400">{p.status}</span></p>
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    )

}

export const Funding = () => {
    const { user } = useAuth();
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Funding Pipeline</h1>
            <div className="space-y-6">
                {user?.role === Role.STUDENT && <GrantProposalBuilder />}
                <ProposalsList />
            </div>
        </div>
    );
};
