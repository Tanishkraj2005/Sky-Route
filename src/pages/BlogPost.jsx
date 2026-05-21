import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, User, Calendar, ArrowLeft, Share2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { blogPosts } from '../data/mockData.js'
import SEOHead from '../seo/SEOHead.jsx'

const fullContent = {
  'top-10-places-to-visit-in-goa': {
    body: `Goa, India's smallest state, is a paradise that never disappoints. From pristine beaches to historic churches, here are the top 10 must-visit places:\n\n**1. Baga Beach** — The liveliest beach in North Goa, perfect for water sports, shacks, and nightlife.\n\n**2. Calangute Beach** — Known as the 'Queen of Beaches', it's Goa's most popular and largest beach.\n\n**3. Basilica of Bom Jesus** — A UNESCO World Heritage Site housing the mortal remains of St. Francis Xavier.\n\n**4. Fort Aguada** — A 17th-century Portuguese fort with stunning panoramic views of the Arabian Sea.\n\n**5. Dudhsagar Falls** — One of India's tallest waterfalls, nestled deep in the Bhagwan Mahavir Wildlife Sanctuary.\n\n**6. Anjuna Flea Market** — Every Wednesday, this market offers everything from clothes to antiques.\n\n**7. Chapora Fort** — Made famous by Bollywood, offering spectacular views of Vagator Beach.\n\n**8. Old Goa Churches** — A collection of baroque churches and convents from the Portuguese era.\n\n**9. Palolem Beach** — Goa's most scenic crescent-shaped beach, ideal for swimming and kayaking.\n\n**10. Spice Plantations** — Take a guided tour through vanilla, cardamom, and pepper plantations.`,
    faq: [
      { q: 'What is the best time to visit Goa?', a: 'November to February is the best time. The weather is pleasant with temperatures between 20-32°C.' },
      { q: 'How many days are enough for Goa?', a: '4-5 days are sufficient to cover the major attractions. For a relaxed trip, plan 7 days.' },
    ]
  },
  'best-time-to-visit-dubai': {
    body: `Dubai, the city of gold, has distinct seasons. Planning your trip according to the weather can make a huge difference in your experience:\n\n**1. Winter (November to March)** — This is the absolute best time to visit. Temperatures range from 15°C to 25°C, making outdoor activities, sightseeing, and beach days extremely comfortable. You can also experience the Dubai Shopping Festival (DSF) during this period.\n\n**2. Spring (April to May)** — A transitional season where the heat starts to rise, ranging from 25°C to 35°C. It is a good time for travellers looking for slightly cheaper accommodation while still enjoying warm pool days and shopping in air-conditioned malls.\n\n**3. Summer (June to September)** — Temperatures regularly exceed 40°C with high humidity. Outdoor sightseeing is practically impossible during the day. However, hotel rates drop drastically, and indoor attractions like Ski Dubai, IMG Worlds of Adventure, and the Dubai Mall offer full comfort.\n\n**4. Autumn (October)** — Another transitional month where temperatures begin to cool down to around 30°C. Outdoor seating and beach clubs start opening up again, offering a great balance between decent weather and lower tourist crowds.`,
    faq: [
      { q: 'Is it worth visiting Dubai in summer?', a: 'Only if you plan to stay strictly indoors and want to take advantage of huge discounts on 5-star hotels and shopping malls.' },
      { q: 'What is the cheapest month to fly to Dubai?', a: 'Generally, June, July, and August offer the lowest airfares and hotel rates due to the extreme summer heat.' },
    ]
  },
  'budget-international-trips-from-india': {
    body: `Dreaming of stamps on your passport but worried about your bank account? Here are the best international destinations you can visit from India with a total budget under ₹50,000:\n\n**1. Nepal** — Nestled in the Himalayas, Nepal is incredibly affordable. Flights from Delhi are cheap, and you don't even need a visa (just a valid ID card). Enjoy trekking in Pokhara and exploring temples in Kathmandu.\n\n**2. Vietnam** — A paradise for backpackers. Vietnam offers stunning landscapes (like Ha Long Bay), delicious street food, and super cheap hostels/hotels. E-visas are easy to get, and internal travel via sleeper buses is highly cost-effective.\n\n**3. Thailand** — Bangkok and Pattaya/Phuket remain classic budget options. With visa-on-arrival or visa-free schemes often available for Indians, and cheap flights from major Indian hubs, you can easily enjoy a beach holiday on a budget.\n\n**4. Bali (Indonesia)** — While flights can take up a chunk of your budget, the ground expenses (food, stay, transport) are very low. Rent a scooter for ₹300/day and stay in beautiful homestays surrounded by rice fields.\n\n**5. Sri Lanka** — The emerald island is rich in culture, wildlife, and beaches. Ground travel via trains is scenic and extremely cheap. Enjoy tea gardens in Nuwara Eliya and surfing in Mirissa.`,
    faq: [
      { q: 'How can I save money on flights?', a: 'Book at least 2-3 months in advance, travel with budget airlines like IndiGo or AirAsia, and try to keep your luggage light to avoid extra fees.' },
      { q: 'Is travel insurance mandatory for budget trips?', a: 'While not always mandatory, it is highly recommended to protect against flight cancellations or medical emergencies.' },
    ]
  }
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find(p => p.slug === slug) || blogPosts[0]
  const content = fullContent[slug] || fullContent['top-10-places-to-visit-in-goa']

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.excerpt,
    'author': { '@type': 'Person', 'name': post.author },
    'datePublished': post.date,
    'dateModified': post.date,
    'image': post.image,
    'url': `https://skyroute.in/blog/${slug}`,
    'articleSection': post.category,
    'keywords': post.category + ', travel, india travel tips',
    'publisher': {
      '@type': 'Organization',
      'name': 'SkyRoute',
      'logo': { '@type': 'ImageObject', 'url': 'https://skyroute.in/favicon.svg' }
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `https://skyroute.in/blog/${slug}`
    }
  }

  return (
    <>
      <SEOHead
        title={post.title}
        description={post.excerpt}
        ogImage={post.image}
        ogType="article"
        canonicalUrl={`https://skyroute.in/blog/${slug}`}
        keywords={`${post.category}, travel tips, ${post.title.toLowerCase()}`}
        structuredData={schema}
        breadcrumbs={[{ name: 'Blog', url: '/blog' }, { name: post.title, url: `/blog/${slug}` }]}
      />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <article className="max-w-4xl mx-auto px-4 lg:px-6 py-12">
          {/* Back */}
          <Link to="/blog" className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="tag mb-4 inline-block">{post.category}</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-['Outfit'] mb-6 leading-tight">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-white/50 mb-8">
              <span className="flex items-center gap-2"><User className="w-4 h-4 text-indigo-400" />{post.author}</span>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-indigo-400" />{post.date}</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-indigo-400" />{post.readTime}</span>
              <button className="flex items-center gap-2 ml-auto text-indigo-400 hover:text-indigo-300 transition-colors">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>

            <div className="relative aspect-video rounded-2xl overflow-hidden mb-10">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>

            <p className="text-lg text-white/70 leading-relaxed mb-8 font-medium border-l-4 border-indigo-500 pl-4">{post.excerpt}</p>

            <div className="prose prose-invert max-w-none">
              {content.body.split('\n\n').map((para, i) => (
                <p key={i} className="text-white/70 leading-relaxed mb-4 text-base"
                  dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>') }} />
              ))}
            </div>

            {/* FAQ */}
            {content.faq && (
              <div className="mt-12 glass-card p-6">
                <h2 className="text-2xl font-black text-white mb-6 font-['Outfit']">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {content.faq.map((faq, i) => (
                    <div key={i}>
                      <h3 className="text-base font-bold text-indigo-300 mb-2">{faq.q}</h3>
                      <p className="text-sm text-white/60 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="mt-10 glass-card p-6 bg-gradient-to-br from-indigo-900/40 to-purple-900/30 text-center">
              <h3 className="text-xl font-black text-white mb-2">Ready to Visit {post.title.includes('Goa') ? 'Goa' : 'This Destination'}?</h3>
              <p className="text-white/60 text-sm mb-4">Book flights and hotels at the best prices with SkyRoute</p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Link to="/flights" className="btn-primary text-sm py-2.5 px-6 rounded-xl">Book Flights</Link>
                <Link to="/hotels" className="btn-ghost text-sm py-2.5 px-6">Find Hotels</Link>
              </div>
            </div>
          </motion.div>
        </article>
      </div>
    </>
  )
}
