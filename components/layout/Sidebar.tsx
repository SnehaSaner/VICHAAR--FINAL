
import React from 'react';
import { Role } from '../../types';
import { useAuth } from '../../hooks/useAuth';
import { ICONS } from '../../constants';

interface SidebarProps {
  currentPage: string;
  setPage: (page: string) => void;
}

const NavLink = ({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) => (
  <li
    onClick={onClick}
    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors duration-200 ${
      isActive ? 'bg-cyan-600 text-white' : 'hover:bg-gray-700'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </li>
);

export const Sidebar = ({ currentPage, setPage }: SidebarProps) => {
  const { user } = useAuth();
  if (!user) return null;

  const roleNavs: Record<Role, string[]> = {
    [Role.GUEST]: ['Courses'],
    [Role.STUDENT]: ['Dashboard', 'Publications', 'Mentorship', 'Courses', 'Funding'],
    [Role.MENTOR]: ['Dashboard', 'Mentorship', 'Courses'],
    [Role.ADMIN]: ['Dashboard', 'Publications', 'Mentorship', 'Courses', 'Funding'],
  };

  const navItems = [
    { id: 'Dashboard', label: 'Dashboard', icon: ICONS.dashboard },
    { id: 'Publications', label: 'Publications', icon: ICONS.publications },
    { id: 'Mentorship', label: 'Mentorship', icon: ICONS.mentorship },
    { id: 'Courses', label: 'Courses', icon: ICONS.courses },
    { id: 'Funding', label: 'Funding', icon: ICONS.funding },
  ];
  
  const availableNavs = roleNavs[user.role] || [];
  const visibleNavItems = navItems.filter(item => availableNavs.includes(item.id));

  return (
    <aside className="bg-gray-900 border-r border-gray-700 w-64 p-4 flex flex-col">
      <nav>
        <ul className="space-y-2">
          {visibleNavItems.map(item => (
            <NavLink
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={currentPage === item.id}
              onClick={() => setPage(item.id)}
            />
          ))}
        </ul>
      </nav>
    </aside>
  );
};
