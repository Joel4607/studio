'use client';

import React, { useState, useEffect } from 'react';
import { QrCode } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const TOKEN_REFRESH_INTERVAL = 30; // seconds

export function QRCodeDisplay() {
  const [token, setToken] = useState('');
  const [countdown, setCountdown] = useState(TOKEN_REFRESH_INTERVAL);

  const generateToken = () => {
    const newToken = Math.random().toString(36).substring(2, 8).toUpperCase();
    setToken(newToken);
  };

  useEffect(() => {
    generateToken(); // Initial token

    const tokenInterval = setInterval(() => {
      generateToken();
      setCountdown(TOKEN_REFRESH_INTERVAL);
    }, TOKEN_REFRESH_INTERVAL * 1000);

    const countdownInterval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : TOKEN_REFRESH_INTERVAL));
    }, 1000);

    return () => {
      clearInterval(tokenInterval);
      clearInterval(countdownInterval);
    };
  }, []);

  const progress = (countdown / TOKEN_REFRESH_INTERVAL) * 100;

  return (
    <div className="flex flex-col items-center gap-4 p-4 border rounded-lg bg-card w-full max-w-xs">
        <div className="relative w-48 h-48 flex items-center justify-center bg-white rounded-md p-2 shadow-inner">
            <QrCode className="w-full h-full text-black" />
        </div>
        <div className="text-center">
            <p className="text-sm text-muted-foreground">Scan Token</p>
            <p className="text-3xl font-bold font-mono tracking-widest text-primary">{token}</p>
        </div>
        <div className="w-full">
            <Progress value={progress} className="w-full h-2" />
            <p className="text-xs text-muted-foreground text-center mt-1">
            Refreshes in {countdown}s
            </p>
      </div>
    </div>
  );
}
