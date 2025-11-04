import Link from "next/link";
import { ArrowRight, Clock, Flame, Map, Users } from "lucide-react";
import Image from "next/image";

const highlights = [
  {
    title: "Reserved Riverside Seating",
    description: "Drift close to the Dashashwamedh Ghat ritual circle with a licensed boatman and priority mooring.",
    icon: Flame
  },
  {
    title: "Curated Cultural Narration",
    description: "Listen to stories of the five elements, sacred chants, and the lineage of the mahants guiding the ceremony.",
    icon: Map
  },
  {
    title: "Sunset to Moonrise Arc",
    description: "Witness the Ganga transforming from pastel twilight to a shimmering tapestry of diyas and bells.",
    icon: Clock
  }
];

const itinerary = [
  {
    time: "4:45 PM",
    title: "Harishchandra Ghat Boarding",
    details:
      "Board a traditional wooden bajra with cushions, life jackets, and warm chai as the sun dips behind the ghats."
  },
  {
    time: "5:30 PM",
    title: "Sunset Cruise & Storytelling",
    details:
      "Sail past Kedar, Manikarnika, and Lalita ghats while a local cultural guide narrates myths of Shiva and Mother Ganga."
  },
  {
    time: "6:45 PM",
    title: "Aarti Prelude",
    details:
      "Anchor opposite Dashashwamedh Ghat. Receive prasad, brass diyas, and learn the mudras used by the priests."
  },
  {
    time: "7:00 PM",
    title: "Grand Ganga Aarti",
    details:
      "Immerse in the conch shells, synchronized flames, and mantras reflected across the river as boats glow around you."
  },
  {
    time: "7:45 PM",
    title: "Floating Diyas & Return",
    details:
      "Offer your diya to the river, watch it merge with hundreds of flickering lights, and cruise back under the rising moon."
  }
];

const inclusions = [
  {
    name: "Sunset Hospitality",
    items: ["Artisanal chai & lemon water", "Seasonal temple sweets", "Warm shawls (winter rides)"]
  },
  {
    name: "Sacred Essentials",
    items: ["Brass diya with ghee & marigolds", "Incense, prasad & mantra card", "Disposable shoe covers"]
  },
  {
    name: "Safety & Comfort",
    items: ["Government-licensed boatman", "Life jackets & insurance", "Dedicated disembarkation attendant"]
  }
];

const testimonials = [
  {
    name: "Amara, Singapore",
    quote:
      "From the gentle sway of the boat we watched the priests choreograph light over water. The narration added such depth—every bell felt like a heartbeat.",
    boat: "Private Bajra"
  },
  {
    name: "Rohan & Nisha, Mumbai",
    quote:
      "Booking the boat saved us from the ghat rush. The floating diya moment is etched in our memories forever.",
    boat: "Shared Heritage Cruise"
  },
  {
    name: "Evelyn, UK",
    quote:
      "I loved the mindful breathing ritual before the aarti began. It connected me to the river on such a personal level.",
    boat: "Sunset Meditation Deck"
  }
];

