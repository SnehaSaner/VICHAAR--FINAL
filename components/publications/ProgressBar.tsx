
import React from 'react';
import { PublicationStatus } from '../../types';

interface ProgressBarProps {
  currentStatus: PublicationStatus;
}

const ALL_STATUSES: PublicationStatus[] = [
    PublicationStatus.DRAFT,
    PublicationStatus.SUBMITTED,
    PublicationStatus.UNDER_REVIEW,
    PublicationStatus.FEEDBACK_PROVIDED,
    PublicationStatus.REVISIONS_REQUESTED,
    PublicationStatus.ACCEPTED,
    PublicationStatus.PUBLISHED
];

export const ProgressBar = ({ currentStatus }: ProgressBarProps) => {
    const currentIndex = ALL_STATUSES.indexOf(currentStatus);

    return (
        <div className="w-full my-4">
            <div className="flex justify-between items-center">
                {ALL_STATUSES.map((status, index) => {
                     const isCompleted = index <= currentIndex;
                     const isCurrent = index === currentIndex;

                     return (
                         <React.Fragment key={status}>
                             <div className="flex flex-col items-center">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${isCompleted ? 'bg-cyan-600 border-cyan-500' : 'bg-gray-700 border-gray-600'}`}>
                                    {isCompleted && (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </div>
                                <p className={`text-xs mt-2 text-center ${isCurrent ? 'text-cyan-400 font-bold' : 'text-gray-400'}`}>{status}</p>
                            </div>
                            {index < ALL_STATUSES.length - 1 && (
                                <div className={`flex-1 h-1 mx-2 ${index < currentIndex ? 'bg-cyan-500' : 'bg-gray-700'}`}></div>
                            )}
                         </React.Fragment>
                     )
                })}
            </div>
        </div>
    );
};
