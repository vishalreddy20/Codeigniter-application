import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/useAuth';
import { LayoutDashboard, Users, GraduationCap, LogOut } from 'lucide-react';

export function Navbar() {
  const { signOut } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/users', label: 'Users', icon: Users },
    { path: '/teachers', label: 'Teachers', icon: GraduationCap },
  ];

  return (
    <nav className="sticky top-0 z-40 border-b border-white/40 bg-white/65 backdrop-blur-xl shadow-[0_8px_24px_rgba(20,50,39,0.08)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="group flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center shadow-md">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="leading-tight">
                <p className="text-xs uppercase tracking-[0.2em] text-teal-800/80">Codeigniter</p>
                <span className="text-lg font-semibold text-emerald-950">application</span>
              </div>
            </Link>

            <div className="hidden md:flex space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                      isActive(item.path)
                        ? 'bg-teal-700 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-teal-50/80 hover:text-teal-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium text-sm">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center">
            <button
              onClick={() => signOut()}
              className="flex items-center space-x-2 px-4 py-2 text-slate-700 hover:bg-amber-100/70 hover:text-amber-900 rounded-xl transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="md:hidden border-t border-teal-100/70 bg-white/80 backdrop-blur-lg">
        <div className="flex justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center px-3 py-2 rounded-xl transition ${
                  isActive(item.path)
                    ? 'bg-teal-700 text-white'
                    : 'text-slate-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
