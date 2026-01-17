'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, QrCode, CheckCircle2, XCircle, Compass } from 'lucide-react';
import { attendanceValidationCombined } from '@/ai/flows/attendance-validation-combined';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

const formSchema = z.object({
  sessionId: z.string().min(1, 'Session ID is required'),
  qrToken: z.string().min(1, 'QR Token is required'),
});

type FormValues = z.infer<typeof formSchema>;

type ValidationResult = {
  status: 'success' | 'error' | 'idle';
  title: string;
  message: string;
};

export function AttendanceTaker() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult>({ status: 'idle', title: '', message: '' });
  const { toast } = useToast();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      reset();
      setValidationResult({ status: 'idle', title: '', message: '' });
    }
  };

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    setValidationResult({ status: 'idle', title: '', message: '' });

    let studentCoords;
    try {
      studentCoords = await new Promise<GeolocationCoordinates>((resolve, reject) => {
        if (!navigator.geolocation) {
          return reject(new Error('Geolocation is not supported by your browser.'));
        }
        navigator.geolocation.getCurrentPosition(
          (position) => resolve(position.coords),
          (geoError) => reject(new Error(`Failed to get GPS location: ${geoError.message}`))
        );
      });
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'GPS Error', description: error.message });
      setIsLoading(false);
      return;
    }

    let session;
    try {
      const storedSession = localStorage.getItem('activeSession');
      if (storedSession) {
        const parsedSession = JSON.parse(storedSession);
        if (parsedSession.id === data.sessionId) {
          session = parsedSession;
        }
      }
    } catch (e) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to read session data.' });
    }
    
    if (!session) {
      toast({ variant: 'destructive', title: 'Session Not Found', description: 'Could not find an active session with that ID.' });
      setIsLoading(false);
      return;
    }

    try {
      const result = await attendanceValidationCombined({
        studentLatitude: studentCoords.latitude,
        studentLongitude: studentCoords.longitude,
        lecturerLatitude: session.lecturerCoords.latitude,
        lecturerLongitude: session.lecturerCoords.longitude,
        qrToken: data.qrToken,
      });

      if (result.isValidAttendance) {
        setValidationResult({
          status: 'success',
          title: 'Attendance Marked!',
          message: `Successfully marked present for ${session.courseName}. ${result.proximityMessage} ${result.tokenValidityMessage}`,
        });
      } else {
        setValidationResult({
          status: 'error',
          title: 'Attendance Failed',
          message: `Could not mark attendance. ${result.proximityMessage} ${result.tokenValidityMessage}`,
        });
      }
    } catch (error) {
      console.error('AI validation failed:', error);
      setValidationResult({ status: 'error', title: 'System Error', message: 'An unexpected error occurred during validation.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md text-center">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Mark Your Attendance</CardTitle>
        <CardDescription>Click the button below to scan the session QR code and mark your attendance.</CardDescription>
      </CardHeader>
      <CardContent>
        <Dialog open={open} onOpenChange={handleOpenChange}>
          <DialogTrigger asChild>
            <Button size="lg" className="w-full">
              <QrCode className="mr-2 h-5 w-5" />
              Scan Attendance QR
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Enter Session Details</DialogTitle>
              <DialogDescription>
                Enter the Session ID and the token from the QR code shown by the lecturer.
              </DialogDescription>
            </DialogHeader>
            {validationResult.status === 'idle' ? (
              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="sessionId" className="text-right">Session ID</Label>
                  <Input id="sessionId" {...register('sessionId')} className="col-span-3" />
                </div>
                 {errors.sessionId && <p className="col-start-2 col-span-3 text-sm text-destructive">{errors.sessionId.message}</p>}
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="qrToken" className="text-right">QR Token</Label>
                  <Input id="qrToken" {...register('qrToken')} className="col-span-3" />
                </div>
                {errors.qrToken && <p className="col-start-2 col-span-3 text-sm text-destructive">{errors.qrToken.message}</p>}
                 <DialogFooter>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Validating...
                      </>
                    ) : (
                      <>
                        <Compass className="mr-2 h-4 w-4" />
                        Submit Attendance
                      </>
                    )}
                  </Button>
                </DialogFooter>
              </form>
            ) : (
              <div className="py-4 flex flex-col items-center justify-center gap-4 animate-in fade-in zoom-in-95">
                {validationResult.status === 'success' ? (
                  <CheckCircle2 className="h-16 w-16 text-green-500" />
                ) : (
                  <XCircle className="h-16 w-16 text-destructive" />
                )}
                <Alert variant={validationResult.status === 'success' ? undefined : 'destructive'}>
                  <AlertTitle className="font-bold">{validationResult.title}</AlertTitle>
                  <AlertDescription>{validationResult.message}</AlertDescription>
                </Alert>
                <DialogFooter>
                  <Button onClick={() => handleOpenChange(false)}>Close</Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
