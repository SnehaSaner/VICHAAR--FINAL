
import { Role, PublicationStatus, User, Mentor, Publication, Course, GrantProposal, GrantStatus } from '../types';

export let users: User[] = [
  { id: 'admin1', name: 'Dr. Evelyn Reed', email: 'admin@vichaar.edu', role: Role.ADMIN, avatarUrl: 'https://picsum.photos/seed/admin1/100/100' },
  { id: 'student1', name: 'Alice Johnson', email: 'alice@vichaar.edu', role: Role.STUDENT, avatarUrl: 'https://picsum.photos/seed/student1/100/100' },
  { id: 'student2', name: 'Bob Williams', email: 'bob@vichaar.edu', role: Role.STUDENT, avatarUrl: 'https://picsum.photos/seed/student2/100/100' },
  { id: 'mentor1', name: 'Dr. Kenji Tanaka', email: 'kenji@vichaar.edu', role: Role.MENTOR, avatarUrl: 'https://picsum.photos/seed/mentor1/100/100' },
  { id: 'mentor2', name: 'Dr. Priya Sharma', email: 'priya@vichaar.edu', role: Role.MENTOR, avatarUrl: 'https://picsum.photos/seed/mentor2/100/100' },
];

export let mentors: Mentor[] = [
  { ...users[3], expertiseTags: ['AI', 'Machine Learning', 'NLP'], availability: 'Available', currentLoad: 2 },
  { ...users[4], expertiseTags: ['Quantum Computing', 'Cryptography', 'Algorithms'], availability: 'Available', currentLoad: 1 },
];

export let publications: Publication[] = [
  {
    id: 'pub1',
    title: 'Advancements in Neural Network Optimization for Large Language Models',
    authorId: 'student1',
    authorName: 'Alice Johnson',
    keywords: ['AI', 'NLP', 'Optimization'],
    status: PublicationStatus.UNDER_REVIEW,
    versions: [
      { versionNumber: 1, date: '2023-10-01', changeSummary: 'Initial draft', fileUrl: '#' },
      { versionNumber: 2, date: '2023-10-15', changeSummary: 'Incorporated initial feedback', fileUrl: '#' },
    ],
    plagiarismReport: { lexicalScore: 8, semanticScore: 15, checkedDate: '2023-10-16' },
    aiFeedback: [
        "The introduction needs a clearer gap statement to contextualize the research.",
        "The methodology section lacks detail on the specific hyperparameters used for training.",
        "Consider adding a comparative analysis with SOTA models in the results section."
    ],
    mentorId: 'mentor1',
    mentorName: 'Dr. Kenji Tanaka',
    annotations: [
      { id: 'anno1', authorId: 'mentor1', authorName: 'Dr. Kenji Tanaka', content: 'This claim needs a citation.', timestamp: '2023-10-20T10:00:00Z', section: 'Introduction' }
    ],
    messages: [
        { id: 'msg1', senderId: 'student1', senderName: 'Alice Johnson', content: 'Hi Dr. Tanaka, I\'ve uploaded the revised draft.', timestamp: '2023-10-15T09:00:00Z' },
        { id: 'msg2', senderId: 'mentor1', senderName: 'Dr. Kenji Tanaka', content: 'Great, I will review it this week.', timestamp: '2023-10-15T11:30:00Z' },
    ]
  },
  {
    id: 'pub2',
    title: 'A Novel Approach to Post-Quantum Cryptography',
    authorId: 'student2',
    authorName: 'Bob Williams',
    keywords: ['Cryptography', 'Quantum Computing'],
    status: PublicationStatus.SUBMITTED,
    versions: [{ versionNumber: 1, date: '2023-11-01', changeSummary: 'Initial submission', fileUrl: '#' }],
    plagiarismReport: null,
    aiFeedback: [],
    mentorId: null,
    annotations: [],
    messages: []
  },
];

export let courses: Course[] = [
  { id: 'course1', title: 'Research Methodology 101', description: 'Fundamentals of academic research and paper writing.', instructor: 'Dr. Evelyn Reed' },
  { id: 'course2', title: 'Advanced Topics in Machine Learning', description: 'Deep dive into state-of-the-art ML models.', instructor: 'Dr. Kenji Tanaka' },
  { id: 'course3', title: 'Introduction to Quantum Information Science', description: 'Explore the principles of quantum computing and communication.', instructor: 'Dr. Priya Sharma' },
];

export let grantProposals: GrantProposal[] = [
    {
        id: 'grant1',
        publicationId: 'pub1',
        publicationTitle: 'Advancements in Neural Network Optimization...',
        studentId: 'student1',
        studentName: 'Alice Johnson',
        budget: { personnel: 5000, equipment: 10000, travel: 2000, other: 500 },
        timeline: "6 months",
        methodology: "We will leverage a distributed training framework on a high-performance computing cluster...",
        status: GrantStatus.UNDER_REVIEW,
    }
];
