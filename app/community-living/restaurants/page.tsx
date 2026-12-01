import { Utensils, MapPin, Coffee, Pizza, Salad, IceCream } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Metadata } from 'next'
import { buyerConsultationCalendlyUrl } from '@/lib/calendly-url'
import { AGENT } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/community-living/restaurants' },
  title: 'Restaurants Near Skye Canyon',
  description:
    'Restaurants in Skye Canyon Marketplace and along North Durango Drive in northwest Las Vegas, with street addresses checked December 1, 2026.',
  keywords: 'restaurants near Skye Canyon, Skye Canyon dining, Skye Canyon Marketplace restaurants, northwest Las Vegas food',
}

type Category = 'Breakfast & Brunch' | 'Casual Dining' | 'Coffee & Smoothies' | 'Desserts'

type Restaurant = {
  name: string
  address: string
  type: string
  category: Category
  description: string
  bestFor: string
}

type Area = {
  id: string
  heading: string
  intro: string
  restaurants: Restaurant[]
}

const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  'Breakfast & Brunch': Coffee,
  'Casual Dining': Utensils,
  'Coffee & Smoothies': Salad,
  Desserts: IceCream,
}

const AREAS: Area[] = [
  {
    id: 'in-skye-canyon',
    heading: 'In Skye Canyon',
    intro: 'Skye Canyon Marketplace and the Skye Center, within half a mile of each other on West Skye Canyon Park Drive.',
    restaurants: [
      {
        name: 'Omelette Cafe Skye Canyon',
        address: '9670 W. Skye Canyon Park Dr. #150, Las Vegas, NV 89166',
        type: 'Breakfast & Lunch',
        category: 'Breakfast & Brunch',
        description: 'Omelets, brunch plates, and lunch inside Skye Canyon Marketplace.',
        bestFor: 'Weekend Brunch',
      },
      {
        name: 'Aspire Coffee House',
        address: 'Skye Center, 10111 W. Skye Canyon Park Dr., Las Vegas, NV 89166',
        type: 'Coffee',
        category: 'Coffee & Smoothies',
        description: 'Coffee shop inside the Skye Center, in the former Skye Bistro space.',
        bestFor: 'Morning Coffee',
      },
      {
        name: 'Starbucks',
        address: '9650 W. Skye Canyon Park Dr., Las Vegas, NV 89166',
        type: 'Coffee & Tea',
        category: 'Coffee & Smoothies',
        description: 'Coffee, espresso, and pastries in Skye Canyon Marketplace.',
        bestFor: 'Coffee, Quick Breakfast',
      },
      {
        name: 'Cafe Rio',
        address: '9670 W. Skye Canyon Park Dr., Las Vegas, NV 89166',
        type: 'Mexican, Fast Casual',
        category: 'Casual Dining',
        description: 'Burritos, tacos, and salads made with hand-rolled tortillas.',
        bestFor: 'Quick Lunch',
      },
      {
        name: 'Tropical Smoothie Cafe',
        address: '9630 W. Skye Canyon Park Dr. #190, Las Vegas, NV 89166',
        type: 'Smoothies & Wraps',
        category: 'Coffee & Smoothies',
        description: 'Smoothies, wraps, and flatbreads, with a drive-thru.',
        bestFor: 'Healthy Options',
      },
      {
        name: "Menchie's Frozen Yogurt",
        address: '9810 W. Skye Canyon Park Dr. #110, Las Vegas, NV 89166',
        type: 'Frozen Yogurt',
        category: 'Desserts',
        description: 'Self-serve frozen yogurt with toppings, priced by weight.',
        bestFor: 'Dessert',
      },
    ],
  },
  {
    id: 'centennial-hills',
    heading: 'Centennial Hills',
    intro: 'North Durango Drive and West Tropical Parkway, 2 to 4 miles south of the Skye Center.',
    restaurants: [
      {
        name: 'BabyStacks Cafe',
        address: '7090 N. Durango Dr. #140, Las Vegas, NV 89149',
        type: 'Breakfast & Brunch',
        category: 'Breakfast & Brunch',
        description: 'Pancakes and diner-style breakfast and lunch.',
        bestFor: 'Weekend Breakfast',
      },
      {
        name: "Mimi's Cafe",
        address: '6760 N. Durango Dr., Las Vegas, NV 89149',
        type: 'French & American',
        category: 'Breakfast & Brunch',
        description: 'French- and American-style dishes served from breakfast through dinner.',
        bestFor: 'Brunch, Groups',
      },
      {
        name: 'Market Grille Cafe',
        address: '7070 N. Durango Dr., Las Vegas, NV 89149',
        type: 'Greek & Mediterranean',
        category: 'Casual Dining',
        description: 'Gyros, falafel, and Mediterranean plates, with vegan and gluten-free choices. Closed Mondays.',
        bestFor: 'Lunch, Dinner',
      },
      {
        name: 'Thai Spoon',
        address: '6440 N. Durango Dr. #130, Las Vegas, NV 89149',
        type: 'Thai',
        category: 'Casual Dining',
        description: 'Traditional Thai dishes with the spice level you choose.',
        bestFor: 'Date Night',
      },
      {
        name: 'Lindo Michoacán',
        address: '7870 W. Tropical Pkwy., Las Vegas, NV 89149',
        type: 'Mexican Restaurant & Bar',
        category: 'Casual Dining',
        description: 'Sit-down Mexican restaurant and bar with a Sunday brunch buffet.',
        bestFor: 'Group Dinner',
      },
      {
        name: 'Buffalo Wild Wings',
        address: '6640 N. Durango Dr. #110, Las Vegas, NV 89149',
        type: 'Sports Bar',
        category: 'Casual Dining',
        description: 'Wings, burgers, and pub fare with games on big screens.',
        bestFor: 'Game Night',
      },
    ],
  },
]

