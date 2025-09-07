import { Component, Input, Output, EventEmitter } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-hero",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="relative min-h-screen flex items-center justify-center px-8 overflow-hidden pt-32" data-animate>
      <!-- Grid Background -->
      <div class="absolute inset-0 opacity-20">
        <div class="absolute inset-0 animate-gridPulse" 
             [style.background-image]="'linear-gradient(rgba(216, 52, 130, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(216, 52, 130, 0.3) 1px, transparent 1px)'"
             [style.background-size]="'50px 50px'">
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto relative z-10">
        <!-- Left: Hero Content -->
        <div class="text-center lg:text-left">
          <h1 class="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-[#c332e1] via-[#d83482] to-[#4b0082] bg-clip-text text-transparent leading-tight text-balance animate-fadeInUp font-spectral italic">
            Emojot Conversational Agent
          </h1>
          <p class="text-xl md:text-2xl text-white/70 mb-12 max-w-2xl leading-relaxed text-pretty animate-fadeInUp animation-delay-200 font-spectral italic">
            AI That Understands. Acts. Learns. Transform every customer conversation into a growth opportunity with
            intelligent automation, deep personalization, and omnichannel engagement that delivers measurable results.
          </p>
        </div>

        <!-- Right: Hero Image with repositioned button -->
        <div class="flex justify-center lg:justify-end relative">
          <div class="relative w-full max-w-lg animate-heroImageEntrance hover:animate-heroImageHover transition-all duration-500 will-change-transform">
            <div class="absolute -top-8 -left-8 w-16 h-16 opacity-60">
              <img src="/image-32.webp" alt="Decorative stars" class="w-full h-full animate-pulse" />
            </div>

            <div class="relative bg-gradient-to-br from-[#c332e1]/20 via-[#d83482]/20 to-[#1e253f]/20 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/20 hover:shadow-[#d83482]/30 transition-all duration-500">
              <img
                src="/unified-chatbot-contacts.webp"
                alt="Unified Chatbot Interface"
                class="w-full h-auto rounded-2xl shadow-lg cursor-pointer"
                (click)="onImageClick({ src: '/unified-chatbot-contacts.webp', title: 'Unified Chatbot Interface', description: 'Comprehensive contact management and conversation tracking system.' })"
                loading="lazy" />
              <div class="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-[#d83482] to-[#c332e1] rounded-full animate-pulse shadow-lg shadow-[#d83482]/50"></div>
              <div class="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-[#c332e1] to-[#1e253f] rounded-full animate-pulse delay-500 shadow-lg shadow-[#c332e1]/50"></div>
            </div>

            <div class="absolute -bottom-4 -right-4">
              <button class="bg-gradient-to-r from-[#d83482] to-[#c332e1] hover:from-[#d83482]/80 hover:to-[#c332e1]/80 border-0 rounded-full px-6 py-3 font-semibold shadow-lg shadow-[#d83482]/25 hover:shadow-[#d83482]/40 transition-all duration-300 hover:scale-105 group">
                <span class="group-hover:translate-x-1 transition-transform duration-300">Book a Demo</span>
                <svg class="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  @Input() isVisible = false
  @Output() imageClick = new EventEmitter<{ src: string; title: string; description: string }>()

  onImageClick(data: { src: string; title: string; description: string }) {
    this.imageClick.emit(data)
  }
}
