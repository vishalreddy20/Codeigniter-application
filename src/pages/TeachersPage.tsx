import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { DataTable } from '../components/DataTable';
import { supabase, TeacherWithUser } from '../lib/supabase';
import { GraduationCap } from 'lucide-react';

export function TeachersPage() {
  const [teachers, setTeachers] = useState<TeacherWithUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      const { data } = await supabase
        .from('teachers_with_email')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) {
        setTeachers(data);
      }

      setLoading(false);
    };

    fetchTeachers();
  }, []);

  const columns = [
    {
      header: 'ID',
      accessor: (row: TeacherWithUser) => (
        <span className="font-mono text-xs">{row.id.slice(0, 8)}...</span>
      ),
    },
    {
      header: 'Name',
      accessor: (row: TeacherWithUser) => (
        <span className="font-medium text-gray-900">
          {row.first_name} {row.last_name}
        </span>
      ),
    },
    {
      header: 'Email',
      accessor: 'email' as keyof TeacherWithUser,
      className: 'text-gray-600',
    },
    {
      header: 'University',
      accessor: 'university_name' as keyof TeacherWithUser,
      className: 'text-gray-900',
    },
    {
      header: 'Gender',
      accessor: 'gender' as keyof TeacherWithUser,
      className: 'text-gray-600',
    },
    {
      header: 'Year Joined',
      accessor: 'year_joined' as keyof TeacherWithUser,
      className: 'text-gray-900',
    },
    {
      header: 'Subject',
      accessor: 'subject' as keyof TeacherWithUser,
      className: 'text-gray-900',
    },
    {
      header: 'Phone',
      accessor: (row: TeacherWithUser) => (
        <span className="text-gray-600">{row.phone || 'N/A'}</span>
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
            <p className="mt-2 text-slate-700">Preparing teacher directory...</p>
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
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-emerald-950">Teachers</h1>
              <p className="text-slate-700">Review, filter, and maintain faculty profiles</p>
            </div>
          </div>

          <div className="inline-flex items-center rounded-full border border-teal-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-teal-800">
            {teachers.length} {teachers.length === 1 ? 'record' : 'records'}
          </div>
        </div>

        <DataTable<TeacherWithUser>
          data={teachers}
          columns={columns}
          searchKeys={['first_name', 'last_name', 'email', 'university_name', 'subject']}
          pageSize={10}
        />
      </div>
    </div>
  );
}
