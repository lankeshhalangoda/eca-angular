import { Component, Input, Output, EventEmitter } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-6">
      <div class="bg-black/20 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl shadow-black/20">
        <div class="flex items-center justify-between">
          <!-- Left: Emosight Logo -->
          <div class="flex items-center">
            <img src="/images/emosight-logo.png" alt="Emosight Logo" class="h-12 w-auto" />
          </div>

          <!-- Center: Navigation Links - Desktop -->
          <div class="hidden lg:flex items-center gap-8">
            <button
              *ngFor="let item of navItems"
              (click)="onSectionClick(item.id)"
              [class]="'text-sm font-medium transition-all duration-300 hover:text-white relative focus:outline-none focus:ring-2 focus:ring-[#d83482]/50 rounded-lg px-2 py-1 ' + (activeSection === item.id ? 'text-white' : 'text-white/70')">
              {{ item.label }}
              <div 
                *ngIf="activeSection === item.id"
                class="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#d83482] to-[#c332e1] rounded-full">
              </div>
            </button>
          </div>

          <!-- Mobile Menu -->
          <div class="lg:hidden">
            <button class="text-white/70 hover:text-white p-2">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>

          <!-- Right: Book a Demo Button -->
          <div class="flex items-center gap-4">
            <button class="bg-gradient-to-r from-[#d83482] to-[#c332e1] hover:from-[#d83482]/80 hover:to-[#c332e1]/80 border-0 rounded-full px-6 py-2 font-semibold shadow-lg shadow-[#d83482]/25 hover:shadow-[#d83482]/40 transition-all duration-300 hover:scale-105 group">
              <span class="group-hover:translate-x-1 transition-transform duration-300">Book a Demo</span>
              <svg class="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  `,
})
export class HeaderComponent {
  @Input() activeSection = "home"
  @Input() isChatMode = false
  @Output() sectionClick = new EventEmitter<string>()

  navItems = [
    { id: "home", label: "Home" },
    { id: "pillars", label: "Core Pillars" },
    { id: "features", label: "Features" },
    { id: "usecases", label: "Use Cases" },
    { id: "metrics", label: "Metrics" },
    { id: "why", label: "Why Choose" },
    { id: "faq", label: "FAQ" },
  ]

  onSectionClick(sectionId: string) {
    this.sectionClick.emit(sectionId)
  }
}
