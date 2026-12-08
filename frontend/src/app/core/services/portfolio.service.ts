import { Injectable, signal, computed } from '@angular/core';
import {
  PortfolioData,
  VideoItem,
  GalleryItem,
  GalleryCategory
} from '../models/portfolio.models';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Posters',
  'Storyboard',
  'Videos',
  'YouTube Shorts Thumbnails'
];

export interface GalleryGroup {
  category: GalleryCategory;
  items: GalleryItem[];
}

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly STORAGE_KEY = 'sharifa_portfolio_data';

  private readonly _data = signal<PortfolioData>(this.loadFromStorage());

  readonly data = this._data.asReadonly();
  readonly videos = computed(() => this._data().videos);
  readonly skills = computed(() => this._data().skills);
  readonly experience = computed(() => this._data().experience);
  readonly gallery = computed(() => this._data().gallery);

  readonly galleryGroups = computed<GalleryGroup[]>(() => {
    const items = this._data().gallery;
    return GALLERY_CATEGORIES.map(category => ({
      category,
      items: items.filter(item => item.category === category)
    })).filter(group => group.items.length > 0);
  });

  private getDefaultGallery(): GalleryItem[] {
    return [
      {
        id: 'poster-buro',
        title: 'Buro Poster',
        category: 'Posters',
        type: 'image',
        src: 'assets/posters/buro.png'
      },
      {
        id: 'poster-glass-cleaner',
        title: 'Glass Cleaner Poster',
        category: 'Posters',
        type: 'image',
        src: 'assets/posters/glass-cleaner.png'
      },
      {
        id: 'poster-independence-day',
        title: 'Independence Day Poster',
        category: 'Posters',
        type: 'image',
        src: 'assets/posters/independence-day.png'
      },
      {
        id: 'poster-uae-national-day',
        title: 'UAE National Day Poster',
        category: 'Posters',
        type: 'image',
        src: 'assets/posters/uae-national-day.png'
      },
      {
        id: 'storyboard-main',
        title: 'Storyboard',
        category: 'Storyboard',
        type: 'image',
        src: 'assets/storyboard/storyboard.png'
      },
      {
        id: 'video-buyme',
        title: 'Buyme',
        category: 'Videos',
        type: 'video',
        src: 'assets/videos/buyme.mp4'
      },
      {
        id: 'video-festival-celebration',
        title: 'Festival Celebration',
        category: 'Videos',
        type: 'video',
        src: 'assets/videos/festival-celebration.mp4'
      },
      {
        id: 'video-long-youtube',
        title: 'Long Video (YouTube)',
        category: 'Videos',
        type: 'video',
        src: 'assets/videos/long-video-youtube.mp4',
        poster: 'assets/thumbnails/long-video-thumbnail.jpg'
      },
      {
        id: 'video-shorts',
        title: 'Shorts',
        category: 'Videos',
        type: 'video',
        src: 'assets/videos/shorts.mp4',
        poster: 'assets/thumbnails/youtube-shorts-thumbnail.jpg'
      },
      {
        id: 'video-story',
        title: 'Story',
        category: 'Videos',
        type: 'video',
        src: 'assets/videos/story.mp4'
      },
      {
        id: 'thumb-long-video',
        title: 'Long Video Thumbnail',
        category: 'YouTube Shorts Thumbnails',
        type: 'image',
        src: 'assets/thumbnails/long-video-thumbnail.jpg'
      },
      {
        id: 'thumb-youtube-shorts',
        title: 'YouTube Shorts Thumbnail',
        category: 'YouTube Shorts Thumbnails',
        type: 'image',
        src: 'assets/thumbnails/youtube-shorts-thumbnail.jpg'
      }
    ];
  }

  private getDefaultData(): PortfolioData {
    return {
      name: 'Sharifa',
      tagline: 'AI Video Editor & Creative Content Creator',
      bio: 'AI video editor based in the UAE, blending creative storytelling with cutting-edge AI tools.',
      videos: [
        {
          id: '1',
          title: 'Bab Al Awir',
          description: 'Freelance video editing project for Bab Al Awir company',
          videoUrl: 'assets/videos/bab-al-awir.mp4',
          thumbnailUrl: '',
          category: 'Video Editing',
          year: 2024,
          duration: ''
        },
        {
          id: '2',
          title: 'Chocolate',
          description: 'Creative video edit showcasing visual storytelling',
          videoUrl: 'assets/videos/chocolate.mp4',
          thumbnailUrl: '',
          category: 'Video Editing',
          year: 2025,
          duration: ''
        }
      ],
      skills: [
        { name: 'ChatGPT', category: 'AI Tools', level: 92 },
        { name: 'Gemini AI', category: 'AI Tools', level: 85 },
        { name: 'CapCut', category: 'Video Editing', level: 90 },
        { name: 'Vheer AI', category: 'AI Tools', level: 80 }
      ],
      experience: [
        {
          role: 'Student — Video Editing & AI Content',
          company: 'School / Personal Projects',
          startDate: '2024',
          endDate: '2025',
          description: 'Created AI-generated videos and editing reels as part of school projects'
        },
        {
          role: 'Freelance Video Editor',
          company: 'Bab Al Awir',
          startDate: '2023',
          endDate: '2024',
          description: 'Edited promotional videos and content for company projects'
        },
        {
          role: 'Video Production Volunteer',
          company: 'School Events',
          startDate: '2022',
          endDate: '2023',
          description: 'Documented school activities and created promotional content'
        }
      ],
      socials: [
        { platform: 'Instagram', url: '#', icon: 'IG' },
        { platform: 'Vimeo', url: '#', icon: 'VM' },
        { platform: 'LinkedIn', url: '#', icon: 'LI' }
      ],
      contactEmail: 'sharifa@gmail.com',
      gallery: this.getDefaultGallery()
    };
  }

  private loadFromStorage(): PortfolioData {
    if (typeof localStorage !== 'undefined') {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored) as Partial<PortfolioData>;
          return {
            ...this.getDefaultData(),
            ...parsed,
            gallery: parsed.gallery?.length ? parsed.gallery : this.getDefaultGallery()
          };
        } catch {
          return this.getDefaultData();
        }
      }
    }
    return this.getDefaultData();
  }

  private saveToStorage(data: PortfolioData): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    }
  }

  updateData(partial: Partial<PortfolioData>): void {
    this._data.update(current => {
      const updated = { ...current, ...partial };
      this.saveToStorage(updated);
      return updated;
    });
  }

  addVideo(video: Omit<VideoItem, 'id'>): void {
    const newVideo: VideoItem = {
      ...video,
      id: Date.now().toString()
    };
    this._data.update(current => {
      const updated = { ...current, videos: [...current.videos, newVideo] };
      this.saveToStorage(updated);
      return updated;
    });
  }

  updateVideo(id: string, updates: Partial<VideoItem>): void {
    this._data.update(current => {
      const updated = {
        ...current,
        videos: current.videos.map(v => v.id === id ? { ...v, ...updates } : v)
      };
      this.saveToStorage(updated);
      return updated;
    });
  }

  removeVideo(id: string): void {
    this._data.update(current => {
      const updated = {
        ...current,
        videos: current.videos.filter(v => v.id !== id)
      };
      this.saveToStorage(updated);
      return updated;
    });
  }

  resetToDefaults(): void {
    const defaults = this.getDefaultData();
    this._data.set(defaults);
    this.saveToStorage(defaults);
  }
}
