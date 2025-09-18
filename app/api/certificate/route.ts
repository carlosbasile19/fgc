import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { renderToBuffer } from '@react-pdf/renderer';
import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const rateLimit = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const RATE_LIMIT_MAX_REQUESTS = 5;

function sanitizeInput(input: string, maxLength: number): string {
  return input.replace(/[<>]/g, "").trim().substring(0, maxLength);
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

async function checkRateLimit(ip: string): Promise<boolean> {
  const now = Date.now();
  const userLimit = rateLimit.get(ip);

  if (!userLimit || now > userLimit.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (userLimit.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  userLimit.count++;
  return true;
}

interface CertificateData {
  recipientName: string;
  recipientEmail: string;
  issuerName: string;
  certificateTitle: string;
  reason: string;
  date: string;
  language: "en" | "it";
  template: "classic" | "modern" | "elegant";
  action: "download" | "email";
}

const translations = {
  en: {
    certificateText: "This is to certify that",
    issuedBy: "Issued by",
    date: "Date",
    disclaimer: "NOT A REAL CERTIFICATE — FOR ENTERTAINMENT ONLY / NOT AN OFFICIAL DOCUMENT",
    emailSubject: "Your Fun Certificate",
    emailText: "Hi! You've received a fun certificate. Please note this is NOT an official document and is for entertainment purposes only.",
  },
  it: {
    certificateText: "Si certifica che",
    issuedBy: "Rilasciato da",
    date: "Data",
    disclaimer: "NON È UN CERTIFICATO REALE — SOLO PER DIVERTIMENTO / NON È UN DOCUMENTO UFFICIALE",
    emailSubject: "Il Tuo Certificato Scherzo",
    emailText: "Ciao! Hai ricevuto un certificato scherzoso. Ti ricordiamo che NON è un documento ufficiale ed è solo per divertimento.",
  },
};

// Stili PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 40,
  },
  container: {
    flex: 1,
    border: '3pt solid #2563eb',
    borderRadius: 8,
    padding: 40,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerModern: {
    flex: 1,
    border: '3pt solid #7c3aed',
    borderRadius: 8,
    padding: 40,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafaff',
  },
  containerElegant: {
    flex: 1,
    border: '3pt solid #059669',
    borderRadius: 8,
    padding: 40,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2563eb',
  },
  titleModern: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#7c3aed',
  },
  titleElegant: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#059669',
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    color: '#374151',
  },
  recipientName: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2563eb',
    textDecoration: 'underline',
  },
  recipientNameModern: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#7c3aed',
    textDecoration: 'underline',
  },
  recipientNameElegant: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#059669',
    textDecoration: 'underline',
  },
  reason: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    color: '#374151',
    fontStyle: 'italic',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
  },
  signature: {
    textAlign: 'center',
    borderTop: '1pt solid #6b7280',
    paddingTop: 8,
    width: 150,
  },
  signatureText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  signatureLabel: {
    fontSize: 10,
    color: '#6b7280',
  },
  disclaimer: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    fontSize: 8,
    color: '#ef4444',
    textAlign: 'center',
    fontWeight: 'bold',
    backgroundColor: '#fef2f2',
    padding: 4,
    border: '1pt solid #ef4444',
  },
});

