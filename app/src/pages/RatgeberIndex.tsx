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
        <title>Ratgeber | Christoph Sacher — Beziehungscoaching</title>
        <meta
          name="description"
          content="Expertenwissen rund um Beziehung, Kommunikation und Vertrauen. Praxisnahe Ratgeber von Beziehungscoach Christoph Sacher."
        />
        <meta property="og:title" content="Ratgeber | Christoph Sacher — Beziehungscoaching" />
        <meta
          property="og:description"
          content="Expertenwissen rund um Beziehung, Kommunikation und Vertrauen. Praxisnahe Ratgeber von Beziehungscoach Christoph Sacher."
        />
      </Head>

      <Navbar />

      <section className="pt-32 pb-20 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-display text-4xl md:text-5xl text-primary-foreground mb-4">
            Ratgeber
          </h1>
          <p className="font-body text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Praxisnahe Expertentipps rund um Beziehung, Kommunikation und
            Vertrauen — damit du die richtigen Schritte gehst.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {articles.map(article => (
              <Link
                key={article.slug}
                to={`/ratgeber/${article.slug}`}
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
                    {article.readingTime} Min. Lesezeit
                  </span>
                  <span className="font-body text-gold-dark text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    Lesen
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
