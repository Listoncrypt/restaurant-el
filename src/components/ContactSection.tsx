import React, { useState } from 'react';
import { MapPin, Clock, Phone, CheckCircle2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/menuAndForm';
import { Reveal } from './Reveal';

const INITIAL_FORM: ContactFormValues = {
  name: '',
  phone: '',
  message: '',
};

export const ContactSection: React.FC = () => {
  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submittedName) {
      setSubmittedName(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedName(formValues.name.trim());
    setFormValues(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#efe9dc] text-[#181715] py-20 lg:py-28 border-t border-stone-300/70 scroll-mt-16 lg:scroll-mt-20"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Address, Hours, Phone */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b93815] mb-2">
                Visit &amp; Reach Out
              </p>
              <h2
                id="contact-heading"
                className="font-display uppercase text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05] tracking-wide font-bold text-[#181715]"
              >
                Message Us
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-700">
                Questions? Send us a message or give us a call.
              </p>
            </div>

            <div className="space-y-6 pt-2 border-t border-stone-300/80">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#b93815] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display uppercase tracking-[0.08em] text-sm font-semibold text-stone-600">
                    Location
                  </h3>
                  <a
                    href={RESTAURANT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-base font-medium text-[#181715] hover:text-[#b93815] transition-colors duration-200"
                  >
                    {RESTAURANT_INFO.streetAddress}
                    <br />
                    {RESTAURANT_INFO.cityStateZip}
                  </a>
                  <p className="text-sm text-stone-600 mt-0.5">
                    {RESTAURANT_INFO.locationNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#b93815] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display uppercase tracking-[0.08em] text-sm font-semibold text-stone-600">
                    Hours
                  </h3>
                  <div className="mt-1 space-y-0.5 text-base text-[#181715]">
                    {RESTAURANT_INFO.hours.map((entry) => (
                      <p key={entry.days}>
                        <span className="font-medium">{entry.days}:</span>{' '}
                        <span className="tabular-nums">{entry.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#b93815] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display uppercase tracking-[0.08em] text-sm font-semibold text-stone-600">
                    Phone
                  </h3>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="mt-1 inline-block text-base font-semibold text-[#181715] hover:text-[#b93815] tabular-nums transition-colors duration-200"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Validated Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#f7f4ec] border border-stone-300/80 p-6 sm:p-10 space-y-6"
            >
              {submittedName && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 bg-emerald-950/5 border border-emerald-800/30 text-emerald-950"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-sm">
                    <p className="font-semibold">
                      Thanks for reaching out, {submittedName}!
                    </p>
                    <p className="text-emerald-900/90 mt-0.5">
                      We received your message and our kitchen team will follow up shortly.
                      For immediate questions, call us at {RESTAURANT_INFO.phoneDisplay}.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#181715] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formValues.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-white border border-stone-300 text-[#181715] placeholder:text-stone-400 focus:border-[#b93815] focus:outline-none text-base transition-colors duration-200"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-[#b93815]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#181715] mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formValues.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="+52 222 723 8673"
                    className="w-full px-4 py-3 bg-white border border-stone-300 text-[#181715] placeholder:text-stone-400 focus:border-[#b93815] focus:outline-none text-base tabular-nums transition-colors duration-200"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-[#b93815]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#181715] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formValues.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Tell us what you are planning or ask a question..."
                  className="w-full px-4 py-3 bg-white border border-stone-300 text-[#181715] placeholder:text-stone-400 focus:border-[#b93815] focus:outline-none text-base resize-y transition-colors duration-200"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-[#b93815]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 min-h-[44px] bg-[#b93815] hover:bg-[#9e2e10] hover:-translate-y-[1px] active:translate-y-0 text-white font-display uppercase tracking-[0.12em] text-sm transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
