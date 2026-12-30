"use client";

import { FormEvent, useState } from "react";

export type ProfileValues = {
  firstName: string;
  lastName: string;
  phone: string;
};

export function ProfileForm({
  initial,
  submitLabel,
  onSaved,
}: {
  initial: ProfileValues;
  submitLabel: string;
  onSaved: (values: ProfileValues) => void;
}) {
  const [values, setValues] = useState(initial);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSaved(false);
    setPending(true);
    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as { error?: string; user?: ProfileValues };
      if (!response.ok || !data.user) {
        setError(data.error ?? "No se pudieron guardar los datos.");
        return;
      }
      setValues({
        firstName: data.user.firstName,
        lastName: data.user.lastName,
        phone: data.user.phone,
      });
      setSaved(true);
      onSaved(data.user);
    } catch {
      setError("No se pudo conectar. Probá de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="grid gap-2 text-sm">
        Nombre
        <input
          required
          value={values.firstName}
          onChange={(event) => setValues((current) => ({ ...current, firstName: event.target.value }))}
          className="rounded-xl border border-[var(--line)] bg-white px-3 py-3 outline-none focus:border-[var(--bronze)]"
          autoComplete="given-name"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Apellido
        <input
          required
          value={values.lastName}
          onChange={(event) => setValues((current) => ({ ...current, lastName: event.target.value }))}
          className="rounded-xl border border-[var(--line)] bg-white px-3 py-3 outline-none focus:border-[var(--bronze)]"
          autoComplete="family-name"
        />
      </label>
      <label className="grid gap-2 text-sm">
        Teléfono
        <input
          required
          value={values.phone}
          onChange={(event) => setValues((current) => ({ ...current, phone: event.target.value }))}
          className="rounded-xl border border-[var(--line)] bg-white px-3 py-3 outline-none focus:border-[var(--bronze)]"
          autoComplete="tel"
          placeholder="11 5555 5555"
        />
      </label>
      {error ? <p className="text-sm text-red-800">{error}</p> : null}
      {saved ? <p className="text-sm text-[var(--bronze-dark)]">Datos guardados.</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-[var(--ink)] px-4 py-3 text-white disabled:opacity-60"
      >
        {pending ? "Guardando…" : submitLabel}
      </button>
    </form>
  );
}
