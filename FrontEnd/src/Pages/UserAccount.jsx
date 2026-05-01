import React, { useState, useEffect } from "react";
import ChangePassword from "../components/ChangePassword";
import AboutPlan from "../components/AboutPlan";

const UserAccount = () => {
  const [user, setUser] = useState({
    name: '',
    email: ''
  });

  const [role, setRole] = useState("");

  useEffect(() => {
    const UserData = window.localStorage.getItem("userData");
    const UserDataObj = JSON.parse(UserData);

    const storedName = UserDataObj?.fullName?.replace(/"/g, '') || '';
    const storedEmail = UserDataObj?.email?.replace(/"/g, '') || '';
    const storedRole = UserDataObj?.role || '';

    setUser({ name: storedName, email: storedEmail });
    setRole(storedRole);
  }, []);

  return (
    <div className="min-h-screen bg-[#1a191b] text-white">
      <div className="max-w-3xl mx-auto p-6 bg-[#1a191b] shadow-md rounded-lg mt-8">
        <h1 className="text-2xl font-bold text-white mb-6 text-center pt-5">User Account</h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white font-bold">Name</label>
            <input
              type="text"
              name="name"
              value={user.name}
              disabled
              className="mt-1 w-full p-2 border rounded-md font-bold text-white bg-[#FFC107]"
            />
          </div>

          <div>
            <label className="block text-white font-bold">Email</label>
            <input
              type="email"
              name="email"
              value={user.email}
              disabled
              className="mt-1 w-full p-2 border rounded-md text-white bg-[#FFC107] font-bold"
            />
          </div>
        </div>

        {role === "Client" && <AboutPlan />}

        <ChangePassword />
      </div>
    </div>
  );
};

export default UserAccount;
