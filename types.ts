export enum Mood {
  Rant = 'rant',
  Emotional = 'emotional',
  Educational = 'educational',
  EyeOpening = 'eyeopening',
}

export enum InputSourceType {
  Text = 'text',
  Url = 'url',
  File = 'file',
}

export interface CarouselSettings {
  slideCount: number;
  mood: Mood;
  intensity: number;
  autoSubject: boolean;
  manualSubject: string;
  targetAudience?: string;
  includeCta: boolean;
  ctaText?: string;
  generateImagePrompts: boolean;
}

export interface Slide {
  slide_number: number;
  headline: string;
  body_text: string;
  cta?: string;
  visual_description?: string; // suggestion for background/image
}

export interface CarouselOutput {
  title: string;
  slides: Slide[];
  caption: string;
  hashtags: string[];
  alt_text: string;
}

export interface GenerationParams {
  sourceType: InputSourceType;
  content: string; // URL, Raw Text, or File Content
  settings: CarouselSettings;
}