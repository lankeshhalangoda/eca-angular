import { Component, type OnInit, type OnDestroy, ViewChild, type ElementRef, HostListener } from "@angular/core"
import { CommonModule } from "@angular/common"
import { HeaderComponent } from "./components/header/header.component"
import { HeroComponent } from "./components/hero/hero.component"
import { PillarsComponent } from "./components/pillars/pillars.component"
import { FeaturesComponent } from "./components/features/features.component"
import { MetricsComponent } from "./components/metrics/metrics.component"
import { UseCasesComponent } from "./components/use-cases/use-cases.component"
import { WhyChooseComponent } from "./components/why-choose/why-choose.component"
import { FaqComponent } from "./components/faq/faq.component"
import { FooterComponent } from "./components/footer/footer.component"
import { ChatComponent } from "./components/chat/chat.component"
import { ModalComponent } from "./components/modal/modal.component"

@Component({
  selector: "app-root",
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    PillarsComponent,
    FeaturesComponent,
    MetricsComponent,
    UseCasesComponent,
    WhyChooseComponent,
    FaqComponent,
    FooterComponent,
    ChatComponent,
    ModalComponent,
  ],
  template: `
    <div class="min-h-screen bg-[#141414] text-white overflow-x-hidden font-sans">
      <!-- Background Effects -->
      <div [class]="'fixed inset-0 transition-all duration-1000 ' + (isChatMode ? 'opacity-80 scale-110' : 'opacity-40')">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#d83482] via-[#c332e1] to-[#4b0082] rounded-full blur-3xl animate-pulse opacity-60"></div>
        <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-[#4b0082] via-[#c332e1] to-[#d83482] rounded-full blur-3xl animate-pulse delay-1000 opacity-60"></div>
        <div class="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-[#c332e1] via-[#d83482] to-[#4b0082] rounded-full blur-3xl animate-pulse delay-500 opacity-60"></div>
        <div *ngIf="isChatMode">
          <div class="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-[#d83482] to-[#c332e1] rounded-full blur-2xl animate-pulse delay-200 opacity-70"></div>
          <div class="absolute bottom-10 left-10 w-40 h-40 bg-gradient-to-tr from-[#4b0082] to-[#c332e1] rounded-full blur-2xl animate-pulse delay-700 opacity-70"></div>
        </div>
      </div>

      <!-- Mouse Follower -->
      <div 
        class="fixed w-96 h-96 bg-gradient-to-r from-[#d83482]/8 via-[#c332e1]/8 to-[#4b0082]/8 rounded-full blur-3xl pointer-events-none transition-all duration-500 ease-out"
        [style.left.px]="mousePosition.x - 192"
        [style.top.px]="mousePosition.y - 192">
      </div>

      <!-- Header -->
      <app-header 
        [activeSection]="activeSection"
        [isChatMode]="isChatMode"
        (sectionClick)="scrollToSection($event)">
      </app-header>

      <!-- Chat Button -->
      <button
        #chatButton
        (click)="toggleChat()"
        class="fixed left-1/2 transform -translate-x-1/2 bg-black/20 backdrop-blur-xl border border-white/10 hover:border-[#d83482]/50 text-white hover:bg-white/10 rounded-full px-6 py-3 font-medium shadow-lg shadow-black/20 hover:shadow-[#d83482]/25 transition-all duration-300 hover:scale-105 group z-40 animate-glowBorder mb-6"
        [style.bottom]="'24px'">
        <ng-container *ngIf="isChatMode; else chatText">
          <svg class="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          <span class="group-hover:translate-x-1 transition-transform duration-300">Back to ECA</span>
        </ng-container>
        <ng-template #chatText>
          <svg class="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
          </svg>
          <span class="group-hover:translate-x-1 transition-transform duration-300">Chat with Emosight</span>
        </ng-template>
      </button>

      <!-- Chat Component -->
      <app-chat 
        *ngIf="isChatMode"
        [messages]="chatMessages"
        (messageAdd)="addChatMessage($event)">
      </app-chat>

      <!-- Main Content -->
      <div [class]="'transition-all duration-400 ease-out ' + (isChatMode ? 'opacity-0 pointer-events-none' : 'opacity-100')">
        <app-hero 
          id="home"
          [isVisible]="isVisible['home']"
          (imageClick)="openImageModal($event)">
        </app-hero>

        <app-pillars 
          id="pillars"
          [isVisible]="isVisible['pillars']"
          (imageClick)="openImageModal($event)"
          (videoClick)="openVideoModal($event)">
        </app-pillars>

        <app-features 
          id="features"
          [isVisible]="isVisible['features']"
          [currentCarouselIndex]="currentCarouselIndex['features'] || 0"
          (imageClick)="openImageModal($event)"
          (carouselNext)="nextSlide('features', 2)"
          (carouselPrev)="prevSlide('features', 2)"
          (carouselDot)="setCarouselIndex('features', $event)">
        </app-features>

        <app-metrics 
          id="metrics"
          [isVisible]="isVisible['metrics']">
        </app-metrics>

        <app-use-cases 
          id="usecases"
          [isVisible]="isVisible['usecases']">
        </app-use-cases>

        <app-why-choose 
          id="why"
          [isVisible]="isVisible['why']">
        </app-why-choose>

        <app-faq 
          id="faq"
          [isVisible]="isVisible['faq']"
          (imageClick)="openImageModal($event)">
        </app-faq>

        <!-- CTA Section -->
        <section class="py-20 px-8">
          <div class="max-w-4xl mx-auto text-center">
            <div class="bg-gradient-to-r from-[#1e253f]/20 via-[#337abb]/20 to-[#d83482]/20 rounded-3xl p-12 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/20 animate-fadeInUp">
              <h2 class="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#c332e1] to-[#d83482] bg-clip-text text-transparent text-balance">
                Ready to Transform Your Customer Experience?
              </h2>
              <p class="text-xl text-white/70 mb-8 text-pretty font-spectral italic">
                Join thousands of businesses already using Emojot ECA to deliver exceptional customer experiences.
              </p>
              <button class="bg-gradient-to-r from-[#d83482] to-[#c332e1] hover:from-[#d83482]/80 hover:to-[#c332e1]/80 border-0 rounded-full px-12 py-4 text-xl font-semibold shadow-lg shadow-[#d83482]/25 hover:shadow-[#d83482]/40 transition-all duration-300 hover:scale-105 group focus:ring-2 focus:ring-[#d83482]/50">
                <span class="group-hover:translate-x-1 transition-transform duration-300">Book a Demo</span>
                <svg class="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </button>
            </div>
          </div>
        </section>

        <app-footer></app-footer>
      </div>

      <!-- Modals -->
      <app-modal 
        *ngIf="isImageModalOpen"
        [type]="'image'"
        [data]="currentImage"
        (close)="closeImageModal()">
      </app-modal>

      <app-modal 
        *ngIf="isVideoModalOpen"
        [type]="'video'"
        [data]="{ src: currentVideo }"
        (close)="closeVideoModal()">
      </app-modal>
    </div>
  `,
  styleUrls: ["./app.component.scss"],
})
export class AppComponent implements OnInit, OnDestroy {
  @ViewChild("chatButton") chatButton!: ElementRef

