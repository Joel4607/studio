'use client';

import React, { useState, useEffect } from 'react';
import { CreateSessionForm } from '@/components/lecturer/CreateSessionForm';
import { ActiveSessionCard } from '@/components/lecturer/ActiveSessionCard';

export type Session = {
  id: string;
  courseName: string;
  courseCode: string;
  lecturerCoords: {
    latitude: number;
    longitude: number;
  };
  startTime: number;
};

export default function LecturerDashboard() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedSession = localStorage.getItem('activeSession');
      if (storedSession) {
        setSession(JSON.parse(storedSession));
      }
    } catch (e) {
      console.error("Failed to parse session from localStorage", e);
      localStorage.removeItem('activeSession');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCreateSession = (newSession: Session) => {
    setSession(newSession);
    try {
      localStorage.setItem('activeSession', JSON.stringify(newSession));
    } catch(e) {
      console.error("Failed to save session to localStorage", e);
    }
  };

  const handleEndSession = () => {
    setSession(null);
    localStorage.removeItem('activeSession');
  };

  if (loading) {
    return null; // or a loading spinner
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      {session ? (
        <ActiveSessionCard session={session} onEndSession={handleEndSession} />
      ) : (
        <CreateSessionForm onCreateSession={handleCreateSession} />
      )}
    </div>
  );
}