const faqs = [
  {
    question: "What is the ideal season to witness the Ganga Aarti from a boat?",
    answer:
      "October to March offers clear skies and gentle breezes. The monsoon (July-August) brings dramatic clouds but occasional cancellations."
  },
  {
    question: "Is the experience family-friendly?",
    answer:
      "Yes. Children receive smaller life jackets, and the boats include guard rails. We recommend evening slots for families to avoid late-night chill."
  },
  {
    question: "Can we capture photographs during the ritual?",
    answer:
      "Photography is allowed, but flash is discouraged during the main mantras. Our hosts can assist with long-exposure shots for the flame choreography."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-ganga-dusk">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-river-night bg-cover bg-center" aria-hidden="true" />
        <div className="hero-overlay absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-6xl flex-col-reverse gap-16 px-6 pb-32 pt-28 md:flex-row md:items-center md:pt-36">
          <div className="space-y-6 md:w-1/2">
            <span className="badge">Varanasi . Dashashwamedh Ghat</span>
            <h1 className="font-display text-4xl md:text-6xl">
              Ganga Aarti from a Boat
            </h1>
            <p className="text-lg text-ganga-mist/80 md:text-xl">
              Step aboard a handcrafted bajra and let the river cradle you as brass lamps, conch shells, and sacred hymns ignite the Ganga Aarti. This curated experience blends spiritual reverence with mindful hospitality.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="#reserve" className="cta">
                Reserve Your Evening
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="#itinerary"
                className="inline-flex items-center gap-2 rounded-full border border-ganga-gold px-6 py-3 text-sm font-semibold text-ganga-gold transition hover:border-yellow-300 hover:text-yellow-300"
              >
                See the Ritual Flow
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="glow-card floating-boat relative overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
                alt="Sacred river boat in Varanasi"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ganga-dusk/90 to-transparent p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-ganga-gold">Sunset Deck</p>
                <p className="text-base text-ganga-mist/80">
                  Handpicked boats with cushions, warm throws, and licensed captains.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20" id="experience">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="section-title">Why the Boat Makes It Magical</h2>
          <p className="section-subtitle mx-auto">
            Feel the resonance of bells and mantras in Dolby Atmos—the sacred soundscape of Varanasi belongs on the water.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {highlights.map(({ title, description, icon: Icon }) => (
            <article key={title} className="glow-card h-full rounded-3xl p-8">
              <Icon className="mb-6 h-10 w-10 text-ganga-gold" />
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm text-ganga-mist/75">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ganga-water/40" id="itinerary">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 space-y-4 text-center">
            <h2 className="section-title">Twilight-to-Moonlight Itinerary</h2>
            <p className="section-subtitle mx-auto">
              A meticulously paced journey that honors both the ritual cadence and Varanasi&apos;s timeless river life.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-4 top-0 h-full border-l border-ganga-gold/30 sm:left-1/2" aria-hidden="true" />
            <div className="space-y-10">
              {itinerary.map(({ time, title, details }, index) => (
                <div
                  key={time}
                  className={`relative grid gap-6 sm:grid-cols-[repeat(2,minmax(0,1fr))] sm:items-center ${
                    index % 2 === 0 ? "sm:text-right" : "sm:text-left sm:grid-flow-dense"
                  }`}
                >
                  <div className="space-y-2">
                    <p className="text-sm uppercase tracking-[0.3em] text-ganga-gold/90">{time}</p>
                    <h3 className="text-2xl font-semibold text-white">{title}</h3>
                    <p className="text-sm text-ganga-mist/80">{details}</p>
                  </div>
                  <div className="hidden sm:block" aria-hidden="true">
                    <div className="absolute left-3 top-8 h-3 w-3 rounded-full border border-ganga-gold bg-ganga-dusk sm:left-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20" id="inclusions">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <h2 className="section-title">Curated Inclusions</h2>
            <p className="section-subtitle">
              Every detail is designed to harmonize comfort with reverence, so you can stay present with the ceremony.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm text-ganga-mist/70">
            <Users className="h-5 w-5 text-ganga-gold" />
            Ideal for 2-12 guests per boat
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {inclusions.map((bundle) => (
            <article key={bundle.name} className="glow-card h-full rounded-3xl p-8">
              <h3 className="text-xl font-semibold text-white">{bundle.name}</h3>
              <ul className="mt-4 space-y-3 text-sm text-ganga-mist/80">
                {bundle.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-1 h-2 w-2 rounded-full bg-ganga-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ganga-water/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 space-y-4 text-center">
            <h2 className="section-title">Voices from the River</h2>
            <p className="section-subtitle mx-auto">
              Travelers share their luminous encounters with the Ganga Aarti as seen from the floating sanctum.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="glow-card h-full rounded-3xl p-8">
                <p className="text-sm text-ganga-mist/80">“{testimonial.quote}”</p>
                <div className="mt-6 space-y-1 text-sm">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-ganga-gold/80">{testimonial.boat}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20" id="faq">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="section-title">Frequently Wondered</h2>
          <p className="section-subtitle mx-auto">
            Navigate the practicalities before you set sail—here are thoughtful answers from our river hosts.
          </p>
        </div>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <details key={faq.question} className="glow-card rounded-3xl p-6">
              <summary className="cursor-pointer text-lg font-semibold text-white">{faq.question}</summary>
              <p className="mt-3 text-sm text-ganga-mist/75">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden" id="reserve">
        <div className="absolute inset-0 bg-gradient-to-r from-ganga-dusk via-ganga-water/60 to-ganga-dusk" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl space-y-6 px-6 py-20 text-center">
          <p className="badge mx-auto">Reserve Now</p>
          <h2 className="section-title">Secure Your Sacred Evening</h2>
          <p className="section-subtitle mx-auto">
            Share your preferred date, boat type, and special requests. Our concierge will confirm availability within 12 hours.
          </p>
          <form
            className="mx-auto grid max-w-3xl gap-4 text-left"
            action="https://formspree.io/f/xeoqdnej"
            method="POST"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="glow-card flex flex-col rounded-2xl p-4 text-sm text-ganga-mist/70">
                Full Name
                <input
                  className="mt-2 rounded-xl border border-transparent bg-black/20 px-4 py-2 text-base text-white focus:border-ganga-gold focus:outline-none"
                  type="text"
                  name="name"
                  placeholder="Aarav Sharma"
                  required
                />
              </label>
              <label className="glow-card flex flex-col rounded-2xl p-4 text-sm text-ganga-mist/70">
                Email
                <input
                  className="mt-2 rounded-xl border border-transparent bg-black/20 px-4 py-2 text-base text-white focus:border-ganga-gold focus:outline-none"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="glow-card flex flex-col rounded-2xl p-4 text-sm text-ganga-mist/70">
                Date Preference
                <input
                  className="mt-2 rounded-xl border border-transparent bg-black/20 px-4 py-2 text-base text-white focus:border-ganga-gold focus:outline-none"
                  type="date"
                  name="date"
                  required
                />
              </label>
              <label className="glow-card flex flex-col rounded-2xl p-4 text-sm text-ganga-mist/70">
                Guests
                <input
                  className="mt-2 rounded-xl border border-transparent bg-black/20 px-4 py-2 text-base text-white focus:border-ganga-gold focus:outline-none"
                  type="number"
                  name="guests"
                  min={1}
                  max={20}
                  placeholder="4"
                  required
                />
              </label>
            </div>
            <label className="glow-card flex flex-col rounded-2xl p-4 text-sm text-ganga-mist/70">
              Preferred Boat or Notes
              <textarea
                className="mt-2 min-h-[120px] rounded-xl border border-transparent bg-black/20 px-4 py-2 text-base text-white focus:border-ganga-gold focus:outline-none"
                name="message"
                placeholder="Private bajra with live flute, dietary notes, anniversaries…"
              />
            </label>
            <button type="submit" className="cta mx-auto mt-4">
              Submit Request
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-ganga-dusk/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ganga-gold">Kashi River Collective</p>
            <p className="mt-3 text-sm text-ganga-mist/70">
              Bespoke boat ceremonies, sunrise yoga sails, and heritage walk extensions crafted with local custodians.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-sm text-ganga-mist/80 md:text-right">
            <span>Concierge: +91 99888 77665</span>
            <span>Email: namaste@kashirivercollective.com</span>
            <Link href="#faq" className="text-ganga-gold hover:text-yellow-300">
              Plan your journey →
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
