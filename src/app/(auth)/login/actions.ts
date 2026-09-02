"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { error } = await supabase.auth.signInWithPassword(data);

  if (error) {
    // Basic error handling for now, can be improved with useActionState
    redirect("/login?error=" + encodeURIComponent(error.message));
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signup(formData: FormData) {
  const supabase = await createClient();

  const full_name = formData.get("full_name") as string;
  const phone_number = formData.get("phone_number") as string;

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    options: {
      data: {
        full_name,
        phone_number,
      },
    },
  };

  const { data: signUpData, error } = await supabase.auth.signUp(data);

  if (error) {
    redirect("/register?error=" + encodeURIComponent(error.message));
  }

  // Populate the profiles row immediately so the profile page pre-fills correctly.
  if (signUpData?.user) {
    await supabase.from("profiles").upsert({
      id: signUpData.user.id,
      full_name,
      phone_number,
      role: "client",
    });
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}
