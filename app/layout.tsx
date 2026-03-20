import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Toaster } from "sonner"
import { Metadata } from "next"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Article Archiving | 유용한 아티클을 저장하고 관리하세요.",
  description: "Article Archiving | 유용한 아티클을 저장하고 관리하세요.",
  openGraph: {
    title: "Article Archiving | 유용한 아티클을 저장하고 관리하세요.",
    description: "Article Archiving | 유용한 아티클을 저장하고 관리하세요.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        <ThemeProvider>
          <div className="flex min-h-svh flex-col p-4 sm:p-6">
            <main className="flex min-h-0 w-full max-w-7xl flex-1 flex-col self-center">
              {children}
            </main>
          </div>
        </ThemeProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  )
}
