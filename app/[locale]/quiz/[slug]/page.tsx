import { QUIZZES } from '@/data/quizzes'
import nextDynamic from 'next/dynamic'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

// QuizEngine is interactive client UI — code-split to keep page bundle lean.
// Keep SSR (default) so framer-motion content paints with SSR HTML.
const QuizEngine = nextDynamic(() => import('@/components/QuizEngine'), {
  loading: () => <div className="min-h-[500px]" aria-hidden />,
})

export const dynamic = 'force-dynamic'

function t(obj: Record<string, string>, locale: string): string {
  return obj[locale] || obj['fr'] || ''
}

export async function generateMetadata({ params: nextParams }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const params = await nextParams;

  const quiz = QUIZZES.find(q => q.slug === params.slug)
  if (!quiz) return {}
  const title = t(quiz.title, params.locale)
  const desc = t(quiz.description, params.locale)
  const slug = params.slug
  const canonicalUrl = `https://ai-due.com/fr/quiz/${slug}`
  return {
    title: `${title} | AI-DUE Quiz`,
    description: desc,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        fr: canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    openGraph: { title, description: desc, type: 'website', url: canonicalUrl },
  }
}

export default async function QuizPage({ params: nextParams }: { params: Promise<{ locale: string; slug: string }> }) {
  const params = await nextParams;

  const quiz = QUIZZES.find(q => q.slug === params.slug)
  if (!quiz) notFound()

  const title = t(quiz.title, params.locale)
  const desc = t(quiz.description, params.locale)

  return (
    <main className="min-h-screen bg-[#030014] py-16 sm:py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <div className="text-4xl sm:text-5xl mb-4">{quiz.icon}</div>
          <h1 className="text-2xl sm:text-3xl font-black text-white mb-3">{title}</h1>
          <p className="text-gray-400 text-sm sm:text-base">{desc}</p>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Quiz",
              "name": title,
              "description": desc,
              "educationalLevel": "beginner",
              "about": { "@type": "Thing", "name": "Intelligence Artificielle" },
              "provider": { "@type": "Organization", "name": "AI-DUE", "url": "https://ai-due.com" }
            })
          }}
        />

        <QuizEngine quiz={quiz} />
      </div>
    </main>
  )
}
