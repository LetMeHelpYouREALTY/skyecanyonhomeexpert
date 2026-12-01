import { Phone, Home, Bed, Square, School, Store, Handshake, ClipboardList, Scale, SearchCheck, CalendarCheck } from 'lucide-react'
import Link from 'next/link'
import type { Metadata } from 'next'
import CenturyCommunitiesRequestForm from '@/components/CenturyCommunitiesRequestForm'
import { buyerConsultationCalendlyUrl } from '@/lib/calendly-url'
import { AGENT } from '@/lib/site'

const CHECKED_ON = 'December 1, 2026'

export const metadata: Metadata = {
  alternates: { canonical: '/century-communities' },
  title: 'Century Communities at Skye Canyon',
  description:
    'Century builds four Skyeview collections in Skye Canyon, with plans from the $370s (checked Dec. 1, 2026). Tour with your own agent: Dr. Jan Duffy, 702-500-1955.',
  keywords: 'Century Communities Skye Canyon, Skyeview at Skye Canyon, new homes Skye Canyon, Skye Canyon buyer agent',
}

const collections = [
  { name: 'Arroyo at Skyeview', type: 'Two-story townhomes', sqft: '1,531 to 1,729', beds: '3', price: 'Plans from the $370s' },
  { name: 'Sierra at Skyeview', type: 'Two-story single-family', sqft: '1,602 to 1,965', beds: '3 to 5', price: 'Plans from the $420s' },
  { name: 'Mesa at Skyeview', type: 'Single-story single-family', sqft: '1,635 to 1,816', beds: '2 to 4', price: 'Plans from the $480s' },
  { name: 'Terra at Skyeview', type: 'Two-story single-family', sqft: '1,792 to 2,119', beds: '3 to 5', price: 'Plans from the $480s' },
]

const reasons = [
  {
    title: 'The sales team works for Century',
    description: "Century's onsite sales team represents the builder. Dr. Jan represents you on price, incentives, and contract terms.",
    icon: Handshake,
  },
  {
    title: 'Register your agent first',
    description: 'Builders set their own rules for buyer agents, and some require registration at your first visit. Call Dr. Jan before you tour.',
    icon: ClipboardList,
  },
  {
    title: 'Compare the whole deal',
    description: "Base price, lot premium, incentives, and HOA dues across all four collections, LGI Homes' Topaz townhomes, and Skye Canyon resales.",
    icon: Scale,
  },
  {
    title: 'Inspect the build',
    description: 'Hire an independent inspector before drywall and again before closing, even on a brand-new home.',
    icon: SearchCheck,
  },
]

const schools = [
  'James Bilbray Elementary School',
  'Kenneth Divich Elementary School',
  'William & Mary Scherkenbach Elementary School',
  'Joyce Woodhouse Elementary School (CCSD plans to open it in August 2027)',
  'Edmundo "Eddie" Escobedo Sr. Middle School',
  'Ralph Cadwallader Middle School',
  'Arbor View High School',
  'Centennial High School',
  'Somerset Academy Skye Canyon (public charter, 8151 N. Shaumber Rd.)',
]

