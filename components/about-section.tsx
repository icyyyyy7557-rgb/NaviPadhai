"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"
import Image from "next/image"

export function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-24 punjabi-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">{t("aboutTitle")}</h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">{t("aboutDescription")}</p>

            {/* Key Points */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-1">
                  <span className="text-xs text-primary-foreground font-bold">✓</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Offline-First Design</div>
                  <div className="text-sm text-muted-foreground">Works without internet connectivity</div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center mt-1">
                  <span className="text-xs text-secondary-foreground font-bold">✓</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Low Resource Requirements</div>
                  <div className="text-sm text-muted-foreground">Optimized for basic smartphones</div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center mt-1">
                  <span className="text-xs text-accent-foreground font-bold">✓</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">Cultural Relevance</div>
                  <div className="text-sm text-muted-foreground">Content tailored for Punjab students</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            <Card className="bg-card/50 backdrop-blur-sm border-0 shadow-2xl">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-white">
                    <Image
                      src="/images/navipadhai-logo.jpg"
                      alt="NaviPadhai Logo"
                      width={64}
                      height={64}
                      className="rounded-xl"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">NaviPadhai</h3>
                  <p className="text-muted-foreground">{t("empoweringEducation")}</p>
                </div>

                {/* Mock Interface */}
                <div className="space-y-4">
                  <div className="bg-primary/5 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-2 bg-primary/30 rounded w-3/4 mb-1"></div>
                        <div className="h-2 bg-primary/20 rounded w-1/2"></div>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground text-center">AI Video Lecture</div>
                  </div>

                  <div className="bg-secondary/5 rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <div className="h-6 bg-secondary/20 rounded"></div>
                      <div className="h-6 bg-secondary/30 rounded"></div>
                    </div>
                    <div className="text-xs text-muted-foreground text-center">Interactive Quiz</div>
                  </div>

                  <div className="bg-accent/5 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-4 h-4 bg-accent/30 rounded-full"></div>
                      <div className="h-2 bg-accent/20 rounded flex-1"></div>
                    </div>
                    <div className="text-xs text-muted-foreground text-center">AI Assistant Chat</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating Punjab Elements */}
            <div className="absolute -top-6 -right-6 text-4xl float-animation">🌾</div>
            <div className="absolute -bottom-6 -left-6 text-4xl float-animation" style={{ animationDelay: "1s" }}>
              🏫
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
