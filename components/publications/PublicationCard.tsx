
import React from 'react';
import { Publication } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../common/Card';
import { Button } from '../common/Button';

interface PublicationCardProps {
  publication: Publication;
  onViewDetails: (id: string) => void;
}

export const PublicationCard = ({ publication, onViewDetails }: PublicationCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{publication.title}</CardTitle>
        <div className="text-sm text-gray-400 mt-2">
            Keywords: {publication.keywords.join(', ')}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
            <div>
                <p>Status: <span className="font-semibold text-cyan-400">{publication.status}</span></p>
                <p>Mentor: <span className="font-semibold">{publication.mentorName || 'Not Assigned'}</span></p>
            </div>
            <Button onClick={() => onViewDetails(publication.id)}>View Details</Button>
        </div>
      </CardContent>
    </Card>
  );
};
