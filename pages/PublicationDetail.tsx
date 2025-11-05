
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Publication, Role, PlagiarismReport, Message, Annotation } from '../types';
import { documentService } from '../services/documentService';
import { mentorshipService } from '../services/mentorshipService';
import { useAuth } from '../hooks/useAuth';
import { Spinner } from '../components/common/Spinner';
import { ProgressBar } from '../components/publications/ProgressBar';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { ICONS } from '../constants';
import { Modal } from '../components/common/Modal';

interface PublicationDetailProps {
  id: string;
  setPage: (page: string) => void;
}

const TabButton = ({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors duration-200 ${
            active ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-gray-400 hover:border-gray-500 hover:text-gray-300'
        }`}
    >
        {children}
    </button>
);

export const PublicationDetail = ({ id, setPage }: PublicationDetailProps) => {
    const [publication, setPublication] = useState<Publication | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('details');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isCheckingPlagiarism, setIsCheckingPlagiarism] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isVersionModalOpen, setIsVersionModalOpen] = useState(false);
    
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [sendingMessage, setSendingMessage] = useState(false);

    const [annotations, setAnnotations] = useState<Annotation[]>([]);
    const [newAnnotation, setNewAnnotation] = useState('');
    const [annotationSection, setAnnotationSection] = useState('Introduction');
    const [sendingAnnotation, setSendingAnnotation] = useState(false);

    const { user } = useAuth();
    const chatPollInterval = useRef<number | null>(null);

    const fetchPublication = useCallback(async () => {
        setLoading(true);
        try {
            const pub = await documentService.getPublicationById(id);
            setPublication(pub || null);
        } catch (error) {
            console.error("Failed to fetch publication", error);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchPublication();
    }, [fetchPublication]);
    
    // Poll for messages and annotations to simulate real-time
    useEffect(() => {
        if (publication && publication.mentorId) {
            const poll = async () => {
                const fetchedMessages = await mentorshipService.getMessages(publication.id);
                setMessages(fetchedMessages);
                const fetchedAnnotations = await mentorshipService.getAnnotations(publication.id);
                setAnnotations(fetchedAnnotations);
            };
            poll(); // initial fetch
            chatPollInterval.current = window.setInterval(poll, 5000);
        }
        return () => {
            if (chatPollInterval.current) {
                clearInterval(chatPollInterval.current);
            }
        };
    }, [publication]);

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !user || !publication) return;
        setSendingMessage(true);
        await mentorshipService.sendMessage(publication.id, user.id, user.name, newMessage);
        setNewMessage('');
        const fetchedMessages = await mentorshipService.getMessages(publication.id);
        setMessages(fetchedMessages);
        setSendingMessage(false);
    };
    
    const handleAddAnnotation = async () => {
        if (!newAnnotation.trim() || !user || !publication) return;
        setSendingAnnotation(true);
        const updatedPub = await mentorshipService.addAnnotation(publication.id, user.id, user.name, newAnnotation, annotationSection);
        setNewAnnotation('');
        const fetchedAnnotations = await mentorshipService.getAnnotations(publication.id);
        setAnnotations(fetchedAnnotations);
        setPublication(p => p ? {...p, status: updatedPub.status} : null)
        setSendingAnnotation(false);
    };

    const handleSubmit = async () => {
        if (!publication) return;
        setIsSubmitting(true);
        const updatedPub = await documentService.submitPublication(publication.id);
        setPublication(updatedPub);
        setIsSubmitting(false);
    };

    const handlePlagiarismCheck = async () => {
        if (!publication) return;
        setIsCheckingPlagiarism(true);
        const report = await documentService.runSemanticPlagiarismCheck(publication.id);
        setPublication(p => (p ? { ...p, plagiarismReport: report } : null));
        setIsCheckingPlagiarism(false);
    };

    const handleUploadVersion = async () => {
        if (!publication) return;
        setIsUploading(true);
        // In a real app, this would come from a form
        const changeSummary = `Version ${publication.versions.length + 1} changes.`;
        const updatedPub = await documentService.uploadNewVersion(publication.id, changeSummary);
        setPublication(updatedPub);
        setIsUploading(false);
    };

    if (loading) return <Spinner />;
    if (!publication) return <div>Publication not found. <button onClick={() => setPage('Publications')}>Go Back</button></div>;

    const canSubmit = publication.status === 'Draft';
    const canCheckPlagiarism = publication.status === 'Submitted for Review' && !publication.plagiarismReport;
    const canRequestMentor = publication.status === 'Submitted for Review' && publication.plagiarismReport;
    const canUploadVersion = user?.role === Role.STUDENT && (publication.status === 'Revisions Requested' || publication.status === 'Feedback Provided');

    return (
        <div>
            <button onClick={() => setPage('Publications')} className="text-cyan-400 mb-4">&larr; Back to Publications</button>
            <h1 className="text-3xl font-bold">{publication.title}</h1>
            <p className="text-gray-400">By {publication.authorName}</p>

            <ProgressBar currentStatus={publication.status} />

            <div className="flex justify-end gap-2 my-4">
                {canSubmit && user?.role === Role.STUDENT && <Button onClick={handleSubmit} isLoading={isSubmitting}>Submit for Review</Button>}
                {canCheckPlagiarism && user?.role === Role.STUDENT && <Button onClick={handlePlagiarismCheck} isLoading={isCheckingPlagiarism}>Run Plagiarism Check</Button>}
                {canRequestMentor && user?.role === Role.STUDENT && <Button onClick={() => setPage('Mentorship')}>Request Mentor</Button>}
                {canUploadVersion && <Button onClick={handleUploadVersion} isLoading={isUploading} variant="secondary">{ICONS.upload} Upload New Version</Button>}
            </div>

            <div className="border-b border-gray-700">
                <TabButton active={activeTab === 'details'} onClick={() => setActiveTab('details')}>Details</TabButton>
                <TabButton active={activeTab === 'ai_feedback'} onClick={() => setActiveTab('ai_feedback')}>AI Feedback</TabButton>
                <TabButton active={activeTab === 'mentor'} onClick={() => setActiveTab('mentor')}>Mentor Hub</TabButton>
            </div>
            
            <div className="mt-6">
                {activeTab === 'details' && (
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <CardTitle>Publication Details</CardTitle>
                                <Button variant="secondary" onClick={() => setIsVersionModalOpen(true)}>Version History ({publication.versions.length})</Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div><strong>Status:</strong> <span className="text-cyan-400">{publication.status}</span></div>
                            <div><strong>Keywords:</strong> {publication.keywords.join(', ')}</div>
                            <hr className="border-gray-700"/>
                            <h4 className="font-bold text-lg text-white">Plagiarism Report</h4>
                            {publication.plagiarismReport ? (
                                <div className="grid grid-cols-2 gap-4 bg-gray-800 p-4 rounded-md">
                                    <p><strong>Lexical Score:</strong> {publication.plagiarismReport.lexicalScore}%</p>
                                    <p><strong>Semantic Score:</strong> {publication.plagiarismReport.semanticScore}%</p>
                                    <p className="col-span-2 text-sm text-gray-400">Checked on: {new Date(publication.plagiarismReport.checkedDate).toLocaleString()}</p>
                                </div>
                            ) : <p>No plagiarism report generated yet.</p>}
                        </CardContent>
                    </Card>
                )}
                {activeTab === 'ai_feedback' && (
                    <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2">{ICONS.ai} AI-Driven Structural Feedback</CardTitle></CardHeader>
                        <CardContent>
                            {publication.aiFeedback.length > 0 ? (
                                <ul className="list-disc list-inside space-y-2">
                                    {publication.aiFeedback.map((fb, i) => <li key={i}>{fb}</li>)}
                                </ul>
                            ) : <p>AI feedback is generated after submission.</p>}
                        </CardContent>
                    </Card>
                )}
                {activeTab === 'mentor' && (
                    <div>
                        {!publication.mentorId ? <p>Assign a mentor to access feedback and chat features.</p> : (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <Card>
                                    <CardHeader><CardTitle>Annotated Feedback from {publication.mentorName}</CardTitle></CardHeader>
                                    <CardContent>
                                        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                                            {annotations.length > 0 ? annotations.map(a => (
                                                <div key={a.id} className="bg-gray-800 p-3 rounded-md">
                                                    <p className="font-bold text-cyan-400">{a.section}</p>
                                                    <p className="text-sm">{a.content}</p>
                                                    <p className="text-xs text-gray-500 text-right mt-1">{new Date(a.timestamp).toLocaleString()}</p>
                                                </div>
                                            )) : <p>No feedback provided yet.</p>}
                                        </div>
                                        {user?.role === Role.MENTOR && (
                                             <div className="mt-4 border-t border-gray-700 pt-4">
                                                <h4 className="font-bold mb-2">Add New Annotation</h4>
                                                <select value={annotationSection} onChange={e => setAnnotationSection(e.target.value)} className="w-full bg-gray-700 p-2 rounded-md mb-2">
                                                    <option>Introduction</option>
                                                    <option>Methodology</option>
                                                    <option>Results</option>
                                                    <option>Conclusion</option>
                                                </select>
                                                <textarea value={newAnnotation} onChange={e => setNewAnnotation(e.target.value)} className="w-full bg-gray-700 p-2 rounded-md h-24" placeholder="Type feedback..."></textarea>
                                                <Button onClick={handleAddAnnotation} isLoading={sendingAnnotation} className="mt-2">Add Feedback</Button>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader><CardTitle className="flex items-center gap-2">{ICONS.chat} Message Center with {publication.mentorName}</CardTitle></CardHeader>
                                    <CardContent className="flex flex-col h-[30rem]">
                                        <div className="flex-1 space-y-4 overflow-y-auto p-2 bg-gray-800 rounded-md mb-4">
                                            {messages.map(msg => (
                                                <div key={msg.id} className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}>
                                                    <div className={`max-w-xs p-3 rounded-lg ${msg.senderId === user?.id ? 'bg-cyan-700' : 'bg-gray-700'}`}>
                                                        <p className="font-bold text-sm">{msg.senderName}</p>
                                                        <p>{msg.content}</p>
                                                        <p className="text-xs text-gray-400 text-right mt-1">{new Date(msg.timestamp).toLocaleTimeString()}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex gap-2">
                                            <input type="text" value={newMessage} onChange={e => setNewMessage(e.target.value)} placeholder="Type a message..." className="flex-1 bg-gray-700 p-2 rounded-md focus:ring-cyan-500 focus:border-cyan-500"/>
                                            <Button onClick={handleSendMessage} isLoading={sendingMessage}>{ICONS.send}</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        )}
                    </div>
                )}
            </div>
            <Modal isOpen={isVersionModalOpen} onClose={() => setIsVersionModalOpen(false)} title="Version History">
                <ul className="space-y-4">
                    {publication.versions.map(v => (
                        <li key={v.versionNumber} className="border-b border-gray-700 pb-2">
                            <p className="font-bold text-lg">Version {v.versionNumber}</p>
                            <p className="text-sm">{v.changeSummary}</p>
                            <p className="text-xs text-gray-400">Uploaded on {new Date(v.date).toLocaleString()}</p>
                        </li>
                    )).reverse()}
                </ul>
            </Modal>
        </div>
    );
};
