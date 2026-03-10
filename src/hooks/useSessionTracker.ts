import { useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { SessionLog } from "../types/session";

export const useSessionTracker = () => {
  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange(
      async (event, session) => {

        if (event === "SIGNED_IN" && session?.user) {
          const startTime = Date.now();

          localStorage.setItem("sessionStart", startTime.toString());
          localStorage.setItem("userId", session.user.id);
        }

        if (event === "SIGNED_OUT") {
          const start = localStorage.getItem("sessionStart");
          const userId = localStorage.getItem("userId");

     if (start && userId) {
  const endTime = Date.now();
  const duration = (endTime - parseInt(start)) / 1000;

  const sessionData: SessionLog = {
    user_id: userId,
    session_start: new Date(parseInt(start)).toISOString(),
    session_end: new Date(endTime).toISOString(),
    duration_seconds: Math.floor(duration),
  };

  await supabase.from("session_logs").insert([sessionData]);
}

          localStorage.removeItem("sessionStart");
          localStorage.removeItem("userId");
        }

        if (event === "USER_UPDATED") {
  console.log("User updated");
}

if (event === "TOKEN_REFRESHED") {
  console.log("Session refreshed");
}
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };

    
  }, []);
};