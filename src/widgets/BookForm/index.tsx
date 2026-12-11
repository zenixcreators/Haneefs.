'use client';
import { useRouter } from 'next/navigation';
import { FC, FormEvent, useState } from 'react';

import { BOOK_FORM_DEFAULT_STATE, INPUT_FIELDS, RADIO_FIELDS } from '@/data';

import { RadioGroup, RadioGroupItem } from '@/components/ui/RadioGroup';

interface Props {}

const Index: FC<Props> = () => {
  const [form, setForm] = useState(BOOK_FORM_DEFAULT_STATE);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const { push } = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong while sending your request.');
        return;
      }

      setStatus('success');
      setForm(BOOK_FORM_DEFAULT_STATE);
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please check your connection and try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="mx-auto max-w-3xl px-[4vw]">
        <div className="border border-gray-1 bg-bg-2/40 p-10 md:p-6">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            Submitted // Recorded
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-text-1 md:text-2xl">
            Request received.
          </h1>
          <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-text-1/75">
            Thanks for sharing your project details. Your request has been saved and I&apos;ll get back to you shortly.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => push('/')}
              className="bg-text-1 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-bg-1 transition hover:bg-primary"
            >
              Back to Home →
            </button>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="border border-gray-1 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-text-1 transition hover:border-text-1/60"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-[4vw]">
      <div className="mb-10 flex items-center justify-between border-b border-gray-1 pb-6 md:mb-8">
        <button
          type="button"
          onClick={() => push('/')}
          className="inline-flex items-center gap-2 border border-gray-1 bg-bg-2/60 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-text-1 transition hover:border-primary/60"
        >
          <span aria-hidden="true">←</span>
          <span>Back</span>
        </button>

        <div className="text-right">
          <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-text-1/50">
            05 // Project Inquiry
          </span>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-text-1 md:text-2xl">
            Request Form
          </h1>
        </div>
      </div>

      <form className="flex flex-col" onSubmit={handleSubmit}>
        {/* Hidden honeypot field against automated spam */}
        <input
          type="text"
          name="_trap"
          value={form._trap}
          onChange={({ target: { value } }) => setForm((prev) => ({ ...prev, _trap: value }))}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid grid-cols-2 gap-8 border-b border-gray-1 pb-10 md:grid-cols-1 md:gap-6">
          {RADIO_FIELDS.map((item) => (
            <RadioGroup
              value={form[item.formKey as keyof typeof form] ?? undefined}
              onValueChange={(value) => setForm((prev) => ({ ...prev, [item.formKey]: value }))}
              key={item.title}
              className="border border-gray-1 bg-bg-2/25 p-5"
              required={true}
            >
              <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-primary">
                {item.title}
              </h4>
              <div className="space-y-2.5">
                {item.radioArray.map((radio) => (
                  <div key={radio.value} className="flex items-center space-x-3">
                    <RadioGroupItem value={radio.value} id={radio.name} required={true} />
                    <label
                      htmlFor={radio.name}
                      className="cursor-pointer text-sm leading-snug text-text-1/85"
                    >
                      {radio.name}
                    </label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-1">
          {INPUT_FIELDS.map((item) => {
            const isHalf = item.name === 'first' || item.name === 'phone';
            return (
              <div key={item.label} className={isHalf ? 'col-span-1' : 'col-span-2 md:col-span-1'}>
                <label
                  htmlFor={item.label}
                  className="mb-2 block font-mono text-xs uppercase tracking-[0.16em] text-text-1/75"
                >
                  {item.label}
                  {item.required && <span className="ml-1 text-primary">*</span>}
                </label>
                <input
                  value={form[item.name as keyof typeof form] || ''}
                  onChange={({ target: { name, value } }) => setForm((prev) => ({ ...prev, [name]: value }))}
                  type={item.type || 'text'}
                  name={item.name}
                  id={item.label}
                  className="h-11 w-full appearance-none border border-gray-1 bg-bg-2/30 px-4 text-sm text-text-1 outline-none transition focus:border-primary"
                  required={item.required}
                />
              </div>
            );
          })}

          <div className="col-span-2 md:col-span-1">
            <label
              className="mb-2 block font-mono text-xs uppercase tracking-[0.16em] text-text-1/75"
              htmlFor="message"
            >
              Tell us about your project
            </label>
            <textarea
              minLength={20}
              maxLength={500}
              value={form.message}
              onChange={({ target: { name, value } }) => setForm((prev) => ({ ...prev, [name]: value }))}
              id="message"
              name="message"
              className="min-h-[9rem] w-full resize-none border border-gray-1 bg-bg-2/30 p-4 text-sm text-text-1 outline-none transition focus:border-primary"
            />
          </div>
        </div>

        {status === 'error' && errorMessage && (
          <div className="mt-6 w-full border border-red-500/40 bg-red-950/30 px-4 py-3 font-mono text-xs text-red-300">
            {errorMessage}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between gap-4 md:flex-col md:items-start">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center gap-3 bg-text-1 px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-bg-1 transition hover:bg-primary disabled:opacity-60"
          >
            <span>{status === 'submitting' ? 'Submitting...' : 'Submit Request'}</span>
            <span aria-hidden="true">→</span>
          </button>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-1/50">
            Avg. response: 0–4 hours
          </span>
        </div>
      </form>
    </div>
  );
};
export default Index;
