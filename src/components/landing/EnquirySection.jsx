import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { submitEnquiry } from '../../config/api';

export default function EnquirySection({ preselectedService = 'Pharmacy Website' }) {
  const nameInputRef = useRef(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [pharmacyOrHospitalName, setPharmacyOrHospitalName] = useState('');
  const [serviceRequired, setServiceRequired] = useState(preselectedService);
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!contact.trim() || contact.trim().length < 5) {
      setError('Please enter a valid phone number or email address.');
      return;
    }
    if (!consentAccepted) {
      setError('Please confirm consent to be contacted under our DPDP Act 2023 Privacy Policy.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        name: name.trim(),
        contact: contact.trim(),
        pharmacyOrHospitalName: pharmacyOrHospitalName.trim(),
        serviceRequired,
        message: message.trim(),
        consentAccepted,
      });
      setReceipt(res.enquiry);
      setName('');
      setContact('');
      setPharmacyOrHospitalName('');
      setMessage('');
    } catch (err) {
      setError(err.message || 'Unable to submit enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-entity="enquiry-section"
      aria-label="Send an Enquiry"
      className="py-12 sm:py-16"
    >
      <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12">
        {/* Left Dark Editorial Panel */}
        <div className="lg:col-span-5 bg-[#111317] text-white p-7 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-[11px] font-mono-code font-semibold uppercase tracking-[0.16em] text-slate-400">
              Let&apos;s Build
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.1]">
              Your pharmacy deserves a better digital presence.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Tell us what you need. We&apos;ll help you explore the right compliant website, inventory workflow, or custom pharmacy software solution.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => nameInputRef.current?.focus()}
              className="inline-flex items-center justify-center rounded-md border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors"
            >
              Send an Enquiry
            </button>
          </div>
        </div>

        {/* Right Light Form Panel */}
        <div className="lg:col-span-7 bg-[#F5F5F4] p-7 sm:p-10">
          {receipt ? (
            <div className="h-full flex flex-col justify-center space-y-4 bg-white rounded-xl border border-emerald-200 p-6">
              <div className="flex items-center gap-2.5 text-emerald-700 font-bold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Enquiry Saved Successfully</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Thank you. Your enquiry has been recorded in our system under reference{' '}
                <strong className="font-mono-code text-slate-950">{receipt.referenceId}</strong>. Our team will contact you shortly.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="inline-flex items-center rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold px-4 py-2.5 hover:bg-[#1E40AF]"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error ? (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              ) : null}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-name" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Name *
                  </label>
                  <input
                    ref={nameInputRef}
                    id="enq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="enq-contact" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Phone or email *
                  </label>
                  <input
                    id="enq-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="10-digit mobile or email"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enq-pharmacy" className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Pharmacy / hospital name
                </label>
                <input
                  id="enq-pharmacy"
                  type="text"
                  value={pharmacyOrHospitalName}
                  onChange={(e) => setPharmacyOrHospitalName(e.target.value)}
                  placeholder="Enter medical store or hospital name"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="enq-service" className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Service required
                </label>
                <select
                  id="enq-service"
                  value={serviceRequired}
                  onChange={(e) => setServiceRequired(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                >
                  <option value="Pharmacy Website">Pharmacy Website</option>
                  <option value="Hospital Pharmacy Website">Hospital Pharmacy Website</option>
                  <option value="Inventory & Management Software">Inventory &amp; Management Software</option>
                  <option value="Custom Pharmacy Software">Custom Pharmacy Software</option>
                  <option value="UPFSDA Compliance Portal">UPFSDA Compliance Portal</option>
                </select>
              </div>

              <div>
                <label htmlFor="enq-message" className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Message
                </label>
                <textarea
                  id="enq-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your requirements, number of branches, or timeline..."
                  className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-[11px] text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#1D4ED8]"
                />
                <span>
                  I consent to RxAssure storing and using this enquiry to contact me under the{' '}
                  <Link to="/privacy-policy" className="text-[#1D4ED8] underline">
                    DPDP Act 2023 Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-65 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Enquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
