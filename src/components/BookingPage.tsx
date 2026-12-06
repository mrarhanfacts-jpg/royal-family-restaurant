import { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle2, Info, MessageCircle } from 'lucide-react';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface ReservationRecord {
  referenceId: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

const TIME_SLOTS = [
  '12:00 PM',
  '12:30 PM',
  '01:00 PM',
  '01:30 PM',
  '02:00 PM',
  '07:00 PM',
  '07:30 PM',
  '08:00 PM',
  '08:30 PM',
  '09:00 PM',
  '09:30 PM',
  '10:00 PM',
];

export function BookingPage() {
  const todayStr = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('07:30 PM');
  const [guests, setGuests] = useState('4');
  const [requests, setRequests] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<ReservationRecord | null>(null);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter the booking guest name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!date || date < todayStr) {
      nextErrors.date = 'Please choose today or an upcoming date.';
    }
    const guestCount = Number(guests);
    if (!guestCount || guestCount < 1 || guestCount > 25) {
      nextErrors.guests = 'Please enter between 1 and 25 guests.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record: ReservationRecord = {
      referenceId: `TBL-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      requests: requests.trim(),
    };
    setSubmitted(record);
  };

  const whatsappSummaryUrl = submitted
    ? `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
        `Table Reservation Request (${submitted.referenceId})\nName: ${submitted.name}\nPhone: ${submitted.phone}\nDate: ${submitted.date}\nTime: ${submitted.time}\nGuests: ${submitted.guests}${
          submitted.requests ? `\nRequests: ${submitted.requests}` : ''
        }`
      )}`
    : '#';

  return (
    <div className="bg-[#0F0B08] text-[#F6F0E6] min-h-screen">
      <section className="border-b border-[#C99E46]/20 bg-[#140F0B] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
            Table Reservations · Patna, Bihar
          </p>
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">
            Book a Table at Royal Family Restaurant
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#CBBBA6] leading-relaxed">
            Plan your family dinner, lunch outing, or celebration ahead of time. Open daily
            from 11:00 AM to 11:00 PM.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Form / Confirmation Column */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-2xl border border-[#C99E46]/35 bg-[#1A130E] p-7 sm:p-10 space-y-6">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="h-8 w-8 shrink-0 text-[#C99E46]" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#C99E46]">
                        Demo Request Recorded · {submitted.referenceId}
                      </p>
                      <h2 className="font-display text-3xl font-semibold text-[#F6F0E6]">
                        Thank You, {submitted.name}
                      </h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#C99E46]/20 bg-[#120D09] p-5 text-sm sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-[#9E8B74]">Booking Date</p>
                      <p className="mt-1 font-medium text-[#F6F0E6] tabular-nums">
                        {submitted.date}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#9E8B74]">Preferred Time</p>
                      <p className="mt-1 font-medium text-[#F6F0E6] tabular-nums">
                        {submitted.time}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#9E8B74]">Party Size</p>
                      <p className="mt-1 font-medium text-[#F6F0E6] tabular-nums">
                        {submitted.guests} Guests
                      </p>
                    </div>
                    {submitted.requests && (
                      <div className="sm:col-span-3 border-t border-[#C99E46]/15 pt-3">
                        <p className="text-xs text-[#9E8B74]">Special Requests</p>
                        <p className="mt-1 text-[#E2D6C5]">{submitted.requests}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-[#C99E46]/25 bg-[#241A13] p-4 text-xs sm:text-sm text-[#E2D6C5]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
                    <p>
                      <strong>Demo Reservation Notice:</strong> This form currently runs in
                      preview mode without a live restaurant booking server, so your table is not
                      automatically confirmed yet. To send this request directly once a WhatsApp
                      number is configured, use the button below or call the restaurant desk.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#C99E46] px-6 py-3 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Request via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex items-center justify-center rounded-full border border-[#C99E46]/40 px-6 py-3 text-sm font-semibold text-[#F6F0E6] hover:bg-[#241A13] transition-colors cursor-pointer"
                    >
                      Modify Reservation Details
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-6 sm:p-9 space-y-6"
                >
                  <div className="space-y-1">
                    <h2 className="font-display text-3xl font-semibold">
                      Reservation Request Form
                    </h2>
                    <p className="text-xs text-[#CBBBA6]">
                      Demo preview mode — requests are validated locally until connected to a
                      live booking backend.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="book-name" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Customer Name *
                      </label>
                      <input
                        id="book-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter full name"
                        className="w-full rounded-xl border border-[#C99E46]/25 bg-[#0F0B08] px-4 py-3 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="book-phone" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="book-phone"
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
                      <label htmlFor="book-date" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Booking Date *
                      </label>
                      <div className="relative">
                        <Calendar
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C99E46]"
                          aria-hidden="true"
                        />
                        <input
                          id="book-date"
                          type="date"
                          min={todayStr}
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-xl border border-[#C99E46]/25 bg-[#0F0B08] py-3 pl-10 pr-4 text-sm text-[#F6F0E6] tabular-nums focus:border-[#C99E46] focus:outline-none"
                        />
                      </div>
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="book-time" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Booking Time *
                      </label>
                      <div className="relative">
                        <Clock
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C99E46]"
                          aria-hidden="true"
                        />
                        <select
                          id="book-time"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full rounded-xl border border-[#C99E46]/25 bg-[#0F0B08] py-3 pl-10 pr-4 text-sm text-[#F6F0E6] tabular-nums focus:border-[#C99E46] focus:outline-none"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="book-guests" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Number of Guests *
                      </label>
                      <div className="relative">
                        <Users
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C99E46]"
                          aria-hidden="true"
                        />
                        <select
                          id="book-guests"
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full rounded-xl border border-[#C99E46]/25 bg-[#0F0B08] py-3 pl-10 pr-4 text-sm text-[#F6F0E6] tabular-nums focus:border-[#C99E46] focus:outline-none"
                        >
                          {['2', '3', '4', '5', '6', '8', '10', '12', '15', '20'].map(
                            (count) => (
                              <option key={count} value={count}>
                                {count} Guests
                              </option>
                            )
                          )}
                        </select>
                      </div>
                      {errors.guests && (
                        <p className="mt-1.5 text-xs text-red-400" role="alert">
                          {errors.guests}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="book-requests" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                        Special Requests (Optional)
                      </label>
                      <textarea
                        id="book-requests"
                        rows={3}
                        value={requests}
                        onChange={(e) => setRequests(e.target.value)}
                        placeholder="Birthday cake setup, baby high chair, mild spice preference, quiet corner booth..."
                        className="w-full rounded-xl border border-[#C99E46]/25 bg-[#0F0B08] px-4 py-3 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#C99E46] px-6 py-3.5 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
                  >
                    Confirm Reservation
                  </button>
                </form>
              )}
            </div>

            {/* Dining Ambience & Hours Sidebar */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#C99E46]/20 flex-1 min-h-[260px]">
                <ResilientImage
                  src={IMAGES.diningInterior}
                  alt="Warm family seating inside Royal Family Restaurant"
                  className="h-full w-full"
                />
              </div>

              <div className="rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-6 space-y-4">
                <h3 className="font-display text-2xl font-semibold text-[#F6F0E6]">
                  Dining Guidelines
                </h3>
                <ul className="space-y-2.5 text-sm text-[#CBBBA6]">
                  <li>
                    <strong className="text-[#F6F0E6]">Opening Hours:</strong>{' '}
                    {RESTAURANT_INFO.hours}
                  </li>
                  <li>
                    <strong className="text-[#F6F0E6]">Group Seating:</strong> Tables for 8+
                    guests are arranged upon advance request.
                  </li>
                  <li>
                    <strong className="text-[#F6F0E6]">Direct Desk:</strong>{' '}
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="text-[#C99E46] hover:underline"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>{' '}
                    ({RESTAURANT_INFO.phonePlaceholderNote})
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
