import { Phone, MapPin, Bell, ClipboardCheck, Building2, ChevronRight, CalendarCheck, Home } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { buyerConsultationCalendlyUrl } from '@/lib/calendly-url'
import { AGENT } from '@/lib/site'

const CHECKED_ON = 'December 1, 2026'

export const metadata: Metadata = {
  alternates: { canonical: '/paloma-collection' },
  title: 'Paloma Collection Is Sold Out',
  description:
    "Toll Brothers' Paloma Collection in Skye Canyon is sold out (checked Dec. 1, 2026). Dr. Jan Duffy helps buyers find Paloma resales. Call or text 702-500-1955.",
  keywords: 'Paloma Collection Skye Canyon, Toll Brothers Skye Canyon resale, Skye Canyon homes for sale, Skye Canyon buyer agent',
}

const facts = [
  { label: 'Builder', value: 'Toll Brothers' },
  { label: 'Status', value: `Sold out (Toll Brothers community page, checked ${CHECKED_ON})` },
  { label: 'Homes', value: 'Two-story designs, about 2,263 to 2,897 sq ft, 3 to 4 bedrooms, with flexible living space' },
  { label: 'Last builder pricing', value: 'Final homes from the mid-$700,000s (Toll Brothers, June 9, 2026)' },
  { label: 'Amenities', value: 'Onsite pool, plus access to the Skye Canyon amenity center' },
  { label: 'Location', value: '9000 Cielo Canyon Street area, Skye Canyon, Las Vegas, NV 89166' },
]

const steps = [
  {
    title: 'Set a Paloma resale alert',
    description:
      'Dr. Jan sets up an MLS search for Paloma and the surrounding Skye Canyon streets. New listings go straight to your inbox.',
    icon: Bell,
  },
  {
    title: 'Check what transfers',
    description:
      "Ask what remains of Toll Brothers' original home warranty and whether it transfers. Review the HOA documents for the Skye Canyon association and any Paloma sub-association.",
    icon: ClipboardCheck,
  },
  {
    title: 'Compare with new construction',
    description:
      "Century Communities' Skyeview collections and LGI Homes' Topaz townhomes are still selling in Skye Canyon. Compare a Paloma resale against a new build on price, size, and move-in date.",
    icon: Building2,
  },
]

export default function PalomaCollectionPage() {
  const consultationUrl = buyerConsultationCalendlyUrl('paloma-collection')

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20">
        <div className="section-container relative z-10">
          <div className="max-w-5xl mx-auto">
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center text-sm text-gray-300">
              <Link href="/" className="hover:text-white">Skye Canyon</Link>
              <ChevronRight className="h-4 w-4 mx-2" />
              <Link href="/community" className="hover:text-white">Community</Link>
              <ChevronRight className="h-4 w-4 mx-2" />
              <span>Paloma Collection</span>
            </nav>

            <div className="inline-block bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Sold out · Checked {CHECKED_ON}
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6">Toll Brothers&apos; Paloma Collection Is Sold Out</h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl">
              Toll Brothers no longer has homes for sale in the Paloma Collection at Skye Canyon. Resales are now the way in,
              and {AGENT.name} can help you find one.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${AGENT.phoneDisplay}`}
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-lg transition-all duration-200 text-center shadow-xl"
              >
                Call or Text {AGENT.phoneDisplay}
              </a>
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-200 text-center shadow-xl"
              >
                Book a Buyer Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Facts */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">What Toll Brothers Built</h2>
            <p className="text-lg text-gray-700 mb-8 text-center">
              Paloma is a Toll Brothers neighborhood inside Skye Canyon. Its Avella and Nola model homes use a
              desert-modern style with large windows and two-story spaces.
            </p>
            <dl className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-gray-50">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-6 py-4">
                  <dt className="font-semibold text-gray-900">{fact.label}</dt>
                  <dd className="sm:col-span-2 text-gray-700">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* How to buy now */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How to Buy in Paloma Now</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              With the builder sold out, every Paloma home now comes through a resale.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step) => (
              <div key={step.title} className="bg-white rounded-xl p-8 shadow-lg">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <step.icon className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-700">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/century-communities" className="btn-primary text-lg">
              See Century&apos;s Skyeview Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Schools */}
      <section className="py-16 bg-white">
        <div className="section-container max-w-4xl">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-8 rounded-r-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">School District</h2>
            <p className="text-gray-700 mb-3">
              Paloma is in the Clark County School District. CCSD is building Joyce Woodhouse Elementary at 8401 N. Shaumber
              Road and plans to open it in August 2027.
            </p>
            <p className="text-gray-700">
              Check each address&apos;s CCSD school zone before you buy. See our{' '}
              <Link href="/community-living/schools" className="text-blue-700 underline underline-offset-2">
                Skye Canyon schools guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <Home className="h-16 w-16 mx-auto mb-6 text-amber-400" />
            <h2 className="text-4xl font-bold mb-4">Find Your Paloma Resale</h2>
            <p className="text-xl mb-8 text-gray-300">
              {AGENT.name}, REALTOR®, represents buyers in Skye Canyon. Tell her the home size and features you want, and
              she will watch Paloma and the nearby streets for you.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8 text-left sm:text-center">
              <div className="space-y-3 text-lg">
                <div className="flex items-center sm:justify-center">
                  <Phone className="h-5 w-5 mr-3 text-amber-400" />
                  <a href={`tel:${AGENT.phoneDisplay}`} className="hover:text-amber-400 transition-colors">
                    {AGENT.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center sm:justify-center">
                  <CalendarCheck className="h-5 w-5 mr-3 text-amber-400" />
                  <a href={consultationUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                    30-minute buyer consultation
                  </a>
                </div>
                <div className="flex items-center sm:justify-center">
                  <MapPin className="h-5 w-5 mr-3 text-amber-400" />
                  <span>{AGENT.brokerage}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-400">License {AGENT.license}</p>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-8 bg-gray-100">
        <div className="section-container">
          <p className="text-xs text-gray-600 text-center max-w-5xl mx-auto">
            Sources: Toll Brothers&apos; Paloma Collection page (sold-out notice) and Toll Brothers&apos; June 9, 2026 announcement
            of the final homes, both checked {CHECKED_ON}; CCSD Board of School Trustees recap and Las Vegas Review-Journal,
            both October 9, 2026. This site is
            not affiliated with Toll Brothers. Information is believed accurate but not guaranteed.
          </p>
        </div>
      </section>
    </>
  )
}
