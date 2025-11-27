import { Inter } from 'next/font/google'
import './globals.css'
import ClientBootstrap from './components/ClientBootstrap'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'AI Global - AI Orchestration Platform',
  description: 'Multi-language AI orchestration platform with LangGraph and n8n integration',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <ClientBootstrap />
      </body>
    </html>
  )
}