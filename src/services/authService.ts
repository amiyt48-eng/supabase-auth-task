import { supabase } from "../lib/supabase";

export const sendResetEmail = async (email: string) => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: "http://localhost:5173/reset-password",
  });

  console.log("Reset Response:", data);
  console.log("Reset Error:", error);

  return { data, error };
};

export const updatePassword = async (password: string) => {
  return await supabase.auth.updateUser({
    password,
  });
};