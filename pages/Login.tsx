
import React from 'react';
import { Role } from '../types';
import { useAuth } from '../hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { ICONS } from '../constants';

const RoleButton = ({ role, onLogin }: { role: Role, onLogin: (role: Role) => void }) => {
    let icon;
    switch(role) {
        case Role.STUDENT: icon = ICONS.user; break;
        case Role.MENTOR: icon = ICONS.mentorship; break;
        case Role.ADMIN: icon = ICONS.dashboard; break;
        default: icon = ICONS.user;
    }

    return (
        <Button onClick={() => onLogin(role)} variant="secondary" className="w-full text-lg py-3">
            {icon} Login as {role}
        </Button>
    )
}

export const Login = () => {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-gray-800 flex items-center justify-center">
        <Card className="w-full max-w-md">
            <CardHeader>
                <CardTitle className="text-center text-3xl">Welcome to Vichaar</CardTitle>
                <p className="text-gray-400 text-center mt-2">Select your role to continue</p>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <RoleButton role={Role.STUDENT} onLogin={login} />
                    <RoleButton role={Role.MENTOR} onLogin={login} />
                    <RoleButton role={Role.ADMIN} onLogin={login} />
                </div>
            </CardContent>
        </Card>
    </div>
  );
};
