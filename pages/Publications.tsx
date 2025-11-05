
import React, { useEffect, useState } from 'react';
import { Publication, Role } from '../types';
import { useAuth } from '../hooks/useAuth';
import { documentService } from '../services/documentService';
import { Spinner } from '../components/common/Spinner';
import { PublicationCard } from '../components/publications/PublicationCard';

interface PublicationsProps {
  setPage: (page: string, context?: any) => void;
}

export const Publications = ({ setPage }: PublicationsProps) => {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchPublications = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const fetchedPublications = user.role === Role.ADMIN
          ? await documentService.getAllPublications()
          : await documentService.getPublicationsForUser(user.id);
        setPublications(fetchedPublications);
      } catch (error) {
        console.error("Failed to fetch publications", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPublications();
  }, [user]);

  const handleViewDetails = (id: string) => {
    setPage('PublicationDetail', { id });
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Publications</h1>
        {user?.role === Role.STUDENT && (
            <button className="bg-cyan-600 text-white px-4 py-2 rounded-md hover:bg-cyan-700">New Publication</button>
        )}
      </div>
      
      {publications.length === 0 ? (
        <p>No publications found.</p>
      ) : (
        <div className="space-y-6">
          {publications.map(pub => (
            <PublicationCard key={pub.id} publication={pub} onViewDetails={handleViewDetails} />
          ))}
        </div>
      )}
    </div>
  );
};
