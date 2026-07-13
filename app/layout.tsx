import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Investment Command Center',
  description: 'AI-powered investment analysis platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  )
}
