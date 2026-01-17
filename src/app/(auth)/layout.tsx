import { GeoAttendLogo } from "@/components/icons";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex items-center gap-3 mb-8">
        <GeoAttendLogo className="h-12 w-12" />
        <h1 className="text-4xl font-headline font-bold text-primary">GeoAttend</h1>
      </div>
      {children}
    </main>
  );
}
