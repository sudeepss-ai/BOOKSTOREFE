import React, { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../../services/AllApi";
import AdminSidebar from "../components/AdminSidebar";

import {
  Users,
  Mail,
  Phone,
  UserRound,
  Trash2
} from "lucide-react";

import { toast } from "react-toastify";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all normal users
  const fetchUsers = async () => {
    try {
      const response = await getAllUsers();

      const data = response.data;

      const allUsers = Array.isArray(data)
        ? data
        : data.users || data.allUsers || [];

      // Exclude admin users
      const normalUsers = allUsers.filter(
        (user) => user.userType?.toLowerCase() !== "admin"
      );

      setUsers(normalUsers);

    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete user
  const handleDelete = async (id) => {
    

    try {
      await deleteUser(id);

      setUsers((prevUsers) =>
        prevUsers.filter((user) => user._id !== id)
      );

      toast.success("User deleted successfully");

    } catch (error) {
      console.log(error);
      toast.error("Failed to delete user");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8F8F5]">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">

            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Manage Users
              </h1>

              <p className="text-gray-500 mt-2">
                View and manage all registered customers.
              </p>
            </div>

            {/* Total Users */}
            <div className="bg-white px-5 py-3 rounded-xl shadow-sm border border-gray-100">

              <p className="text-sm text-gray-500">
                Total Users
              </p>

              <h2 className="text-2xl font-bold text-lime-600">
                {users.length}
              </h2>

            </div>

          </div>

          {/* Section Heading */}
          <div className="flex items-center gap-2 mb-6">

            <Users className="text-lime-600" size={23} />

            <h2 className="text-xl font-semibold text-gray-800">
              All Users
            </h2>

          </div>

          {/* Loading */}
          {loading ? (

            <div className="text-center py-16 text-gray-500">
              Loading users...
            </div>

          ) : users.length === 0 ? (

            <div className="bg-white rounded-2xl p-12 text-center">

              <Users
                size={45}
                className="mx-auto text-gray-300 mb-3"
              />

              <p className="text-gray-500">
                No users found.
              </p>

            </div>

          ) : (

            /* User Cards */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {users.map((user) => (

                <div
                  key={user._id}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >

                  {/* User Avatar */}
                  <div className="flex justify-center mb-4">

                    <div className="w-16 h-16 rounded-full bg-lime-100 flex items-center justify-center">

                      <UserRound
                        size={30}
                        className="text-lime-700"
                      />

                    </div>

                  </div>

                  {/* User Name */}
                  <div className="text-center mb-5">

                    <h3 className="text-lg font-bold text-gray-800">
                      {user.userName || user.name || user.username || "User"}
                    </h3>

                    <span className="inline-block mt-2 px-3 py-1 rounded-full bg-lime-100 text-lime-700 text-xs font-semibold">
                      Customer
                    </span>

                  </div>

                  {/* User Details */}
                  <div className="space-y-3 border-t border-gray-100 pt-4">

                    {/* Email */}
                    <div className="flex items-center gap-3">

                      <Mail
                        size={17}
                        className="text-gray-400 shrink-0"
                      />

                      <p className="text-sm text-gray-600 truncate">
                        {user.userMail || user.email || "Email unavailable"}
                      </p>

                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-3">

                      <Phone
                        size={17}
                        className="text-gray-400 shrink-0"
                      />

                      <p className="text-sm text-gray-600">
                        {user.phone || user.phoneNumber || "Not provided"}
                      </p>

                    </div>

                  </div>

                  {/* Delete User Button */}
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="w-full mt-5 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-50 text-red-500 font-medium hover:bg-red-500 hover:text-white transition-all duration-300"
                  >
                    <Trash2 size={17} />
                    Delete User
                  </button>

                </div>

              ))}

            </div>

          )}

        </div>

      </main>

    </div>
  );
};

export default AdminUsers;