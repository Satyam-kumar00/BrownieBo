import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export function ContactFooter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <footer id="contact" className="bg-[#1D0D07] text-[#FFF8F0] pt-16 sm:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#FFF8F0]/12">
          {/* Left Column: Brand & Flagship Bakehouse Contact */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-[#FFF8F0]">
                BROWNIEBOX
              </span>
              <p className="mt-3 text-sm text-[#FFF8F0]/75 max-w-md leading-relaxed">
                A luxury artisanal chocolate brownie brand concept and
                interactive storefront prototype.{' '}
                <strong className="text-[#F5B4C9] font-semibold">
                  DEMO PROJECT — Not a real shop.
                </strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F5B4C9] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F5B4C9]">
                    Flagship Bakehouse
                  </p>
                  <p className="text-sm text-[#FFF8F0]/85 mt-1 leading-relaxed">
                    14th Road, Khar &amp; Bandra West
                    <br />
                    Mumbai, Maharashtra 400050
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F5B4C9] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F5B4C9]">
                    Baking Hours
                  </p>
                  <p className="text-sm text-[#FFF8F0]/85 mt-1 leading-relaxed">
                    Tue – Sun: 10:00 AM – 9:30 PM
                    <br />
                    Monday: Closed for R&amp;D
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#F5B4C9] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F5B4C9]">
                    Concierge Line
                  </p>
                  <a
                    href="tel:+912248903210"
                    className="text-sm text-[#FFF8F0]/85 hover:text-[#F5B4C9] transition-colors mt-1 inline-block tabular-nums"
                  >
                    +91 22 4890 3210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#F5B4C9] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F5B4C9]">
                    Bespoke &amp; Gifting
                  </p>
                  <a
                    href="mailto:hello@browniebox.in"
                    className="text-sm text-[#FFF8F0]/85 hover:text-[#F5B4C9] transition-colors mt-1 inline-block"
                  >
                    hello@browniebox.in
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Gifting / Note Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#2D150E] border border-[#FFF8F0]/12">
              <h3 className="font-display font-bold text-xl text-[#FFF8F0]">
                Custom Gifting &amp; Tasting Notes
              </h3>
              <p className="mt-1.5 text-sm text-[#FFF8F0]/70">
                Planning wedding favours or corporate boxes? Leave us a quick
                message.
              </p>

              {submitted ? (
                <div className="mt-6 p-5 rounded-xl bg-[#3A1C12] border border-[#F5B4C9]/30 flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#F5B4C9] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display font-bold text-sm text-[#FFF8F0]">
                      Demo Inquiry Preview Noted
                    </p>
                    <p className="text-xs text-[#FFF8F0]/75 mt-1">
                      This is a portfolio prototype — no email was sent and no
                      personal data was stored.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-3 text-xs font-bold text-[#F5B4C9] underline underline-offset-4 cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full px-4 py-3 rounded-xl bg-[#1D0D07] border border-[#FFF8F0]/15 text-sm text-[#FFF8F0] placeholder:text-[#FFF8F0]/45 focus:outline-none focus:border-[#F5B4C9]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="sr-only">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address"
                        className="w-full px-4 py-3 rounded-xl bg-[#1D0D07] border border-[#FFF8F0]/15 text-sm text-[#FFF8F0] placeholder:text-[#FFF8F0]/45 focus:outline-none focus:border-[#F5B4C9]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your flavour preferences or box count..."
                      className="w-full px-4 py-3 rounded-xl bg-[#1D0D07] border border-[#FFF8F0]/15 text-sm text-[#FFF8F0] placeholder:text-[#FFF8F0]/45 focus:outline-none focus:border-[#F5B4C9] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#F5B4C9] text-[#2D150E] text-sm font-bold hover:bg-[#FFF8F0] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Credit & Site Links */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FFF8F0]/65">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} BROWNIEBOX · DEMO PROJECT — Not a real
            shop
          </p>

          <p className="font-display font-bold text-sm text-[#FFF8F0] tracking-wide text-center">
            Made with ❤️ by Satyam Kumar
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#home" className="hover:text-[#FFF8F0] transition-colors">
              Home
            </a>
            <a href="#brownies" className="hover:text-[#FFF8F0] transition-colors">
              Our Brownies
            </a>
            <a href="#story" className="hover:text-[#FFF8F0] transition-colors">
              Our Story
            </a>
            <a href="#reviews" className="hover:text-[#FFF8F0] transition-colors">
              Reviews
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
