import { useState, type FormEvent } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { CONTACT_INFO, type SiteContent } from '../data/translations';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  validateInquiryForm,
  type InquiryFormData,
} from '../utils/tourism';

interface ContactAndFooterProps {
  contact: SiteContent['contact'];
  footer: SiteContent['footer'];
  months: string[];
  brandName: string;
  sinhalaName: string;
  navLinks: Array<{ href: string; label: string }>;
}

export function ContactAndFooter({
  contact,
  footer,
  months,
  brandName,
  sinhalaName,
  navLinks,
}: ContactAndFooterProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    travelMonth: months[0] ?? 'Jan',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, 'required' | 'email'>>>({});
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateInquiryForm(formData);
    setErrors(result.errors);
    if (!result.valid) {
      setPrepared(false);
      return;
    }
    setPrepared(true);
  };

  const composedBody = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nPlanned Month: ${formData.travelMonth}\n\n${formData.message.trim()}`;

  const whatsappDirectUrl = buildWhatsAppUrl(
    CONTACT_INFO.whatsapp,
    'Hello, I would like information about visiting Mirissa Beach.'
  );
  const whatsappPreparedUrl = buildWhatsAppUrl(CONTACT_INFO.whatsapp, composedBody);
  const mailtoPreparedUrl = buildMailtoUrl(
    CONTACT_INFO.email,
    `Mirissa Beach Inquiry — ${formData.name.trim()}`,
    composedBody
  );

  return (
    <>
      {/* 16. Contact Section */}
      <section id="contact" className="relative py-20 md:py-28 bg-gradient-to-b from-[#F4FBFF] to-[#E8F7FF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Direct Contact Channels (exact user-provided details only) */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0077B6] mb-3">
                  {contact.kicker}
                </p>
                <h2 className="font-display ocean-gradient-text text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
                  {contact.title}
                </h2>
                <p className="text-[15px] sm:text-base text-[#023E5C]/80 leading-[1.72]">
                  {contact.description}
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="glass-card rounded-2xl p-5 flex items-center gap-4 hover:bg-white transition-colors group"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#E8F7FF] text-[#0077B6] group-hover:bg-[#0077B6] group-hover:text-white transition-colors shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#023E5C]/65">{contact.emailLabel}</p>
                    <p className="text-sm sm:text-base font-semibold text-[#023E5C] truncate">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-2xl p-5 flex items-center gap-4 hover:bg-white transition-colors group"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#E8F7FF] text-[#0077B6] group-hover:bg-[#0077B6] group-hover:text-white transition-colors shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-[#023E5C]/65">{contact.whatsappLabel}</p>
                    <p className="text-sm sm:text-base font-semibold text-[#023E5C] tabular-nums">
                      {CONTACT_INFO.whatsapp}
                    </p>
                  </div>
                </a>

                <a
                  href={buildTelUrl(CONTACT_INFO.call)}
                  className="glass-card rounded-2xl p-5 flex items-center gap-4 hover:bg-white transition-colors group"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#E8F7FF] text-[#0077B6] group-hover:bg-[#0077B6] group-hover:text-white transition-colors shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-[#023E5C]/65">{contact.callLabel}</p>
                    <p className="text-sm sm:text-base font-semibold text-[#023E5C] tabular-nums">
                      {CONTACT_INFO.call}
                    </p>
                  </div>
                </a>
              </div>

              {/* Clean Social Share & Channel Links (no fabricated handles) */}
              <div className="pt-2">
                <p className="text-xs font-semibold tracking-[0.08em] text-[#023E5C]/65 mb-3 flex items-center gap-2">
                  <Share2 className="w-3.5 h-3.5 text-[#0077B6]" aria-hidden="true" />
                  <span>{contact.socialLabel}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-white/85 border border-[#87CEEB]/45 text-xs font-semibold text-[#023E5C] hover:border-[#0077B6] hover:text-[#0077B6] transition-colors"
                  >
                    {contact.openWhatsApp}
                  </a>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="px-4 py-2 rounded-full bg-white/85 border border-[#87CEEB]/45 text-xs font-semibold text-[#023E5C] hover:border-[#0077B6] hover:text-[#0077B6] transition-colors"
                  >
                    {contact.sendEmail}
                  </a>
                  <a
                    href={buildTelUrl(CONTACT_INFO.call)}
                    className="px-4 py-2 rounded-full bg-white/85 border border-[#87CEEB]/45 text-xs font-semibold text-[#023E5C] hover:border-[#0077B6] hover:text-[#0077B6] transition-colors"
                  >
                    {contact.callNow}
                  </a>
                </div>
              </div>
            </div>

            {/* Client-Side Validated Inquiry Form */}
            <div className="lg:col-span-7 glass-panel rounded-[2rem] p-7 sm:p-10">
              <h3 className="font-display text-3xl font-semibold text-[#023E5C] mb-2">
                {contact.formTitle}
              </h3>
              <p className="text-sm text-[#023E5C]/75 mb-7">{contact.formSubtitle}</p>

              {prepared ? (
                <div
                  role="status"
                  className="rounded-2xl bg-[#E8F7FF] border border-[#87CEEB]/60 p-6 sm:p-8 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0077B6] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="text-lg font-semibold text-[#023E5C]">{contact.successTitle}</h4>
                      <p className="text-sm text-[#023E5C]/78 mt-1">{contact.successBody}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappPreparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0077B6] text-white text-sm font-semibold hover:bg-[#023E5C] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{contact.sendViaWhatsApp}</span>
                    </a>
                    <a
                      href={mailtoPreparedUrl}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#023E5C] border border-[#87CEEB] text-sm font-semibold hover:border-[#0077B6] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#0077B6]" aria-hidden="true" />
                      <span>{contact.sendViaEmail}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPrepared(false);
                      setFormData({
                        name: '',
                        email: '',
                        travelMonth: months[0] ?? 'Jan',
                        message: '',
                      });
                    }}
                    className="text-xs font-semibold text-[#0077B6] underline cursor-pointer"
                  >
                    {contact.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="inquiry-name" className="block text-xs font-semibold text-[#023E5C] mb-1.5">
                        {contact.nameLabel}
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={contact.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        className="w-full px-4 py-3 rounded-xl bg-white/90 border border-[#87CEEB]/55 text-sm text-[#023E5C] placeholder:text-[#023E5C]/40 focus:outline-none focus:ring-2 focus:ring-[#0077B6]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#9B2226]">
                          {contact.validationRequired}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inquiry-email" className="block text-xs font-semibold text-[#023E5C] mb-1.5">
                        {contact.emailFieldLabel}
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={contact.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-4 py-3 rounded-xl bg-white/90 border border-[#87CEEB]/55 text-sm text-[#023E5C] placeholder:text-[#023E5C]/40 focus:outline-none focus:ring-2 focus:ring-[#0077B6]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#9B2226]">
                          {errors.email === 'email' ? contact.validationEmail : contact.validationRequired}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-month" className="block text-xs font-semibold text-[#023E5C] mb-1.5">
                      {contact.monthLabel}
                    </label>
                    <select
                      id="inquiry-month"
                      value={formData.travelMonth}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, travelMonth: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/90 border border-[#87CEEB]/55 text-sm text-[#023E5C] focus:outline-none focus:ring-2 focus:ring-[#0077B6]"
                    >
                      {months.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inquiry-message" className="block text-xs font-semibold text-[#023E5C] mb-1.5">
                      {contact.messageLabel}
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder={contact.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className="w-full px-4 py-3 rounded-xl bg-white/90 border border-[#87CEEB]/55 text-sm text-[#023E5C] placeholder:text-[#023E5C]/40 focus:outline-none focus:ring-2 focus:ring-[#0077B6] resize-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#9B2226]">
                        {contact.validationRequired}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#0077B6] text-white text-sm font-semibold hover:bg-[#023E5C] transition-colors cursor-pointer min-h-[44px] shadow-[0_12px_28px_-10px_rgba(0,119,182,0.5)]"
                  >
                    {contact.submitLabel}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-[#023E5C] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-5 space-y-3">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white">
                {brandName}
              </h2>
              <p className="text-sm text-[#87CEEB]">{sinhalaName}</p>
              <p className="text-sm text-[#E8F7FF]/75 leading-relaxed max-w-sm">
                {footer.description}
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-[#87CEEB]">
                {footer.exploreHeading}
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#E8F7FF]/85">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.12em] text-[#87CEEB]">
                {footer.connectHeading}
              </h3>
              <ul className="space-y-2 text-sm text-[#E8F7FF]/85">
                <li>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors break-all">
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    WhatsApp: {CONTACT_INFO.whatsapp}
                  </a>
                </li>
                <li>
                  <a href={buildTelUrl(CONTACT_INFO.call)} className="hover:text-white transition-colors tabular-nums">
                    Call: {CONTACT_INFO.call}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Required Credits & Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="space-y-1">
              <p className="text-[11px] tracking-[0.18em] text-[#BDE9FF]/80">
                {footer.creditLine}
              </p>
              <p className="text-sm sm:text-base font-semibold tracking-[0.12em] text-white">
                {footer.brandLine}
              </p>
              <p className="text-xs tracking-[0.16em] text-[#87CEEB]">
                {footer.authorLine}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2">
              <p className="text-xs text-[#E8F7FF]/65">{footer.copyright}</p>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#87CEEB] hover:text-white transition-colors cursor-pointer"
              >
                <span>{footer.backToTop}</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
