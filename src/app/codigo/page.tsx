"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthFrame } from "@/components/AuthFrame";

export default function CodePage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [localCode, setLocalCode] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const pendingEmail = sessionStorage.getItem("tg_pending_email") ?? "";
    if (!pendingEmail) {
      router.replace("/");
      return;
    }
    setEmail(pendingEmail);
    setMessage(sessionStorage.getItem("tg_code_message") ?? "Revisá tu mail e ingresá el código.");
    setLocalCode(sessionStorage.getItem("tg_local_code") ?? "");
  }, [router]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const data = (await response.json()) as { error?: string; profileComplete?: boolean };
      if (!response.ok) {
        setError(data.error ?? "No se pudo verificar el código.");
        return;
      }
      sessionStorage.removeItem("tg_local_code");
      sessionStorage.removeItem("tg_code_message");
      router.push(data.profileComplete ? "/presupuestar" : "/perfil");
    } catch {
      setError("No se pudo conectar. Probá de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthFrame title="Código de verificación" subtitle={message || `Enviado a ${email}`}>
      <form onSubmit={onSubmit} className="grid gap-4">
        <p className="text-sm text-[var(--muted)]">{email}</p>
        {localCode ? (
          <p className="rounded-xl border border-[var(--line)] bg-[var(--stone)] px-3 py-3 text-sm">
            Vista local sin correo conectado. Código: <strong>{localCode}</strong>
          </p>
        ) : null}
        <label className="grid gap-2 text-sm">
          Código
          <input
            inputMode="numeric"
            pattern="\d{6}"
            maxLength={6}
            required
            autoComplete="one-time-code"
            value={code}
            onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
            className="rounded-xl border border-[var(--line)] bg-white px-3 py-3 tracking-[0.4em] outline-none focus:border-[var(--bronze)]"
            placeholder="000000"
          />
        </label>
        {error ? <p className="text-sm text-red-800">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="rounded-xl bg-[var(--ink)] px-4 py-3 text-white disabled:opacity-60"
        >
          {pending ? "Verificando…" : "Verificar"}
        </button>
        <button
          type="button"
          className="text-sm text-[var(--bronze-dark)]"
          onClick={() => router.push("/")}
        >
          Usar otro mail
        </button>
      </form>
    </AuthFrame>
  );
}
