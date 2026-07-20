import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useAppStore } from './store/useAppStore';
import { MobileApp } from './MobileApp';
import { Dashboard } from './dashboard/Dashboard';
import { PhoneShell } from './PhoneShell';

export function RootApp() {
  const screen = useAppStore((s) => s.screen);
  const tick = useAppStore((s) => s.tick);

  useEffect(() => {
    const iv = setInterval(() => tick(), 1000);
    return () => clearInterval(iv);
  }, [tick]);

  return (
    <>
      <StatusBar style="dark" />
      {screen === 'dashboard' ? (
        <Dashboard />
      ) : (
        <PhoneShell>
          <MobileApp />
        </PhoneShell>
      )}
    </>
  );
}
