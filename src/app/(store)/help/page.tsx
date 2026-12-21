export const revalidate = 3600;

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-[900px] space-y-12 px-5 py-14 sm:px-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          Help, Application &amp; Policies
        </h1>
        <p className="mt-2 text-sm text-muted">
          Authoritative dispatch, surface preparation, and GST order policies.
        </p>
      </div>

      <section id="how-it-works" className="scroll-mt-28 border-t border-line pt-8">
        <h2 className="font-display text-xl font-bold text-ink">How Steel Coat™ Works</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Clean and degrease installed SS 202, 304, or 316 thoroughly before spraying even coats.
          Seal high-touch handrails and door hardware with Clear Lock Anti-Scratch Topcoat.
        </p>
      </section>

      <section id="shipping" className="scroll-mt-28 border-t border-line pt-8">
        <h2 className="font-display text-xl font-bold text-ink">Shipping &amp; Dispatch</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Standard orders dispatch from Kanpur Nagar within 48 business hours. Liquid coatings (500
          ml–5 Ltr) ship via surface-only courier lanes where required by carrier rules.
        </p>
      </section>

      <section id="returns" className="scroll-mt-28 border-t border-line pt-8">
        <h2 className="font-display text-xl font-bold text-ink">Return &amp; Replacement Policy</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          If your shipment arrives damaged or incorrect, share unboxing photos with our Kanpur
          support desk on phone or WhatsApp (+91 9795827127) for prompt replacement assistance.
        </p>
      </section>

      <section id="privacy" className="scroll-mt-28 border-t border-line pt-8">
        <h2 className="font-display text-xl font-bold text-ink">Privacy Policy</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Order details, addresses, and GSTINs are collected solely to fulfil shipments and issue
          statutory tax invoices. Payment card details are processed directly by Razorpay.
        </p>
      </section>

      <section id="terms" className="scroll-mt-28 border-t border-line pt-8">
        <h2 className="font-display text-xl font-bold text-ink">Terms of Service</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          All checkout transactions and tax invoices settle in Indian Rupees (INR). Display currency
          options are approximate guides only.
        </p>
      </section>
    </div>
  );
}
