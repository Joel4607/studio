'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Compass } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { Session } from '@/app/lecturer/dashboard/page';

const formSchema = z.object({
  courseName: z.string().min(1, 'Course name is required'),
  courseCode: z.string().min(1, 'Course code is required'),
});

type FormValues = z.infer<typeof formSchema>;

interface CreateSessionFormProps {
  onCreateSession: (session: Session) => void;
}

export function CreateSessionForm({ onCreateSession }: CreateSessionFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormValues) => {
    setIsLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newSession: Session = {
          id: `SESS-${Date.now()}`,
          courseName: data.courseName,
          courseCode: data.courseCode,
          lecturerCoords: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
          startTime: Date.now(),
        };
        onCreateSession(newSession);
        setIsLoading(false);
      },
      (geoError) => {
        setError(`Failed to get GPS location: ${geoError.message}. Please enable location services.`);
        setIsLoading(false);
      }
    );
  };

  return (
    <div className="flex justify-center items-start pt-10">
      <Card className="w-full max-w-lg">
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Create New Session</CardTitle>
            <CardDescription>Enter course details to start a new attendance session.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="grid gap-2">
              <Label htmlFor="courseName">Course Name</Label>
              <Input id="courseName" {...register('courseName')} placeholder="e.g. Introduction to AI" />
              {errors.courseName && <p className="text-sm text-destructive">{errors.courseName.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="courseCode">Course Code</Label>
              <Input id="courseCode" {...register('courseCode')} placeholder="e.g. CS-401" />
              {errors.courseCode && <p className="text-sm text-destructive">{errors.courseCode.message}</p>}
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Compass className="mr-2 h-4 w-4" />
              )}
              {isLoading ? 'Getting GPS location...' : 'Start Session'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
