import { useState } from 'react';
import { useUsers } from '../hooks/use-users';
import { UserList } from '../components/user-list';
import { CreateUserDialog } from '../components/create-user-dialog';
import { Plus } from 'lucide-react';

export function IdentityPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data, isLoading } = useUsers();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Identity Management</h2>
          <p className="text-slate-400">Manage your system users and their authentication state.</p>
        </div>
        <button 
          onClick={() => setIsDialogOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create User
        </button>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden backdrop-blur-sm">
        <UserList users={data?.data || []} isLoading={isLoading} />
      </div>

      {isDialogOpen && (
        <CreateUserDialog onClose={() => setIsDialogOpen(false)} />
      )}
    </div>
  );
}
