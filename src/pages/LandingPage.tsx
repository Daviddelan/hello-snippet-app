import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Search, ShieldCheck, Sparkles, Ticket } from 'lucide-react';
import GlassNavbar from '../components/GlassNavbar';

const highlights = [
  {
    title: 'Discover events',
    description: 'Find memorable experiences with a marketplace built for fast browsing.',
    icon: Search,
  },
  {
    title: 'Sell smarter',
    description: 'Route organizers into the existing secure studio for event creation and management.',
    icon: Ticket,
  },
  {
    title: 'Track momentum',
    description: 'Keep performance, attendee activity, and marketing tools in one organizer flow.',
    icon: BarChart3,
  },
];

const LandingPage = () => {
  return (
    <div className="hs-glass-bg min-h-screen overflow-hidden text-slate-200">
      <GlassNavbar />

      <main className="relative mx-auto max-w-7xl px-6 pb-20 pt-28">
        <section className="flex min-h-[74vh] flex-col items-center justify-center text-center">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-[-10%] top-[-10%] h-[40%] w-[40%] animate-pulse rounded-full bg-indigo-500/[0.05] blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-blue-500/[0.05] blur-[120px]" />
          </div>

          <div className="hs-fade-rise mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#818cf8] text-3xl font-black text-white shadow-2xl shadow-[#818cf8]/40">
            HS
          </div>

          <div className="hs-fade-rise hs-delay-1 mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-[#a5b4fc]">
            <Sparkles size={14} />
            Event ticketing for organizers
          </div>

          <h1 className="hs-fade-rise hs-delay-2 mb-6 max-w-5xl bg-gradient-to-r from-white via-[#a5b4fc] to-white bg-clip-text text-6xl font-bold tracking-tight text-transparent sm:text-7xl lg:text-8xl">
            Hello Snippet
          </h1>

          <p className="hs-fade-rise hs-delay-3 mb-12 max-w-2xl text-lg font-light leading-8 text-slate-400 sm:text-xl">
            Experiences that stay with you. A high-performance platform for discovering events and managing organizer logistics with a polished, secure flow.
          </p>

          <div className="hs-fade-rise hs-delay-4 flex flex-wrap items-center justify-center gap-4">
            <Link to="/events" className="btn-primary flex items-center gap-2">
              Browse Events
              <Search size={20} />
            </Link>
            <Link to="/admin" className="btn-secondary flex items-center gap-2">
              Host an Event
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {highlights.map(({ title, description, icon: Icon }) => (
            <article key={title} className="glass-card">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#818cf8]/10 text-[#818cf8]">
                <Icon size={24} />
              </div>
              <h2 className="mb-2 text-xl font-bold text-white">{title}</h2>
              <p className="text-sm leading-6 text-slate-400">{description}</p>
            </article>
          ))}
        </section>

        <section className="mt-5 glass-card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-1 text-emerald-400">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Organizer access stays protected</h2>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-400">
                Signed-out organizers are sent through the current sign-in and profile checks before reaching the studio.
              </p>
            </div>
          </div>
          <Link to="/admin" className="btn-secondary self-start whitespace-nowrap sm:self-center">
            Open Studio
          </Link>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
