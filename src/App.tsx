/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginView } from './components/LoginView';
import { StudentDashboard } from './components/StudentDashboard';
import type { AuthSession } from './types';

export default function App() {
  // Session Bearer token disimpan ketat di memori React state (tidak di localStorage)
  const [session, setSession] = useState<AuthSession | null>(null);

  if (!session) {
    return <LoginView onLoginSuccess={setSession} />;
  }

  if (session.role === 'student') {
    return (
      <StudentDashboard
        token={session.token}
        initialData={session.dashboard}
        onLogout={() => setSession(null)}
      />
    );
  }

  return (
    <AdminDashboard
      token={session.token}
      username={session.username}
      onLogout={() => setSession(null)}
    />
  );
}
