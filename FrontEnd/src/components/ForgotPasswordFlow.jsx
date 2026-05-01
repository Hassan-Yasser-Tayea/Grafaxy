import React, { useState } from "react";

const ForgotPasswordFlow = () => {
  const [email, setEmail] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendCode = async () => {
    if (!email) {
      setMessage("Please enter your email.");
      return;
    }

    try {
      setLoading(true);
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/Users/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const result = await response.json();

      if (response.ok) {
        setCodeSent(true);
        setMessage(result.message || "Verification code sent to your email.");
      } else {
        setMessage(result.message || "Failed to send verification code.");
      }
    } catch (error) {
      setMessage("An error occurred while sending the verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!verificationCode || !newPassword || !confirmPassword) {
      setMessage("All fields are required.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const response = await fetch(`${BASE_URL}/api/Users/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: verificationCode,
          newPassword,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage(result.message || "Password reset successfully!");
      } else {
        setMessage(result.message || "Failed to reset password.");
      }
    } catch (error) {
      setMessage("An error occurred while resetting the password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto mt-20 bg-black p-8 rounded-lg shadow-lg max-w-md text-white">
      <h2 className="text-2xl font-bold mb-4">Forgot Password</h2>

      {/* Email input */}
      <div className="mb-4">
        <label className="block text-sm mb-1">Email</label>
        <input
          type="email"
          className="w-full p-2 rounded bg-gray-800 border border-gray-700"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Send Code Button */}
      {!codeSent && (
        <button
          onClick={handleSendCode}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded mb-4"
        >
          {loading ? "Sending..." : "Send Verification Code"}
        </button>
      )}

      {/* If code was sent, show verification and reset fields */}
      {codeSent && (
        <>
          <div className="mb-4">
            <label className="block text-sm mb-1">Verification Code</label>
            <input
              type="text"
              className="w-full p-2 rounded bg-gray-800 border border-gray-700"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1">New Password</label>
            <input
              type="password"
              className="w-full p-2 rounded bg-gray-800 border border-gray-700"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm mb-1">Confirm Password</label>
            <input
              type="password"
              className="w-full p-2 rounded bg-gray-800 border border-gray-700"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button
            onClick={handleResetPassword}
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </>
      )}

      {message && <p className="mt-4 text-sm text-yellow-400">{message}</p>}
    </div>
  );
};

export default ForgotPasswordFlow;