  // State properties
  mousePosition = { x: 0, y: 0 }
  isChatMode = false
  activeSection = "home"
  isVisible: { [key: string]: boolean } = {}
  currentCarouselIndex: { [key: string]: number } = {}
  isVideoModalOpen = false
  currentVideo = ""
  isImageModalOpen = false
  currentImage = { src: "", title: "", description: "" }

  chatMessages = [
    { type: "ai", content: "Welcome to Emosight ECA. How can I assist you today?" },
    { type: "user", content: "Tell me about your capabilities" },
    {
      type: "ai",
      content:
        "I can help you with intelligent automation, deep personalization, and omnichannel engagement. What would you like to explore?",
    },
  ]

  private intersectionObserver!: IntersectionObserver

  ngOnInit() {
    this.setupIntersectionObserver()
    this.setupScrollListener()
  }

  ngOnDestroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect()
    }
  }

  @HostListener("mousemove", ["$event"])
  onMouseMove(event: MouseEvent) {
    this.mousePosition = { x: event.clientX, y: event.clientY }
  }

  @HostListener("keydown", ["$event"])
  onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape" && this.isChatMode) {
      this.toggleChat()
    }
  }

  @HostListener("window:scroll", ["$event"])
  onScroll() {
    const sections = ["home", "pillars", "features", "usecases", "metrics", "why", "faq"]
    const scrollPosition = window.scrollY + 200

    for (const section of sections) {
      const element = document.getElementById(section)
      if (element) {
        const { offsetTop, offsetHeight } = element
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          this.activeSection = section
          break
        }
      }
    }
  }

  scrollToSection(sectionId: string) {
    if (this.isChatMode) {
      this.isChatMode = false
      document.documentElement.classList.remove("chat-open")
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        element?.scrollIntoView({ behavior: "smooth", block: "start" })
        this.activeSection = sectionId
      }, 500)
    } else {
      const element = document.getElementById(sectionId)
      element?.scrollIntoView({ behavior: "smooth", block: "start" })
      this.activeSection = sectionId
    }
  }

  toggleChat() {
    if (this.isChatMode) {
      this.isChatMode = false
      document.documentElement.classList.remove("chat-open")
      setTimeout(() => {
        this.chatButton.nativeElement?.focus()
      }, 300)
    } else {
      this.isChatMode = true
      document.documentElement.classList.add("chat-open")
    }
  }

  nextSlide(sectionId: string, maxIndex: number) {
    this.currentCarouselIndex[sectionId] =
      (this.currentCarouselIndex[sectionId] || 0) >= maxIndex ? 0 : (this.currentCarouselIndex[sectionId] || 0) + 1
  }

  prevSlide(sectionId: string, maxIndex: number) {
    this.currentCarouselIndex[sectionId] =
      (this.currentCarouselIndex[sectionId] || 0) <= 0 ? maxIndex : (this.currentCarouselIndex[sectionId] || 0) - 1
  }

  setCarouselIndex(sectionId: string, index: number) {
    this.currentCarouselIndex[sectionId] = index
  }

  openVideoModal(videoSrc: string) {
    this.currentVideo = videoSrc
    this.isVideoModalOpen = true
  }

  closeVideoModal() {
    this.isVideoModalOpen = false
    this.currentVideo = ""
  }

  openImageModal(data: { src: string; title: string; description: string }) {
    this.currentImage = data
    this.isImageModalOpen = true
  }

  closeImageModal() {
    this.isImageModalOpen = false
    this.currentImage = { src: "", title: "", description: "" }
  }

  addChatMessage(message: { type: string; content: string }) {
    this.chatMessages.push(message)
  }

  private setupIntersectionObserver() {
    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.isVisible[entry.target.id]) {
            this.isVisible[entry.target.id] = true
          }
        })
      },
      { threshold: 0.1, rootMargin: "50px" },
    )

    // Observe elements after view init
    setTimeout(() => {
      const elements = document.querySelectorAll("[data-animate]")
      elements.forEach((el) => this.intersectionObserver?.observe(el))
    }, 100)
  }

  private setupScrollListener() {
    // Additional scroll setup if needed
  }
}
