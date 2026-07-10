import { useState, useEffect } from 'react';
import { AdminLogin } from './AdminLogin';
import { AdminPanel } from './AdminPanel';
import { subscribeAuth, adminLogout } from '../../lib/firebase';

export default function AdminApp() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    const unsub = subscribeAuth((user) => {
      setAuthed(!!user);
    });
    return () => unsub();
  }, []);

  if (authed === null) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-neutral-400 text-lg">Loading...</p>
      </div>
    );
  }

  if (!authed) {
    return <AdminLogin onLogin={() => setAuthed(true)} />;
  }

  return <AdminPanel onLogout={async () => { await adminLogout(); }} />;
}
