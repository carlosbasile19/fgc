"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";

interface CertificateForm {
  recipientName: string;
  recipientEmail: string;
  issuerName: string;
  certificateTitle: string;
  reason: string;
  date: string;
  language: "en" | "it";
  template: "classic" | "modern" | "elegant";
}

export default function Page() {
  const [form, setForm] = useState<CertificateForm>({
    recipientName: "",
    recipientEmail: "",
    issuerName: "",
    certificateTitle: "Fuffa Guru Certificate",
    reason: "Has made more than 10k per month, has bought a rolex and 2 lambos",
    date: new Date().toISOString().split("T")[0],
    language: "en",
    template: "classic",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [consent, setConsent] = useState(false);
  const [emailConsent, setEmailConsent] = useState(false);

  const translations = {
    en: {
      title: "Certificazione Fuffa Guru",
      subtitle: "The first step to Dubai starts here",
      disclaimer: "NOT A REAL CERTIFICATE — FOR ENTERTAINMENT ONLY / NOT AN OFFICIAL DOCUMENT",
      recipientName: "Recipient Name",
      recipientEmail: "Recipient Email",
      issuerName: "Your Name",
      certificateTitle: "Certificate Title",
      reason: "Reason/Achievement",
      language: "Language",
      template: "Template",
      preview: "Preview Certificate",
      download: "Download PDF",
      email: "Send via Email",
      consentText: "I confirm this is for entertainment purposes only",
      emailConsentText: "I have the recipient's consent to send this certificate",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      generating: "Generating...",
      templates: {
        classic: "Classic",
        modern: "Modern", 
        elegant: "Elegant"
      }
    },
    it: {
      title: "Certificazione Fuffa Guru",
      subtitle: "Il primo passo verso Dubai inizia qui",
      disclaimer: "NON È UN CERTIFICATO REALE — SOLO PER DIVERTIMENTO / NON È UN DOCUMENTO UFFICIALE",
      recipientName: "Nome Destinatario",
      recipientEmail: "Email Destinatario",
      issuerName: "Il Tuo Nome",
      certificateTitle: "Titolo Certificato",
      reason: "Motivo/Riconoscimento",
      language: "Lingua",
      template: "Template",
      preview: "Anteprima Certificato",
      download: "Scarica PDF",
      email: "Invia via Email",
      consentText: "Confermo che è solo per divertimento",
      emailConsentText: "Ho il consenso del destinatario per inviare questo certificato",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Termini di Servizio",
      generating: "Generando...",
      templates: {
        classic: "Classico",
        modern: "Moderno",
        elegant: "Elegante"
      }
    }
  };

  const t = translations[form.language];

  const handleSubmit = async (action: "download" | "email") => {
    if (!form.recipientName || !form.issuerName || !form.certificateTitle || !form.reason) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!consent) {
      toast.error("Please confirm this is for entertainment purposes only");
      return;
    }

    if (action === "email") {
      if (!form.recipientEmail) {
        toast.error("Email is required for sending");
        return;
      }
      if (!emailConsent) {
        toast.error("Please confirm you have the recipient's consent");
        return;
      }
    }

    setIsGenerating(true);

    try {
      const response = await fetch("/api/certificate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, action }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate certificate");
      }

      if (action === "download") {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `certificate-${form.recipientName.replace(/\s+/g, "-").toLowerCase()}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success("Certificate downloaded successfully!");
      } else {
        toast.success("Certificate sent via email!");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">{t.title}</h1>
          <p className="text-lg opacity-80 mb-4">{t.subtitle}</p>
          <div className="alert alert-warning">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.502 0L4.232 8.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <span className="font-bold text-sm">{t.disclaimer}</span>
          </div>
        </div>

        <div className="card bg-base-200 shadow-xl">
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">{t.recipientName} *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={form.recipientName}
                  onChange={(e) => setForm({...form, recipientName: e.target.value})}
                  maxLength={50}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">{t.recipientEmail}</span>
                </label>
                <input
                  type="email"
                  className="input input-bordered"
                  value={form.recipientEmail}
                  onChange={(e) => setForm({...form, recipientEmail: e.target.value})}
                  maxLength={100}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">{t.issuerName} *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={form.issuerName}
                  onChange={(e) => setForm({...form, issuerName: e.target.value})}
                  maxLength={50}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">{t.certificateTitle} *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={form.certificateTitle}
                  onChange={(e) => setForm({...form, certificateTitle: e.target.value})}
                  maxLength={100}
                  required
                />
              </div>

              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text font-medium">{t.reason} *</span>
                </label>
                <textarea
                  className="textarea textarea-bordered h-24"
                  value={form.reason}
                  onChange={(e) => setForm({...form, reason: e.target.value})}
                  maxLength={200}
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Date</span>
                </label>
                <input
                  type="date"
                  className="input input-bordered"
                  value={form.date}
                  onChange={(e) => setForm({...form, date: e.target.value})}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">{t.language}</span>
                </label>
                <select
                  className="select select-bordered"
                  value={form.language}
                  onChange={(e) => setForm({...form, language: e.target.value as "en" | "it"})}
                >
                  <option value="en">English</option>
                  <option value="it">Italiano</option>
                </select>
              </div>

              <div className="form-control md:col-span-2">
                <label className="label">
                  <span className="label-text font-medium">{t.template}</span>
                </label>
                <div className="flex gap-2">
                  {Object.entries(t.templates).map(([key, label]) => (
                    <label key={key} className="label cursor-pointer">
                      <input
                        type="radio"
                        name="template"
                        className="radio radio-primary mr-2"
                        value={key}
                        checked={form.template === key}
                        onChange={(e) => setForm({...form, template: e.target.value as any})}
                      />
                      <span className="label-text">{label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary mr-3"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <span className="label-text">{t.consentText}</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <input
                  type="checkbox"
                  className="checkbox checkbox-primary mr-3"
                  checked={emailConsent}
                  onChange={(e) => setEmailConsent(e.target.checked)}
                />
                <span className="label-text">{t.emailConsentText}</span>
              </label>
            </div>

            <div className="card-actions justify-end mt-6">
              <button
                className="btn btn-outline"
                onClick={() => setShowPreview(!showPreview)}
                disabled={!form.recipientName || !form.issuerName || !form.certificateTitle || !form.reason}
              >
                {t.preview}
              </button>
              
              <button
                className="btn btn-primary"
                onClick={() => handleSubmit("download")}
                disabled={isGenerating || !consent}
              >
                {isGenerating ? t.generating : t.download}
              </button>
              
              {form.recipientEmail && (
                <button
                  className="btn btn-secondary"
                  onClick={() => handleSubmit("email")}
                  disabled={isGenerating || !consent || !emailConsent}
                >
                  {isGenerating ? t.generating : t.email}
                </button>
              )}
            </div>
          </div>
        </div>

        {showPreview && (
          <div className="card bg-base-200 shadow-xl mt-6">
            <div className="card-body">
              <h3 className="card-title">Certificate Preview</h3>
              <div className="bg-white p-8 rounded-lg border-2 border-dashed border-primary">
                <div className="text-center space-y-4">
                  <h1 className="text-3xl font-bold text-gray-800">{form.certificateTitle}</h1>
                  <p className="text-lg">This is to certify that</p>
                  <h2 className="text-2xl font-bold text-primary">{form.recipientName}</h2>
                  <p className="text-lg">{form.reason}</p>
                  <div className="flex justify-between items-end mt-8">
                    <div>
                      <p className="border-t border-gray-400 pt-2">{form.issuerName}</p>
                      <p className="text-sm text-gray-600">Issued by</p>
                    </div>
                    <div>
                      <p className="border-t border-gray-400 pt-2">{form.date}</p>
                      <p className="text-sm text-gray-600">Date</p>
                    </div>
                  </div>
                  <div className="text-red-600 font-bold text-sm mt-6 opacity-50">
                    {t.disclaimer}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center mt-8 text-sm opacity-70">
          <a href="/privacy-policy" className="link link-hover mr-4">{t.privacyPolicy}</a>
          <a href="/tos" className="link link-hover">{t.termsOfService}</a>
        </div>
      </div>
    </div>
  );
}
