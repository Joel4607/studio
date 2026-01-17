'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QRCodeDisplay } from './QRCodeDisplay';
import { format } from 'date-fns';
import { Session } from '@/app/lecturer/dashboard/page';

interface ActiveSessionCardProps {
  session: Session;
  onEndSession: () => void;
}

export function ActiveSessionCard({ session, onEndSession }: ActiveSessionCardProps) {
  return (
    <div className="flex justify-center items-start pt-10">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">{session.courseName}</CardTitle>
          <CardDescription>
            {session.courseCode} - Session is active.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <QRCodeDisplay />
          <div className="text-sm text-muted-foreground w-full bg-muted p-3 rounded-md">
            <p className="font-semibold">Session Details</p>
            <p><strong>Session ID:</strong> {session.id}</p>
            <p><strong>Started:</strong> {format(new Date(session.startTime), 'PPP p')}</p>
            <p><strong>GPS Anchor:</strong> {session.lecturerCoords.latitude.toFixed(4)}, {session.lecturerCoords.longitude.toFixed(4)}</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="destructive" className="w-full" onClick={onEndSession}>
            End Session
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
