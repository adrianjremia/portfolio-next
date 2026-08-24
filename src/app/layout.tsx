import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Adrian Jeremia Kurniawan — Developer Portfolio",
  description:
    "Portfolio Adrian Jeremia Kurniawan, frontend, mobile, and VR developer.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}