
import { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  PanelsTopLeft,
  ClipboardList,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  MapPin,
  Clock3,
  MoreHorizontal,
  ChevronRight,
  X,
  Ticket,
  Menu,
  CircleHelp,
  CalendarPlus,
  LogOut,
} from 'lucide-react';

const initialEvents = [
  {
    id: 1,
    name: 'Tech Innovation Summit',
    category: 'Technology',
    date: '18 Dec 2026',
    venue: 'India Expo Centre, Greater Noida',
    registrations: 248,
    capacity: 300,
    status: 'Published',
    color: 'bg-violet-100 text-violet-700',
  },
  {
    id: 2,
    name: 'Design & Creative Conference',
    category: 'Design',
    date: '22 Dec 2026',
    venue: 'The Grand, New Delhi',
    registrations: 120,
    capacity: 200,
    status: 'Published',
    color: 'bg-orange-100 text-orange-700',
  },
  {
    id: 3,
    name: 'Startup Founders Meetup',
    category: 'Business',
    date: '28 Dec 2026',
    venue: 'Online Event',
    registrations: 86,
    capacity: 150,
    status: 'Draft',
    color: 'bg-blue-100 text-blue-700',
  },
];

const sampleRegistrations = [
  {
    name: 'Aarav Sharma',
    email: 'aarav@gmail.com',
    event: 'Tech Innovation Summit',
    ticket: 'Student Pass',
    initials: 'AS',
    color: 'bg-violet-100 text-violet-700',
  },
  {
    name: 'Priya Verma',
    email: 'priya@gmail.com',
    event: 'Design & Creative Conference',
    ticket: 'General Pass',
    initials: 'PV',
    color: 'bg-pink-100 text-pink-700',
  },
  {
    name: 'Rohan Gupta',
    email: 'rohan@gmail.com',
    event: 'Tech Innovation Summit',
    ticket: 'VIP Pass',
    initials: 'RG',
    color: 'bg-blue-100 text-blue-700',
  },
];

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My Events', icon: CalendarDays },
  { label: 'Participants', icon: Users },
  { label: 'Landing Page Builder', icon: PanelsTopLeft },
  { label: 'Registration Forms', icon: ClipboardList },
];

