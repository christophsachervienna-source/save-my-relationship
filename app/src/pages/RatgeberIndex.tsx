import { Head } from 'vite-react-ssg'
import { Link } from 'react-router-dom'
import { Clock, ArrowRight } from 'lucide-react'
import Navbar from '@/components/landing/Navbar'
import Footer from '@/components/landing/Footer'
import { getAllArticles } from '@/lib/ratgeber'

const RatgeberIndex = () => {
  const articles = getAllArticles()

  return (
    <main className="overflow-x-hidden">
      <Head>
        <title>Guides | Christoph Sacher — Relationship Coaching</title>
        <meta
          name="description"
          content="Expert insights on relationships, communication, and trust. Practical guides from relationship coach Christoph Sacher."
        />
        <meta property="og:title" content="Guides | Christoph Sacher — Relationship Coaching" />
        <meta
          property="og:description"
          content="Expert insights on relationships, communication, and trust. Practical guides from relationship coach Christoph Sacher."
        />
      </Head>

      <Navbar />

      <section className="pt-32 pb-20 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-4">
            Guides
          </h1>
          <p className="font-body text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Practical expert tips on relationships, communication, and
            trust — so you can take the right steps.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {articles.map(article => (
              <Link
                key={article.slug}
                to={`/guides/${article.slug}`}
                className="group block bg-card rounded-xl p-8 shadow-sm hover:shadow-premium transition-all duration-300 border border-border"
              >
                <h2 className="font-display text-xl text-foreground mb-3 group-hover:text-gold-dark transition-colors">
                  {article.title}
                </h2>
                <p className="font-body text-muted-foreground text-sm leading-relaxed mb-6">
                  {article.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-body text-muted-foreground/60 text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readingTime} min read
                  </span>
                  <span className="font-body text-gold-dark text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

export default RatgeberIndex
