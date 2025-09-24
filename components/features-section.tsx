"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wifi, HardDrive, Play, Brain, FileText, MessageCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function FeaturesSection() {
  const { t } = useLanguage()

  const features = [
    {
      icon: Wifi,
      titleKey: "offlineTitle",
      descKey: "offlineDesc",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: HardDrive,
      titleKey: "lowStorageTitle",
      descKey: "lowStorageDesc",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      icon: Play,
      titleKey: "aiLecturesTitle",
      descKey: "aiLecturesDesc",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: Brain,
      titleKey: "quizzesTitle",
      descKey: "quizzesDesc",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: FileText,
      titleKey: "notesTitle",
      descKey: "notesDesc",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      icon: MessageCircle,
      titleKey: "chatbotTitle",
      descKey: "chatbotDesc",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ]

  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">{t("featuresTitle")}</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-card/50 backdrop-blur-sm"
              >
                <CardHeader className="text-center">
                  <div
                    className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground">{t(feature.titleKey)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-muted-foreground text-pretty">
                    {t(feature.descKey)}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Punjab Cultural Element */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-card rounded-2xl p-6 shadow-lg">
            <div className="text-4xl">🌾</div>
            <div className="text-left">
              <div className="font-semibold text-foreground">Designed for Nabha District</div>
              <div className="text-sm text-muted-foreground">Culturally relevant content for Punjab students</div>
            </div>
            <div className="text-4xl">🏫</div>
          </div>
        </div>
      </div>
    </section>
  )
}
