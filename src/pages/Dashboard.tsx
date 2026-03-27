import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { useAuth } from '../contexts/useAuth';
import { supabase, Teacher } from '../lib/supabase';
import { Users, GraduationCap, BookOpen, Calendar } from 'lucide-react';

export function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Teacher | null>(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTeachers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (user) {
        const { data: teacherData } = await supabase
          .from('teachers')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();

        setProfile(teacherData);

        const { count: userCount } = await supabase
          .from('teachers')
          .select('*', { count: 'exact', head: true });

        setStats({
          totalUsers: userCount || 0,
          totalTeachers: userCount || 0,
        });
      }
      setLoading(false);
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="app-shell min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center h-[28rem] px-4">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-700"></div>
            <p className="mt-4 text-sm uppercase tracking-[0.18em] text-slate-500">Fetching dashboard</p>
            <p className="mt-2 text-slate-700">Pulling your latest profile and stats...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-rise">
          <h1 className="text-4xl font-bold text-emerald-950">
            Welcome back, {profile?.first_name || 'User'}!
          </h1>
          <p className="mt-2 text-slate-700">
            Here is a quick snapshot of your academic management workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass-card rounded-2xl p-6 border border-white/70 hover:shadow-xl transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-teal-700" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-emerald-950">{stats.totalUsers}</h3>
            <p className="text-slate-700 text-sm mt-1">Total Users</p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/70 hover:shadow-xl transition">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-emerald-700" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-emerald-950">{stats.totalTeachers}</h3>
            <p className="text-slate-700 text-sm mt-1">Total Teachers</p>
          </div>

          {profile && (
            <>
              <div className="glass-card rounded-2xl p-6 border border-white/70 hover:shadow-xl transition">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-amber-700" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-emerald-950">{profile.subject}</h3>
                <p className="text-slate-700 text-sm mt-1">Your Subject</p>
              </div>

              <div className="glass-card rounded-2xl p-6 border border-white/70 hover:shadow-xl transition">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-cyan-700" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-emerald-950">{profile.year_joined}</h3>
                <p className="text-slate-700 text-sm mt-1">Year Joined</p>
              </div>
            </>
          )}
        </div>

        {profile && (
          <div className="glass-card rounded-2xl p-6 border border-white/70 animate-rise">
            <h2 className="text-xl font-bold text-emerald-950 mb-4">Your Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-600 mb-1">Full Name</p>
                <p className="font-medium text-slate-900">
                  {profile.first_name} {profile.last_name}
                </p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Email</p>
                <p className="font-medium text-slate-900">{user?.email}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">University</p>
                <p className="font-medium text-slate-900">{profile.university_name}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Gender</p>
                <p className="font-medium text-slate-900">{profile.gender}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Subject</p>
                <p className="font-medium text-slate-900">{profile.subject}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Phone</p>
                <p className="font-medium text-slate-900">{profile.phone || 'N/A'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
