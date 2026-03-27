import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { DataTable } from '../components/DataTable';
import { supabase } from '../lib/supabase';
import { Users as UsersIcon } from 'lucide-react';

interface UserWithTeacher {
  id: string;
  email: string;
  created_at: string;
  first_name: string;
  last_name: string;
}

export function UsersPage() {
  const [users, setUsers] = useState<UserWithTeacher[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data } = await supabase
        .from('users_with_teachers')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) {
        setUsers(data);
      }

      setLoading(false);
    };

    fetchUsers();
  }, []);

  const columns = [
    {
      header: 'ID',
      accessor: (row: UserWithTeacher) => (
        <span className="font-mono text-xs">{row.id.slice(0, 8)}...</span>
      ),
    },
    {
      header: 'First Name',
      accessor: 'first_name' as keyof UserWithTeacher,
      className: 'font-medium text-gray-900',
    },
    {
      header: 'Last Name',
      accessor: 'last_name' as keyof UserWithTeacher,
      className: 'font-medium text-gray-900',
    },
    {
      header: 'Email',
      accessor: 'email' as keyof UserWithTeacher,
      className: 'text-gray-600',
    },
    {
      header: 'Created At',
      accessor: (row: UserWithTeacher) => (
        <span className="text-gray-600">
          {new Date(row.created_at).toLocaleDateString()}
        </span>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="app-shell min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center h-[28rem] px-4">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-700"></div>
            <p className="mt-4 text-sm uppercase tracking-[0.18em] text-slate-500">Syncing records</p>
            <p className="mt-2 text-slate-700">Preparing user directory...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-rise">
          <div className="flex items-center space-x-4">
          <div className="w-12 h-12 hero-gradient rounded-xl flex items-center justify-center shadow-md">
            <UsersIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-emerald-950">Users</h1>
              <p className="text-slate-700">Review and search all registered accounts</p>
            </div>
          </div>

          <div className="inline-flex items-center rounded-full border border-teal-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-teal-800">
            {users.length} {users.length === 1 ? 'record' : 'records'}
          </div>
        </div>

        <DataTable<UserWithTeacher>
          data={users}
          columns={columns}
          searchKeys={['first_name', 'last_name', 'email']}
          pageSize={10}
        />
      </div>
    </div>
  );
}
