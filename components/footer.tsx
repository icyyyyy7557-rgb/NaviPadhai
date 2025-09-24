"use client"

import { useLanguage } from "@/components/language-provider"
import Image from "next/image"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1">
                <Image
                  src="/images/navipadhai-logo.jpg"
                  alt="NaviPadhai Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold text-foreground">NaviPadhai</span>
            </div>
            <p className="text-muted-foreground mb-4 text-pretty">{t("footerDescription")}</p>
            <div className="flex items-center space-x-4 text-2xl">
              <span>🌾</span>
              <span>📚</span>
              <span>🎓</span>
              <span>🏫</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">
              {/* Using translation */}
              {t("quickLinks")}
            </h3>
            <div className="space-y-2">
              <a href="/#home" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("home")}
              </a>
              <a href="/#features" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("features")}
              </a>
              <a href="/#about" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("about")}
              </a>
              <a href="/#contact" className="block text-muted-foreground hover:text-primary transition-colors">
                {t("contact")}
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">
              {/* Using translation */}
              {t("contactTitle")}
            </h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>Nabha District, Punjab</div>
              <div>
                {/* Using translation */}
                {t("contactEmail")}
              </div>
              <div>+91 92890 98280</div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>
            {/* Using translation instead of hardcoded text */}
            {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  )
}
