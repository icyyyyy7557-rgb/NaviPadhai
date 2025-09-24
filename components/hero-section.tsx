"use client"

import { Button } from "@/components/ui/button"
import { Play, Download, Wifi } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import Image from "next/image"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden punjabi-pattern"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
                <Wifi className="w-4 h-4 mr-2" />
                {t("offlineCapability")} • {t("lowEndSupport")}
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-foreground mb-4 text-balance">{t("heroTitle")}</h1>
              <p className="text-xl text-primary font-semibold mb-4 text-pretty">{t("heroSubtitle")}</p>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">{t("heroDescription")}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="pulse-glow">
                <Play className="w-5 h-5 mr-2" />
                {t("getStarted")}
              </Button>
              <Button variant="outline" size="lg">
                <Download className="w-5 h-5 mr-2" />
                {t("learnMore")}
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full max-w-lg mx-auto">
              {/* Nabha Railway Station Sign */}
              <div className="relative transform hover:scale-105 transition-transform duration-500">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/nabha-railway-sign.png"
                    alt="Nabha Railway Station Sign - नाभा ਨਾਭਾ"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    priority
                  />

                  {/* Overlay with local pride message */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                        <p className="text-sm font-semibold text-gray-800 text-center">
                          {t("proudlyServing")} नाभा ਨਾਭਾ NABHA
                        </p>
                        <p className="text-xs text-gray-600 text-center mt-1">{t("localEducationPlatform")}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
