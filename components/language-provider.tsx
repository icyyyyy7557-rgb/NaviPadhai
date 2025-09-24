"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import Image from "next/image"

type Language = "en" | "hi" | "pa"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  en: {
    // Navigation
    home: "Home",
    features: "Features",
    about: "About",
    contact: "Contact",
    futurePlans: "Future Plans", // Added Future Plans navigation

    // Language Selection
    selectLanguage: "Select Your Language",
    languageSubtitle: "Choose your preferred language to continue",
    english: "English",
    hindi: "हिंदी",
    punjabi: "ਪੰਜਾਬੀ",
    continue: "Continue",

    // Hero Section
    heroTitle: "NaviPadhai",
    heroSubtitle: "Empowering Rural Education in Nabha District",
    heroDescription:
      "AI-powered offline learning platform designed for rural school students. Access quality education with minimal data usage and low storage requirements.",
    getStarted: "Get Started",
    learnMore: "Learn More",
    offlineCapability: "Offline Ready",
    lowEndSupport: "Low-End Device Support",
    proudlyServing: "Proudly Serving",
    localEducationPlatform: "Local Education Platform",

    // Features
    featuresTitle: "Powerful Features for Rural Learning",
    offlineTitle: "Fully Offline",
    offlineDesc: "Works without internet connection. Download once, learn anywhere.",
    lowStorageTitle: "Low Storage",
    lowStorageDesc: "Optimized for low-end devices with minimal storage requirements.",
    aiLecturesTitle: "AI Video Lectures",
    aiLecturesDesc: "Interactive AI-powered video lessons tailored for rural students.",
    quizzesTitle: "Smart Quizzes",
    quizzesDesc: "Adaptive quizzes that adjust to your learning pace and style.",
    notesTitle: "Digital Notes",
    notesDesc: "Comprehensive study materials and notes for all subjects.",
    chatbotTitle: "AI Assistant",
    chatbotDesc: "Get instant help with your studies through our AI chatbot.",

    // About
    aboutTitle: "About NaviPadhai",
    aboutDescription:
      "NaviPadhai is specifically designed for rural school students in Nabha district, Punjab. Our platform bridges the digital divide by providing quality education that works offline and requires minimal resources.",
    empoweringEducation: "Empowering Rural Education", // Added translation

    // Contact & Footer
    contactEmail: "contact@navipadhai.edu", // Added translation
    footerDescription:
      "Empowering rural education in Nabha district, Punjab through AI-powered offline learning platform.", // Added translation
    copyright: "© 2025 NaviPadhai. Empowering rural education in Punjab.", // Added translation
    quickLinks: "Quick Links", // Added translation
    contactTitle: "Contact", // Added translation

    // Future Plans
    futureProspectsTitle: "Future Prospects", // Added future plans translations
    futureDescription:
      "If we grow up, we will be collaborating with the Punjab Government and giving them our model on subscription basis in which each student of the school will be provided with tablets each with integrated NaviPadhai app for new way of learning.",
  },
  hi: {
    // Navigation
    home: "होम",
    features: "विशेषताएं",
    about: "हमारे बारे में",
    contact: "संपर्क",
    futurePlans: "भविष्य की योजनाएं", // Added Future Plans navigation

    // Language Selection
    selectLanguage: "अपनी भाषा चुनें",
    languageSubtitle: "जारी रखने के लिए अपनी पसंदीदा भाषा चुनें",
    english: "English",
    hindi: "हिंदी",
    punjabi: "ਪੰਜਾਬੀ",
    continue: "जारी रखें",

    // Hero Section
    heroTitle: "नवीपढ़ाई",
    heroSubtitle: "नाभा जिले में ग्रामीण शिक्षा को सशक्त बनाना",
    heroDescription:
      "ग्रामीण स्कूली छात्रों के लिए डिज़ाइन किया गया AI-संचालित ऑफलाइन लर्निंग प्लेटफॉर्म। न्यूनतम डेटा उपयोग और कम स्टोरेज आवश्यकताओं के साथ गुणवत्तापूर्ण शिक्षा प्राप्त करें।",
    getStarted: "शुरू करें",
    learnMore: "और जानें",
    offlineCapability: "ऑफलाइन तैयार",
    lowEndSupport: "कम-एंड डिवाइस समर्थन",
    proudlyServing: "गर्व से सेवा कर रहे हैं",
    localEducationPlatform: "स्थानीय शिक्षा मंच",

    // Features
    featuresTitle: "ग्रामीण शिक्षा के लिए शक्तिशाली सुविधाएं",
    offlineTitle: "पूर्णतः ऑफलाइन",
    offlineDesc: "इंटरनेट कनेक्शन के बिना काम करता है। एक बार डाउनलोड करें, कहीं भी सीखें।",
    lowStorageTitle: "कम स्टोरेज",
    lowStorageDesc: "न्यूनतम स्टोरेज आवश्यकताओं के साथ कम-एंड डिवाइसेस के लिए अनुकूलित।",
    aiLecturesTitle: "AI वीडियो लेक्चर",
    aiLecturesDesc: "ग्रामीण छात्रों के लिए तैयार किए गए इंटरैक्टिव AI-संचालित वीडियो पाठ।",
    quizzesTitle: "स्मार्ट क्विज़",
    quizzesDesc: "अनुकूली क्विज़ जो आपकी सीखने की गति और शैली के अनुसार समायोजित होते हैं।",
    notesTitle: "डिजिटल नोट्स",
    notesDesc: "सभी विषयों के लिए व्यापक अध्ययन सामग्री और नोट्स।",
    chatbotTitle: "AI सहायक",
    chatbotDesc: "हमारे AI चैटबॉट के माध्यम से अपनी पढ़ाई में तुरंत सहायता प्राप्त करें।",

    // About
    aboutTitle: "नवीपढ़ाई के बारे में",
    aboutDescription:
      "नवीपढ़ाई खਾਸ ਤੌਰ ਤੇ ਨਾਭਾ ਜ਼ਿਲ੍ਹਾ, ਪੰਜਾਬ ਦੇ ਪੇਂਡੂ ਸਕੂਲੀ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਹੈ। ਸਾਡਾ ਪਲੇਟਫਾਰਮ ਔਫਲਾਈਨ ਕੰਮ ਕਰਨ ਵਾਲੀ ਅਤੇ ਘੱਟ ਸਰੋਤਾਂ ਦੀ ਲੋੜ ਵਾਲੀ ਗੁਣਵੱਤਾ ਸਿੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਕੇ ਡਿਜੀਟਲ ਵਿਭਾਜਨ ਨੂੰ ਪਾਟਦਾ ਹੈ।",
    empoweringEducation: "ग्रामीण शिक्षा को सशक्त बनाना", // Added translation

    // Contact & Footer
    contactEmail: "contact@navipadhai.edu", // Added translation
    footerDescription: "AI-ਸੰਚਾਲਿਤ ਔਫਲਾਈਨ ਸਿੱਖਣ ਪਲੇਟਫਾਰਮ ਰਾਹੀਂ ਨਾਭਾ ਜ਼ਿਲ੍ਹਾ, ਪੰਜਾਬ ਵਿੱਚ ਪੇਂਡੂ ਸਿੱਖਿਆ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਣਾ।", // Added translation
    copyright: "© 2025 ਨਵੀਪੜ੍ਹਾਈ। ਪੰਜਾਬ ਵਿੱਚ ਪੇਂਡੂ ਸਿੱਖਿਆ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਣਾ।", // Added translation
    quickLinks: "ਤੁਰੰਤ ਲਿੰਕ", // Added translation
    contactTitle: "ਸੰਪਰਕ", // Added translation

    // Future Plans
    futureProspectsTitle: "ਭਵਿੱਖ ਦੀਆਂ ਸੰਭਾਵਨਾਵਾਂ", // Added future plans translations
    futureDescription:
      "ਜੇਕਰ ਅਸੀਂ ਵਧਦੇ ਹਾਂ, ਤਾਂ ਅਸੀਂ ਪੰਜਾਬ ਸਰਕਾਰ ਨਾਲ ਸਹਿਯੋਗ ਕਰਾਂਗੇ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਆਧਾਰ ਤੇ ਸਾਡਾ ਮਾਡਲ ਦੇਵਾਂਗੇ ਜਿਸ ਵਿੱਚ ਸਕੂਲ ਦੇ ਹਰ ਵਿਦਿਆਰਥੀ ਨੂੰ ਏਕੀਕ੍ਰਿਤ ਨਵੀਪੜ੍ਹਾਈ ਐਪ ਨਾਲ ਟੈਬਲੇਟ ਪ੍ਰਦਾਨ ਕੀਤੇ ਜਾਣਗੇ ਜੋ ਸਿੱਖਣ ਦੇ ਨਵੇਂ ਤਰੀਕੇ ਲਈ ਹੋਣਗੇ।",
  },
  pa: {
    // Navigation
    home: "ਘਰ",
    features: "ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ",
    about: "ਸਾਡੇ ਬਾਰੇ",
    contact: "ਸੰਪਰਕ",
    futurePlans: "ਭਵਿੱਖ ਦੀਆਂ ਯੋਜਨਾਵਾਂ", // Added Future Plans navigation

    // Language Selection
    selectLanguage: "ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",
    languageSubtitle: "ਜਾਰੀ ਰੱਖਣ ਲਈ ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ",
    english: "English",
    hindi: "हिंदी",
    punjabi: "ਪੰਜਾਬੀ",
    continue: "ਜਾਰੀ ਰੱਖੋ",

    // Hero Section
    heroTitle: "ਨਵੀਪੜ੍ਹਾਈ",
    heroSubtitle: "ਨਾਭਾ ਜ਼ਿਲ੍ਹੇ ਵਿੱਚ ਪੇਂਡੂ ਸਿੱਖਿਆ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਣਾ",
    heroDescription:
      "ਪੇਂਡੂ ਸਕੂਲੀ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ AI-ਸੰਚਾਲਿਤ ਔਫਲਾਈਨ ਸਿੱਖਣ ਪਲੇਟਫਾਰਮ। ਘੱਟ ਡੇਟਾ ਵਰਤੋਂ ਅਤੇ ਘੱਟ ਸਟੋਰੇਜ ਲੋੜਾਂ ਨਾਲ ਗੁਣਵੱਤਾ ਸਿੱਖਿਆ ਪ੍ਰਾਪਤ ਕਰੋ।",
    getStarted: "ਸ਼ੁਰੂ ਕਰੋ",
    learnMore: "ਹੋਰ ਜਾਣੋ",
    offlineCapability: "ਔਫਲਾਈਨ ਤਿਆਰ",
    lowEndSupport: "ਘੱਟ-ਐਂਡ ਡਿਵਾਈਸ ਸਹਾਇਤਾ",
    proudlyServing: "ਮਾਣ ਨਾਲ ਸੇਵਾ ਕਰ ਰਹੇ ਹਾਂ",
    localEducationPlatform: "ਸਥਾਨਕ ਸਿੱਖਿਆ ਪਲੇਟਫਾਰਮ",

    // Features
    featuresTitle: "ਪੇਂਡੂ ਸਿੱਖਿਆ ਲਈ ਸ਼ਕਤੀਸ਼ਾਲੀ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ",
    offlineTitle: "ਪੂਰੀ ਤਰ੍ਹਾਂ ਔਫਲਾਈਨ",
    offlineDesc: "ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਤੋਂ ਬਿਨਾਂ ਕੰਮ ਕਰਦਾ ਹੈ। ਇੱਕ ਵਾਰ ਡਾਊਨਲੋਡ ਕਰੋ, ਕਿਤੇ ਵੀ ਸਿੱਖੋ।",
    lowStorageTitle: "ਘੱਟ ਸਟੋਰੇਜ",
    lowStorageDesc: "ਘੱਟ ਸਟੋਰੇਜ ਲੋੜਾਂ ਨਾਲ ਘੱਟ-ਐਂਡ ਡਿਵਾਈਸਾਂ ਲਈ ਅਨੁਕੂਲਿਤ।",
    aiLecturesTitle: "AI ਵੀਡੀਓ ਲੈਕਚਰ",
    aiLecturesDesc: "ਪੇਂਡੂ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਤਿਆਰ ਕੀਤੇ ਗਏ ਇੰਟਰਐਕਟਿਵ AI-ਸੰਚਾਲਿਤ ਵੀਡੀਓ ਪਾਠ।",
    quizzesTitle: "ਸਮਾਰਟ ਕਵਿਜ਼",
    quizzesDesc: "ਅਨੁਕੂਲ ਕਵਿਜ਼ ਜੋ ਤੁਹਾਡੀ ਸਿੱਖਣ ਦੀ ਗਤੀ ਅਤੇ ਸ਼ੈਲੀ ਦੇ ਅਨੁਸਾਰ ਸਮਾਯੋਜਿਤ ਹੁੰਦੇ ਹਨ।",
    notesTitle: "ਡਿਜੀਟਲ ਨੋਟਸ",
    notesDesc: "ਸਾਰੇ ਵਿਸ਼ਿਆਂ ਲਈ ਵਿਆਪਕ ਅਧਿਐਨ ਸਮੱਗਰੀ ਅਤੇ ਨੋਟਸ।",
    chatbotTitle: "AI ਸਹਾਇਕ",
    chatbotDesc: "ਸਾਡਾ AI ਚੈਟਬੋਟ ਰਾਹੀਂ ਆਪਣੀ ਪੜ੍ਹਾਈ ਵਿੱਚ ਤੁਰੰਤ ਮਦਦ ਪ੍ਰਾਪਤ ਕਰੋ।",

    // About
    aboutTitle: "ਨਵੀਪੜ੍ਹਾਈ ਬਾਰੇ",
    aboutDescription:
      "ਨਵੀਪੜ੍ਹਾਈ ਖਾਸ ਤੌਰ ਤੇ ਨਾਭਾ ਜ਼ਿਲ੍ਹਾ, ਪੰਜਾਬ ਦੇ ਪੇਂਡੂ ਸਕੂਲੀ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਹੈ। ਸਾਡਾ ਪਲੇਟਫਾਰਮ ਔਫਲਾਈਨ ਕੰਮ ਕਰਨ ਵਾਲੀ ਅਤੇ ਘੱਟ ਸਰੋਤਾਂ ਦੀ ਲੋੜ ਵਾਲੀ ਗੁਣਵੱਤਾ ਸਿੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਕੇ ਡਿਜੀਟਲ ਵਿਭਾਜਨ ਨੂੰ ਪਾਟਦਾ ਹੈ।",
    empoweringEducation: "ਪੇਂਡੂ ਸਿੱਖਿਆ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਣਾ", // Added translation

    // Contact & Footer
    contactEmail: "contact@navipadhai.edu", // Added translation
    footerDescription: "AI-ਸੰਚਾਲਿਤ ਔਫਲਾਈਨ ਸਿੱਖਣ ਪਲੇਟਫਾਰਮ ਰਾਹੀਂ ਨਾਭਾ ਜ਼ਿਲ੍ਹਾ, ਪੰਜਾਬ ਵਿੱਚ ਪੇਂਡੂ ਸਿੱਖਿਆ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਣਾ।", // Added translation
    copyright: "© 2025 ਨਵੀਪੜ੍ਹਾਈ। ਪੰਜਾਬ ਵਿੱਚ ਪੇਂਡੂ ਸਿੱਖਿਆ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਣਾ।", // Added translation
    quickLinks: "ਤੁਰੰਤ ਲਿੰਕ", // Added translation
    contactTitle: "ਸੰਪਰਕ", // Added translation

    // Future Plans
    futureProspectsTitle: "ਭਵਿੱਖ ਦੀਆਂ ਸੰਭਾਵਨਾਵਾਂ", // Added future plans translations
    futureDescription:
      "ਜੇਕਰ ਅਸੀਂ ਵਧਦੇ ਹਾਂ, ਤਾਂ ਅਸੀਂ ਪੰਜਾਬ ਸਰਕਾਰ ਨਾਲ ਸਹਿਯੋਗ ਕਰਾਂਗੇ ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਆਧਾਰ ਤੇ ਸਾਡਾ ਮਾਡਲ ਦੇਵਾਂਗੇ ਜਿਸ ਵਿੱਚ ਸਕੂਲ ਦੇ ਹਰ ਵਿਦਿਆਰਥੀ ਨੂੰ ਏਕੀਕ੍ਰਿਤ ਨਵੀਪੜ੍ਹਾਈ ਐਪ ਨਾਲ ਟੈਬਲੇਟ ਪ੍ਰਦਾਨ ਕੀਤੇ ਜਾਣਗੇ ਜੋ ਸਿੱਖਣ ਦੇ ਨਵੇਂ ਤਰੀਕੇ ਲਈ ਹੋਣਗੇ।",
  },
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const [showLanguageSelector, setShowLanguageSelector] = useState(true)

  useEffect(() => {
    const savedLanguage = localStorage.getItem("navipadhai-language") as Language
    if (savedLanguage && ["en", "hi", "pa"].includes(savedLanguage)) {
      setLanguage(savedLanguage)
      setShowLanguageSelector(false)
    }
  }, [])

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("navipadhai-language", lang)
    setShowLanguageSelector(false)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  if (showLanguageSelector) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4 punjabi-pattern">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-full flex items-center justify-center float-animation p-2">
              <Image
                src="/images/navipadhai-logo.jpg"
                alt="NaviPadhai Logo"
                width={80}
                height={80}
                className="rounded-full"
              />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {language === "hi" ? "अपनी भाषा चुनें" : language === "pa" ? "ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ" : "Select Your Language"}
            </h1>
            <p className="text-muted-foreground">
              {language === "hi"
                ? "जारी रखने के लिए अपनी पसंदीदा भाषा चुनें"
                : language === "pa"
                  ? "ਜਾਰੀ ਰੱਖਣ ਲਈ ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ"
                  : "Choose your preferred language to continue"}
            </p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => handleLanguageSelect("en")}
              className="w-full p-4 text-left border border-border rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 transform hover:scale-105"
            >
              <div className="font-semibold">English</div>
              <div className="text-sm text-muted-foreground">Continue in English</div>
            </button>

            <button
              onClick={() => handleLanguageSelect("hi")}
              className="w-full p-4 text-left border border-border rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 transform hover:scale-105"
            >
              <div className="font-semibold">हिंदी</div>
              <div className="text-sm text-muted-foreground">हिंदी में जारी रखें</div>
            </button>

            <button
              onClick={() => handleLanguageSelect("pa")}
              className="w-full p-4 text-left border border-border rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 transform hover:scale-105"
            >
              <div className="font-semibold">ਪੰਜਾਬੀ</div>
              <div className="text-sm text-muted-foreground">ਪੰਜਾਬੀ ਵਿੱਚ ਜਾਰੀ ਰੱਖੋ</div>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleLanguageSelect, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
