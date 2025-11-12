import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import UserManagement from '../components/Admin/UserManagement';
import StatsCard from '../components/Common/StatsCard';
import { Users, UserCheck, UserX, Shield } from 'lucide-react';
import { useUsers } from '../hooks/useUsers';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { users } = useUsers();

  const stats = {
    totalUsers: users.length,
    adminUsers: users.filter(u => u.role === 'admin').length,
    activeUsers: users.filter(u => u.isActive).length,
    pendingUsers: users.filter(u => !u.isActive).length,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Manage users and system settings</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Users"
          value={stats.totalUsers}
          icon={Users}
          color="blue"
        />
        <StatsCard
          title="Admin Users"
          value={stats.adminUsers}
          icon={Shield}
          color="purple"
        />
        <StatsCard
          title="Active Users"
          value={stats.activeUsers}
          icon={UserCheck}
          color="green"
        />
        <StatsCard
          title="Pending Users"
          value={stats.pendingUsers}
          icon={UserX}
          color="yellow"
        />
      </div>

      {/* User Management */}
      <UserManagement />
    </div>
  );
};

export default AdminDashboard;