import { motion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { useSearchParams } from "react-router-dom";
import { hasApplicationDelivery, hasFormDelivery, siteConfig } from "../config/site";
import { trackEvent } from "../lib/analytics";
import { deliverSubmission, downloadDraft, type DeliveryResult, type SubmissionPayload } from "../lib/forms";
import { Arrow } from "./ui";

const inputClass = "mt-2 w-full border border-ink/20 bg-transparent px-4 py-3.5 text-sm text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-blue focus:ring-1 focus:ring-blue aria-invalid:border-red";
const labelClass = "block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/65";

function Field({ label, error, required, children }: { label: string; error?: string; required?: boolean; children: ReactNode }) {
  return <label className={labelClass}><span>{label}{required && <span className="ml-1 text-red" aria-hidden="true">*</span>}</span>{children}{error && <span role="alert" className="mt-2 block text-[11px] font-normal normal-case tracking-normal text-red">{error}</span>}</label>;
}

function TextInput({ error, ...props }: InputHTMLAttributes<HTMLInputElement> & { error?: string }) {
  return <input {...props} aria-invalid={Boolean(error)} className={inputClass} />;
}

function TextArea({ error, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: string }) {
  return <textarea {...props} aria-invalid={Boolean(error)} className={`${inputClass} min-h-36 resize-y`} />;
}

function SubmitButton({ submitting, children }: { submitting: boolean; children: ReactNode }) {
  return <button type="submit" disabled={submitting} className="group inline-flex min-h-13 w-full items-center justify-center gap-5 border border-red bg-red px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#d93636] disabled:cursor-wait disabled:opacity-60 sm:w-auto">{submitting ? "Submitting…" : children}{!submitting && <span className="transition-transform group-hover:translate-x-1"><Arrow /></span>}</button>;
}

function ResultPanel({ result, payload, kind, onReset }: { result: DeliveryResult; payload: SubmissionPayload; kind: "project enquiry" | "general application"; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const sent = result.status === "sent";
  return (
    <motion.div ref={ref} tabIndex={-1} role="status" className="border border-ink/15 bg-white p-7 outline-none sm:p-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <span className={`inline-block h-2 w-2 rounded-full ${sent ? "bg-green-600" : "bg-blue"}`} />
      <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">{sent ? "Submission confirmed" : result.status === "handoff" ? "One step remains" : "Draft prepared — not sent"}</p>
      <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.035em] sm:text-4xl">{sent ? "Thank you. We have your details." : result.status === "handoff" ? "Complete the send in your email app." : "Your information is still with you."}</h2>
      <p className="mt-4 max-w-xl text-sm leading-6 text-ink/60">{result.message}</p>
      {result.status === "draft" && <button type="button" onClick={() => downloadDraft(payload, kind, result.draftId)} className="mt-6 inline-flex items-center gap-4 border border-ink px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em]">Download your copy <Arrow /></button>}
      <button type="button" onClick={onReset} className="mt-6 block text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/50 underline underline-offset-4">{sent ? `Send another ${kind}` : "Return to the form"}</button>
    </motion.div>
  );
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validPhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
};
const validOptionalLink = (value: string) => !value || value.startsWith("@") || /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/\S*)?$/i.test(value);

