// import React, { useState } from 'react';
// import { useUsers } from '../../hooks/useUsers';
// import LoadingSpinner from '../Layout/LoadingSpinner';
// import StatusBadge from '../Common/StatusBadge';

// const UserManagement = () => {
//   const { users, loading, error, deleteUser, updateUserRole } = useUsers();
//   const [actionLoading, setActionLoading] = useState(null);

//   const handleDeleteUser = async (userId) => {
//     setActionLoading(userId);
//     await deleteUser(userId);
//     setActionLoading(null);
//   };

//   const handleRoleChange = async (userId, newRole) => {
//     setActionLoading(userId);
//     await updateUserRole(userId, newRole);
//     setActionLoading(null);
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <LoadingSpinner size="lg" text="Loading users..." />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
//         <div className="text-sm text-gray-500">
//           Total Users: {users.length}
//         </div>
//       </div>

//       {error && (
//         <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
//           {error}
//         </div>
//       )}

//       <div className="bg-white shadow-md rounded-lg overflow-hidden">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 User
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Email
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Role
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Status
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Actions
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {users.map((user) => (
//               <tr key={user._id} className="hover:bg-gray-50">
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="text-sm font-medium text-gray-900">{user.name}</div>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="text-sm text-gray-500">{user.email}</div>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <select
//                     value={user.role}
//                     onChange={(e) => handleRoleChange(user._id, e.target.value)}
//                     disabled={actionLoading === user._id}
//                     className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
//                   >
//                     <option value="user">User</option>
//                     <option value="admin">Admin</option>
//                   </select>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <StatusBadge 
//                     status={user.isActive ? 'active' : 'inactive'} 
//                     text={user.isActive ? 'Active' : 'Inactive'}
//                   />
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                   <button
//                     onClick={() => handleDeleteUser(user._id)}
//                     disabled={actionLoading === user._id}
//                     className="text-red-600 hover:text-red-900 disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     {actionLoading === user._id ? (
//                       <LoadingSpinner size="sm" />
//                     ) : (
//                       'Delete'
//                     )}
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
        
//         {users.length === 0 && (
//           <div className="text-center py-8 text-gray-500">
//             No users found
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UserManagement;



// import React, { useState } from 'react';
// import { useUsers } from '../../hooks/useUsers';
// import LoadingSpinner from '../Layout/LoadingSpinner';
// import StatusBadge from '../Common/StatusBadge';
// import { CheckCircle, XCircle, UserCheck, UserX } from 'lucide-react';

// const UserManagement = () => {
//   const { 
//     users, 
//     pendingUsers,
//     loading, 
//     error, 
//     deleteUser, 
//     updateUserRole,
//     approveUser,
//     rejectUser,
//     fetchPendingUsers 
//   } = useUsers();
  
//   const [actionLoading, setActionLoading] = useState(null);
//   const [activeTab, setActiveTab] = useState('all'); // 'all', 'pending'

//   const handleDeleteUser = async (userId) => {
//     setActionLoading(`delete-${userId}`);
//     await deleteUser(userId);
//     setActionLoading(null);
//   };

//   const handleRoleChange = async (userId, newRole) => {
//     setActionLoading(`role-${userId}`);
//     await updateUserRole(userId, newRole);
//     setActionLoading(null);
//   };

//   const handleApproveUser = async (userId) => {
//     setActionLoading(`approve-${userId}`);
//     await approveUser(userId);
//     setActionLoading(null);
//   };

//   const handleRejectUser = async (userId) => {
//     setActionLoading(`reject-${userId}`);
//     await rejectUser(userId);
//     setActionLoading(null);
//   };

//   const displayUsers = activeTab === 'pending' ? pendingUsers : users;

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <LoadingSpinner size="lg" text="Loading users..." />
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
//         <div className="text-sm text-gray-500">
//           {activeTab === 'all' ? `Total Users: ${users.length}` : `Pending Approval: ${pendingUsers.length}`}
//         </div>
//       </div>

//       {/* Tab Navigation */}
//       <div className="border-b border-gray-200">
//         <nav className="-mb-px flex space-x-8">
//           <button
//             onClick={() => setActiveTab('all')}
//             className={`py-2 px-1 border-b-2 font-medium text-sm ${
//               activeTab === 'all'
//                 ? 'border-blue-500 text-blue-600'
//                 : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//             }`}
//           >
//             All Users ({users.length})
//           </button>
//           <button
//             onClick={() => setActiveTab('pending')}
//             className={`py-2 px-1 border-b-2 font-medium text-sm ${
//               activeTab === 'pending'
//                 ? 'border-orange-500 text-orange-600'
//                 : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//             }`}
//           >
//             Pending Approval ({pendingUsers.length})
//           </button>
//         </nav>
//       </div>

//       {error && (
//         <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
//           {error}
//         </div>
//       )}

//       <div className="bg-white shadow-md rounded-lg overflow-hidden">
//         <table className="min-w-full divide-y divide-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 User
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Email
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Role
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Status
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Registered
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Actions
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {displayUsers.map((user) => (
//               <tr key={user._id} className="hover:bg-gray-50">
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="flex items-center">
//                     <div className="text-sm font-medium text-gray-900">{user.name}</div>
//                   </div>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="text-sm text-gray-500">{user.email}</div>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <select
//                     value={user.role}
//                     onChange={(e) => handleRoleChange(user._id, e.target.value)}
//                     disabled={actionLoading === `role-${user._id}`}
//                     className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
//                   >
//                     <option value="user">User</option>
//                     <option value="admin">Admin</option>
//                   </select>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   {user.isApproved ? (
//                     <StatusBadge 
//                       status="active" 
//                       text="Approved"
//                       icon={<CheckCircle size={14} />}
//                     />
//                   ) : (
//                     <StatusBadge 
//                       status="pending" 
//                       text="Pending"
//                       icon={<UserX size={14} />}
//                     />
//                   )}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                   {new Date(user.createdAt).toLocaleDateString()}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
//                   {!user.isApproved ? (
//                     <>
//                       <button
//                         onClick={() => handleApproveUser(user._id)}
//                         disabled={actionLoading === `approve-${user._id}`}
//                         className="text-green-600 hover:text-green-900 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
//                         title="Approve User"
//                       >
//                         {actionLoading === `approve-${user._id}` ? (
//                           <LoadingSpinner size="sm" />
//                         ) : (
//                           <UserCheck size={16} />
//                         )}
//                       </button>
//                       <button
//                         onClick={() => handleRejectUser(user._id)}
//                         disabled={actionLoading === `reject-${user._id}`}
//                         className="text-red-600 hover:text-red-900 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
//                         title="Reject User"
//                       >
//                         {actionLoading === `reject-${user._id}` ? (
//                           <LoadingSpinner size="sm" />
//                         ) : (
//                           <XCircle size={16} />
//                         )}
//                       </button>
//                     </>
//                   ) : (
//                     <button
//                       onClick={() => handleDeleteUser(user._id)}
//                       disabled={actionLoading === `delete-${user._id}`}
//                       className="text-red-600 hover:text-red-900 disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       {actionLoading === `delete-${user._id}` ? (
//                         <LoadingSpinner size="sm" />
//                       ) : (
//                         'Delete'
//                       )}
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
        
//         {displayUsers.length === 0 && (
//           <div className="text-center py-8 text-gray-500">
//             {activeTab === 'pending' ? 'No pending users for approval' : 'No users found'}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UserManagement;





import React, { useState, useEffect } from 'react';
import { useUsers } from '../../hooks/useUsers';
import LoadingSpinner from '../Layout/LoadingSpinner';
import StatusBadge from '../Common/StatusBadge';
import { CheckCircle, XCircle, UserCheck, UserX } from 'lucide-react';

const UserManagement = () => {
  const { 
    users = [], 
    pendingUsers = [],
    loading, 
    error, 
    deleteUser, 
    updateUserRole,
    approveUser,
    rejectUser,
    fetchPendingUsers 
  } = useUsers();
  
  const [actionLoading, setActionLoading] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'pending'

  // Handle authentication errors and redirect to login
  useEffect(() => {
    if (error && (error.includes('Authentication') || error.includes('401') || error.includes('token'))) {
      console.error('Authentication error detected, redirecting to login...');
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = '/login';
    }
  }, [error]);

  // Validate token on component mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token || token === "undefined" || token === "null") {
      console.error('Invalid token found, redirecting to login...');
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = '/login';
    }
  }, []);

  const handleDeleteUser = async (userId) => {
    setActionLoading(`delete-${userId}`);
    const result = await deleteUser(userId);
    if (!result.success) {
      console.error('Failed to delete user:', result.error);
    }
    setActionLoading(null);
  };

  const handleRoleChange = async (userId, newRole) => {
    setActionLoading(`role-${userId}`);
    const result = await updateUserRole(userId, newRole);
    if (!result.success) {
      console.error('Failed to update user role:', result.error);
    }
    setActionLoading(null);
  };

  const handleApproveUser = async (userId) => {
    setActionLoading(`approve-${userId}`);
    const result = await approveUser(userId);
    if (!result.success) {
      console.error('Failed to approve user:', result.error);
    }
    setActionLoading(null);
  };

  const handleRejectUser = async (userId) => {
    setActionLoading(`reject-${userId}`);
    const result = await rejectUser(userId);
    if (!result.success) {
      console.error('Failed to reject user:', result.error);
    }
    setActionLoading(null);
  };

  const displayUsers = activeTab === 'pending' ? pendingUsers : users;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" text="Loading users..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
        <div className="text-sm text-gray-500">
          {activeTab === 'all' ? `Total Users: ${users?.length || 0}` : `Pending Approval: ${pendingUsers?.length || 0}`}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'all'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            All Users ({users?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pending'
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Pending Approval ({pendingUsers?.length || 0})
          </button>
        </nav>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
          {error}
        </div>
      )}

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Registered
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {displayUsers && displayUsers.length > 0 ? (
              displayUsers.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{user.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user._id, e.target.value)}
                      disabled={actionLoading === `role-${user._id}`}
                      className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {user.isApproved ? (
                      <StatusBadge 
                        status="active" 
                        text="Approved"
                        icon={<CheckCircle size={14} />}
                      />
                    ) : (
                      <StatusBadge 
                        status="pending" 
                        text="Pending"
                        icon={<UserX size={14} />}
                      />
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    {!user.isApproved ? (
                      <>
                        <button
                          onClick={() => handleApproveUser(user._id)}
                          disabled={actionLoading === `approve-${user._id}`}
                          className="text-green-600 hover:text-green-900 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                          title="Approve User"
                        >
                          {actionLoading === `approve-${user._id}` ? (
                            <LoadingSpinner size="sm" />
                          ) : (
                            <UserCheck size={16} />
                          )}
                        </button>
                        <button
                          onClick={() => handleRejectUser(user._id)}
                          disabled={actionLoading === `reject-${user._id}`}
                          className="text-red-600 hover:text-red-900 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                          title="Reject User"
                        >
                          {actionLoading === `reject-${user._id}` ? (
                            <LoadingSpinner size="sm" />
                          ) : (
                            <XCircle size={16} />
                          )}
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        disabled={actionLoading === `delete-${user._id}`}
                        className="text-red-600 hover:text-red-900 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {actionLoading === `delete-${user._id}` ? (
                          <LoadingSpinner size="sm" />
                        ) : (
                          'Delete'
                        )}
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                  {activeTab === 'pending' ? 'No pending users for approval' : 'No users found'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;