import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/useAuth';
import { UserPlus } from 'lucide-react';

export function Register() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    universityName: '',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    yearJoined: new Date().getFullYear(),
    subject: '',
    phone: '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: signUpError } = await signUp(
      formData.email,
      formData.password,
      {
        firstName: formData.firstName,
        lastName: formData.lastName,
        universityName: formData.universityName,
        gender: formData.gender,
        yearJoined: formData.yearJoined,
        subject: formData.subject,
        phone: formData.phone,
      }
    );

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
    } else {
      navigate('/dashboard');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'yearJoined' ? parseInt(value) : value,
    }));
  };

  return (
    <div className="app-shell min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] rounded-3xl overflow-hidden border border-white/60 shadow-[0_26px_70px_rgba(20,50,40,0.24)] animate-rise">
        <section className="hero-gradient text-white p-8 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="absolute -left-12 -top-12 h-44 w-44 rounded-full bg-white/20 blur-xl" />
          <div className="absolute -right-12 bottom-8 h-36 w-36 rounded-full bg-amber-200/30 blur-xl" />
          <p className="uppercase tracking-[0.22em] text-xs text-white/85 mb-4">Faculty Onboarding</p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">Create Account</h1>
          <p className="text-white/90 leading-relaxed max-w-sm">
            Register once and immediately create your teacher profile to unlock the full management dashboard.
          </p>
          <div className="mt-10 space-y-3 text-sm text-white/90">
            <p>1. Enter your academic profile details</p>
            <p>2. Submit to create auth + teacher record</p>
            <p>3. Land directly on your dashboard</p>
          </div>
        </section>

        <section className="glass-card bg-white/90 p-8 sm:p-10">
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 hero-gradient rounded-2xl mb-4 shadow-lg">
              <UserPlus className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-emerald-950 mb-2">Join Codeigniter application</h2>
            <p className="text-slate-600">Start managing records in minutes</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
                placeholder="John"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
                placeholder="Doe"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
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
              name="password"
              required
              minLength={6}
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              University Name
            </label>
            <input
              type="text"
              name="universityName"
              required
              value={formData.universityName}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
              placeholder="Stanford University"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Gender
              </label>
              <select
                name="gender"
                required
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Year Joined
              </label>
              <input
                type="number"
                name="yearJoined"
                required
                min="1900"
                max="2100"
                value={formData.yearJoined}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Subject / Department
            </label>
            <input
              type="text"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
              placeholder="Computer Science"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Phone Number (Optional)
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-teal-200 bg-white rounded-xl focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full hero-gradient text-white py-3 px-4 rounded-xl font-semibold hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="text-teal-700 hover:text-teal-800 font-semibold">
              Sign in
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
