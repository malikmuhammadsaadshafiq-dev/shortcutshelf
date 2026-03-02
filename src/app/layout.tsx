import type { Metadata, Viewport } from 'next'
import { DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({ 
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-dm-sans'
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#DC2626'
}

export const metadata: Metadata = {
  title: 'ShortcutShelf - Smart iOS Shortcuts Bookmark Manager',
  description: 'Validate, organize, and share iOS Shortcuts collections. Smart link extraction, live validation, and iOS version compatibility tracking for power users and automation enthusiasts.',
  keywords: ['iOS Shortcuts', 'bookmark manager', 'automation', 'iCloud links', 'workflow', 'iOS 18', 'Siri Shortcuts', 'Shortcuts validation', 'automation tools'],
  authors: [{ name: 'ShortcutShelf' }],
  creator: 'ShortcutShelf',
  publisher: 'ShortcutShelf',
  robots: 'index, follow',
  openGraph: {
    title: 'ShortcutShelf - Smart iOS Shortcuts Bookmark Manager',
    description: 'Stop losing track of broken Shortcuts links. Validate, organize, and share your iOS Shortcuts collections with confidence.',
    type: 'website',
    locale: 'en_US',
    siteName: 'ShortcutShelf'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShortcutShelf - Smart iOS Shortcuts Bookmark Manager',
    description: 'Stop losing track of broken Shortcuts links. Validate, organize, and share your iOS Shortcuts collections with confidence.'
  },
  alternates: {
    canonical: '/'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={dmSans.variable} suppressHydrationWarning>
      <head>
        <script 
          async 
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${dmSans.className} antialiased bg-slate-50 text-slate-900 min-h-screen`}>
        {children}
      </body>
    </html>
  )
}