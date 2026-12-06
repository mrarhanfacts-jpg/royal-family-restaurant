import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  MessageCircle,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter your inquiry (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#0F0B08] text-[#F6F0E6] min-h-screen">
      <section className="border-b border-[#C99E46]/20 bg-[#140F0B] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
            Contact Us · Patna, Bihar
          </p>
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">
            Visit, Call, or Write to Us
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#CBBBA6] leading-relaxed">
            Reach out for family dinner inquiries, celebration tables, or catering questions.
            Sample contact placeholders below can be updated before going live.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info & Map Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-7 space-y-5">
                <h2 className="font-display text-3xl font-semibold text-[#F6F0E6]">
                  {RESTAURANT_INFO.name}
                </h2>

                <div className="space-y-4 text-sm text-[#CBBBA6]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#F6F0E6]">{RESTAURANT_INFO.address}</p>
                      <p className="text-xs text-[#9E8B74]">
                        {RESTAURANT_INFO.addressPlaceholderNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
                    <div>
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="font-medium text-[#F6F0E6] hover:text-[#C99E46] transition-colors"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                      <p className="text-xs text-[#9E8B74]">
                        {RESTAURANT_INFO.phonePlaceholderNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
                    <a
                      href={`mailto:${RESTAURANT_INFO.email}`}
                      className="font-medium text-[#F6F0E6] hover:text-[#C99E46] transition-colors"
                    >
                      {RESTAURANT_INFO.email}
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
                    <p className="text-[#F6F0E6]">{RESTAURANT_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C99E46] px-5 py-2.5 text-xs font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                      'Hello Royal Family Restaurant, Patna! I have an inquiry.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#C99E46]/45 px-5 py-2.5 text-xs font-semibold text-[#F6F0E6] hover:bg-[#241A13] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#C99E46]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#C99E46]/45 px-5 py-2.5 text-xs font-semibold text-[#F6F0E6] hover:bg-[#241A13] transition-colors"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#C99E46]" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              {/* Google Maps Location Embed Placeholder */}
              <div className="overflow-hidden rounded-2xl border border-[#C99E46]/25 bg-[#140F0B]">
                <div className="relative h-56 w-full bg-[#19120D] p-6 flex flex-col justify-between">
                  <svg
                    viewBox="0 0 400 220"
                    className="absolute inset-0 h-full w-full opacity-25 pointer-events-none"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M0 60H400M0 120H400M0 175H400" stroke="#C99E46" strokeWidth="1" />
                    <path d="M80 0V220M190 0V220M310 0V220" stroke="#C99E46" strokeWidth="1" />
                    <path d="M30 210L190 120L365 25" stroke="#C99E46" strokeWidth="2.2" />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between text-xs text-[#CBBBA6]">
                    <span>Map Location Placeholder</span>
                    <span>Patna, Bihar</span>
                  </div>

                  <div className="relative z-10 flex flex-col items-center justify-center gap-2 text-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C99E46] text-[#0F0B08] shadow-lg">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="font-display text-xl font-semibold text-[#F6F0E6]">
                      {RESTAURANT_INFO.name}
                    </p>
                    <p className="text-xs text-[#CBBBA6]">
                      Replace with verified Google Maps embed coordinates
                    </p>
                  </div>

                  <div className="relative z-10 flex justify-center">
                    <a
                      href={RESTAURANT_INFO.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C99E46]/50 bg-[#0F0B08]/90 px-4 py-1.5 text-xs font-semibold text-[#C99E46] hover:bg-[#C99E46] hover:text-[#0F0B08] transition-colors"
                    >
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Patna Directions</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-2xl border border-[#C99E46]/35 bg-[#1A130E] p-8 sm:p-10 space-y-5">
                  <CheckCircle2 className="h-10 w-10 text-[#C99E46]" aria-hidden="true" />
                  <h2 className="font-display text-3xl font-semibold text-[#F6F0E6]">
                    Demo Inquiry Received
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#CBBBA6]">
                    Thank you, <span className="text-[#F6F0E6] font-medium">{fullName}</span>.
                    Your message was validated and recorded in this demo preview.
                  </p>
                  <div className="flex items-start gap-3 rounded-xl border border-[#C99E46]/25 bg-[#241A13] p-4 text-xs text-[#E2D6C5]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
                    <p>
                      Demo Form Notice: No email server is attached yet. Connect a backend or
                      form endpoint before publishing so guest inquiries route to{' '}
                      {RESTAURANT_INFO.email}.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="inline-flex items-center justify-center rounded-full bg-[#C99E46] px-6 py-3 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
                  >
                    Send Another Demo Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-6 sm:p-9 space-y-6"
                >
                  <div className="space-y-1">
                    <h2 className="font-display text-3xl font-semibold">
                      Send Us a Message (Demo Form)
                    </h2>
                    <p className="text-xs text-[#CBBBA6]">
                      All fields are validated client-side for preview demonstration.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#C99E46]/25 bg-[#0F0B08] px-4 py-3 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-[#C99E46]/25 bg-[#0F0B08] px-4 py-3 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#C99E46]/25 bg-[#0F0B08] px-4 py-3 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="contact-message" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your event, group booking, dietary preference, or question..."
                        className="w-full rounded-xl border border-[#C99E46]/25 bg-[#0F0B08] px-4 py-3 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#C99E46] px-6 py-3.5 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