export function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get("service") || "";
  const initialService = siteConfig.services.includes(requestedService) ? requestedService : "";
  const [values, setValues] = useState({ fullName: "", businessName: "", email: "", phone: "", website: "", service: initialService, budget: "", requirements: "", consent: false, fax: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<DeliveryResult | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<SubmissionPayload>({});
  const [formError, setFormError] = useState("");
  const mountedAt = useRef(Date.now());

  const update = (key: string, value: string | boolean) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => { const next = { ...current }; delete next[key]; return next; });
    setFormError("");
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (values.fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!emailPattern.test(values.email)) next.email = "Enter a valid work email address.";
    if (values.phone && !validPhone(values.phone)) next.phone = "Enter a valid phone number, including country code where relevant.";
    if (!validOptionalLink(values.website)) next.website = "Enter a valid website URL or @Instagram handle.";
    if (!values.service) next.service = "Select the service you are interested in.";
    if (values.requirements.trim().length < 15) next.requirements = "Share at least 15 characters so we can understand your objective.";
    if (!values.consent) next.consent = "Please confirm that we may review and respond to your enquiry.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setFormError("");
    if (values.fax) return;
    if (Date.now() - mountedAt.current < 1800) {
      setFormError("Please take a moment to review your details, then submit again.");
      return;
    }
    if (!validate()) {
      setFormError("Please review the highlighted fields.");
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    const payload: SubmissionPayload = {
      "Full name": values.fullName.trim(),
      "Business name": values.businessName.trim() || "Not provided",
      "Work email": values.email.trim(),
      "Phone number": values.phone.trim() || "Not provided",
      "Website or Instagram": values.website.trim() || "Not provided",
      "Service required": values.service,
      "Monthly marketing budget": values.budget || "Not specified",
      "Requirements": values.requirements.trim(),
      "Enquiry context": searchParams.get("intent") || "Website contact page",
    };
    setSubmittedPayload(payload);
    setSubmitting(true);
    try {
      const delivery = await deliverSubmission(payload, "project enquiry", siteConfig.formEndpoint, siteConfig.contactEmail);
      setResult(delivery);
      if (delivery.status === "sent") trackEvent("generate_lead", { form_name: "project_enquiry", service: values.service });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Your enquiry could not be sent. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) return <ResultPanel result={result} payload={submittedPayload} kind="project enquiry" onReset={() => { if (result.status === "sent") setValues({ fullName: "", businessName: "", email: "", phone: "", website: "", service: initialService, budget: "", requirements: "", consent: false, fax: "" }); setResult(null); setFormError(""); mountedAt.current = Date.now(); }} />;

  return (
    <form onSubmit={submit} noValidate className="relative">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.fullName}><TextInput error={errors.fullName} name="fullName" autoComplete="name" value={values.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="Your name" required /></Field>
        <Field label="Business Name (optional)" error={errors.businessName}><TextInput error={errors.businessName} name="businessName" autoComplete="organization" value={values.businessName} onChange={(e) => update("businessName", e.target.value)} placeholder="Your business" /></Field>
        <Field label="Work Email" required error={errors.email}><TextInput error={errors.email} type="email" name="email" autoComplete="email" value={values.email} onChange={(e) => update("email", e.target.value)} placeholder="you@company.com" required /></Field>
        <Field label="Phone Number (optional)" error={errors.phone}><TextInput error={errors.phone} type="tel" name="phone" autoComplete="tel" value={values.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Country code + number" /></Field>
        <div className="sm:col-span-2"><Field label="Website or Instagram (optional)" error={errors.website}><TextInput error={errors.website} name="website" value={values.website} onChange={(e) => update("website", e.target.value)} placeholder="https://yourwebsite.com or @yourbrand" /></Field></div>
      </div>
      <fieldset className="mt-7"><legend className={labelClass}>Service Required<span className="ml-1 text-red">*</span></legend><div className="mt-3 grid grid-cols-2 gap-2">{siteConfig.services.map((service) => <label key={service} className={`cursor-pointer border px-3 py-4 text-xs leading-5 transition-colors sm:px-4 ${values.service === service ? "border-blue bg-blue/5 text-blue" : "border-ink/15 text-ink/60 hover:border-ink/40"}`}><input type="radio" name="service" value={service} checked={values.service === service} onChange={(e) => update("service", e.target.value)} className="sr-only" />{service}</label>)}</div>{errors.service && <p role="alert" className="mt-2 text-[11px] text-red">{errors.service}</p>}</fieldset>
      <div className="mt-7"><Field label="Monthly Budget — Advertising Spend (Optional)"><select name="budget" value={values.budget} onChange={(e) => update("budget", e.target.value)} className={`${inputClass} appearance-none`}><option value="">Select a range (optional)</option>{siteConfig.budgetRanges.map((range) => <option key={range}>{range}</option>)}</select></Field><p className="mt-2 text-[11px] text-ink/40">If this is a total marketing budget or a different scope, include that detail in your requirements.</p></div>
      <div className="mt-7"><Field label="Tell Us About Your Requirements" required error={errors.requirements}><TextArea error={errors.requirements} name="requirements" value={values.requirements} onChange={(e) => update("requirements", e.target.value)} placeholder="What are you trying to achieve, and what is getting in the way?" required /></Field><p className="mt-2 text-[11px] text-ink/40">A sentence or two is enough to start (minimum 15 characters).</p></div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Company fax<input tabIndex={-1} autoComplete="off" name="fax" value={values.fax} onChange={(e) => update("fax", e.target.value)} /></label></div>
      <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs leading-5 text-ink/55"><input type="checkbox" checked={values.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-1 h-4 w-4 accent-[#2563EB]" aria-invalid={Boolean(errors.consent)} /><span>{siteConfig.formEndpoint ? "I agree that Vertex Group may use these details to review and respond to my enquiry, as explained in the Privacy Policy." : siteConfig.contactEmail ? "I agree that Vertex Group may use these details to review my enquiry if I send the prepared email." : "I understand that these details stay in this browser and are not sent to Vertex Group through this form."}</span></label>{errors.consent && <p role="alert" className="mt-2 text-[11px] text-red">{errors.consent}</p>}
      {!hasFormDelivery && <div className="mt-6 border-l-2 border-blue bg-blue/5 p-4 text-xs leading-5 text-ink/60"><strong className="font-semibold text-ink">Delivery setup pending.</strong> No company inbox or form endpoint has been supplied. Submitting will create a local, downloadable draft—not a sent enquiry.</div>}
      {formError && <div role="alert" className="mt-5 border-l-2 border-red bg-red/5 p-4 text-sm text-ink">{formError}</div>}
      <div className="mt-7"><SubmitButton submitting={submitting}>{siteConfig.formEndpoint ? "Send Project Enquiry" : siteConfig.contactEmail ? "Prepare Email Enquiry" : "Save Project Brief"}</SubmitButton></div>
      <p className="mt-4 text-[11px] leading-5 text-ink/40">Protected by a hidden spam field and submission timing check. Details are transmitted only when a configured delivery route is available.</p>
    </form>
  );
}

export function ApplicationForm() {
  const [values, setValues] = useState({ fullName: "", email: "", phone: "", discipline: "", portfolio: "", note: "", consent: false, fax: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<DeliveryResult | null>(null);
  const [payload, setPayload] = useState<SubmissionPayload>({});
  const [formError, setFormError] = useState("");
  const mountedAt = useRef(Date.now());
  const update = (key: string, value: string | boolean) => { setValues((current) => ({ ...current, [key]: value })); setErrors((current) => { const next = { ...current }; delete next[key]; return next; }); setFormError(""); };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (values.fax) return;
    const next: Record<string, string> = {};
    if (values.fullName.trim().length < 2) next.fullName = "Please enter your full name.";
    if (!emailPattern.test(values.email)) next.email = "Enter a valid email address.";
    if (!validPhone(values.phone)) next.phone = "Enter a valid phone number.";
    if (!values.discipline) next.discipline = "Choose a discipline.";
    if (!validOptionalLink(values.portfolio) || !values.portfolio) next.portfolio = "Add a valid link to your CV, portfolio or professional profile.";
    if (values.note.trim().length < 30) next.note = "Tell us a little more (at least 30 characters).";
    if (!values.consent) next.consent = "Please confirm we may review your application.";
    setErrors(next);
    if (Date.now() - mountedAt.current < 1800) { setFormError("Please review your details, then submit again."); return; }
    if (Object.keys(next).length) { setFormError("Please review the highlighted fields."); return; }
    const data: SubmissionPayload = { "Full name": values.fullName.trim(), "Email": values.email.trim(), "Phone number": values.phone.trim(), "Discipline of interest": values.discipline, "CV / portfolio / profile": values.portfolio.trim(), "Why Vertex": values.note.trim(), "Vacancy status": "General application — not a response to a confirmed opening" };
    setPayload(data); setSubmitting(true); setFormError("");
    try {
      const delivery = await deliverSubmission(data, "general application", siteConfig.applicationEndpoint, siteConfig.applicationsEmail || siteConfig.contactEmail);
      setResult(delivery);
      if (delivery.status === "sent") trackEvent("submit_application", { form_name: "general_application", discipline: values.discipline });
    } catch (error) { setFormError(error instanceof Error ? error.message : "Your application could not be sent. Please try again."); }
    finally { setSubmitting(false); }
  };

  if (result) return <ResultPanel result={result} payload={payload} kind="general application" onReset={() => { if (result.status === "sent") setValues({ fullName: "", email: "", phone: "", discipline: "", portfolio: "", note: "", consent: false, fax: "" }); setResult(null); mountedAt.current = Date.now(); }} />;
  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.fullName}><TextInput error={errors.fullName} autoComplete="name" value={values.fullName} onChange={(e) => update("fullName", e.target.value)} required /></Field>
        <Field label="Email Address" required error={errors.email}><TextInput error={errors.email} type="email" autoComplete="email" value={values.email} onChange={(e) => update("email", e.target.value)} required /></Field>
        <Field label="Phone Number" required error={errors.phone}><TextInput error={errors.phone} type="tel" autoComplete="tel" value={values.phone} onChange={(e) => update("phone", e.target.value)} required /></Field>
        <Field label="Discipline of Interest" required error={errors.discipline}><select value={values.discipline} onChange={(e) => update("discipline", e.target.value)} className={inputClass} aria-invalid={Boolean(errors.discipline)}><option value="">Select a discipline</option>{["Video Editing", "Graphic Design", "Performance Marketing", "Social Media Marketing", "Internships", "Other"].map((role) => <option key={role}>{role}</option>)}</select></Field>
        <div className="sm:col-span-2"><Field label="CV, Portfolio or Professional Profile Link" required error={errors.portfolio}><TextInput error={errors.portfolio} type="url" value={values.portfolio} onChange={(e) => update("portfolio", e.target.value)} placeholder="https://" required /></Field></div>
        <div className="sm:col-span-2"><Field label="What would you like to build with Vertex?" required error={errors.note}><TextArea error={errors.note} value={values.note} onChange={(e) => update("note", e.target.value)} placeholder="Tell us about your strengths, your way of working and the kind of problems you want to solve." required /></Field></div>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Company fax<input tabIndex={-1} autoComplete="off" value={values.fax} onChange={(e) => update("fax", e.target.value)} /></label></div>
      <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs leading-5 text-ink/55"><input type="checkbox" checked={values.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-1 h-4 w-4 accent-[#2563EB]" aria-invalid={Boolean(errors.consent)} /><span>{hasApplicationDelivery ? "I agree that Vertex Group may use these details to assess my general application and contact me if a relevant opportunity is considered." : "I understand that these details stay in this browser and are not sent to Vertex Group through this form."}</span></label>{errors.consent && <p role="alert" className="mt-2 text-[11px] text-red">{errors.consent}</p>}
      {!hasApplicationDelivery && !siteConfig.contactEmail && <div className="mt-6 border-l-2 border-blue bg-blue/5 p-4 text-xs leading-5 text-ink/60"><strong className="font-semibold text-ink">Application delivery setup pending.</strong> This form currently creates a local draft; it does not claim to send your application.</div>}
      {formError && <div role="alert" className="mt-5 border-l-2 border-red bg-red/5 p-4 text-sm text-ink">{formError}</div>}
      <div className="mt-7"><SubmitButton submitting={submitting}>{siteConfig.applicationEndpoint ? "Send General Application" : siteConfig.applicationsEmail || siteConfig.contactEmail ? "Prepare Email Application" : "Save Application Draft"}</SubmitButton></div>
    </form>
  );
}