const CHECKED_ON = 'December 1, 2026'

function directionsUrl(restaurant: Restaurant): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${restaurant.name}, ${restaurant.address}`)}`
}

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const Icon = CATEGORY_ICONS[restaurant.category]
  return (
    <div className="card hover:shadow-2xl transition-all">
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{restaurant.name}</h3>
        <div className="flex items-start text-sm text-gray-600 mb-3">
          <MapPin className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" />
          <span>{restaurant.address}</span>
        </div>
        <span className="inline-block bg-orange-100 text-orange-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {restaurant.type}
        </span>
        <p className="text-gray-600 mb-4">{restaurant.description}</p>
        <div className="flex items-center justify-between gap-4 pt-4 border-t text-sm">
          <div className="flex items-center text-gray-700">
            <Icon className="h-4 w-4 mr-2 text-orange-600" />
            <span className="font-semibold">Best For:</span>
            <span className="ml-2">{restaurant.bestFor}</span>
          </div>
          <a
            href={directionsUrl(restaurant)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-orange-700 hover:text-orange-900 whitespace-nowrap"
            aria-label={`Directions to ${restaurant.name}`}
          >
            Directions
          </a>
        </div>
      </div>
    </div>
  )
}

export default function RestaurantsPage() {
  const allRestaurants = AREAS.flatMap((area) => area.restaurants)
  const categories = (Object.keys(CATEGORY_ICONS) as Category[]).map((name) => ({
    name,
    icon: CATEGORY_ICONS[name],
    count: allRestaurants.filter((restaurant) => restaurant.category === name).length,
  }))

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
        <div className="section-container">
          <div className="max-w-3xl">
            <Utensils className="h-12 w-12 mb-4 text-orange-200" />
            <h1 className="text-5xl font-bold mb-4">Restaurants Near Skye Canyon</h1>
            <p className="text-xl text-orange-100">
              {allRestaurants.length} places to eat in Skye Canyon Marketplace and along North Durango Drive.
            </p>
            <p className="text-sm text-orange-100 mt-3">Addresses checked {CHECKED_ON}. Call ahead for current hours.</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-gray-50">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {categories.map((category) => (
              <div key={category.name} className="bg-white rounded-lg p-4 text-center shadow">
                <category.icon className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <div className="font-semibold text-gray-900 text-sm">{category.name}</div>
                <div className="text-xs text-gray-500">
                  {category.count} {category.count === 1 ? 'Option' : 'Options'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant List */}
      {AREAS.map((area, index) => (
        <section key={area.id} id={area.id} className={`py-16 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
          <div className="section-container">
            <div className="max-w-6xl mx-auto mb-8 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{area.heading}</h2>
              <p className="text-gray-600">{area.intro}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {area.restaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.name} restaurant={restaurant} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Quick Tips */}
      <section className="py-16 bg-orange-50">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Local Dining Tips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 shadow">
                <h3 className="font-bold text-lg text-gray-900 mb-3">Weekend Brunch</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Omelette Cafe</strong> - Inside Skye Canyon Marketplace</li>
                  <li>• <strong>BabyStacks Cafe</strong> - Pancakes, open from 7 AM</li>
                  <li>• <strong>Mimi&apos;s Cafe</strong> - Room for larger groups</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow">
                <h3 className="font-bold text-lg text-gray-900 mb-3">Quick Weeknight Dinner</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Cafe Rio</strong> - In Skye Canyon Marketplace</li>
                  <li>• <strong>Thai Spoon</strong> - On North Durango Drive</li>
                  <li>• <strong>Buffalo Wild Wings</strong> - Wings and the game</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow">
                <h3 className="font-bold text-lg text-gray-900 mb-3">Sit-Down Dinner</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Lindo Michoacán</strong> - Restaurant and bar</li>
                  <li>• <strong>Market Grille Cafe</strong> - Closed Mondays</li>
                  <li>• <strong>Mimi&apos;s Cafe</strong> - Open through dinner</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow">
                <h3 className="font-bold text-lg text-gray-900 mb-3">Coffee &amp; Treats</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Aspire Coffee House</strong> - Inside the Skye Center</li>
                  <li>• <strong>Tropical Smoothie Cafe</strong> - Drive-thru</li>
                  <li>• <strong>Menchie&apos;s</strong> - Frozen yogurt after dinner</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Dining */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="max-w-3xl mx-auto text-center">
            <Pizza className="h-16 w-16 mx-auto mb-6 text-orange-600" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">More Dining Options Nearby</h2>
            <p className="text-xl text-gray-700 mb-6">
              Skye Canyon Marketplace, anchored by Smith&apos;s Marketplace, also lists Bob&apos;s Big Boy, Burger King, China A
              Go Go, Domino&apos;s Pizza, Island Flavor, Quik Thai, Sakuraya Sushi, and Skye Tavern as open.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              The Las Vegas Strip is roughly 25 miles southeast of Skye Canyon.
            </p>
            <a href="/community-living/things-to-do" className="btn-primary">
              Explore More Local Attractions
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600 text-white">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold mb-4">Like the Neighborhood? See the Homes.</h2>
          <p className="text-xl mb-8 text-orange-100 max-w-2xl mx-auto">
            {AGENT.name}, REALTOR®, represents buyers in Skye Canyon. Book a private buyer consultation, or call or text{' '}
            {AGENT.phoneDisplay}. Know a spot we missed? Tell her, and she&apos;ll add it to this guide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={buyerConsultationCalendlyUrl('restaurants-buyer-consult')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary bg-white text-orange-600 hover:bg-gray-100"
            >
              Book a Buyer Consultation
            </a>
            <a
              href={`tel:${AGENT.phoneDisplay}`}
              className="inline-block border-2 border-white text-white font-semibold py-3 px-6 rounded-lg hover:bg-white hover:text-orange-600 transition-colors"
            >
              Call or Text {AGENT.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
