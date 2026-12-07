import { permanentRedirect } from 'next/navigation'

export default async function PaiementPage({
  params: nextParams,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await nextParams;

  permanentRedirect(`/${locale}/contact`)
}
