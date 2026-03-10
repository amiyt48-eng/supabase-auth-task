import { Routes, Route } from "react-router-dom";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import { useSessionTracker } from "./hooks/useSessionTracker";

function App() {
  useSessionTracker();

  return (
    <Routes>
      <Route path="/" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
    </Routes>
  );
}

export default App;