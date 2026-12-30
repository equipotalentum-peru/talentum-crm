"use client";

import { useState } from "react";
import { AlertCircle, X } from "lucide-react";

export type ContactDraft = {
  name: string;
  role: string;
  email: string;
  phone: string;
  primary: boolean;
};

const labelClass =
  "mb-1.5 block text-[12px] font-semibold tracking-[-0.015em] text-[#24334e]";

function Field({
  label,
  required = false,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label className={labelClass}>
        {label}
        {required && <span className="ml-1 text-[#dc5262]">*</span>}
      </label>

      {children}

      {error && (
        <p
          role="alert"
          className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#dc3545]"
        >
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   MODAL AGREGAR / EDITAR CONTACTO
========================================================= */

export function ContactModal({
  initialData,
  onClose,
  onSave,
}: {
  initialData: ContactDraft;
  onClose: () => void;
  onSave: (data: ContactDraft) => void;
}) {
  const [draft, setDraft] = useState(initialData);

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactDraft, string>>
  >({});

  const isEditing = Boolean(initialData.name.trim());

  const modalInputClass = (invalid: boolean) =>
    `h-[49px] w-full rounded-lg border px-3 text-[13px] font-medium text-[#263750] outline-none transition placeholder:text-[#9aa3b1] ${
      invalid
        ? "border-[#dc3545] bg-[#fffafa] focus:border-[#dc3545] focus:ring-2 focus:ring-[#dc3545]/10"
        : "border-[#dfe3e8] bg-white focus:border-[#5743e8] focus:ring-2 focus:ring-[#5743e8]/10"
    }`;

  function update(
    key: keyof ContactDraft,
    value: string | boolean,
  ) {
    setDraft((previous) => ({
      ...previous,
      [key]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [key]: undefined,
    }));
  }

  function validate(): boolean {
    const nextErrors: Partial<
      Record<keyof ContactDraft, string>
    > = {};

    if (!draft.name.trim()) {
      nextErrors.name = "Falta ingresar el nombre completo.";
    }

    if (!draft.role.trim()) {
      nextErrors.role = "Falta ingresar el cargo.";
    }

    if (!draft.email.trim()) {
      nextErrors.email = "Falta ingresar el correo electrónico.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())
    ) {
      nextErrors.email = "Ingresa un correo electrónico válido.";
    }

    const phone = draft.phone.replace(/\s/g, "");

    if (!phone) {
      nextErrors.phone = "Falta ingresar el teléfono.";
    } else if (!/^\d+$/.test(phone)) {
      nextErrors.phone = "El teléfono solo debe contener números.";
    } else if (phone.length < 7 || phone.length > 15) {
      nextErrors.phone = "Ingresa un número de teléfono válido.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;

    onSave({
      ...draft,
      name: draft.name.trim(),
      role: draft.role.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
    });
  }

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0d1b31]/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#e7e9f0] bg-white shadow-2xl">

        {/* Encabezado */}
        <div className="flex items-start justify-between border-b border-[#e8eaf0] px-7 py-5">
          <div>
            <h3 className="font-[var(--font-display)] text-[24px] font-bold tracking-[-0.04em] text-[#172b4c]">
              {isEditing ? "Editar contacto" : "Agregar contacto"}
            </h3>

            <p className="mt-1 text-[14px] font-medium text-[#8791a0]">
              {isEditing
                ? "Actualiza los datos de contacto de la empresa."
                : "Registra a una persona de contacto para la empresa."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5f6fa] text-[#788398] transition hover:bg-[#e9eaf1]"
          >
            <X size={21} />
          </button>
        </div>

        {/* Formulario */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-4 px-7 py-5 max-sm:grid-cols-1">

          <Field label="Nombre completo" required error={errors.name}>
            <input
              autoFocus
              className={modalInputClass(Boolean(errors.name))}
              value={draft.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Ej. María Torres"
              aria-invalid={Boolean(errors.name)}
            />
          </Field>

          <Field label="Cargo" required error={errors.role}>
            <input
              className={modalInputClass(Boolean(errors.role))}
              value={draft.role}
              onChange={(e) => update("role", e.target.value)}
              placeholder="Ej. Gerente de Operaciones"
              aria-invalid={Boolean(errors.role)}
            />
          </Field>

          <Field label="Correo electrónico" required error={errors.email}>
            <input
              type="email"
              className={modalInputClass(Boolean(errors.email))}
              value={draft.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="nombre@empresa.com"
              aria-invalid={Boolean(errors.email)}
            />
          </Field>

          <Field label="Teléfono" required error={errors.phone}>
            <input
              type="tel"
              inputMode="numeric"
              className={modalInputClass(Boolean(errors.phone))}
              value={draft.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="Ej. 987 654 321"
              aria-invalid={Boolean(errors.phone)}
            />
          </Field>

          {/* Contacto principal */}
          <label className="col-span-2 flex cursor-pointer items-start gap-3 rounded-lg border border-[#e3e7ef] bg-[#f7f8fc] p-4 transition hover:bg-[#f1f2fa] max-sm:col-span-1">
            <input
              type="checkbox"
              checked={draft.primary}
              onChange={(e) => update("primary", e.target.checked)}
              className="mt-0.5 h-[21px] w-[21px] shrink-0 cursor-pointer rounded accent-[#5743e8]"
            />

            <span className="min-w-0">
              <span className="block text-[14px] font-bold text-[#21344f]">
                Contacto principal
              </span>

              <span className="mt-0.5 block text-[13px] font-medium leading-relaxed text-[#8791a0]">
                Al seleccionarlo, este contacto aparecerá como principal en la lista.
              </span>
            </span>
          </label>
        </div>

        {/* Pie */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8eaf0] px-7 py-4">
          <p className="text-[13px] font-medium text-[#8993a2]">
            * Todos los campos son obligatorios.
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-[46px] rounded-lg border border-[#d9dee8] bg-white px-5 text-[13px] font-bold text-[#263750] transition hover:bg-[#f6f7fb]"
            >
              Cancelar
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="h-[46px] rounded-lg bg-gradient-to-r from-[#6548ed] to-[#4d35dc] px-5 text-[13px] font-bold text-white shadow-sm transition hover:shadow-md"
            >
              {isEditing ? "Guardar cambios" : "Agregar contacto"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { DocumentModal } from "@/components/shared/document-modal";