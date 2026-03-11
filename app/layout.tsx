import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Muhammad Qadeer — AI/ML Engineer & Data Scientist',
  description: 'Portfolio of Muhammad Qadeer, a Data Scientist specializing in Machine Learning, Deep Learning, Computer Vision, and Medical Imaging Analytics.',
  keywords: ['Muhammad Qadeer', 'AI Engineer', 'Machine Learning', 'Data Scientist', 'Deep Learning', 'Computer Vision', 'Pakistan'],
  authors: [{ name: 'Muhammad Qadeer' }],
  openGraph: {
    title: 'Muhammad Qadeer — AI/ML Engineer',
    description: 'Specialist in machine learning, deep learning, and computer vision systems.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  )
}
