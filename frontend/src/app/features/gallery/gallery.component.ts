import {
  Component,
  computed,
  signal,
  ChangeDetectionStrategy,
  HostListener
} from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { GalleryItem } from '../../core/models/portfolio.models';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-gallery',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  template: `
    <section class="projects" id="projects">
      <div class="projects__bg" aria-hidden="true">
        <img src="/assets/studio-create-passion.png" alt="" class="projects__bg-img" loading="lazy" decoding="async" />
      </div>

      <div class="projects__inner">
        <span class="projects__label" appReveal>Portfolio</span>
        <h2 class="projects__headline" appReveal [revealDelay]="100">Projects</h2>
        <p class="projects__lede" appReveal [revealDelay]="150">
          A curated collection of posters, storyboards, video edits and YouTube thumbnails —
          each crafted with a blend of creative direction and AI-assisted production.
        </p>

        <div class="projects__grid">
          @for (item of items(); track item.id; let i = $index) {
            <div class="projects__reveal" appReveal [revealDelay]="(i % 4) * 80">
              @if (item.type === 'video') {
                <figure class="projects__card projects__card--video">
                  <span class="projects__tag">{{ item.category }}</span>
                  <video
                    [src]="item.src"
                    [attr.poster]="item.poster || null"
                    controls
                    preload="metadata"
                    playsinline
                    [attr.aria-label]="item.title"></video>
                  <figcaption class="projects__card-cap">{{ item.title }}</figcaption>
                </figure>
              } @else {
                <button
                  type="button"
                  class="projects__card projects__card--image"
                  (click)="openLightbox(item)"
                  [attr.aria-label]="'View ' + item.title">
                  <span class="projects__tag">{{ item.category }}</span>
                  <img [src]="item.src" [alt]="item.title" loading="lazy" decoding="async" />
                  <span class="projects__card-cap">{{ item.title }}</span>
                </button>
              }
            </div>
          }
        </div>
      </div>

      <div
        class="projects__lightbox"
        [class.projects__lightbox--open]="lightbox() !== null"
        (click)="closeLightbox()"
        role="dialog"
        aria-modal="true"
        aria-label="Image preview">
        @if (lightbox(); as item) {
          <button class="projects__lightbox-close" (click)="closeLightbox()" aria-label="Close preview">&times;</button>
          <img
            class="projects__lightbox-img"
            [src]="item.src"
            [alt]="item.title"
            (click)="$event.stopPropagation()" />
          <span class="projects__lightbox-cap" (click)="$event.stopPropagation()">{{ item.title }}</span>
        }
      </div>
    </section>
  `,
  styles: [`
    .projects {
      background: #0A0C0E;
      padding: 120px 0;
      border-top: 1px solid rgba(237, 231, 220, 0.13);
      position: relative;
      overflow: hidden;
    }

    .projects__bg {
      position: absolute;
      right: -90px;
      top: 90px;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      overflow: hidden;
      opacity: 0.12;
      border: 1px solid rgba(237, 231, 220, 0.08);
      pointer-events: none;
    }

    .projects__bg-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: saturate(0.85) contrast(1.05);
    }

    .projects__inner {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 32px;
      position: relative;
    }

    .projects__label {
      display: block;
      font-family: 'Sora', sans-serif;
      font-weight: 500;
      font-size: 11px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #2E6B72;
      margin-bottom: 24px;
    }

    .projects__headline {
      font-family: 'Space Grotesk', sans-serif;
      font-weight: 700;
      font-size: clamp(36px, 4.5vw, 52px);
      letter-spacing: -0.02em;
      color: #EDE7DC;
      margin: 0 0 20px;
    }

    .projects__lede {
      font-family: 'Sora', sans-serif;
      font-weight: 400;
      font-size: 15px;
      line-height: 1.7;
      color: #9EA5A8;
      max-width: 560px;
      margin: 0 0 56px;
    }

    .projects__grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .projects__reveal {
      min-width: 0;
    }

    .projects__card {
      position: relative;
      margin: 0;
      padding: 0;
      display: block;
      width: 100%;
      height: 100%;
      border: 1px solid rgba(237, 231, 220, 0.13);
      border-radius: 6px;
      overflow: hidden;
      background: #101317;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
    }

    .projects__tag {
      position: absolute;
      top: 12px;
      left: 12px;
      z-index: 2;
      font-family: 'Sora', sans-serif;
      font-size: 9px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #EDE7DC;
      background: rgba(10, 12, 14, 0.72);
      backdrop-filter: blur(6px);
      border: 1px solid rgba(237, 231, 220, 0.13);
      border-radius: 100px;
      padding: 5px 10px;
      pointer-events: none;
    }

    .projects__card--image {
      cursor: zoom-in;
      text-align: left;
      font: inherit;
      color: inherit;
      transition: border-color 0.25s ease, transform 0.25s ease;
    }

    .projects__card--image:hover,
    .projects__card--image:focus-visible {
      border-color: #E8913C;
      transform: translateY(-4px);
      outline: none;
    }

    .projects__card--image img {
      display: block;
      width: 100%;
      height: 100%;
      aspect-ratio: 4 / 5;
      object-fit: cover;
      transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    }

    .projects__card--image:hover img {
      transform: scale(1.03);
    }

    .projects__card--video video {
      display: block;
      width: 100%;
      height: 100%;
      aspect-ratio: 4 / 5;
      background: #000;
      object-fit: cover;
    }

    .projects__card-cap {
      display: block;
      font-family: 'Sora', sans-serif;
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #9EA5A8;
      padding: 14px 16px;
      background: #101317;
      border-top: 1px solid rgba(237, 231, 220, 0.13);
    }

    .projects__lightbox {
      position: fixed;
      inset: 0;
      z-index: 3000;
      background: rgba(10, 12, 14, 0.92);
      backdrop-filter: blur(10px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 32px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .projects__lightbox--open {
      opacity: 1;
      pointer-events: auto;
    }

    .projects__lightbox-img {
      max-width: min(90vw, 900px);
      max-height: 80vh;
      object-fit: contain;
      border-radius: 6px;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6);
      cursor: default;
    }

    .projects__lightbox-cap {
      font-family: 'Sora', sans-serif;
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #9EA5A8;
      cursor: default;
    }

    .projects__lightbox-close {
      position: absolute;
      top: 24px;
      right: 32px;
      background: none;
      border: none;
      color: #EDE7DC;
      font-size: 36px;
      line-height: 1;
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .projects__lightbox-close:hover {
      color: #E8913C;
    }

    [appReveal] {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.8s cubic-bezier(0.23, 1, 0.32, 1),
                  transform 0.8s cubic-bezier(0.23, 1, 0.32, 1);
    }

    [appReveal].is-revealed {
      opacity: 1;
      transform: translateY(0);
    }

    @media (max-width: 1024px) {
      .projects__grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 768px) {
      .projects { padding: 80px 0; }
      .projects__inner { padding: 0 20px; }
      .projects__grid { grid-template-columns: 1fr; }
      .projects__bg { display: none; }
    }
  `]
})
export class GalleryComponent {
  readonly items = computed(() => this.portfolio.gallery());
  readonly lightbox = signal<GalleryItem | null>(null);

  constructor(private portfolio: PortfolioService) {}

  openLightbox(item: GalleryItem): void {
    this.lightbox.set(item);
  }

  closeLightbox(): void {
    this.lightbox.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.lightbox() !== null) {
      this.closeLightbox();
    }
  }
}
