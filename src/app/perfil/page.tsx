import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AuthFrame } from "@/components/AuthFrame";
import { ProfileContinue } from "./ProfileContinue";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");
  if (user.profileComplete) redirect("/presupuestar");

  return (
    <AuthFrame
      title="Tus datos"
      subtitle="Completá nombre, apellido y teléfono para armar presupuestos."
    >
      <ProfileContinue
        initial={{
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
        }}
      />
    </AuthFrame>
  );
}
