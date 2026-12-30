"use client";

import { useRouter } from "next/navigation";
import { ProfileForm, type ProfileValues } from "@/components/ProfileForm";

export function ProfileContinue({ initial }: { initial: ProfileValues }) {
  const router = useRouter();
  return (
    <ProfileForm
      initial={initial}
      submitLabel="Guardar y continuar"
      onSaved={() => router.push("/presupuestar")}
    />
  );
}
