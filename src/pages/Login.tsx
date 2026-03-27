import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/useAuth';
import { LogIn } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: signInError } = await signIn(email, password);

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="app-shell min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] rounded-3xl overflow-hidden border border-white/60 shadow-[0_26px_70px_rgba(20,50,40,0.25)] animate-rise">
        <section className="hero-gradient text-white p-8 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/20 blur-xl" />
          <div className="absolute -left-8 bottom-8 h-32 w-32 rounded-full bg-amber-200/25 blur-xl" />
          <p className="uppercase tracking-[0.22em] text-xs text-white/85 mb-4">Teacher Intelligence Suite</p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
            Welcome Back
          </h1>
          <p className="text-white/90 max-w-md leading-relaxed">
            Manage teacher records, track profiles, and navigate your academic operations from one clean control center.
          </p>
          <div className="mt-10 space-y-3 text-sm text-white/90">
            <p>1. Sign in with your registered email</p>
            <p>2. Open Dashboard, Users, and Teachers sections</p>
            <p>3. Use fast search and structured data tables</p>
          </div>
        </section>

        <section className="glass-card bg-white/90 p-8 sm:p-10">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 hero-gradient rounded-2xl mb-4 shadow-lg">
              <LogIn className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-emerald-950 mb-2">Sign in</h2>
            <p className="text-slate-600">Access your Codeigniter application workspace</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
                placeholder="john.doe@university.edu"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full hero-gradient text-white py-3 px-4 rounded-xl font-semibold hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-teal-700 hover:text-teal-800 font-semibold">
              Create one
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
