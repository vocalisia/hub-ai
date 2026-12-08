import CareersPage from '@/components/CareersPage'
import type { Metadata } from 'next'

const CAREERS_META = {
  en: { title: 'Careers · AI-DUE — Join our global sales team', description: 'AI-DUE recruits Sales Development Reps, Setters, Account Executives and Enterprise Closers. Remote sales roles for the AI market.' },
  fr: { title: 'Carrières · AI-DUE — Rejoignez notre équipe commerciale', description: 'AI-DUE recrute des SDR, setters, account executives et closers grands comptes. Postes commerciaux à distance sur le marché de l’IA.' },
  de: { title: 'Karriere · AI-DUE — Werden Sie Teil unseres Vertriebsteams', description: 'AI-DUE sucht Sales Development Reps, Setter, Account Executives und Enterprise Closer. Remote-Vertriebsstellen im KI-Markt.' },
  it: { title: 'Lavora con noi · AI-DUE — Entra nel nostro team commerciale', description: 'AI-DUE cerca Sales Development Rep, setter, account executive e closer enterprise. Ruoli commerciali da remoto nel mercato dell’IA.' },
}

export async function generateMetadata({
  params: nextParams,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await nextParams;

  const canonicalUrl = `https://ai-due.com/${locale}/careers`

  return {
    title: CAREERS_META[locale as keyof typeof CAREERS_META]?.title ?? CAREERS_META.en.title,
    description: CAREERS_META[locale as keyof typeof CAREERS_META]?.description ?? CAREERS_META.en.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: 'https://ai-due.com/en/careers',
        fr: 'https://ai-due.com/fr/careers',
        de: 'https://ai-due.com/de/careers',
        it: 'https://ai-due.com/it/careers',
        'x-default': 'https://ai-due.com/fr/careers',
      },
    },
    openGraph: {
      url: canonicalUrl,
    },
  }
}

export default function Page() {
  return <CareersPage />
}
