import Link from "next/link";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Hero } from '@/components/layout/hero';
import { Features } from '@/components/layout/features';
import { LectureInterfaceServer } from '@/components/lecture/lecture-interface-server';
import Dashboard from "@/components/layout/dashboard";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  // If user is signed in, show dashboard
  if (session?.user) {
    return (
      <Dashboard>
        <LectureInterfaceServer />
      </Dashboard>
    );
  }

  // If user is not signed in, show landing page
  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/20 to-background">
      <Navbar />
      <div className="pt-16">
        <Hero />
        <Features />
      </div>
    </div>
  );
}
