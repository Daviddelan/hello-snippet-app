import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, Loader, MapPin, Search, Ticket } from 'lucide-react';
import GlassNavbar from '../components/GlassNavbar';
import { EventService } from '../services/eventService';
import type { Event } from '../lib/supabase';

interface EventWithOrganizer extends Event {
  organizers?: {
    organization_name?: string;
    first_name?: string;
    last_name?: string;
    logo_url?: string;
  } | null;
}

const fallbackImage = 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=1200';

const formatCurrency = (amount: number, currency = 'GHS') =>
  new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);

const formatEventDate = (date: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(date));

const getOrganizerName = (event: EventWithOrganizer) => {
  const organizer = event.organizers;
  if (!organizer) return 'Hello Snippet Organizer';
  return organizer.organization_name || `${organizer.first_name || ''} ${organizer.last_name || ''}`.trim() || 'Hello Snippet Organizer';
};

const HomePage = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<EventWithOrganizer[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      setIsLoading(true);
      const result = await EventService.getPublishedEvents(100, true);

      if (result.success && result.events) {
        setEvents(result.events);
      } else {
        setEvents([]);
      }

      setIsLoading(false);
    };

    loadEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return events;

    return events.filter((event) =>
      [event.title, event.description, event.location, event.category, getOrganizerName(event)]
        .filter(Boolean)
        .some((value) => value?.toLowerCase().includes(query))
    );
  }, [events, search]);

  return (
    <div className="hs-glass-bg min-h-screen text-slate-200">
      <GlassNavbar />

      <main className="mx-auto max-w-7xl px-6 pb-20 pt-32">
        <section className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#a5b4fc]">
              <Ticket size={14} />
              Marketplace
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Upcoming Events</h1>
            <p className="mt-3 max-w-2xl text-slate-400">
              Discover handpicked experiences from Hello Snippet organizers.
            </p>
          </div>

          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              placeholder="Search events, organizers, or categories..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="glass-input w-full pl-11"
            />
          </div>
        </section>

        {isLoading ? (
          <div className="glass-card flex min-h-[280px] flex-col items-center justify-center text-center">
            <Loader className="mb-4 h-10 w-10 animate-spin text-[#818cf8]" />
            <p className="text-slate-400">Loading events...</p>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="glass-card flex min-h-[280px] flex-col items-center justify-center text-center">
            <Ticket className="mb-4 h-12 w-12 text-slate-500" />
            <h2 className="text-2xl font-bold text-white">No events found</h2>
            <p className="mt-2 max-w-md text-slate-400">
              Try a different search, or check back when organizers publish more events.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6 text-sm font-medium text-slate-400">
              Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <article key={event.id} className="glass-card group flex flex-col overflow-hidden">
                  <div className="relative -mx-6 -mt-6 mb-4 h-48 overflow-hidden">
                    <img
                      src={event.image_url || fallbackImage}
                      alt={event.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                      {event.category || 'Event'}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col">
                    <h2 className="mb-2 text-2xl font-bold text-white transition-colors group-hover:text-[#818cf8]">
                      {event.title}
                    </h2>
                    <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-400">
                      {event.description || `Hosted by ${getOrganizerName(event)}.`}
                    </p>

                    <div className="mb-6 space-y-2 text-sm text-slate-300">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-[#818cf8]" />
                        {formatEventDate(event.start_date)}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-[#818cf8]" />
                        <span className="line-clamp-1">{event.location}</span>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
                      <div>
                        <span className="block text-xs font-bold uppercase tracking-widest text-slate-400">Price</span>
                        <span className="text-2xl font-bold text-white">
                          {event.price === 0 ? 'Free' : formatCurrency(event.price, event.currency || 'GHS')}
                        </span>
                      </div>
                      <button
                        onClick={() => navigate(`/event/${event.id}`)}
                        className="rounded-xl bg-[#818cf8] p-3 text-white shadow-lg transition-all hover:bg-[#a5b4fc] active:scale-90"
                        aria-label={`View ${event.title}`}
                      >
                        <ArrowRight className="transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default HomePage;
