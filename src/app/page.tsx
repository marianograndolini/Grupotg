"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthFrame } from "@/components/AuthFrame";

export default function AccessPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await fetch("/api/auth/request-code", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as {
        error?: string;
        message?: string;
        localCode?: string;
      };
      if (!response.ok) {
        setError(data.error ?? "No se pudo enviar el código.");
        return;
      }
      sessionStorage.setItem("tg_pending_email", email.trim().toLowerCase());
      if (data.localCode) sessionStorage.setItem("tg_local_code", data.localCode);
      else sessionStorage.removeItem("tg_local_code");
      if (data.message) sessionStorage.setItem("tg_code_message", data.message);
      router.push("/codigo");
    } catch {
      setError("No se pudo conectar. Probá de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthFrame
      title="Ingresá con tu mail"
      subtitle="Te enviamos un código de verificación para entrar al presupuestador."
    >
      <form onSubmit={onSubmit} className="grid gap-4">
        <label className="grid gap-2 text-sm">
          Mail
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="rounded-xl border border-[var(--line)] bg-white px-3 py-3 outline-none focus:border-[var(--bronze)]"
            placeholder="nombre@empresa.com"
          />
        </label>
        {error ? <p className="text-sm text-red-800">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="rounded-xl bg-[var(--ink)] px-4 py-3 text-white disabled:opacity-60"
        >
          {pending ? "Enviando…" : "Enviar código"}
        </button>
      </form>
    </AuthFrame>
  );
}
