import type { Metadata } from 'next';
import { appliedAiCourse } from '@/lib/teaching-catalog';
import { ChatWidget } from '@/app/components/ChatWidget';
import { NavBar } from '@/app/components/NavBar';
import { VisitorSimulationDemo } from './VisitorSimulationDemo';

const title = `Cedar Desk Workflow Simulation · ${appliedAiCourse.title}`;
const description = 'Try a short, fictional AI workflow simulation. Compare a first attempt with a revised approach, inspect policy evidence, and see what changes when a new request arrives.';
const path = '/teaching/ai-solutions/demo';

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
  twitter: { card: 'summary_large_image', title, description, images: ['/majid-memari.png'] },
};

export default function VisitorDemoPage() {
  return (
    <div className="min-h-screen bg-[#f7f6f2] text-slate-900">
      <NavBar />
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <VisitorSimulationDemo />
      </main>
      <ChatWidget />
    </div>
  );
}
