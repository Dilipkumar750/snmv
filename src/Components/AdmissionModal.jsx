import { useEffect, useState } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import { ALL_COURSE_OPTIONS, CONTACT_INFO } from '../data/snmvData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  programme: ALL_COURSE_OPTIONS[0],
  message: '',
};

export default function AdmissionModal({ isOpen, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
    >
      <div
        className="animate-modal-fade fixed inset-0 bg-navy-deep/72 backdrop-blur-[3px]"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="animate-modal-panel relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-[0_32px_90px_rgba(17,22,71,0.42)]">
        <div className="bg-navy-gradient flex items-start justify-between gap-4 border-b-2 border-gold px-6 py-5 text-white sm:px-8">
          <div>
            <p className="font-display text-[11px] font-bold tracking-[0.14em] text-gold-light">
              SHRI NEHRU MAHA VIDYALAYA
            </p>
            <h2
              id="admission-modal-title"
              className="mt-1 font-display text-2xl font-extrabold tracking-tight"
            >
              Admissions Enquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close admissions enquiry dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto px-6 py-6 sm:px-8">
          {submitted ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-navy" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-extrabold text-navy">
                Enquiry Received
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                Thank you, <span className="font-semibold text-ink">{form.fullName}</span>. Our
                admissions office will contact you regarding{' '}
                <span className="font-semibold text-crimson">{form.programme}</span>.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold text-navy tabular-nums">
                {CONTACT_INFO.admissionPhones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy/20 bg-navy-soft px-3.5 py-1.5 transition-colors hover:bg-navy hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_FORM);
                  handleClose();
                }}
                className="bg-crimson-gradient mt-6 rounded-full px-6 py-2.5 font-display text-sm font-bold text-white shadow-sm"
              >
                Return to Home Page
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-sm leading-relaxed text-ink-muted">
                Interested in UG, PG, MBA, or Research programmes? Leave your details below or call{' '}
                <span className="font-semibold text-navy tabular-nums">
                  {CONTACT_INFO.admissionPhones.join(', ')}
                </span>
                .
              </p>

              <div>
                <label htmlFor="adm-name" className="block text-xs font-semibold text-ink">
                  Full Name
                </label>
                <input
                  id="adm-name"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange('fullName')}
                  placeholder="Enter student full name"
                  className="mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-crimson">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="adm-email" className="block text-xs font-semibold text-ink">
                    Email Address
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-crimson">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="adm-phone" className="block text-xs font-semibold text-ink">
                    Phone Number
                  </label>
                  <input
                    id="adm-phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink tabular-nums transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-crimson">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="adm-programme" className="block text-xs font-semibold text-ink">
                  Programme of Interest
                </label>
                <select
                  id="adm-programme"
                  value={form.programme}
                  onChange={handleChange('programme')}
                  className="mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15"
                >
                  {ALL_COURSE_OPTIONS.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="adm-message" className="block text-xs font-semibold text-ink">
                  Message or Questions (Optional)
                </label>
                <textarea
                  id="adm-message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Ask about scholarships, hostel, timings, or eligibility..."
                  className="mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-full border border-line px-4 py-2 font-display text-xs font-semibold text-ink-muted transition-colors hover:bg-canvas-mist hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-crimson-gradient rounded-full px-5 py-2.5 font-display text-xs font-bold text-white shadow-sm transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