// Componente PDF
const CertificateDocument: React.FC<{ data: CertificateData }> = ({ data }) => {
  const t = translations[data.language];
  
  const containerStyle = data.template === 'modern' ? styles.containerModern : 
                        data.template === 'elegant' ? styles.containerElegant : 
                        styles.container;
  
  const titleStyle = data.template === 'modern' ? styles.titleModern : 
                     data.template === 'elegant' ? styles.titleElegant : 
                     styles.title;
  
  const nameStyle = data.template === 'modern' ? styles.recipientNameModern : 
                    data.template === 'elegant' ? styles.recipientNameElegant : 
                    styles.recipientName;
  
  return React.createElement(Document, {},
    React.createElement(Page, { size: "A4", style: styles.page },
      React.createElement(View, { style: containerStyle },
        
        React.createElement(Text, { style: titleStyle }, data.certificateTitle),
        
        React.createElement(Text, { style: styles.subtitle }, t.certificateText),
        
        React.createElement(Text, { style: nameStyle }, data.recipientName),
        
        React.createElement(Text, { style: styles.reason }, data.reason),
        
        React.createElement(View, { style: styles.footer },
          React.createElement(View, { style: styles.signature },
            React.createElement(Text, { style: styles.signatureText }, data.issuerName),
            React.createElement(Text, { style: styles.signatureLabel }, t.issuedBy)
          ),
          
          React.createElement(View, { style: styles.signature },
            React.createElement(Text, { style: styles.signatureText }, data.date),
            React.createElement(Text, { style: styles.signatureLabel }, t.date)
          )
        ),
        
        React.createElement(Text, { style: styles.disclaimer }, t.disclaimer)
      )
    )
  );
};

export async function POST(req: NextRequest) {
  try {
    const headersList = await headers();
    const forwardedFor = headersList.get("x-forwarded-for");
    const realIp = headersList.get("x-real-ip");
    const ip = forwardedFor?.split(",")[0] || realIp || "unknown";

    if (!await checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    
    const data: CertificateData = {
      recipientName: sanitizeInput(body.recipientName || "", 50),
      recipientEmail: sanitizeInput(body.recipientEmail || "", 100),
      issuerName: sanitizeInput(body.issuerName || "", 50),
      certificateTitle: sanitizeInput(body.certificateTitle || "", 100),
      reason: sanitizeInput(body.reason || "", 200),
      date: body.date || new Date().toISOString().split("T")[0],
      language: body.language === "it" ? "it" : "en",
      template: ["modern", "elegant"].includes(body.template) ? body.template : "classic",
      action: body.action === "email" ? "email" : "download",
    };

    if (!data.recipientName || !data.issuerName || !data.certificateTitle || !data.reason) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (data.action === "email") {
      if (!data.recipientEmail || !validateEmail(data.recipientEmail)) {
        return NextResponse.json(
          { error: "Valid email is required for sending" },
          { status: 400 }
        );
      }
    }

    // Genera PDF
    const pdfBuffer = await renderToBuffer(React.createElement(CertificateDocument, { data }) as any);

    if (data.action === "email") {
      const t = translations[data.language];
      
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);
      
      const { error } = await resend.emails.send({
        from: "certificazione@fuffa.guru",
        to: data.recipientEmail,
        subject: t.emailSubject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #fef3c7; border: 2px solid #f59e0b; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
              <p style="margin: 0; font-weight: bold; color: #92400e;">
                ⚠️ ${t.disclaimer}
              </p>
            </div>
            
            <p>${t.emailText}</p>
            
            <div style="background-color: #f3f4f6; padding: 16px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0;">Dettagli Certificato:</h3>
              <p><strong>Titolo:</strong> ${data.certificateTitle}</p>
              <p><strong>Destinatario:</strong> ${data.recipientName}</p>
              <p><strong>Motivo:</strong> ${data.reason}</p>
              <p><strong>Rilasciato da:</strong> ${data.issuerName}</p>
              <p><strong>Data:</strong> ${data.date}</p>
            </div>
            
            <p style="font-size: 12px; color: #6b7280;">
              Questo certificato è allegato come file PDF. Ricorda, è solo per divertimento e non ha valore legale.
            </p>
          </div>
        `,
        attachments: [
          {
            filename: `certificato-${data.recipientName.replace(/\s+/g, "-").toLowerCase()}.pdf`,
            content: pdfBuffer,
          },
        ],
      });

      if (error) {
        throw new Error(error.message);
      }

      return NextResponse.json({ success: true, message: "Certificato inviato con successo!" });
    }

    return new NextResponse(new Uint8Array(pdfBuffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="certificato-${data.recipientName.replace(/\s+/g, "-").toLowerCase()}.pdf"`,
      },
    });
  } catch (error) {
    console.error("Certificate generation error:", error);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}