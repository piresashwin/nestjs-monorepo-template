import { Mail, Shield, MoreVertical } from 'lucide-react';

interface UserListProps {
  users: any[];
  isLoading: boolean;
}

export function UserList({ users, isLoading }: UserListProps) {
  if (isLoading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center space-y-4">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 text-sm font-medium">Loading users...</p>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 mb-4">
          <Mail className="w-8 h-8 text-slate-500" />
        </div>
        <h3 className="text-lg font-semibold">No users found</h3>
        <p className="text-slate-400 max-w-xs mx-auto mt-2">Get started by creating your first system user.</p>
      </div>
    );
  }

  return (
    <table className="w-full text-left">
      <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase tracking-wider">
        <tr>
          <th className="px-6 py-4 font-semibold">User</th>
          <th className="px-6 py-4 font-semibold">Role</th>
          <th className="px-6 py-4 font-semibold">Created</th>
          <th className="px-6 py-4 font-semibold text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-800">
        {users.map((user) => (
          <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
            <td className="px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xs">
                  {user.email[0].toUpperCase()}
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-slate-200">{user.email}</span>
                  <span className="text-xs text-slate-500">ID: {user.id.slice(0, 8)}...</span>
                </div>
              </div>
            </td>
            <td className="px-6 py-4">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                <Shield className="w-3 h-3" />
                Member
              </span>
            </td>
            <td className="px-6 py-4 text-sm text-slate-400">
              Just now
            </td>
            <td className="px-6 py-4 text-right">
              <button className="text-slate-500 hover:text-slate-200 transition-colors p-1">
                <MoreVertical className="w-5 h-5" />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