export default function CenturyCommunitiesPage() {
  const consultationUrl = buyerConsultationCalendlyUrl('century-communities')

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="section-container">
          <div className="max-w-4xl">
            <div className="inline-block bg-white/15 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Builder prices checked {CHECKED_ON}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Century Communities at Skye Canyon</h1>
            <p className="text-xl text-blue-100 mb-8">
              Century builds four Skyeview collections in Skye Canyon, from townhomes in the $370s to single-family homes in
              the $480s. Tour them with your own agent: {AGENT.name} represents you, not the builder.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${AGENT.phoneDisplay}`}
                className="bg-white text-blue-900 font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors text-center shadow-xl"
              >
                Call or Text {AGENT.phoneDisplay}
              </a>
              <a
                href="#request-info"
                className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-blue-900 transition-colors text-center"
              >
                Get Current Prices
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="py-20 bg-white">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">The Four Skyeview Collections</h2>
            <p className="text-xl text-gray-600">Townhomes and one- and two-story single-family homes in one neighborhood</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((collection) => (
              <div key={collection.name} className="card">
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-6 py-5">
                  <span className="bg-white text-blue-900 px-3 py-1 rounded-full text-xs font-semibold">{collection.type}</span>
                  <p className="mt-4 text-2xl font-bold text-white">{collection.price}</p>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{collection.name}</h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-center justify-between py-2 border-b">
                      <span className="flex items-center">
                        <Bed className="h-5 w-5 mr-2" />
                        Bedrooms
                      </span>
                      <span className="font-semibold">{collection.beds}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="flex items-center">
                        <Square className="h-5 w-5 mr-2" />
                        Sq Ft
                      </span>
                      <span className="font-semibold">{collection.sqft}</span>
                    </div>
                  </div>
                  <a
                    href="#request-info"
                    className="mt-6 block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg text-center transition-colors"
                  >
                    Ask About {collection.name.replace(' at Skyeview', '')}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-500 text-center mt-8 max-w-3xl mx-auto">
            Plan pricing and sizes from Century Communities&apos; Skye Canyon pages, checked {CHECKED_ON}. Quick move-in homes
            and incentives can price differently and change often. Ask Dr. Jan for today&apos;s numbers.
          </p>
        </div>
      </section>

      {/* Buyer representation */}
      <section className="py-20 bg-blue-50">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Bring Your Own Agent to a Builder</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A new home is still a negotiation. Have someone on your side of the table.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {reasons.map((reason) => (
              <div key={reason.title} className="bg-white rounded-xl p-6 shadow-lg">
                <div className="bg-blue-600 text-white w-14 h-14 rounded-full flex items-center justify-center mb-5">
                  <reason.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-700">{reason.description}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-700 mt-10 max-w-3xl mx-auto">
            Century&apos;s Arroyo, Sierra, and Mesa sales offices are on Vanhoy Creek Street, Las Vegas, NV 89166. Call Dr. Jan
            at{' '}
            <a href={`tel:${AGENT.phoneDisplay}`} className="font-semibold text-blue-700 underline underline-offset-2">
              {AGENT.phoneDisplay}
            </a>{' '}
            before your first visit.
          </p>
        </div>
      </section>

      {/* Community */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Skye Canyon at a Glance</h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              Skye Canyon is a 1,700-acre master-planned community in northwest Las Vegas, just off U.S. 95. It includes parks,
              trails, splash pads, tot lots, sports courts and fields, a pool, a recreation center, and a fitness center, with
              community events year-round.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-50 rounded-xl p-8 shadow">
              <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <School className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Schools</h3>
              <p className="text-gray-700 mb-4">
                Skye Canyon is in the Clark County School District. Public schools in and near the community include:
              </p>
              <ul className="space-y-2 mb-4">
                {schools.map((school) => (
                  <li key={school} className="text-gray-700 text-sm flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    <span>{school}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-700 text-sm">
                Check each address&apos;s CCSD school zone before you buy. Charter schools enroll by application.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 shadow">
              <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Store className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Shopping &amp; Dining</h3>
              <p className="text-gray-700 mb-6">
                Skye Canyon Marketplace, anchored by Smith&apos;s Marketplace, sits inside the community, with more restaurants
                along North Durango Drive in Centennial Hills.
              </p>
              <Link href="/community-living/restaurants" className="btn-primary">
                Restaurants Near Skye Canyon
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Request Information */}
      <section id="request-info" className="py-20 bg-gradient-to-r from-blue-700 to-blue-600 text-white">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <Home className="h-16 w-16 mx-auto mb-6" />
              <h2 className="text-4xl font-bold mb-4">Get Current Century Prices</h2>
              <p className="text-xl text-blue-100">
                Dr. Jan will send current pricing and move-in-ready homes for each Skyeview collection, and set up your tours.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <CenturyCommunitiesRequestForm />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Tour Skyeview With Your Own Agent</h2>
              <p className="text-gray-300">
                {AGENT.name}, REALTOR® · {AGENT.brokerage} · License {AGENT.license}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${AGENT.phoneDisplay}`}
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="h-5 w-5 mr-2" />
                {AGENT.phoneDisplay}
              </a>
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white hover:bg-gray-100 text-gray-900 font-bold py-3 px-8 rounded-lg transition-colors whitespace-nowrap"
              >
                <CalendarCheck className="h-5 w-5 mr-2" />
                Book a Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-8 bg-gray-100">
        <div className="section-container">
          <p className="text-xs text-gray-600 text-center max-w-5xl mx-auto">
            Sources: Century Communities&apos; Skye Canyon and Skyeview collection pages and LGI Homes&apos; Topaz at Skye Canyon
            page, checked {CHECKED_ON}; NCES Common Core of Data school directory (2024); CCSD Board of School Trustees recap,
            October 9, 2026. Prices, plans, and availability change without notice. This site is not affiliated with Century
            Communities.
          </p>
        </div>
      </section>
    </>
  )
}
