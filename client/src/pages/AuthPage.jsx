
import { useState } from 'react';
import { CalendarDays, Mail, Lock, Building2, Phone, ArrowRight, Eye, EyeOff } from 'lucide-react';
import api from '../services/api';

export default function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    organizationName: '',
    email: '',
    phone: '',
    password: '',
    description: '',
  });

  const updateField = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'signup' && form.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    setLoading(true);

    try {
      const endpoint = mode === 'signup' ? '/auth/signup' : '/auth/login';

      const payload =
        mode === 'signup'
          ? form
          : { email: form.email, password: form.password };

      const response = await api.post(endpoint, payload);

      localStorage.setItem('token', response.data.token);
      onAuthenticated();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Left panel */}
        <section className="hidden flex-col justify-between bg-gradient-to-br from-violet-700 to-indigo-900 p-10 text-white md:flex">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <CalendarDays size={25} />
            </div>
            <span className="text-xl font-bold">Evently</span>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-violet-200">
              Event management made simple
            </p>
            <h1 className="text-4xl font-bold leading-tight">
              Bring people together. Create memorable events.
            </h1>
            <p className="mt-5 leading-7 text-violet-100">
              Create events, publish beautiful landing pages and manage
              participant registrations from one simple dashboard.
            </p>
          </div>

          <p className="text-sm text-violet-200">
            Evently · Your event workspace
          </p>
        </section>

        {/* Form panel */}
        <section className="p-6 sm:p-10">
          <div className="mb-8 flex items-center gap-3 md:hidden">
            <div className="rounded-xl bg-violet-600 p-3 text-white">
              <CalendarDays size={23} />
            </div>
            <span className="text-xl font-bold">Evently</span>
          </div>

          <div className="mb-7">
            <h2 className="text-3xl font-bold text-slate-900">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {mode === 'login'
                ? 'Sign in to manage your organization events.'
                : 'Register your organization to get started.'}
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`rounded-lg py-3 text-sm font-semibold transition ${
                mode === 'login'
                  ? 'bg-white text-violet-700 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`rounded-lg py-3 text-sm font-semibold transition ${
                mode === 'signup'
                  ? 'bg-white text-violet-700 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {mode === 'signup' && (
              <>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Organization Name
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3.5 text-slate-400" size={19} />
                    <input
                      name="organizationName"
                      value={form.organizationName}
                      onChange={updateField}
                      required
                      placeholder="Your organization name"
                      className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3.5 text-slate-400" size={19} />
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={updateField}
                      required
                      placeholder="Your contact number"
                      className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Description (Optional)
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={updateField}
                    rows="2"
                    placeholder="Tell us about your organization"
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
                  />
                </div>
              </>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-slate-400" size={19} />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  required
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-slate-400" size={19} />
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={updateField}
                  required
                  minLength="8"
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-12 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-400"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
              {mode === 'signup' && (
                <p className="mt-2 text-xs text-slate-400">
                  Use at least 8 characters.
                </p>
              )}
            </div>

            {error && (
              <div role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? 'Please wait...'
                : mode === 'login'
                  ? 'Login to Dashboard'
                  : 'Create Organization Account'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            By continuing, you agree to use this platform responsibly.
          </p>
        </section>
      </div>
    </main>
  );
}
