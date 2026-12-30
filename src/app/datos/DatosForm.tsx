"use client";

import { useRouter } from "next/navigation";
import { ProfileForm, type ProfileValues } from "@/components/ProfileForm";

export function DatosForm({ initial }: { initial: ProfileValues }) {
  const router = useRouter();
  return (
    <ProfileForm
      initial={initial}
      submitLabel="Guardar cambios"
      onSaved={() => router.refresh()}
    />
  );
}
