"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Menu,
  Brain,
  Zap,
  Globe,
  BarChart3,
  MessageSquare,
  Shield,
  Users,
  Sparkles,
  ArrowRight,
  Play,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  X,
} from "lucide-react"

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isChatMode, setIsChatMode] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({})
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState<{ [key: string]: number }>({})
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)
  const [currentVideo, setCurrentVideo] = useState("")
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState({ src: "", title: "", description: "" })
  const observerRef = useRef<IntersectionObserver | null>(null)
  const heroImageRef = useRef<HTMLDivElement>(null)
  const chatButtonRef = useRef<HTMLButtonElement>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)
  const [chatMessages, setChatMessages] = useState([
    { type: "ai", content: "Welcome to Emosight ECA. How can I assist you today?" },
    { type: "user", content: "Tell me about your capabilities" },
    {
      type: "ai",
      content:
        "I can help you with intelligent automation, deep personalization, and omnichannel engagement. What would you like to explore?",
    },
  ])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const scrollToSection = (sectionId: string) => {
    if (isChatMode) {
      setIsChatMode(false)
      document.documentElement.classList.remove("chat-open")
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        element?.scrollIntoView({ behavior: "smooth", block: "start" })
        setActiveSection(sectionId)
      }, 500)
    } else {
      const element = document.getElementById(sectionId)
      element?.scrollIntoView({ behavior: "smooth", block: "start" })
      setActiveSection(sectionId)
    }
  }

  const toggleChat = () => {
    if (isChatMode) {
      // Close chat
      setIsChatMode(false)
      document.documentElement.classList.remove("chat-open")
      // Return focus to chat button
      setTimeout(() => {
        chatButtonRef.current?.focus()
      }, 300)
    } else {
      // Open chat
      setIsChatMode(true)
      document.documentElement.classList.add("chat-open")
      // Move focus to chat container
      setTimeout(() => {
        chatContainerRef.current?.focus()
      }, 300)
    }
  }

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isChatMode) {
        toggleChat()
      }
    }

    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [isChatMode])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "pillars", "features", "usecases", "metrics", "why", "faq"]
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }

      if (heroImageRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const scrolled = window.pageYOffset
        const parallax = scrolled * 0.05
        heroImageRef.current.style.transform = `translateY(${Math.min(parallax, 16)}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible[entry.target.id]) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.1, rootMargin: "50px" },
    )

    const elements = document.querySelectorAll("[data-animate]")
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [isVisible])

  const nextSlide = (sectionId: string, maxIndex: number) => {
    setCurrentCarouselIndex((prev) => ({
      ...prev,
      [sectionId]: (prev[sectionId] || 0) >= maxIndex ? 0 : (prev[sectionId] || 0) + 1,
    }))
  }

  const prevSlide = (sectionId: string, maxIndex: number) => {
    setCurrentCarouselIndex((prev) => ({
      ...prev,
      [sectionId]: (prev[sectionId] || 0) <= 0 ? maxIndex : (prev[sectionId] || 0) - 1,
    }))
  }

  const openVideoModal = (videoSrc: string) => {
    setCurrentVideo(videoSrc)
    setIsVideoModalOpen(true)
  }

  const closeVideoModal = () => {
    setIsVideoModalOpen(false)
    setCurrentVideo("")
  }

  const openImageModal = (src: string, title: string, description: string) => {
    setCurrentImage({ src, title, description })
    setIsImageModalOpen(true)
  }

  const closeImageModal = () => {
    setIsImageModalOpen(false)
    setCurrentImage({ src: "", title: "", description: "" })
  }

  const SectionBadge = ({ text }: { text: string }) => (
    <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#d83482]/20 to-[#c332e1]/20 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-white/80 mb-6">
      {text}
    </div>
  )

  const navItems = [
    { id: "home", label: "Home" },
    { id: "pillars", label: "Core Pillars" },
    { id: "features", label: "Features" },
    { id: "usecases", label: "Use Cases" },
    { id: "metrics", label: "Metrics" },
    { id: "why", label: "Why Choose" },
    { id: "faq", label: "FAQ" },
  ]

  return (
    <div className="min-h-screen bg-[#141414] text-white overflow-x-hidden font-sans">
      <style jsx global>{`
        .chat-open {
          overflow: hidden !important;
        }
        .chat-open body {
          overflow: hidden !important;
        }
      `}</style>

      <div
        className={`fixed inset-0 transition-all duration-1000 ${isChatMode ? "opacity-80 scale-110" : "opacity-40"}`}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#d83482] via-[#c332e1] to-[#4b0082] rounded-full blur-3xl animate-pulse opacity-60"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-[#4b0082] via-[#c332e1] to-[#d83482] rounded-full blur-3xl animate-pulse delay-1000 opacity-60"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-[#c332e1] via-[#d83482] to-[#4b0082] rounded-full blur-3xl animate-pulse delay-500 opacity-60"></div>
        {isChatMode && (
          <>
            <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-[#d83482] to-[#c332e1] rounded-full blur-2xl animate-pulse delay-200 opacity-70"></div>
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-gradient-to-tr from-[#4b0082] to-[#c332e1] rounded-full blur-2xl animate-pulse delay-700 opacity-70"></div>
          </>
        )}
      </div>

      <div
        className="fixed w-96 h-96 bg-gradient-to-r from-[#d83482]/8 via-[#c332e1]/8 to-[#4b0082]/8 rounded-full blur-3xl pointer-events-none transition-all duration-500 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      ></div>

      <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-6">
        <div className="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl shadow-black/20">
          <div className="flex items-center justify-between">
            {/* Left: Emosight Logo */}
            <div className="flex items-center">
              <img src="/images/emosight-logo.png" alt="Emosight Logo" className="h-12 w-auto" />
            </div>

            {/* Center: Navigation Links - Desktop */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-all duration-300 hover:text-white relative focus:outline-none focus:ring-2 focus:ring-[#d83482]/50 rounded-lg px-2 py-1 ${
                    activeSection === item.id ? "text-white" : "text-white/70"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d83482] to-[#c332e1] rounded-full"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-white/70 hover:text-white">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="top" className="bg-black/90 backdrop-blur-xl border-white/10">
                  <div className="flex flex-col gap-4 mt-8">
                    {navItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className="text-left text-lg font-medium text-white/70 hover:text-white transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Right: Book a Demo Button */}
            <div className="flex items-center gap-4">
              <Button className="bg-gradient-to-r from-[#d83482] to-[#c332e1] hover:from-[#d83482]/80 hover:to-[#c332e1]/80 border-0 rounded-full px-6 py-2 font-semibold shadow-lg shadow-[#d83482]/25 hover:shadow-[#d83482]/40 transition-all duration-300 hover:scale-105 group">
                <span className="group-hover:translate-x-1 transition-transform duration-300">Book a Demo</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <Button
        ref={chatButtonRef}
        onClick={toggleChat}
        className="fixed left-1/2 transform -translate-x-1/2 bg-black/20 backdrop-blur-xl border border-white/10 hover:border-[#d83482]/50 text-white hover:bg-white/10 rounded-full px-6 py-3 font-medium shadow-lg shadow-black/20 hover:shadow-[#d83482]/25 transition-all duration-300 hover:scale-105 group z-40 animate-glowBorder mb-6"
        style={{
          bottom: "env(safe-area-inset-bottom, 24px)",
        }}
      >
        {isChatMode ? (
          <>
            <ArrowLeft className="mr-2 h-5 w-5" />
            <span className="group-hover:translate-x-1 transition-transform duration-300">Back to ECA</span>
          </>
        ) : (
          <>
            <MessageSquare className="mr-2 h-5 w-5" />
            <span className="group-hover:translate-x-1 transition-transform duration-300">Chat with Emosight</span>
          </>
        )}
      </Button>

      {isChatMode && (
        <div
          ref={chatContainerRef}
          className="fixed inset-0 z-30 flex flex-col animate-fadeIn"
          style={{
            paddingTop: "120px", // Account for header height
            paddingBottom: "80px", // Account for button height
            height: "100dvh",
          }}
          tabIndex={-1}
        >
          <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-8 overflow-hidden">
            <div className="flex-1 bg-black/20 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/20 flex flex-col min-h-0">
              <div className="flex-1 overflow-y-auto mb-6 space-y-4 pr-2">
                {chatMessages.map((message, index) => (
                  <div key={index} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                        message.type === "user"
                          ? "bg-gradient-to-r from-[#d83482] to-[#c332e1] text-white"
                          : "bg-white/10 backdrop-blur-sm text-white border border-white/20"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#d83482]/50"
                />
                <Button className="bg-gradient-to-r from-[#d83482] to-[#c332e1] hover:from-[#d83482]/80 hover:to-[#c332e1]/80 border-0 rounded-full px-6 py-3 font-semibold shadow-lg shadow-[#d83482]/25 hover:shadow-[#d83482]/40 transition-all duration-300">
                  Send
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isImageModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="relative max-w-4xl max-h-[90vh] mx-4">
            <Button
              onClick={closeImageModal}
              className="absolute -top-12 right-0 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 z-10"
            >
              <X className="w-5 h-5 text-white" />
            </Button>
            <div className="bg-gradient-to-br from-[#c332e1]/20 via-[#d83482]/20 to-[#1e253f]/20 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
              <div className="mb-4">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent mb-2">
                  {currentImage.title}
                </h3>
                <p className="text-white/70">{currentImage.description}</p>
              </div>
              <img
                src={currentImage.src || "/placeholder.svg"}
                alt={currentImage.title}
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      )}

      <div
        className={`transition-all duration-400 ease-out ${isChatMode ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      >
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center px-8 overflow-hidden pt-32"
        >
          <div className="absolute inset-0 opacity-20">
            <div
              className="absolute inset-0 animate-gridPulse"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(216, 52, 130, 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(216, 52, 130, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: "50px 50px",
              }}
            ></div>
            <div
              className="absolute inset-0 animate-gridMove"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(97, 183, 229, 0.2) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(97, 183, 229, 0.2) 1px, transparent 1px)
                `,
                backgroundSize: "100px 100px",
              }}
            ></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto relative z-10">
            {/* Left: Hero Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-[#c332e1] via-[#d83482] to-[#4b0082] bg-clip-text text-transparent leading-tight text-balance animate-fadeInUp font-spectral italic">
                Emojot Conversational Agent
              </h1>
              <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-2xl leading-relaxed text-pretty animate-fadeInUp animation-delay-200 font-spectral italic">
                AI That Understands. Acts. Learns. Transform every customer conversation into a growth opportunity with
                intelligent automation, deep personalization, and omnichannel engagement that delivers measurable
                results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fadeInUp animation-delay-400"></div>
            </div>

            {/* Right: Hero Image with repositioned button */}
            <div className="flex justify-center lg:justify-end relative">
              <div
                ref={heroImageRef}
                className="relative w-full max-w-lg animate-heroImageEntrance hover:animate-heroImageHover transition-all duration-500 will-change-transform"
                style={{
                  animationFillMode: "both",
                }}
              >
                <div className="absolute -top-8 -left-8 w-16 h-16 opacity-60">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-32-brkrrGHm742egMogndrrZrEXyiauej.webp"
                    alt="Decorative stars"
                    className="w-full h-full animate-pulse"
                  />
                </div>

                <div className="relative bg-gradient-to-br from-[#c332e1]/20 via-[#d83482]/20 to-[#1e253f]/20 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/20 hover:shadow-[#d83482]/30 transition-all duration-500">
                  <img
                    src="/unified-chatbot-contacts.webp"
                    alt="Unified Chatbot Interface"
                    className="w-full h-auto rounded-2xl shadow-lg"
                    loading="lazy"
                  />
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-[#d83482] to-[#c332e1] rounded-full animate-pulse shadow-lg shadow-[#d83482]/50"></div>
                  <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-[#c332e1] to-[#1e253f] rounded-full animate-pulse delay-500 shadow-lg shadow-[#c332e1]/50"></div>
                </div>

                <div className="absolute -bottom-4 -right-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#d83482] to-[#c332e1] hover:from-[#d83482]/80 hover:to-[#c332e1]/80 border-0 rounded-full px-6 py-3 font-semibold shadow-lg shadow-[#d83482]/25 hover:shadow-[#d83482]/40 transition-all duration-300 hover:scale-105 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-300">Book a Demo</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pillars" className="py-32 px-8" data-animate>
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <SectionBadge text="Foundation" />
            </div>
            <h2
              className={`text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent text-balance transition-all duration-1000 leading-tight pb-2 ${isVisible["pillars"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
            >
              Core Pillars
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div
                className={`transition-all duration-1000 ${isVisible["pillars"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
              >
                <div className="relative bg-gradient-to-br from-[#c332e1]/20 via-[#d83482]/20 to-[#1e253f]/20 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/20">
                  <div
                    className="relative overflow-hidden rounded-2xl cursor-pointer"
                    onClick={() =>
                      openImageModal(
                        "/emosight-inbox-interface.webp",
                        "Emosight Inbox Interface",
                        "Unified conversation management across all channels with intelligent routing and context preservation.",
                      )
                    }
                  >
                    <img
                      src="/emosight-inbox-interface.webp"
                      alt="Emosight Inbox Interface"
                      className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                  <div className="absolute top-12 right-12">
                    <Button
                      onClick={() => openVideoModal("/placeholder-video.mp4")}
                      className="bg-black/50 backdrop-blur-sm border border-white/20 rounded-full p-3 hover:bg-black/70 transition-all duration-300 hover:scale-110"
                    >
                      <Play className="w-6 h-6 text-white" />
                    </Button>
                  </div>
                </div>
              </div>

              <div
                className={`transition-all duration-1000 delay-200 ${isVisible["pillars"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
              >
                <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent font-spectral italic">
                  Four Pillars of Excellence
                </h3>
                <p className="text-white/70 text-lg mb-8 leading-relaxed font-spectral italic">
                  Our ECA platform is built on four fundamental pillars that ensure exceptional performance and user
                  experience across all touchpoints. Each pillar represents years of AI research and development,
                  designed to deliver enterprise-grade conversational intelligence that scales with your business needs
                  and adapts to your unique requirements.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Intelligent Automation",
                  icon: Brain,
                  desc: "Advanced NLU with human-like precision in every interaction. Our AI understands context, intent, and nuance to deliver responses that feel natural and helpful, reducing the need for human intervention while maintaining quality.",
                },
                {
                  title: "Deep Personalization",
                  icon: Sparkles,
                  desc: "Context-aware responses powered by dynamic data integration. Every conversation is tailored using customer history, preferences, and real-time behavioral insights to create meaningful, relevant experiences that drive engagement.",
                },
                {
                  title: "Omnichannel Engagement",
                  icon: Globe,
                  desc: "Unified conversations across all channels with seamless handoffs. Whether customers start on social media, web chat, or messaging apps, their context and conversation history follow them everywhere.",
                },
                {
                  title: "Actionable Insights",
                  icon: BarChart3,
                  desc: "Comprehensive analytics with automated workflows that drive measurable results. Transform conversation data into strategic insights that improve customer satisfaction, identify opportunities, and optimize business processes.",
                },
              ].map((pillar, index) => (
                <Card
                  key={index}
                  className={`bg-[#337abb]/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-[#d83482]/50 hover:bg-[#337abb]/20 transition-all duration-500 group hover:scale-105 hover:-translate-y-2 shadow-xl shadow-black/20 hover:shadow-[#d83482]/20 ${isVisible["pillars"] ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-8"}`}
                  style={{ animationDelay: `${(index + 2) * 150}ms` }}
                >
                  <pillar.icon className="w-10 h-10 text-white/80 mb-6 group-hover:text-white transition-colors stroke-1" />
                  <h3 className="text-xl font-semibold mb-4 text-white text-balance">{pillar.title}</h3>
                  <p className="text-white/60 text-pretty leading-relaxed">{pillar.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="py-32 px-8" data-animate>
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <SectionBadge text="Capabilities" />
            </div>
            <h2
              className={`text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent text-balance transition-all duration-1000 leading-tight pb-2 ${isVisible["features"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
            >
              Features & Capabilities
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div
                className={`transition-all duration-1000 ${isVisible["features"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
              >
                <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent font-spectral italic">
                  Advanced AI Capabilities
                </h3>
                <p className="text-white/70 text-lg mb-8 leading-relaxed font-spectral italic">
                  Experience the power of next-generation conversational AI with features designed for enterprise-scale
                  deployment and maximum user satisfaction. Our comprehensive suite of AI capabilities includes advanced
                  natural language understanding, contextual awareness, sentiment analysis, and seamless integration
                  with your existing business systems to deliver exceptional customer experiences at scale.
                </p>
              </div>

              <div
                className={`transition-all duration-1000 delay-200 ${isVisible["features"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
              >
                <div className="relative bg-black/20 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/20">
                  <div className="relative">
                    <div className="flex gap-4 overflow-hidden">
                      {[
                        {
                          src: "/unified-chatbot-contacts.webp",
                          title: "Contact Management",
                          desc: "Comprehensive customer contact organization and tracking system.",
                        },
                        {
                          src: "/emojot-dashboard-analytics.webp",
                          title: "Analytics Dashboard",
                          desc: "Real-time insights and performance metrics for data-driven decisions.",
                        },
                        {
                          src: "/emosight-inbox-interface.webp",
                          title: "Unified Inbox",
                          desc: "Centralized communication hub for all customer interactions.",
                        },
                      ].map((item, index) => (
                        <img
                          key={index}
                          src={item.src || "/placeholder.svg"}
                          alt={item.title}
                          className={`w-full h-48 object-cover rounded-2xl transition-all duration-500 cursor-pointer hover:scale-105 ${
                            (currentCarouselIndex["features"] || 0) === index
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-95 absolute inset-0"
                          }`}
                          loading="lazy"
                          onClick={() => openImageModal(item.src, item.title, item.desc)}
                        />
                      ))}
                    </div>
                    <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
                      <Button
                        onClick={() => prevSlide("features", 2)}
                        className="bg-black/50 backdrop-blur-sm border border-white/20 rounded-full p-2 hover:bg-black/70 transition-all duration-300"
                      >
                        <ChevronLeft className="w-4 h-4 text-white" />
                      </Button>
                    </div>
                    <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
                      <Button
                        onClick={() => nextSlide("features", 2)}
                        className="bg-black/50 backdrop-blur-sm border border-white/20 rounded-full p-2 hover:bg-black/70 transition-all duration-300"
                      >
                        <ChevronRight className="w-4 h-4 text-white" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex justify-center mt-4 gap-2">
                    {[0, 1, 2].map((index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentCarouselIndex((prev) => ({ ...prev, features: index }))}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          (currentCarouselIndex["features"] || 0) === index ? "bg-[#d83482]" : "bg-white/30"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "NLU/NLP",
                  icon: Brain,
                  desc: "Advanced natural language understanding with intent recognition, entity extraction, and sentiment analysis. Robust to slang, typos, and colloquialisms while maintaining high accuracy across diverse conversation patterns and user inputs.",
                },
                {
                  title: "Contextual Awareness",
                  icon: MessageSquare,
                  desc: "Multi-turn conversation memory that maintains context across extended interactions. Understands references, follows conversation threads, and provides coherent responses that build naturally on previous exchanges.",
                },
                {
                  title: "Sentiment Analysis",
                  icon: Sparkles,
                  desc: "Real-time emotion detection with empathetic response generation. Automatically escalates frustrated customers to human agents while celebrating positive interactions and adapting tone to match customer mood.",
                },
                {
                  title: "Multilingual",
                  icon: Globe,
                  desc: "Native support for 50+ languages with cultural context awareness. Serve global audiences in their preferred language, ensuring consistent quality and understanding of regional nuances and expressions.",
                },
                {
                  title: "Data Integration",
                  icon: BarChart3,
                  desc: "Seamless connectivity with CRMs, booking systems, inventory management, and custom APIs. Access real-time data to provide dynamic, personalized responses based on customer history and current business state.",
                },
                {
                  title: "Personalized Responses",
                  icon: Users,
                  desc: "Context-driven personalization using customer history, preferences, and behavioral patterns. Every interaction is tailored to the individual while maintaining brand voice and compliance requirements.",
                },
                {
                  title: "Unified Inbox",
                  icon: MessageSquare,
                  desc: "Centralized management across Instagram, WhatsApp, Messenger, web chat, and email. Single dashboard for all customer interactions with unified conversation history and seamless agent handoffs.",
                },
                {
                  title: "FAQ Automation",
                  icon: Zap,
                  desc: "24/7 instant answers to common questions with dynamic content updates. Self-learning system that improves responses based on customer feedback and identifies knowledge gaps for continuous improvement.",
                },
                {
                  title: "Integrated Ticketing",
                  icon: Shield,
                  desc: "Automated ticket creation with intelligent routing and priority assignment. Complete workflow management with status tracking, escalation rules, and performance analytics for optimal resolution times.",
                },
              ].map((feature, index) => (
                <Card
                  key={index}
                  className={`bg-[#337abb]/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-[#d83482]/50 hover:bg-[#337abb]/20 transition-all duration-500 group hover:scale-105 hover:-translate-y-2 shadow-xl shadow-black/20 hover:shadow-[#d83482]/20 ${isVisible["features"] ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-8"}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <feature.icon className="w-10 h-10 text-white/80 mb-6 group-hover:text-white transition-colors stroke-1" />
                  <h3 className="text-xl font-semibold mb-4 text-white text-balance">{feature.title}</h3>
                  <p className="text-white/60 text-pretty leading-relaxed">{feature.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="metrics" className="py-20 px-8" data-animate>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <SectionBadge text="Performance" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { metric: "97%", label: "Task Success in Tool Chains" },
                { metric: "88%", label: "Accuracy Over Time" },
                { metric: "3×", label: "Faster Context Acquisition" },
              ].map((item, index) => (
                <Card
                  key={index}
                  className={`bg-black/20 backdrop-blur-xl border border-[#1e253f]/30 rounded-2xl p-8 text-center hover:border-[#d83482]/50 transition-all duration-500 group hover:scale-105 hover:-translate-y-2 shadow-xl shadow-black/20 hover:shadow-[#d83482]/20 ${isVisible["metrics"] ? "animate-scaleIn opacity-100" : "opacity-0 scale-95"}`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="text-5xl font-bold bg-gradient-to-r from-[#d83482] to-[#c332e1] bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.metric}
                  </div>
                  <div className="text-white/70 text-lg">{item.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="usecases" className="py-20 px-8" data-animate>
          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              <SectionBadge text="Applications" />
            </div>
            <h2
              className={`text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent text-balance transition-all duration-1000 leading-tight pb-2 ${isVisible["usecases"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
            >
              Use Cases
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "CX Assistant", icon: Users, desc: "Enhance customer experience with intelligent support" },
                { title: "Smart Inbox", icon: MessageSquare, desc: "Unified communication across all channels" },
                { title: "Commerce Agent", icon: Sparkles, desc: "Drive sales with personalized recommendations" },
                { title: "R&D Helper", icon: Brain, desc: "Accelerate research with AI-powered insights" },
                { title: "Automated Support", icon: Zap, desc: "24/7 instant resolution for common issues" },
                {
                  title: "Data Entry Automation",
                  icon: BarChart3,
                  desc: "Streamline workflows with intelligent automation",
                },
              ].map((useCase, index) => (
                <Card
                  key={index}
                  className={`bg-[#337abb]/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#d83482]/50 hover:bg-[#337abb]/20 transition-all duration-500 group hover:scale-105 hover:-translate-y-2 shadow-xl shadow-black/20 hover:shadow-[#d83482]/20 ${isVisible["usecases"] ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-8"}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <useCase.icon className="w-8 h-8 text-white/80 mb-4 group-hover:text-white transition-colors stroke-1" />
                  <h3 className="text-xl font-semibold mb-2 text-white text-balance">{useCase.title}</h3>
                  <p className="text-white/60 text-pretty">{useCase.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="py-20 px-8" data-animate>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <SectionBadge text="Advantages" />
            </div>
            <div className="text-center mb-16">
              <Card
                className={`bg-gradient-to-r from-[#1e253f]/20 via-[#337abb]/20 to-[#d83482]/20 backdrop-blur-xl border border-white/10 rounded-3xl p-12 shadow-2xl shadow-black/20 transition-all duration-1000 ${isVisible["why"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent text-balance">
                  More than a chatbot—a strategic asset for relationships and outcomes
                </h2>
              </Card>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Advanced AI", icon: Brain, desc: "Cutting-edge NLU and contextual understanding" },
                { title: "Deep Personalization", icon: Sparkles, desc: "Tailored experiences for every interaction" },
                { title: "Integrated Workflows", icon: Zap, desc: "Seamless integration with your existing systems" },
              ].map((highlight, index) => (
                <Card
                  key={index}
                  className={`bg-[#337abb]/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#d83482]/50 hover:bg-[#337abb]/20 transition-all duration-500 group hover:scale-105 hover:-translate-y-2 shadow-xl shadow-black/20 hover:shadow-[#d83482]/20 ${isVisible["why"] ? "animate-slideInUp opacity-100" : "opacity-0 translate-y-8"}`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <highlight.icon className="w-8 h-8 text-white/80 mb-4 group-hover:text-white transition-colors stroke-1" />
                  <h3 className="text-xl font-semibold mb-2 text-white text-balance">{highlight.title}</h3>
                  <p className="text-white/60 text-pretty">{highlight.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="py-32 px-8" data-animate>
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <SectionBadge text="Support" />
            </div>
            <h2
              className={`text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent text-balance transition-all duration-1000 leading-tight pb-2 ${isVisible["faq"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
            >
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left: Three Images Stacked */}
              <div
                className={`transition-all duration-1000 ${isVisible["faq"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
              >
                <div className="space-y-8">
                  {[
                    {
                      src: "/emosight-inbox-interface.webp",
                      title: "Unified Inbox",
                      desc: "Manage all conversations from one centralized dashboard with intelligent routing and context preservation across all channels.",
                    },
                    {
                      src: "/emojot-dashboard-analytics.webp",
                      title: "Analytics Dashboard",
                      desc: "Comprehensive insights and metrics with real-time performance tracking, conversation analytics, and business intelligence.",
                    },
                    {
                      src: "/unified-chatbot-contacts.webp",
                      title: "Contact Management",
                      desc: "Organize and track customer interactions with detailed contact profiles, conversation history, and engagement analytics.",
                    },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-[#c332e1]/20 via-[#d83482]/20 to-[#1e253f]/20 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/20"
                    >
                      <img
                        src={item.src || "/placeholder.svg"}
                        alt={item.title}
                        className="w-full h-48 object-cover rounded-2xl mb-4 cursor-pointer hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        onClick={() => openImageModal(item.src, item.title, item.desc)}
                      />
                      <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent">
                        {item.title}
                      </h3>
                      <p className="text-white/70">{item.desc.split(".")[0]}.</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: FAQ Accordion */}
              <div
                className={`transition-all duration-1000 delay-200 ${isVisible["faq"] ? "animate-fadeInUp opacity-100" : "opacity-0 translate-y-8"}`}
              >
                <Accordion type="single" collapsible className="space-y-6">
                  {[
                    {
                      q: "What is ECA and how does it work?",
                      a: "ECA (Emosight Conversational Agent) is an AI-powered platform that provides 24/7 intelligent customer support through advanced natural language understanding, contextual awareness, and automated workflows.",
                    },
                    {
                      q: "Which channels are supported?",
                      a: "ECA supports omnichannel engagement across Instagram, WhatsApp, Messenger, web chat, and other major communication platforms through our unified inbox.",
                    },
                    {
                      q: "How does ECA understand intent and context?",
                      a: "ECA uses advanced NLU technology with multi-turn memory to understand user intent, maintain conversation context, and provide coherent, relevant responses throughout the interaction.",
                    },
                    {
                      q: "Does ECA handle multiple languages?",
                      a: "Yes, ECA is multilingual and can serve global audiences in their preferred language, ensuring consistent quality across all supported languages.",
                    },
                    {
                      q: "Can it integrate with our systems?",
                      a: "Absolutely. ECA integrates seamlessly with CRMs, booking systems, inventory management, and other business tools to provide dynamic, data-driven responses.",
                    },
                    {
                      q: "Can it automate FAQs and ticketing?",
                      a: "Yes, ECA provides 24/7 FAQ automation and includes integrated ticketing with auto-assignment, intelligent routing, and status workflow management.",
                    },
                    {
                      q: "What analytics are available?",
                      a: "ECA provides comprehensive analytics including conversation insights, performance metrics, sentiment trends, and customizable dashboards for data-driven decision making.",
                    },
                    {
                      q: "What benefits can we expect?",
                      a: "Expect improved customer satisfaction, increased efficiency, enhanced lead generation, reduced costs, actionable insights, consistent service quality, and seamless scalability.",
                    },
                  ].map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="bg-[#337abb]/10 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-2 hover:border-[#d83482]/50 transition-all duration-300"
                    >
                      <AccordionTrigger className="text-white hover:text-[#61b7e5] transition-colors text-left py-6 text-lg font-medium">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-white/70 pb-6 text-base leading-relaxed">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-r from-[#1e253f]/20 via-[#337abb]/20 to-[#d83482]/20 rounded-3xl p-12 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/20 animate-fadeInUp">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent text-balance">
                Ready to Transform Your Customer Experience?
              </h2>
              <p className="text-xl text-white/70 mb-8 text-pretty font-spectral italic">
                Join thousands of businesses already using Emojot ECA to deliver exceptional customer experiences.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#d83482] to-[#c332e1] hover:from-[#d83482]/80 hover:to-[#c332e1]/80 border-0 rounded-full px-12 py-4 text-xl font-semibold shadow-lg shadow-[#d83482]/25 hover:shadow-[#d83482]/40 transition-all duration-300 hover:scale-105 group focus:ring-2 focus:ring-[#d83482]/50"
              >
                <span className="group-hover:translate-x-1 transition-transform duration-300">Book a Demo</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        </section>

        <footer className="border-t border-gradient-to-r from-[#d83482]/30 via-[#61b7e5]/30 to-[#c332e1]/30 bg-black/20 backdrop-blur-xl relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d83482] to-transparent"></div>
          <div className="max-w-6xl mx-auto px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              {/* Left: Emosight Logo + Vertical Ruler + Emojot Logo */}
              <div className="flex flex-col items-center md:items-start">
                <div className="flex items-center gap-4 mb-4">
                  <img src="/images/emosight-logo.png" alt="Emosight Logo" className="h-12 w-auto" />
                  <div className="w-px h-12 bg-gradient-to-b from-[#d83482] to-[#c332e1]"></div>
                  <img src="/images/emojot-logo.png" alt="Emojot Logo" className="h-12 w-auto" />
                </div>
                <p className="text-white/60 text-center md:text-left text-pretty font-spectral italic font-semibold">
                  AI That Understands. Acts. Learns.
                </p>
              </div>

              {/* Center: Empty for spacing */}
              <div></div>

              {/* Right: Copyright */}
              <div className="flex flex-col items-center md:items-end text-center md:text-right">
                <p className="text-white/60 text-sm">© 2025 Emojot</p>
                <p className="text-white/60 text-sm">All rights reserved</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
