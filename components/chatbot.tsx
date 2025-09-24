"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, X } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import Image from "next/image"

interface Message {
  type: "bot" | "user"
  content: string
}

export function Chatbot() {
  const { t, language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [hasIntroduced, setHasIntroduced] = useState(false)

  const chatbotData = {
    en: {
      name: "Sanjhi Soch",
      introduction:
        "Hello! I'm Sanjhi Soch, your AI learning assistant for NaviPadhai. I'm here to help you with your studies and answer any questions you have about the platform.",
      questions: [
        {
          question: "How do I ask doubts in NaviPadhai?",
          answer: "Just type your question in Sanjhi Soch and get instant help.",
        },
        {
          question: "Can I learn in my regional language?",
          answer: "Yes, NaviPadhai supports multiple regional languages.",
        },
        {
          question: "Will my progress be saved?",
          answer: "Yes, your lessons and scores are saved for you to continue anytime.",
        },
        {
          question: "Can teachers use this app too?",
          answer: "Absolutely, teachers can share content and track student progress.",
        },
      ],
    },
    hi: {
      name: "साझी सोच",
      introduction:
        "नमस्ते! मैं साझी सोच हूं, नवीपढ़ाई के लिए आपका AI शिक्षण सहायक। मैं आपकी पढ़ाई में मदद करने और प्लेटफॉर्म के बारे में आपके किसी भी प्रश्न का उत्तर देने के लिए यहां हूं।",
      questions: [
        {
          question: "मैं नवीपढ़ाई में संदेह कैसे पूछूं?",
          answer: "बस साझी सोच में अपना प्रश्न टाइप करें और तुरंत सहायता प्राप्त करें।",
        },
        {
          question: "क्या मैं अपनी क्षेत्रीय भाषा में सीख सकता हूं?",
          answer: "हां, नवीपढ़ाई कई क्षेत्रीय भाषाओं का समर्थन करता है।",
        },
        {
          question: "क्या मेरी प्रगति सहेजी जाएगी?",
          answer: "हां, आपके पाठ और स्कोर आपके लिए सहेजे जाते हैं ताकि आप कभी भी जारी रख सकें।",
        },
        {
          question: "क्या शिक्षक भी इस ऐप का उपयोग कर सकते हैं?",
          answer: "बिल्कुल, शिक्षक सामग्री साझा कर सकते हैं और छात्र प्रगति को ट्रैक कर सकते हैं।",
        },
      ],
    },
    pa: {
      name: "ਸਾਂਝੀ ਸੋਚ",
      introduction:
        "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਸਾਂਝੀ ਸੋਚ ਹਾਂ, ਨਵੀਪੜ੍ਹਾਈ ਲਈ ਤੁਹਾਡਾ AI ਸਿੱਖਣ ਸਹਾਇਕ। ਮੈਂ ਤੁਹਾਡੀ ਪੜ੍ਹਾਈ ਵਿੱਚ ਮਦਦ ਕਰਨ ਅਤੇ ਪਲੇਟਫਾਰਮ ਬਾਰੇ ਤੁਹਾਡੇ ਕਿਸੇ ਵੀ ਸਵਾਲ ਦਾ ਜਵਾਬ ਦੇਣ ਲਈ ਇੱਥੇ ਹਾਂ।",
      questions: [
        {
          question: "ਮੈਂ ਨਵੀਪੜ੍ਹਾਈ ਵਿੱਚ ਸ਼ੱਕ ਕਿਵੇਂ ਪੁੱਛਾਂ?",
          answer: "ਬਸ ਸਾਂਝੀ ਸੋਚ ਵਿੱਚ ਆਪਣਾ ਸਵਾਲ ਟਾਈਪ ਕਰੋ ਅਤੇ ਤੁਰੰਤ ਮਦਦ ਪ੍ਰਾਪਤ ਕਰੋ।",
        },
        {
          question: "ਕੀ ਮੈਂ ਆਪਣੀ ਖੇਤਰੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸਿੱਖ ਸਕਦਾ ਹਾਂ?",
          answer: "ਹਾਂ, ਨਵੀਪੜ੍ਹਾਈ ਕਈ ਖੇਤਰੀ ਭਾਸ਼ਾਵਾਂ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।",
        },
        {
          question: "ਕੀ ਮੇਰੀ ਤਰੱਕੀ ਸੇਵ ਹੋਵੇਗੀ?",
          answer: "ਹਾਂ, ਤੁਹਾਡੇ ਪਾਠ ਅਤੇ ਸਕੋਰ ਤੁਹਾਡੇ ਲਈ ਸੇਵ ਕੀਤੇ ਜਾਂਦੇ ਹਨ ਤਾਂ ਜੋ ਤੁਸੀਂ ਕਦੇ ਵੀ ਜਾਰੀ ਰੱਖ ਸਕੋ।",
        },
        {
          question: "ਕੀ ਅਧਿਆਪਕ ਵੀ ਇਸ ਐਪ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹਨ?",
          answer: "ਬਿਲਕੁਲ, ਅਧਿਆਪਕ ਸਮੱਗਰੀ ਸਾਂਝੀ ਕਰ ਸਕਦੇ ਹਨ ਅਤੇ ਵਿਦਿਆਰਥੀ ਦੀ ਤਰੱਕੀ ਨੂੰ ਟਰੈਕ ਕਰ ਸਕਦੇ ਹਨ।",
        },
      ],
    },
  }

  const currentData = chatbotData[language]

  const handleOpen = () => {
    setIsOpen(true)
    if (!hasIntroduced) {
      setMessages([{ type: "bot", content: currentData.introduction }])
      setHasIntroduced(true)
    }
  }

  const handleQuestionClick = (question: string, answer: string) => {
    setMessages((prev) => [...prev, { type: "user", content: question }, { type: "bot", content: `👉 ${answer}` }])
  }

  const showQuestions = () => {
    return (
      <div className="space-y-2 mt-4">
        <div className="text-sm font-medium text-muted-foreground mb-2">
          {language === "en" ? "Quick Questions:" : language === "hi" ? "त्वरित प्रश्न:" : "ਤੁਰੰਤ ਸਵਾਲ:"}
        </div>
        {currentData.questions.map((item, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            className="w-full text-left justify-start h-auto p-2 text-xs bg-transparent"
            onClick={() => handleQuestionClick(item.question, item.answer)}
          >
            {item.question}
          </Button>
        ))}
      </div>
    )
  }

  return (
    <>
      {/* Chatbot Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={handleOpen}
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-[calc(100vw-2rem)]">
          <Card className="shadow-2xl border-0 bg-card/95 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
                    <Image
                      src="/images/navipadhai-logo.jpg"
                      alt="NaviPadhai Logo"
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{currentData.name}</CardTitle>
                    <div className="text-xs text-muted-foreground">
                      {language === "en" ? "AI Assistant" : language === "hi" ? "AI सहायक" : "AI ਸਹਾਇਕ"}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="h-8 w-8 p-0">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="max-h-96 overflow-y-auto">
              <div className="space-y-3">
                {messages.map((message, index) => (
                  <div key={index} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] p-3 rounded-lg text-sm ${
                        message.type === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}

                {/* Always show questions after messages */}
                {messages.length > 0 && showQuestions()}

                {/* Show questions initially if no messages */}
                {messages.length === 0 && showQuestions()}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
