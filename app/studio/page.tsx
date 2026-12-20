import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { approvedCheckout } from './checkout'
import { Studio } from './Studio'
import './studio.css'

export const metadata: Metadata = {
  title: 'Brand Deal Studio | SHWCASE',
  description: 'Turn a brand DM into a pitch and quote you can send.',
  robots: approvedCheckout() ? undefined : { index: false, follow: false },
}

export default function Page() {
  const buyUrl = approvedCheckout()
  if (!buyUrl) notFound()
  return <Studio hero="/studio-cherry.jpg" buyUrl={buyUrl} />
}
