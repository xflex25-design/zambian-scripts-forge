import { useState } from "react";
import { toast } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GoogleIcon } from "@/components/GoogleIcon";
import { Button } from "@/components/Button";
import { navigate } from "@/lib/router";

const CONTACT_EMAIL = "zedbute@gmail.com";

export function Contact() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [topic, setTopic] = useState("General Support");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      toast.success("Email address copied to clipboard.");
    } catch {
      toast.error("Please copy zedbute@gmail.com manually.");
    }
  };

  const handleOpenMailClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      toast.error("Please enter your name and message first.");
      return;
    }
    const subject = `[Zalemba] ${topic} — ${name.trim()}`;
    const body = `Name: ${name.trim()}\nReply Email: ${senderEmail.trim() || "Not provided"}\nTopic: ${topic}\n\nMessage:\n${message.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Opening your email app to send to zedbute@gmail.com.");
  };

  return (
    <div className="min-h-screen bg-hero">
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-8">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
        >
          <GoogleIcon name="arrow_back" className="text-[18px]" /> Back to home
        </button>

        <header className="mt-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            Contact Us
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Get in Touch with Zalemba
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Have a question about Zalemba, found a formatting issue, or want to request account
            deletion or privacy support? Contact{" "}
            <strong className="font-semibold text-foreground">ZEDBUTE TECH SERVICES</strong>{" "}
            directly using the details below.
          </p>
        </header>

        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1.3fr]">
          <aside className="space-y-4">
            <div className="rounded-[14px] border border-border bg-card p-5 shadow-soft">
              <h2 className="font-display text-lg font-bold text-foreground">
                Business &amp; Support Details
              </h2>
              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <GoogleIcon name="business" className="mt-0.5 text-[20px] text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">ZEDBUTE TECH SERVICES</p>
                    <p className="text-muted-foreground">Operator of Zalemba</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GoogleIcon name="location_on" className="mt-0.5 text-[20px] text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">Lusaka, Zambia</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GoogleIcon name="mail" className="mt-0.5 text-[20px] text-primary" />
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">Email</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="break-all font-medium text-primary hover:underline"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-primary"
                    >
                      <GoogleIcon name="content_copy" className="text-[14px]" /> Copy email address
                    </button>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GoogleIcon name="call" className="mt-0.5 text-[20px] text-primary" />
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <a
                      href="tel:0974119780"
                      className="font-medium text-primary hover:underline"
                    >
                      0974119780
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[14px] bg-secondary/75 p-5 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground">How we handle inquiries</p>
              <p className="mt-1.5 leading-relaxed">
                We review support, bug report, privacy, and content feedback emails sent to{" "}
                <span className="font-medium text-foreground">{CONTACT_EMAIL}</span> during normal
                Lusaka business hours (Monday to Friday, CAT).
              </p>
            </div>
          </aside>

          <section className="rounded-[14px] border border-border bg-card p-6 shadow-soft">
            <h2 className="font-display text-lg font-bold text-foreground">
              Compose an email message
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Submitting prepares a pre-addressed email to {CONTACT_EMAIL} in your device&apos;s mail
              app.
            </p>

            <form onSubmit={handleOpenMailClient} className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-foreground">Your Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mwila Banda"
                  className="h-11 w-full rounded-[10px] border border-border bg-background px-3.5 text-sm outline-none focus:border-primary"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-foreground">
                  Your Email (optional)
                </span>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-[10px] border border-border bg-background px-3.5 text-sm outline-none focus:border-primary"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-foreground">Topic</span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-11 w-full rounded-[10px] border border-border bg-background px-3.5 text-sm outline-none focus:border-primary"
                >
                  <option value="General Support">General Support</option>
                  <option value="Letter Format Suggestion">Letter Format Suggestion</option>
                  <option value="Privacy & Data Request">Privacy &amp; Data Request</option>
                  <option value="Report an Issue">Report an Issue</option>
                  <option value="Business Inquiry">Business Inquiry</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-foreground">Message</span>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your question or feedback here..."
                  className="w-full rounded-[10px] border border-border bg-background p-3.5 text-sm outline-none focus:border-primary"
                />
              </label>

              <Button
                type="submit"
                className="h-11 w-full rounded-[10px] bg-primary text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary/90"
              >
                <GoogleIcon name="send" className="text-[18px]" /> Open in Email App
              </Button>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
