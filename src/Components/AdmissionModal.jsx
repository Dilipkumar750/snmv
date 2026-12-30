import { useEffect, useState } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';
import { ALL_COURSE_OPTIONS, CONTACT_INFO } from '../data/snmvData';

export default function AdmissionModal({ isOpen, defaultProgramme, onClose }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programme, setProgramme] = useState(
    defaultProgramme || ALL_COURSE_OPTIONS[0]
  );
  const [message, setMessage] = useState('');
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
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
    >
      <div
        className="animate-modal-fade fixed inset-0 bg-navy-deep/75 backdrop-blur-[2px]"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="animate-modal-panel relative z-10 w-full max-w-xl border border-line-strong bg-white shadow-[0_32px_80px_rgba(16,20,66,0.4)]">
        <div className="bg-navy-architectural flex items-start justify-between gap-4 border-b-2 border-gold px-6 py-5 text-white sm:px-8">
          <div>
            <p className="font-display text-[10.5px] font-bold uppercase tracking-[0.16em] text-gold-light">
              Shri Nehru Maha Vidyalaya
            </p>
            <h2
              id="admission-modal-title"
              className="mt-1 font-serif text-2xl font-semibold"
            >
              Admissions Enquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close admissions enquiry dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-navy-deep"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto px-6 py-6 sm:px-8">
          {submitted ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-navy" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-navy-deep">
                Enquiry Recorded
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                Thank you, <span className="font-semibold text-ink">{fullName}</span>. Our
                admissions office will reach out regarding{' '}
                <span className="font-semibold text-crimson">{programme}</span>.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold text-navy tabular-nums">
                {CONTACT_INFO.admissionPhones.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 border border-line-strong bg-canvas-mist px-3.5 py-2 hover:bg-navy hover:text-white transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{num}</span>
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setFullName('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                  handleClose();
                }}
                className="mt-6 bg-crimson px-6 py-2.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-crimson-deep"
              >
                Return to Home Page
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-sm leading-relaxed text-ink-muted">
                Direct admissions lines:{' '}
                <span className="font-semibold text-navy tabular-nums">
                  {CONTACT_INFO.admissionPhones.join(', ')}
                </span>
              </p>

              <div>
                <label htmlFor="adm-name" className="block font-display text-xs font-bold text-ink">
                  Full Name
                </label>
                <input
                  id="adm-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                  }}
                  placeholder="Enter student full name"
                  className="mt-1.5 w-full border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-crimson">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="adm-email" className="block font-display text-xs font-bold text-ink">
                    Email Address
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-crimson">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="adm-phone" className="block font-display text-xs font-bold text-ink">
                    Phone Number
                  </label>
                  <input
                    id="adm-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink tabular-nums focus:border-navy focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-crimson">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="adm-programme" className="block font-display text-xs font-bold text-ink">
                  Programme of Interest
                </label>
                <select
                  id="adm-programme"
                  value={programme}
                  onChange={(e) => setProgramme(e.target.value)}
                  className="mt-1.5 w-full border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
                >
                  {ALL_COURSE_OPTIONS.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="adm-message" className="block font-display text-xs font-bold text-ink">
                  Message or Questions (Optional)
                </label>
                <textarea
                  id="adm-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about scholarships, hostel, timings, or eligibility..."
                  className="mt-1.5 w-full border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink focus:border-navy focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="border border-line-strong px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.06em] text-ink-muted hover:bg-canvas-mist hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-crimson px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-crimson-deep"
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
