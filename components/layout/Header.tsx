
import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { ICONS } from '../../constants';
import { Button } from '../common/Button';

export const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-gray-900 border-b border-gray-700 p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-white">Vichaar</h1>
      {user && (
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-400">{user.role}</p>
          </div>
          <img src={user.avatarUrl} alt={user.name} className="h-10 w-10 rounded-full" />
          <Button variant="secondary" onClick={logout} title="Logout">
            <span className="sr-only">Logout</span>
            {ICONS.logout}
          </Button>
        </div>
      )}
    </header>
  );
};
