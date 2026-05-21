import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Clock, User, ArrowRight } from 'lucide-react'
import SEOHead from '../seo/SEOHead.jsx'
import { blogPosts } from '../data/mockData.js'
import { scrollReveal, staggerContainer, staggerItem } from '../animations/variants.js'

const blogListingSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  'name': 'SkyRoute Travel Blog',
  'url': 'https://skyroute.in/blog',
  'description': 'Expert travel tips, destination guides, and travel inspiration from SkyRoute.',
  'publisher': {
    '@type': 'Organization',
    'name': 'SkyRoute',
    'url': 'https://skyroute.in'
  }
}

export default function Blog() {
  const featured = blogPosts[0]
  const rest = blogPosts.slice(1)

  return (
    <>
      <SEOHead
        title="Travel Blog - Expert Tips, Destination Guides & Travel Inspiration"
        description="Explore SkyRoute's travel blog for expert tips, destination guides, budget travel ideas, and travel inspiration. Plan your perfect trip with our in-depth articles."
        keywords="travel blog, travel tips india, destination guide, budget travel ideas, best places to visit, travel inspiration, holiday planning"
        canonicalUrl="https://skyroute.in/blog"
        structuredData={blogListingSchema}
        breadcrumbs={[{ name: 'Travel Blog', url: '/blog' }]}
      />
      <div className="pt-20 min-h-screen bg-[#0a0a1a]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
          <motion.div {...scrollReveal} className="text-center mb-12">
            <span className="tag mb-4 inline-block">📖 Travel Insights</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white font-['Outfit'] mb-3">SkyRoute Travel Blog</h1>
            <p className="text-white/60 max-w-2xl mx-auto">Expert tips, destination guides, and travel inspiration to plan your perfect journey</p>
          </motion.div>

          {/* Featured Post */}
          <motion.div {...scrollReveal} className="mb-12">
            <Link to={`/blog/${featured.slug}`}>
              <div className="glass-card overflow-hidden group card-hover">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative aspect-video lg:aspect-auto overflow-hidden rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none">
                    <img src={featured.image} alt={featured.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-4 left-4"><span className="badge-hot">Featured</span></div>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <span className="tag mb-4 inline-block">{featured.category}</span>
                    <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 group-hover:text-indigo-300 transition-colors font-['Outfit']">{featured.title}</h2>
                    <p className="text-white/60 leading-relaxed mb-6">{featured.excerpt}</p>
                    <div className="flex items-center gap-4 text-sm text-white/40 mb-6">
                      <span className="flex items-center gap-1"><User className="w-4 h-4" />{featured.author}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{featured.readTime}</span>
                      <span>{featured.date}</span>
                    </div>
                    <span className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
                      Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Blog Grid */}
          <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...rest, ...blogPosts].map((post, i) => (
              <motion.div key={`${post.id}-${i}`} variants={staggerItem}>
                <Link to={`/blog/${post.slug}`}>
                  <div className="glass-card overflow-hidden group card-hover h-full">
                    <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                      <div className="absolute top-3 left-3"><span className="tag">{post.category}</span></div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-base font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors leading-snug">{post.title}</h3>
                      <p className="text-sm text-white/50 line-clamp-2 mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-white/40">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  )
}
