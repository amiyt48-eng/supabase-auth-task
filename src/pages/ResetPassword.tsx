import { useState, useEffect } from "react";
import { updatePassword } from "../services/authService";
import { supabase } from "../lib/supabase";
import "../Auth.css";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

useEffect(() => {
  const handleHash = async () => {
    const hash = window.location.hash;

    if (hash && hash.includes("access_token")) {
      // Let Supabase process the token
      const { data, error } = await supabase.auth.exchangeCodeForSession(
        window.location.href
      );

      if (error) {
        setMessage("Invalid or expired reset link.");
      }
    } else {
      setMessage("Invalid or expired reset link.");
    }
  };

  handleHash();
}, []);

  const handleReset = async () => {
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    const { error } = await updatePassword(password);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Password updated successfully!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Reset Password</h2>

        <input
          type="password"
          placeholder="Enter new password"
          className="auth-input"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleReset} className="auth-button">
          Update Password
        </button>

        {message && <p className="auth-message">{message}</p>}
      </div>
    </div>
  );
}