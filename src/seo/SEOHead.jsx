import { Helmet } from 'react-helmet-async'

const BASE_URL = 'https://skyroute.in'
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`
const SITE_NAME = 'SkyRoute'

export default function SEOHead({
  title,
  description,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  canonicalUrl,
  structuredData,
  noIndex = false,
  breadcrumbs = null,   // Array of { name, url } for BreadcrumbList schema
  articleMeta = null,   // { datePublished, dateModified, author } for articles
}) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} - Flights, Hotels & Holidays at the Best Prices`
  const metaDescription =
    description ||
    'Book cheap flights, hotels, holiday packages online. Get the best deals on travel with SkyRoute. Compare 400+ airlines & 5 lakh hotels.'
  const resolvedCanonical = canonicalUrl || BASE_URL

  // Build structured data array
  const schemas = []
  if (structuredData) {
    if (Array.isArray(structuredData)) {
      schemas.push(...structuredData)
    } else {
      schemas.push(structuredData)
    }
  }

  // Breadcrumb schema
  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        ...breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 2,
          name: b.name,
          item: `${BASE_URL}${b.url}`,
        })),
      ],
    })
  }

  // Article additional schema fields
  if (articleMeta) {
    const articleSchema = schemas.find(s => s['@type'] === 'BlogPosting')
    if (articleSchema) {
      articleSchema.dateModified = articleMeta.dateModified || articleMeta.datePublished
      articleSchema.keywords = keywords || ''
    }
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content={SITE_NAME} />
      <meta name="language" content="English" />
      <meta name="geo.region" content="IN" />
      <meta name="geo.placename" content="India" />
      <meta name="revisit-after" content="7 days" />

      {/* Robots */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      )}

      {/* Canonical */}
      <link rel="canonical" href={resolvedCanonical} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={resolvedCanonical} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={fullTitle} />
      <meta name="twitter:site" content="@skyroute" />

      {/* Structured Data */}
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