function Dashboard() {
  const [activeNav, setActiveNav] = useState('Overview');
  const [events, setEvents] = useState(initialEvents);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [formError, setFormError] = useState('');

  const filteredEvents = useMemo(() => {
    return events.filter((event) =>
      event.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [events, search]);

  const totalRegistrations = events.reduce(
    (total, event) => total + event.registrations,
    0
  );

  const publishedEvents = events.filter(
    (event) => event.status === 'Published'
  ).length;

  const stats = [
    {
      label: 'Total Events',
      value: events.length,
      note: 'Events created',
      icon: CalendarDays,
      color: 'bg-violet-50 text-violet-600',
    },
    {
      label: 'Published Events',
      value: publishedEvents,
      note: 'Currently published',
      icon: Ticket,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Total Registrations',
      value: totalRegistrations.toLocaleString('en-IN'),
      note: 'Across all events',
      icon: Users,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Upcoming Events',
      value: events.length,
      note: 'Events in your list',
      icon: Clock3,
      color: 'bg-orange-50 text-orange-600',
    },
  ];

  function handleCreateEvent(e) {
    e.preventDefault();
    setFormError('');

    const formData = new FormData(e.currentTarget);
    const eventName = formData.get('name')?.trim();
    const eventDate = formData.get('date');
    const venue = formData.get('venue')?.trim();
    const capacity = Number(formData.get('capacity'));

    if (!eventName || !eventDate || !venue || capacity < 1) {
      setFormError('Please enter valid event details.');
      return;
    }

    const formattedDate = new Date(
      `${eventDate}T00:00:00`
    ).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newEvent = {
      id: Date.now(),
      name: eventName,
      category: formData.get('category'),
      date: formattedDate,
      venue,
      registrations: 0,
      capacity,
      status: 'Draft',
      color: 'bg-indigo-100 text-indigo-700',
    };

    setEvents((previous) => [newEvent, ...previous]);
    setShowModal(false);
    setActiveNav('Overview');
  }

  function handleLogout() {
    localStorage.removeItem('token');
    window.location.reload();
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 flex-col border-r border-slate-200 bg-white ${
          mobileMenu ? 'flex' : 'hidden'
        } lg:flex`}
      >
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
            <CalendarDays size={23} />
          </div>

          <div>
            <h1 className="text-lg font-bold">Evently</h1>
            <p className="text-xs text-slate-400">Event Management</p>
          </div>

          <button
            onClick={() => setMobileMenu(false)}
            className="ml-auto rounded-lg p-2 hover:bg-slate-100 lg:hidden"
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.label;

              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setActiveNav(item.label);
                    setMobileMenu(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                    active
                      ? 'bg-violet-50 text-violet-700'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon size={19} />
                  {item.label}

                  {active && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-violet-600" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <button
            onClick={() => setActiveNav('Help & Support')}
            className="mb-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-slate-50"
          >
            <CircleHelp size={19} />
            Help & Support
          </button>

          <button
            onClick={() => setActiveNav('Settings')}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-slate-50"
          >
            <Settings size={19} />
            Settings
          </button>

          <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-200 font-bold text-violet-800">
              TG
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Organization</p>
              <p className="text-xs text-slate-400">Organization account</p>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
        />
      )}

      {/* Main content */}
      <div className="min-h-screen lg:pl-64">

        {/* Top navigation */}
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div>
              <p className="text-xs text-slate-400">
                Workspace / {activeNav}
              </p>
              <h2 className="text-lg font-bold">{activeNav}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 md:flex">
              <Search size={17} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events..."
                className="w-36 bg-transparent text-sm outline-none"
              />
            </div>

            <button
              aria-label="Notifications"
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-violet-600" />
            </button>

            <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700 sm:flex">
              TG
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] p-5 md:p-8">

          {activeNav === 'Overview' ? (
            <>
              {/* Welcome section */}
              <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="mb-1 text-sm text-slate-500">
                    Your organization workspace
                  </p>

                  <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                    Welcome back! 👋
                  </h1>

                  <p className="mt-2 text-sm text-slate-500">
                    Here&apos;s what&apos;s happening with your events.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setFormError('');
                    setShowModal(true);
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
                >
                  <Plus size={19} />
                  Create New Event
                </button>
              </div>

              {/* Statistics */}
              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-medium text-slate-500">
                            {stat.label}
                          </p>

                          <h3 className="mt-3 text-3xl font-bold tracking-tight">
                            {stat.value}
                          </h3>
                        </div>

                        <div className={`rounded-xl p-3 ${stat.color}`}>
                          <Icon size={21} />
                        </div>
                      </div>

                      <p className="mt-4 text-xs text-slate-400">
                        {stat.note}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Promotional banner */}
              <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-700 to-indigo-600 p-6 text-white shadow-lg md:p-8">
                <div className="relative z-10 max-w-xl">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                    YOUR EVENT WORKSPACE
                  </span>

                  <h2 className="mt-4 text-2xl font-bold md:text-3xl">
                    Bring your next big event to life.
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-violet-100">
                    Create beautiful event pages, collect registrations
                    and manage participants — all in one place.
                  </p>

                  <button
                    onClick={() => setShowModal(true)}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
                  >
                    <CalendarPlus size={18} />
                    Create an event
                    <ArrowUpRight size={16} />
                  </button>
                </div>

                <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
                <div className="pointer-events-none absolute -bottom-32 right-36 h-64 w-64 rounded-full bg-white/10" />
              </div>

              {/* Events and participants */}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* Events table */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white xl:col-span-2">
                  <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                    <div>
                      <h2 className="font-bold">Your Events</h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Manage and track your events
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveNav('My Events')}
                      className="flex items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-800"
                    >
                      View all <ChevronRight size={16} />
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left">
                      <thead>
                        <tr className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
                          <th className="px-5 py-4 font-semibold">Event</th>
                          <th className="px-5 py-4 font-semibold">Date & Venue</th>
                          <th className="px-5 py-4 font-semibold">Registrations</th>
                          <th className="px-5 py-4 font-semibold">Status</th>
                          <th className="px-5 py-4 font-semibold"></th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {filteredEvents.map((event) => {
                          const percentage = Math.min(
                            Math.round(
                              (event.registrations / event.capacity) * 100
                            ),
                            100
                          );

                          return (
                            <tr key={event.id} className="hover:bg-slate-50">
                              <td className="px-5 py-4">
                                <div className="flex items-center gap-3">
                                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${event.color}`}>
                                    <CalendarDays size={19} />
                                  </div>

                                  <div>
                                    <p className="text-sm font-semibold text-slate-800">
                                      {event.name}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                      {event.category}
                                    </p>
                                  </div>
                                </div>
                              </td>

                              <td className="px-5 py-4">
                                <p className="text-sm font-medium">
                                  {event.date}
                                </p>
                                <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                                  <MapPin size={12} />
                                  {event.venue}
                                </p>
                              </td>

                              <td className="px-5 py-4">
                                <p className="text-sm font-semibold">
                                  {event.registrations}/{event.capacity}
                                </p>

                                <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                                  <div
                                    className="h-full rounded-full bg-violet-500"
                                    style={{ width: `${percentage}%` }}
                                  />
                                </div>
                              </td>

                              <td className="px-5 py-4">
                                <span
                                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                    event.status === 'Published'
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-amber-50 text-amber-700'
                                  }`}
                                >
                                  {event.status}
                                </span>
                              </td>

                              <td className="px-5 py-4">
                                <button
                                  aria-label={`More options for ${event.name}`}
                                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                                >
                                  <MoreHorizontal size={19} />
                                </button>
                              </td>
                            </tr>
                          );
                        })}

                        {filteredEvents.length === 0 && (
                          <tr>
                            <td
                              colSpan="5"
                              className="p-8 text-center text-sm text-slate-400"
                            >
                              No events found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Recent registrations */}
                <section className="rounded-2xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between border-b border-slate-100 p-5">
                    <div>
                      <h2 className="font-bold">Recent Registrations</h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Latest participant activity
                      </p>
                    </div>

                    <button
                      onClick={() => setActiveNav('Participants')}
                      className="text-sm font-semibold text-violet-600"
                    >
                      View all
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100 px-5">
                    {sampleRegistrations.map((person) => (
                      <div key={person.email} className="flex gap-3 py-4">
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${person.color}`}>
                          {person.initials}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold">
                            {person.name}
                          </p>
                          <p className="truncate text-xs text-slate-400">
                            {person.email}
                          </p>
                          <p className="mt-2 truncate text-xs text-violet-600">
                            {person.event}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {person.ticket}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="mt-8 flex items-center gap-2 text-xs text-slate-400">
                <Clock3 size={14} />
                Dashboard preview · Sample data until database integration.
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                <LayoutDashboard size={26} />
              </div>

              <h2 className="mt-5 text-xl font-bold">{activeNav}</h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                This section will be developed in the next phase.
                The dashboard overview is available now.
              </p>

              <button
                onClick={() => setActiveNav('Overview')}
                className="mt-5 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
              >
                Back to Overview
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Create Event Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Create New Event</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Add basic event information.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Event name
                </label>
                <input
                  name="name"
                  required
                  placeholder="e.g. Annual Technology Summit"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Category
                </label>
                <select
                  name="category"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
                >
                  <option value="">Select a category</option>
                  <option>Technology</option>
                  <option>Business</option>
                  <option>Education</option>
                  <option>Design</option>
                  <option>Music</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Event date
                  </label>
                  <input
                    name="date"
                    type="date"
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium">
                    Start time
                  </label>
                  <input
                    name="time"
                    type="time"
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Venue / Location
                </label>
                <input
                  name="venue"
                  required
                  placeholder="Enter event location"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium">
                  Maximum capacity
                </label>
                <input
                  name="capacity"
                  type="number"
                  min="1"
                  defaultValue="100"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
                />
              </div>

              {formError && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {formError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
                >
                  Create Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
