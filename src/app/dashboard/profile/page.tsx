import { createClient } from "@/lib/supabase/server";
import { User, Phone, Mail, Save, MessageCircle } from "lucide-react";
import { revalidatePath } from "next/cache";

export default async function DashboardProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Fetch profile data
  let profile = {
    full_name: "",
    phone_number: "",
    contact_platform: "whatsapp",
  };

  if (user) {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();
    
    if (data) {
      profile = {
        full_name: data.full_name || user.user_metadata?.full_name || "",
        phone_number: data.phone_number || user.user_metadata?.phone_number || "",
        contact_platform: data.contact_platform || "whatsapp",
      };
    } else {
      profile = {
        full_name: user.user_metadata?.full_name || "",
        phone_number: user.user_metadata?.phone_number || "",
        contact_platform: "whatsapp",
      };
    }
  }

  async function updateProfile(formData: FormData) {
    "use server";
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) return;

    const full_name = formData.get("full_name") as string;
    const phone_number = formData.get("phone_number") as string;
    const contact_platform = formData.get("contact_platform") as string;

    // Supabase will automatically create or update the profile if we use upsert
    // But since we have a trigger or we just update:
    await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        full_name,
        phone_number,
        role: 'client', // ensure role is not escalated
      });

    revalidatePath("/dashboard/profile");
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-black uppercase text-white tracking-wider">
          Mon Profil
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Gérez vos informations de contact par défaut pour vos commandes.
        </p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
        <form action={updateProfile} className="space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-sm font-black text-white uppercase border-b border-zinc-800 pb-2">
              Informations Personnelles
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Nom Complet
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <input
                    name="full_name"
                    type="text"
                    defaultValue={profile.full_name}
                    placeholder="Ahmed Ben Ali"
                    className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Email (Lecture seule)
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-600" />
                  <input
                    type="email"
                    defaultValue={user?.email}
                    disabled
                    className="h-11 w-full rounded-xl border border-zinc-800/50 bg-zinc-900/50 pl-10 pr-4 text-sm text-zinc-500 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-black text-white uppercase border-b border-zinc-800 pb-2">
              Contact de livraison
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Téléphone
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <input
                    name="phone_number"
                    type="tel"
                    defaultValue={profile.phone_number}
                    placeholder="21 345 678"
                    className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Plateforme préférée
                </label>
                <div className="relative">
                  <MessageCircle className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <select
                    name="contact_platform"
                    defaultValue={profile.contact_platform}
                    className="h-11 w-full appearance-none rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-zinc-100 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 focus:outline-none transition-all"
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="messenger">Messenger</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-2.5 text-xs font-black text-zinc-950 uppercase tracking-wider hover:bg-cyan-300 transition-colors shadow-lg"
            >
              <Save className="h-4 w-4" />
              Enregistrer les modifications
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
