import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Search, Ticket } from 'lucide-react';

const GlassNavbar = () => {
  const location = useLocation();
  const isMarketplace = location.pathname === '/HomePage' || location.pathname === '/events';
  const isAdmin = location.pathname.startsWith('/dashboard/organizer') || location.pathname.startsWith('/admin');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 sm:px-6">
      <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-3 font-display text-xl font-bold text-white sm:text-2xl">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#818cf8] text-sm font-black text-white shadow-lg shadow-[#818cf8]/25">
            HS
          </div>
          <span className="hidden sm:inline">Hello Snippet</span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <Link
            to="/events"
            className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
              isMarketplace ? 'text-[#818cf8]' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span className="hidden sm:inline">Events</span>
            <Search size={16} />
          </Link>
          <Link
            to="/admin"
            className={`btn-secondary flex items-center gap-2 px-3 py-2 text-sm sm:px-4 ${
              isAdmin ? 'border-[#818cf8]/50 bg-[#818cf8]/20 text-white' : ''
            }`}
          >
            <span className="hidden sm:inline">{isAdmin ? 'Studio Active' : 'Organizer Studio'}</span>
            <LayoutDashboard size={16} />
          </Link>
          <Link
            to="/signin"
            className="hidden rounded-xl border border-white/10 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white sm:flex"
            aria-label="Sign in"
          >
            <Ticket size={18} />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default GlassNavbar;
