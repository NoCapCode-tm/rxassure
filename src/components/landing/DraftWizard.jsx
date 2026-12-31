import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Upload,
  X,
} from 'lucide-react';
import {
  VALID_TEMPLATES,
  VALID_THEMES,
  submitDraftRequest,
  uploadIntakePhoto,
} from '../../config/api';

const STEPS = [
  { num: '01', label: 'Owner details' },
  { num: '02', label: 'Pharmacy details' },
  { num: '03', label: 'Upload images' },
  { num: '04', label: 'Delivery' },
  { num: '05', label: 'Requirements' },
];

const UPLOAD_SLOTS = [
  { key: 'storefrontImageUrl', category: 'storefront', label: 'Storefront photograph' },
  { key: 'interiorImageUrl', category: 'interior', label: 'Interior photograph' },
  { key: 'logoImageUrl', category: 'logo', label: 'Pharmacy logo' },
  { key: 'ownerPharmacistImageUrl', category: 'intake_owner', label: 'Owner or pharmacist photograph' },
];

function UploadBox({ slot, fileInfo, onSelectFile, onClear }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  return (
    <div className="space-y-1.5">
      <p className="text-xs font-semibold text-slate-900">
        {slot.label} <span className="font-normal text-slate-500">(optional)</span>
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onSelectFile(slot, f);
        }}
        className="sr-only"
      />

      {fileInfo?.previewUrl ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={fileInfo.previewUrl}
              alt={`${slot.label} preview`}
              className="w-12 h-12 rounded-md object-cover border border-slate-200 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-900 truncate">
                {fileInfo.name}
              </p>
              <p className="text-[11px] text-slate-500">
                {fileInfo.uploading
                  ? 'Uploading securely...'
                  : fileInfo.error
                  ? fileInfo.error
                  : 'Uploaded & Ready'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (inputRef.current) inputRef.current.value = '';
              onClear(slot.key);
            }}
            aria-label={`Remove ${slot.label}`}
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-200/70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const f = e.dataTransfer.files?.[0];
            if (f) onSelectFile(slot, f);
          }}
          className={`w-full rounded-lg border border-dashed px-4 py-5 text-center transition-colors ${
            dragging
              ? 'border-[#1D4ED8] bg-blue-50/40'
              : 'border-slate-300 bg-slate-50/60 hover:bg-slate-50 hover:border-slate-400'
          }`}
        >
          <Upload className="w-4 h-4 mx-auto text-slate-500 mb-1.5" aria-hidden="true" />
          <p className="text-xs font-semibold text-slate-800">Choose or drop an image</p>
          <p className="text-[11px] text-slate-500 mt-0.5">JPG, PNG, WebP · up to 10 MB</p>
        </button>
      )}
    </div>
  );
}

