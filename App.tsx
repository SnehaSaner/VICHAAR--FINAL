
import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { AuthProvider } from './contexts/AuthContext';
import { Login } from './pages/Login';
import { Spinner } from './components/common/Spinner';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Publications } from './pages/Publications';
import { PublicationDetail } from './pages/PublicationDetail';
import { Mentorship } from './pages/Mentorship';
import { Courses } from './pages/Courses';
import { Funding } from './pages/Funding';

const AppContent = () => {
  const { user, isLoading } = useAuth();
  const [currentPage, setCurrentPage] = useState('Dashboard');
  const [pageContext, setPageContext] = useState<any>(null);

  const setPage = (page: string, context: any = null) => {
    setCurrentPage(page);
    setPageContext(context);
  };
  
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Spinner size="lg" /></div>;
  }

  if (!user) {
    return <Login />;
  }

  const renderPage = () => {
    switch(currentPage) {
        case 'Dashboard': return <Dashboard />;
        case 'Publications': return <Publications setPage={setPage} />;
        case 'PublicationDetail': return <PublicationDetail id={pageContext.id} setPage={setPage} />;
        case 'Mentorship': return <Mentorship setPage={setPage} />;
        case 'Courses': return <Courses />;
        case 'Funding': return <Funding />;
        default: return <Dashboard />;
    }
  }

  return (
    <div className="flex h-screen bg-gray-800 text-gray-100">
      <Sidebar currentPage={currentPage} setPage={setPage} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};


const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
