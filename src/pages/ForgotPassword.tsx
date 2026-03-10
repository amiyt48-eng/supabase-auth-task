import { useEffect, useState } from "react";
import { sendResetEmail } from "../services/authService";
import "../Auth.css";
import { supabase } from "../lib/supabase";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
  const testConnection = async () => {
    const { data, error } = await supabase.auth.getSession();
    console.log("Session:", data);
    console.log("Error:", error);
  };

  testConnection();
}, []);


  const handleSubmit = async () => {
    if (!email.includes("@")) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setMessage("");

    const { error } = await sendResetEmail(email);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Reset link sent successfully! Check your email.");
    }

    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}