export default function DraftWizard({ selectedPlan = '', prefilledTemplate = '', prefilledTheme = '' }) {
  const [step, setStep] = useState(1);
  const [sameWhatsApp, setSameWhatsApp] = useState(true);
  const [designModalOpen, setDesignModalOpen] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    mobileNumber: '',
    whatsappNumber: '',
    email: '',
    pharmacyName: '',
    pharmacyType: 'retail',
    city: '',
    state: 'Uttar Pradesh',
    fullAddress: '',
    drugLicenseNumber: '',
    storefrontImageUrl: '',
    interiorImageUrl: '',
    logoImageUrl: '',
    ownerPharmacistImageUrl: '',
    deliveryChannel: 'whatsapp',
    notes: '',
    preferredTemplateId: prefilledTemplate || '',
    preferredColorTheme: prefilledTheme || '',
    pricingPlan: selectedPlan || '',
    consentAccepted: false,
  });

  const [uploads, setUploads] = useState({});
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (selectedPlan) {
      setForm((prev) => ({ ...prev, pricingPlan: selectedPlan }));
    }
  }, [selectedPlan]);

  useEffect(() => {
    if (sameWhatsApp) {
      setForm((prev) => ({ ...prev, whatsappNumber: prev.mobileNumber }));
    }
  }, [sameWhatsApp, form.mobileNumber]);

  const updateField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (error) setError('');
  };

  const handleFileSelect = async (slot, file) => {
    const localPreview = URL.createObjectURL(file);
    setUploads((prev) => ({
      ...prev,
      [slot.key]: {
        name: file.name,
        previewUrl: localPreview,
        uploading: true,
        error: '',
      },
    }));

    try {
      const { url } = await uploadIntakePhoto(file, slot.category);
      updateField(slot.key, url);
      setUploads((prev) => ({
        ...prev,
        [slot.key]: {
          ...prev[slot.key],
          uploading: false,
          error: '',
        },
      }));
    } catch (err) {
      updateField(slot.key, '');
      setUploads((prev) => ({
        ...prev,
        [slot.key]: {
          ...prev[slot.key],
          uploading: false,
          error: err.message || 'Upload failed',
        },
      }));
      setError(err.message || 'Image upload failed. Please try another file.');
    }
  };

  const handleClearUpload = (key) => {
    if (uploads[key]?.previewUrl) {
      URL.revokeObjectURL(uploads[key].previewUrl);
    }
    setUploads((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    updateField(key, '');
  };

  const validateCurrentStep = () => {
    if (step === 1) {
      if (!form.fullName.trim()) {
        setError('Please enter the owner or applicant full name.');
        return false;
      }
      const digits = form.mobileNumber.replace(/\D/g, '');
      if (!/^[6-9]\d{9}$/.test(digits)) {
        setError('Please enter a valid 10-digit Indian mobile number.');
        return false;
      }
      if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setError('Please enter a valid email address.');
        return false;
      }
    }

    if (step === 2) {
      if (!form.pharmacyName.trim()) {
        setError('Please enter your pharmacy or hospital name.');
        return false;
      }
      if (!form.city.trim()) {
        setError('Please enter your city.');
        return false;
      }
      if (!form.fullAddress.trim() || form.fullAddress.trim().length < 6) {
        setError('Please enter the full pharmacy address.');
        return false;
      }
    }

    if (step === 3) {
      const stillUploading = Object.values(uploads).some((u) => u.uploading);
      if (stillUploading) {
        setError('Please wait for image uploads to finish before continuing.');
        return false;
      }
    }

    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setError('');
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 5) {
      handleNext();
      return;
    }
    setError('');

    if (!form.consentAccepted) {
      setError('Please confirm consent to be contacted by RxAssure about this request.');
      return;
    }

    setSubmitting(true);
    try {
      const mobileDigits = form.mobileNumber.replace(/\D/g, '').slice(-10);
      const waDigits = (sameWhatsApp ? mobileDigits : form.whatsappNumber.replace(/\D/g, '').slice(-10));
      const res = await submitDraftRequest({
        ...form,
        mobileNumber: mobileDigits,
        whatsappNumber: waDigits,
      });
      setReceipt(res.draftRequest);
    } catch (err) {
      setError(err.message || 'Unable to submit website draft request.');
    } finally {
      setSubmitting(false);
    }
  };

  const selectedTemplateObj = VALID_TEMPLATES.find((t) => t.id === form.preferredTemplateId);
  const selectedThemeObj = VALID_THEMES.find((t) => t.id === form.preferredColorTheme);
  const designSummary =
    selectedTemplateObj || selectedThemeObj
      ? `${selectedTemplateObj?.name || 'Any Template'}${
          selectedThemeObj ? ` · ${selectedThemeObj.name}` : ''
        }`
      : 'Not selected';

  return (
    <section
      id="intake-form"
      data-entity="draft-intake-wizard"
      aria-label="Tell us about your pharmacy"
      className="py-12 sm:py-16 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
            Tell us about your pharmacy.
          </h2>
          <p className="text-sm text-slate-500">
            A few details are all we need to prepare your personalized website concept.
            {form.pricingPlan ? (
              <span className="ml-2 inline-flex items-center rounded-full bg-blue-50 text-[#1D4ED8] px-2.5 py-0.5 text-xs font-semibold">
                Selected tier: {form.pricingPlan}
              </span>
            ) : null}
          </p>
        </div>

        {receipt ? (
          <div className="rounded-2xl border border-emerald-200 bg-white p-8 sm:p-10 shadow-xs space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Draft Request Saved</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-950">
              We have received your pharmacy details!
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
              Your personalized UPFSDA website draft request is saved under reference{' '}
              <strong className="font-mono-code text-slate-950">{receipt.referenceId}</strong>. We will send your preview via{' '}
              <strong className="capitalize">{receipt.deliveryChannel}</strong> shortly—nothing goes public until you approve it.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  setStep(1);
                }}
                className="rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold px-4 py-2.5"
              >
                Submit Another Pharmacy
              </button>
              <Link
                to="/designs"
                className="rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold px-4 py-2.5"
              >
                Browse Live Storefront Designs
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Dark Charcoal Stepper */}
            <aside className="lg:col-span-3 bg-[#111317] text-white p-5 sm:p-6">
              <ol className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-1 gap-3 lg:gap-4">
                {STEPS.map((s, idx) => {
                  const num = idx + 1;
                  const isActive = step === num;
                  const isDone = step > num;
                  return (
                    <li key={s.num}>
                      <button
                        type="button"
                        onClick={() => {
                          if (num < step) {
                            setError('');
                            setStep(num);
                          }
                        }}
                        disabled={num > step}
                        className="w-full flex items-center gap-3 text-left disabled:cursor-default"
                      >
                        <span
                          className={`w-7 h-7 rounded-md text-xs font-mono-code font-bold flex items-center justify-center shrink-0 transition-colors ${
                            isDone
                              ? 'bg-white text-[#111317]'
                              : isActive
                              ? 'bg-[#1D4ED8] text-white'
                              : 'border border-white/25 text-slate-400'
                          }`}
                        >
                          {isDone ? <Check className="w-3.5 h-3.5" /> : s.num}
                        </span>
                        <span
                          className={`text-xs font-medium truncate ${
                            isActive
                              ? 'text-[#60A5FA] font-semibold'
                              : isDone
                              ? 'text-white'
                              : 'text-slate-400'
                          }`}
                        >
                          {s.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </aside>

            {/* Right Step Panel */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-9 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6"
              noValidate
            >
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-mono-code uppercase tracking-[0.14em] text-slate-500">
                    Step {step} of 5
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mt-1">
                    {STEPS[step - 1].label}
                  </h3>
                </div>

                {error ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                ) : null}

                {/* STEP 1: Owner details */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="wiz-name" className="block text-xs font-semibold text-slate-800 mb-1.5">
                          Full name *
                        </label>
                        <input
                          id="wiz-name"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder="Enter owner full name"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="wiz-mobile" className="block text-xs font-semibold text-slate-800 mb-1.5">
                          Mobile number *
                        </label>
                        <input
                          id="wiz-mobile"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={form.mobileNumber}
                          onChange={(e) =>
                            updateField(
                              'mobileNumber',
                              e.target.value.replace(/\D/g, '').slice(0, 10),
                            )
                          }
                          placeholder="10-digit mobile number"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="wiz-wa" className="block text-xs font-semibold text-slate-800 mb-1.5">
                          WhatsApp number
                        </label>
                        <input
                          id="wiz-wa"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          disabled={sameWhatsApp}
                          value={form.whatsappNumber}
                          onChange={(e) =>
                            updateField(
                              'whatsappNumber',
                              e.target.value.replace(/\D/g, '').slice(0, 10),
                            )
                          }
                          placeholder="WhatsApp number"
                          className="w-full rounded-lg border border-slate-300 disabled:bg-slate-50 disabled:text-slate-500 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                        />
                        <p className="text-[11px] text-slate-400 mt-1">Optional</p>
                      </div>

                      <div>
                        <label htmlFor="wiz-email" className="block text-xs font-semibold text-slate-800 mb-1.5">
                          Email address
                        </label>
                        <input
                          id="wiz-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="owner@pharmacy.in"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameWhatsApp}
                        onChange={(e) => setSameWhatsApp(e.target.checked)}
                        className="w-4 h-4 accent-[#1D4ED8]"
                      />
                      <span>WhatsApp number is the same as mobile number</span>
                    </label>
                  </div>
                )}

                {/* STEP 2: Pharmacy details */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="wiz-pharma-name" className="block text-xs font-semibold text-slate-800 mb-1.5">
                          Pharmacy name *
                        </label>
                        <input
                          id="wiz-pharma-name"
                          type="text"
                          value={form.pharmacyName}
                          onChange={(e) => updateField('pharmacyName', e.target.value)}
                          placeholder="Exact store or hospital name"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="wiz-pharma-type" className="block text-xs font-semibold text-slate-800 mb-1.5">
                          Pharmacy type
                        </label>
                        <select
                          id="wiz-pharma-type"
                          value={form.pharmacyType}
                          onChange={(e) => updateField('pharmacyType', e.target.value)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                        >
                          <option value="retail">Retail Pharmacy</option>
                          <option value="hospital">Hospital Pharmacy</option>
                          <option value="wholesale">Wholesale / Multi-Branch</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="wiz-city" className="block text-xs font-semibold text-slate-800 mb-1.5">
                          City *
                        </label>
                        <input
                          id="wiz-city"
                          type="text"
                          value={form.city}
                          onChange={(e) => updateField('city', e.target.value)}
                          placeholder="e.g. Agra, Lucknow, Kanpur"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="wiz-state" className="block text-xs font-semibold text-slate-800 mb-1.5">
                          State
                        </label>
                        <input
                          id="wiz-state"
                          type="text"
                          value={form.state}
                          onChange={(e) => updateField('state', e.target.value)}
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="wiz-addr" className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Full pharmacy address *
                      </label>
                      <textarea
                        id="wiz-addr"
                        rows={2}
                        value={form.fullAddress}
                        onChange={(e) => updateField('fullAddress', e.target.value)}
                        placeholder="Shop / building number, locality, landmark, PIN code"
                        className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                      />
                    </div>

                    <div className="max-w-sm">
                      <label htmlFor="wiz-lic" className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Drug licence number
                      </label>
                      <input
                        id="wiz-lic"
                        type="text"
                        value={form.drugLicenseNumber}
                        onChange={(e) => updateField('drugLicenseNumber', e.target.value)}
                        placeholder="Form 20 / Form 21 licence number"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                      />
                      <p className="text-[11px] text-slate-400 mt-1">Optional</p>
                    </div>
                  </div>
                )}

                {/* STEP 3: Upload images */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {UPLOAD_SLOTS.map((slot) => (
                        <UploadBox
                          key={slot.key}
                          slot={slot}
                          fileInfo={uploads[slot.key]}
                          onSelectFile={handleFileSelect}
                          onClear={handleClearUpload}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Your uploaded images will be used strictly to prepare your RxAssure website draft and will never be published publicly without your approval.
                    </p>
                  </div>
                )}

                {/* STEP 4: Delivery */}
                {step === 4 && (
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-slate-900">
                      Where should we send your website draft?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'whatsapp', label: 'WhatsApp' },
                        { id: 'email', label: 'Email' },
                        { id: 'both', label: 'Both' },
                      ].map((opt) => {
                        const active = form.deliveryChannel === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => updateField('deliveryChannel', opt.id)}
                            className={`rounded-lg border px-4 py-3.5 text-left flex items-center gap-3 transition-colors ${
                              active
                                ? 'border-[#1D4ED8] bg-blue-50/40 text-[#1D4ED8] font-semibold'
                                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                active ? 'border-[#1D4ED8]' : 'border-slate-400'
                              }`}
                            >
                              {active ? (
                                <span className="w-2 h-2 rounded-full bg-[#1D4ED8]" />
                              ) : null}
                            </span>
                            <span className="text-sm">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 5: Requirements */}
                {step === 5 && (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="wiz-notes" className="block text-xs font-semibold text-slate-800 mb-1.5">
                        Anything else you&apos;d like us to know?
                      </label>
                      <textarea
                        id="wiz-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => updateField('notes', e.target.value)}
                        placeholder="Tell us about your preferred style, additional features, or specific requirements."
                        className="w-full rounded-lg border border-slate-300 p-3.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:outline-none"
                      />
                      <p className="text-[11px] text-slate-400 mt-1">Optional</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <span>Design: {designSummary}</span>
                      <span>·</span>
                      <button
                        type="button"
                        onClick={() => setDesignModalOpen(true)}
                        className="text-[#1D4ED8] underline font-medium hover:text-[#1E40AF]"
                      >
                        Explore designs
                      </button>
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={form.consentAccepted}
                        onChange={(e) => updateField('consentAccepted', e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#1D4ED8]"
                      />
                      <span>
                        I agree to be contacted by RxAssure about this request under the{' '}
                        <Link to="/privacy-policy" className="text-[#1D4ED8] underline">
                          Privacy Policy (DPDP Act 2023)
                        </Link>{' '}
                        &amp;{' '}
                        <Link to="/terms-and-conditions" className="text-[#1D4ED8] underline">
                          Terms
                        </Link>
                        .
                      </span>
                    </label>
                  </div>
                )}
              </div>

              {/* Wizard Footer Buttons */}
              <div className="pt-5 border-t border-slate-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => {
                    setError('');
                    setStep((prev) => Math.max(1, prev - 1));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-45 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back</span>
                </button>

                {step < 5 ? (
                  <button
                    key="btn-continue"
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    key="btn-submit"
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-65 text-white px-5 py-2.5 text-xs font-semibold transition-colors"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Draft Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Request My Website Draft</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Inline Design Selector Modal */}
      {designModalOpen ? (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setDesignModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 space-y-5 max-h-[88vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  Choose Preferred Template &amp; Theme
                </h3>
                <p className="text-xs text-slate-500">
                  Or <Link to="/designs" className="text-[#1D4ED8] underline">open the full live storefront explorer</Link>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDesignModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                5 Layout Templates
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {VALID_TEMPLATES.map((tpl) => {
                  const active = form.preferredTemplateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => updateField('preferredTemplateId', tpl.id)}
                      className={`p-3 rounded-xl border text-left transition-colors ${
                        active
                          ? 'border-[#1D4ED8] bg-blue-50/60 text-slate-950'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <p className="text-xs font-bold">{tpl.name}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{tpl.summary}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                6 Color Psychology Themes
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {VALID_THEMES.map((th) => {
                  const active = form.preferredColorTheme === th.id;
                  return (
                    <button
                      key={th.id}
                      type="button"
                      onClick={() => updateField('preferredColorTheme', th.id)}
                      className={`p-2.5 rounded-xl border flex items-center gap-2.5 text-left ${
                        active
                          ? 'border-[#1D4ED8] bg-blue-50/60'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full shrink-0"
                        style={{ backgroundColor: th.primary }}
                      />
                      <span className="text-xs font-semibold text-slate-900 truncate">
                        {th.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setDesignModalOpen(false)}
                className="rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold px-5 py-2.5 hover:bg-[#1E40AF]"
              >
                Apply Selection
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
