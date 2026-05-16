'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { fadeUp } from '@/lib/motion';
import { BRAND } from '@/content/brand';
import type { Dictionary } from '@/content/dictionary';
import type { Locale } from '@/lib/i18n';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm({ dict }: { dict: Dictionary; locale: Locale }) {
  const params = useSearchParams();
  const [modality, setModality] = useState(() => params?.get('modality') ?? '');
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    const form = e.currentTarget;
    const data = new FormData(form);
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (!endpoint) {
      const body = encodeURIComponent(
        Array.from(data.entries())
          .map(([k, v]) => `${k}: ${v}`)
          .join('\n'),
      );
      window.location.href = `mailto:${BRAND.email}?subject=Inquiry&body=${body}`;
      setStatus('success');
      return;
    }
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <motion.div variants={fadeUp} initial="hidden" animate="visible">
        <GlassCard className="text-center">
          <p className="text-lg">{dict.contact.form.success}</p>
        </GlassCard>
      </motion.div>
    );
  }

  return (
    <motion.div variants={fadeUp} initial="hidden" animate="visible">
      <GlassCard>
        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <Field label={dict.contact.form.name} name="name" required />
          <Field label={dict.contact.form.email} name="email" type="email" required />
          <Field label={dict.contact.form.phone} name="phone" />
          <SelectField
            label={dict.contact.form.modality}
            name="modality"
            placeholder={dict.contact.form.modalityPlaceholder}
            value={modality}
            onChange={(v) => setModality(v)}
            options={dict.services.items.map((i) => ({ value: i.slug, label: i.name }))}
          />
          <Field label={dict.contact.form.date} name="date" type="date" />
          <Field
            label={dict.contact.form.message}
            name="message"
            textarea
            className="md:col-span-2"
          />
          <div className="md:col-span-2">
            <Button type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? dict.contact.form.submitting : dict.contact.form.submit}
            </Button>
            {status === 'error' && (
              <p className="mt-3 text-sm text-red-300/80">{dict.contact.form.error}</p>
            )}
          </div>
        </form>
      </GlassCard>
    </motion.div>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
  textarea,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  className?: string;
}) {
  const baseClasses =
    'mt-2 w-full rounded-lg border border-[color:var(--mist)] bg-[color:var(--ink-night)]/60 px-3 py-2 text-sm text-[color:var(--pearl)] outline-none focus:border-[color:var(--gold-champagne)]/60';
  return (
    <label
      className={`block text-xs tracking-[0.2em] text-[color:var(--pearl)]/60 uppercase ${className ?? ''}`}
    >
      {label}
      {textarea ? (
        <textarea name={name} required={required} rows={5} className={baseClasses} />
      ) : (
        <input name={name} type={type} required={required} className={baseClasses} />
      )}
    </label>
  );
}

function SelectField({
  label,
  name,
  placeholder,
  value,
  onChange,
  options,
}: {
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block text-xs tracking-[0.2em] text-[color:var(--pearl)]/60 uppercase">
      {label}
      <select
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-[color:var(--mist)] bg-[color:var(--ink-night)]/60 px-3 py-2 text-sm text-[color:var(--pearl)] outline-none focus:border-[color:var(--gold-champagne)]/60"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
