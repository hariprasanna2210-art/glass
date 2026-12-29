import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { buildMailtoUrl, buildWhatsAppUrl, COMPANY_INFO } from '../data/company';
import { PRODUCTS } from '../data/products';

export const ENQUIRY_TYPES = [
  'Manufacturing Enquiry',
  'Glass Product Purchase',
  'Wholesale / Bulk Order',
  'Customized Glass Requirement',
  'General Enquiry',
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export interface ContactFormValues {
  fullName: string;
  companyName: string;
  phoneNumber: string;
  emailAddress: string;
  enquiryType: EnquiryType;
  productInterestedIn: string;
  quantityRequired: string;
  message: string;
}

interface ContactFormProps {
  initialProduct?: string;
  initialEnquiryType?: EnquiryType;
  compact?: boolean;
  onSubmitted?: (values: ContactFormValues) => void;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function ContactForm({
  initialProduct = '',
  initialEnquiryType = 'Glass Product Purchase',
  compact = false,
  onSubmitted,
}: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    companyName: '',
    phoneNumber: '',
    emailAddress: '',
    enquiryType: initialEnquiryType,
    productInterestedIn: initialProduct,
    quantityRequired: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState<
    | null
    | {
        mode: 'api' | 'prepared';
        summary: ContactFormValues;
        referenceCode: string;
      }
  >(null);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    if (initialProduct) {
      setValues((prev) => ({ ...prev, productInterestedIn: initialProduct }));
    }
  }, [initialProduct]);

  const validate = (data: ContactFormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const phoneDigits = data.phoneNumber.replace(/[^\d]/g, '');
    if (phoneDigits.length < 7) {
      next.phoneNumber = 'Please enter a valid contact phone number (at least 7 digits).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.emailAddress.trim())) {
      next.emailAddress = 'Please enter a valid email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please describe your requirement (at least 10 characters).';
    }
    return next;
  };

  const handleChange = <K extends keyof ContactFormValues>(
    field: K,
    val: ContactFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const formatEnquirySummary = (data: ContactFormValues) =>
    [
      `Enquiry for ${COMPANY_INFO.name}`,
      `Name: ${data.fullName}`,
      data.companyName ? `Company: ${data.companyName}` : null,
      `Phone: ${data.phoneNumber}`,
      `Email: ${data.emailAddress}`,
      `Enquiry Type: ${data.enquiryType}`,
      data.productInterestedIn ? `Product: ${data.productInterestedIn}` : null,
      data.quantityRequired ? `Quantity Required: ${data.quantityRequired}` : null,
      `Message: ${data.message}`,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const referenceCode = `KL-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    if (COMPANY_INFO.enquiryApiEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(COMPANY_INFO.enquiryApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...values, referenceCode }),
        });
        if (!res.ok) {
          throw new Error(
            'The enquiry server returned an error. Please try WhatsApp or Email below.',
          );
        }
        setSubmissionState({ mode: 'api', summary: { ...values }, referenceCode });
        onSubmitted?.(values);
      } catch (err) {
        setApiError(
          err instanceof Error
            ? err.message
            : 'Unable to reach the configured enquiry endpoint.',
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmissionState({ mode: 'prepared', summary: { ...values }, referenceCode });
    onSubmitted?.(values);
  };

  if (submissionState) {
    const formattedText = formatEnquirySummary(submissionState.summary);
    const waLink = buildWhatsAppUrl(formattedText);
    const mailLink = buildMailtoUrl(
      `${submissionState.summary.enquiryType} — ${submissionState.summary.productInterestedIn || COMPANY_INFO.name}`,
      formattedText,
    );

    return (
      <div
        className="rounded-2xl border border-[#38BDF8]/35 bg-[#0A111D] p-6 sm:p-8 text-[#F4F7FB]"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3.5 mb-5">
          <CheckCircle2 className="w-6 h-6 text-[#38BDF8] mt-0.5 shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-[#F4F7FB] mb-1">
              {submissionState.mode === 'api'
                ? 'Enquiry Submitted Successfully'
                : 'Enquiry Validated & Ready to Send'}
            </h3>
            <p className="text-sm text-[#9AA8BC] leading-relaxed">
              {submissionState.mode === 'api'
                ? `Thank you, ${submissionState.summary.fullName}. Your enquiry (Reference ${submissionState.referenceCode}) has been sent to our team.`
                : `Thank you, ${submissionState.summary.fullName}. Your enquiry details (Reference ${submissionState.referenceCode}) have been validated and formatted. Connect a backend endpoint in company configuration for automated server delivery, or dispatch directly via WhatsApp or Email now:`}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#05070B] text-[#E2E8F0] border border-white/10 p-4 mb-6 text-xs font-mono whitespace-pre-line leading-relaxed">
          {formattedText}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#F4F7FB] hover:bg-[#38BDF8] text-[#05070B] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
          </a>
          <a
            href={mailLink}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-white/15 bg-white/[0.04] text-[#F4F7FB] text-xs sm:text-sm font-semibold hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4" />
            <span>Open in Email Client</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmissionState(null);
              setValues({
                fullName: '',
                companyName: '',
                phoneNumber: '',
                emailAddress: '',
                enquiryType: initialEnquiryType,
                productInterestedIn: initialProduct,
                quantityRequired: '',
                message: '',
              });
            }}
            className="px-4 py-2.5 text-xs sm:text-sm font-medium text-[#9AA8BC] hover:text-[#F4F7FB] transition-colors"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full px-3.5 py-2.5 rounded-xl bg-[#070B12] border text-sm text-[#F4F7FB] placeholder:text-[#64748B] focus:outline-none transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      {apiError && (
        <div
          role="alert"
          className="rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-200"
        >
          {apiError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor="enquiry-full-name"
            className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
          >
            Full Name <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="enquiry-full-name"
            type="text"
            required
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-full-name' : undefined}
            placeholder="Your full name"
            className={`${inputBase} ${
              errors.fullName
                ? 'border-red-400 focus:border-red-400'
                : 'border-white/12 focus:border-[#38BDF8]'
            }`}
          />
          {errors.fullName && (
            <p id="err-full-name" className="mt-1 text-xs text-red-300">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-company-name"
            className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
          >
            Company Name
          </label>
          <input
            id="enquiry-company-name"
            type="text"
            value={values.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            placeholder="Organization or firm (optional)"
            className={`${inputBase} border-white/12 focus:border-[#38BDF8]`}
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
          >
            Phone Number <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={values.phoneNumber}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={errors.phoneNumber ? 'err-phone' : undefined}
            placeholder="+91 / International phone"
            className={`${inputBase} ${
              errors.phoneNumber
                ? 'border-red-400 focus:border-red-400'
                : 'border-white/12 focus:border-[#38BDF8]'
            }`}
          />
          {errors.phoneNumber && (
            <p id="err-phone" className="mt-1 text-xs text-red-300">
              {errors.phoneNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
          >
            Email Address <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={values.emailAddress}
            onChange={(e) => handleChange('emailAddress', e.target.value)}
            aria-invalid={Boolean(errors.emailAddress)}
            aria-describedby={errors.emailAddress ? 'err-email' : undefined}
            placeholder="name@company.com"
            className={`${inputBase} ${
              errors.emailAddress
                ? 'border-red-400 focus:border-red-400'
                : 'border-white/12 focus:border-[#38BDF8]'
            }`}
          />
          {errors.emailAddress && (
            <p id="err-email" className="mt-1 text-xs text-red-300">
              {errors.emailAddress}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-type"
            className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
          >
            Enquiry Type
          </label>
          <select
            id="enquiry-type"
            value={values.enquiryType}
            onChange={(e) => handleChange('enquiryType', e.target.value as EnquiryType)}
            className={`${inputBase} border-white/12 focus:border-[#38BDF8]`}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#0A0F1A] text-[#F4F7FB]">
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-product"
            className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
          >
            Product Interested In
          </label>
          <select
            id="enquiry-product"
            value={values.productInterestedIn}
            onChange={(e) => handleChange('productInterestedIn', e.target.value)}
            className={`${inputBase} border-white/12 focus:border-[#38BDF8]`}
          >
            <option value="" className="bg-[#0A0F1A] text-[#F4F7FB]">
              Select a glass product (optional)
            </option>
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.name} className="bg-[#0A0F1A] text-[#F4F7FB]">
                {p.name} — {p.category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-quantity"
          className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
        >
          Quantity Required
        </label>
        <input
          id="enquiry-quantity"
          type="text"
          value={values.quantityRequired}
          onChange={(e) => handleChange('quantityRequired', e.target.value)}
          placeholder="e.g., 250 sq.ft, 40 sheets, or bulk project lot"
          className={`${inputBase} border-white/12 focus:border-[#38BDF8]`}
        />
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
        >
          Message / Project Requirement <span className="text-[#38BDF8]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 3 : 4}
          required
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'err-message' : undefined}
          placeholder="Share thickness preferences, dimensions, delivery location, or custom fabrication notes..."
          className={`${inputBase} resize-y ${
            errors.message
              ? 'border-red-400 focus:border-red-400'
              : 'border-white/12 focus:border-[#38BDF8]'
          }`}
        />
        {errors.message && (
          <p id="err-message" className="mt-1 text-xs text-red-300">
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#F4F7FB] hover:bg-[#38BDF8] text-[#05070B] text-sm font-semibold transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          <span>{submitting ? 'Submitting...' : 'Prepare & Submit Enquiry'}</span>
        </button>

        <p className="text-xs text-[#6E7E94]">
          Frontend-validated form ready for backend API or instant WhatsApp/Email dispatch.
        </p>
      </div>
    </form>
  );
}
