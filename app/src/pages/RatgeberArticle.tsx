import { Head } from 'vite-react-ssg'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Clock, ArrowLeft } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import AssessmentCTA from '@/components/landing/AssessmentCTA'
import { getArticleBySlug } from '@/lib/ratgeber'

const SITE_URL = 'https://app-one-virid-42.vercel.app'

const RatgeberArticle = () => {
  const { slug } = useParams<{ slug: string }>()
  const article = getArticleBySlug(slug || '')

  if (!article) {
    return (
      <main className="overflow-x-hidden">
        <Navbar />
        <section className="pt-40 pb-20 text-center">
          <h1 className="font-display text-3xl text-foreground mb-4">
            Artikel nicht gefunden
          </h1>
          <Link to="/ratgeber" className="font-body text-gold-dark hover:underline">
            Zurück zum Ratgeber
          </Link>
        </section>
        <Footer />
      </main>
    )
  }

  const canonicalUrl = `${SITE_URL}/ratgeber/${article.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    datePublished: article.date,
    url: canonicalUrl,
    publisher: {
      '@type': 'Person',
      name: 'Christoph Sacher',
    },
    keywords: article.keywords.join(', '),
  }

  return (
    <main className="overflow-x-hidden">
      <Head>
        <title>{article.title} | Christoph Sacher</title>
        <meta name="description" content={article.description} />
        <meta name="keywords" content={article.keywords.join(', ')} />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.description} />

        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>

      <Navbar />

      <article className="pt-32 pb-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto">
            <Link
              to="/ratgeber"
              className="inline-flex items-center gap-1.5 font-body text-sm text-muted-foreground hover:text-gold-dark transition-colors mb-10"
            >
              <ArrowLeft className="w-4 h-4" />
              Alle Ratgeber
            </Link>

            <header className="mb-16">
              <h1 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] text-foreground leading-[1.2] mb-6">
                {article.title}
              </h1>
              <p className="font-body text-muted-foreground text-lg leading-relaxed mb-8">
                {article.description}
              </p>
              <div className="flex items-center gap-3 font-body text-muted-foreground/70 text-sm border-t border-border pt-6">
                <span>{article.author}</span>
                <span className="text-border">|</span>
                <span>
                  {new Date(article.date).toLocaleDateString('de-AT', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
                <span className="text-border">|</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readingTime} Min. Lesezeit
                </span>
              </div>
            </header>

            <div className="prose prose-lg max-w-none prose-article">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {article.content}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </article>

      <AssessmentCTA />
      <Footer />
    </main>
  )
}

export default RatgeberArticle
