"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleLogout = () => {
    // Implement standard logout
    router.push("/");
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure you want to permanently delete your account? This action cannot be undone.")) {
      // Implement account deletion
      router.push("/");
    }
  };

  const handleRemoveData = () => {
    if (confirm("Are you sure you want to remove all your personal and dashboard data?")) {
      // Implement data removal
      alert("Data removed successfully.");
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    // Implement password change
    alert("Password updated successfully.");
    setCurrentPassword("");
    setNewPassword("");
  };

  return (
    <div className="flex flex-col gap-8 max-w-3xl mx-auto w-full">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your account preferences and security.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col gap-6">
        {/* Security / Change Password */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Security</h2>
          <form onSubmit={handleChangePassword} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
              <input 
                type="password" 
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input 
                type="password" 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <button 
              type="submit" 
              className="bg-[#1C1C1E] self-start text-white px-6 py-2 rounded-xl text-sm font-medium shadow-sm hover:bg-black transition-colors"
            >
              Update Password
            </button>
          </form>
        </div>

        <hr className="border-gray-100" />

        {/* Account Data */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Data Management</h2>
          <div className="flex justify-between items-center bg-yellow-50 p-4 rounded-xl border border-yellow-100">
            <div>
              <h3 className="font-bold text-yellow-800">Clear Workspace Data</h3>
              <p className="text-sm text-yellow-700 mt-1">This will delete all saved configurations, cached intelligence, and dashboard preferences.</p>
            </div>
            <button 
              onClick={handleRemoveData}
              className="bg-yellow-200 text-yellow-800 hover:bg-yellow-300 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
            >
              Remove Data
            </button>
          </div>
        </div>

        <hr className="border-gray-100" />

        {/* Danger Zone */}
        <div>
          <h2 className="text-xl font-bold text-red-600 mb-4">Danger Zone</h2>
          <div className="flex justify-between items-center bg-red-50 p-4 rounded-xl border border-red-100 mb-4">
            <div>
              <h3 className="font-bold text-red-800">Delete Account</h3>
              <p className="text-sm text-red-700 mt-1">Permanently remove your account and all associated data. This action is irreversible.</p>
            </div>
            <button 
              onClick={handleDeleteAccount}
              className="bg-red-200 text-red-800 hover:bg-red-300 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
            >
              Delete Account
            </button>
          </div>
        </div>

        {/* Logout */}
        <div className="mt-4 flex justify-center">
            <button 
              onClick={handleLogout}
              className="w-full sm:w-auto bg-gray-100 text-gray-700 border border-gray-200 px-8 py-3 rounded-xl font-bold text-sm hover:bg-gray-200 transition-colors"
            >
              Log Out
            </button>
        </div>
      </div>
    </div>
  );
}
