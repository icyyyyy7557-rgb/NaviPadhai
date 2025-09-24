"use client"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { Navbar } from "@/components/navbar"
import Image from "next/image"

export default function FuturePlansPage() {
  const [showContent, setShowContent] = useState(false)
  const { t } = useLanguage()

  const handleTabletClick = () => {
    setShowContent(true)
  }

  const handleHomeButtonClick = () => {
    setShowContent(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/5">
      <Navbar />

      <div className="pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">{t("futurePlans")}</h1>
          </div>

          <div className="flex justify-center items-center min-h-[700px] perspective-1200">
            <div className="relative tablet-3d">
              {/* Tablet Frame - Much larger and more rectangular */}
              <div className="w-[600px] h-[400px] md:w-[800px] md:h-[500px] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 rounded-3xl shadow-2xl transform transition-all duration-1000 hover:scale-105 tablet-frame">
                {/* Realistic tablet bezels and details */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-inner">
                  {/* Screen bezel */}
                  <div className="absolute inset-6 bg-black rounded-2xl shadow-inner">
                    {/* Actual screen */}
                    <div className="absolute inset-2 bg-gradient-to-br from-blue-50 to-orange-50 rounded-xl overflow-hidden screen-glow">
                      {!showContent ? (
                        // Initial Content - Logo and Title
                        <div
                          className={`absolute inset-0 flex flex-col items-center justify-center cursor-pointer transition-all duration-1000 ${
                            showContent ? "opacity-0 scale-95" : "opacity-100 scale-100"
                          }`}
                          onClick={handleTabletClick}
                        >
                          <div className="w-32 h-32 md:w-40 md:h-40 mb-8 bg-white rounded-full flex items-center justify-center p-3 shadow-2xl hover:scale-110 transition-transform duration-300 logo-glow">
                            <Image
                              src="/images/navipadhai-logo.jpg"
                              alt="NaviPadhai Logo"
                              width={160}
                              height={160}
                              className="w-full h-full object-contain rounded-full"
                            />
                          </div>
                          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center px-8 mb-4">
                            {t("empoweringEducation")}
                          </h2>
                          <p className="text-lg md:text-xl text-muted-foreground text-center px-8 animate-pulse">
                            {t("language") === "hi"
                              ? "हमारे दृष्टिकोण का अन्वेषण करने के लिए क्लिक करें"
                              : t("language") === "pa"
                                ? "ਸਾਡੇ ਦ੍ਰਿਸ਼ਟੀਕੋਣ ਦੀ ਖੋਜ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ"
                                : "Click to explore our vision"}
                          </p>
                        </div>
                      ) : (
                        // Future Plans Content - Larger text and better layout
                        <div
                          className={`absolute inset-0 p-8 md:p-12 transition-all duration-1000 ${
                            showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                          }`}
                        >
                          <div className="h-full overflow-y-auto">
                            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-8 text-center">
                              {t("futureProspectsTitle")}
                            </h3>

                            <div className="space-y-6 text-lg md:text-xl text-foreground leading-relaxed">
                              <p className="text-justify font-medium">{t("futureDescription")}</p>

                              {/* Visual Elements - Larger and more prominent */}
                              <div className="grid grid-cols-2 gap-6 mt-8">
                                <div className="bg-primary/15 rounded-xl p-6 text-center hover:bg-primary/20 transition-colors duration-300">
                                  <div className="text-4xl mb-3">🏛️</div>
                                  <div className="text-base md:text-lg font-bold text-primary">
                                    {t("language") === "hi"
                                      ? "सरकारी साझेदारी"
                                      : t("language") === "pa"
                                        ? "ਸਰਕਾਰੀ ਸਾਝੇਦਾਰੀ"
                                        : "Government Partnership"}
                                  </div>
                                </div>
                                <div className="bg-primary/15 rounded-xl p-6 text-center hover:bg-primary/20 transition-colors duration-300">
                                  <div className="text-4xl mb-3">📱</div>
                                  <div className="text-base md:text-lg font-bold text-primary">
                                    {t("language") === "hi"
                                      ? "टैबलेट एकीकरण"
                                      : t("language") === "pa"
                                        ? "ਟੈਬਲੇਟ ਏਕੀਕਰਣ"
                                        : "Tablet Integration"}
                                  </div>
                                </div>
                                <div className="bg-primary/15 rounded-xl p-6 text-center hover:bg-primary/20 transition-colors duration-300">
                                  <div className="text-4xl mb-3">🎓</div>
                                  <div className="text-base md:text-lg font-bold text-primary">
                                    {t("language") === "hi"
                                      ? "हर छात्र"
                                      : t("language") === "pa"
                                        ? "ਹਰ ਵਿਦਿਆਰਥੀ"
                                        : "Every Student"}
                                  </div>
                                </div>
                                <div className="bg-primary/15 rounded-xl p-6 text-center hover:bg-primary/20 transition-colors duration-300">
                                  <div className="text-4xl mb-3">🚀</div>
                                  <div className="text-base md:text-lg font-bold text-primary">
                                    {t("language") === "hi"
                                      ? "नया सीखना"
                                      : t("language") === "pa"
                                        ? "ਨਵਾਂ ਸਿੱਖਣਾ"
                                        : "New Learning"}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Realistic tablet details */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-600 rounded-full"></div>
                <button
                  onClick={handleHomeButtonClick}
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gray-700 rounded-full border-2 border-gray-600 home-button hover:bg-gray-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  aria-label="Home Button"
                ></button>

                {/* Side buttons */}
                <div className="absolute top-20 -right-1 w-2 h-12 bg-gray-600 rounded-r-lg"></div>
                <div className="absolute top-36 -right-1 w-2 h-8 bg-gray-600 rounded-r-lg"></div>
                <div className="absolute top-48 -right-1 w-2 h-8 bg-gray-600 rounded-r-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .perspective-1200 {
          perspective: 1200px;
        }
        .tablet-3d {
          transform-style: preserve-3d;
        }
        .tablet-frame {
          transform: rotateX(5deg) rotateY(0deg);
          box-shadow: 
            0 25px 50px -12px rgba(0, 0, 0, 0.4),
            0 0 0 1px rgba(255, 255, 255, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        }
        .tablet-frame:hover {
          transform: rotateX(2deg) rotateY(0deg) scale(1.05);
        }
        .screen-glow {
          box-shadow: 
            inset 0 0 20px rgba(59, 130, 246, 0.1),
            0 0 30px rgba(59, 130, 246, 0.2);
        }
        .logo-glow {
          box-shadow: 
            0 10px 25px rgba(0, 0, 0, 0.2),
            0 0 20px rgba(251, 146, 60, 0.3);
        }
        .home-button {
          box-shadow: 
            inset 0 2px 4px rgba(0, 0, 0, 0.3),
            0 1px 2px rgba(255, 255, 255, 0.1);
        }
        .home-button:hover {
          box-shadow: 
            inset 0 1px 2px rgba(0, 0, 0, 0.4),
            0 2px 4px rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  )
}
