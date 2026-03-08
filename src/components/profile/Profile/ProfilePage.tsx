
import React from "react";
import { useAuth } from "@/providers/AuthContext";

const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-xl w-full bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-semibold mb-4">Profile</h2>

        <div className="flex items-center mb-4">
          <img
            src={user?.photo}
            alt="Profile Picture"
            className="w-16 h-16 rounded-full mr-4"
          />
          <div>
            <h3 className="text-lg font-semibold">{user?.full_name}</h3>
            <p className="text-gray-600">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <span className="font-medium">User ID:</span>{" "}
            <span>{user?.id}</span>
          </div>

          <div>
            <span className="font-medium">Name:</span>{" "}
            <span>{user?.full_name}</span>
          </div>

          <div>
            <span className="font-medium">Email:</span>{" "}
            <span>{user?.email}</span>
          </div>

          <div>
            <span className="font-medium">Role:</span>{" "}
            <span>{user?.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
