import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IncidentMatch — Match incidents to engineers by expertise',
  description: 'Automatically assign incidents to engineers with relevant domain expertise using AI-powered skill matching.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e1009c27-a354-49bb-ac48-fa248aa4d2aa"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
