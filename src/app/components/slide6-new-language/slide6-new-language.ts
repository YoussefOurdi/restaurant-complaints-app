import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface LanguageColumn {
  id: 'apologizing' | 'accepting' | 'refusing';
  number: string;
  title: string;
  subtitle: string;
  accentColor: string;
  comicQuote: string;
  expressions: string[];
}

@Component({
  selector: 'app-slide6-new-language',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slide6-new-language.html',
  styleUrl: './slide6-new-language.scss',
})
export class Slide6NewLanguage {
  readonly columns: LanguageColumn[] = [
    {
      id: 'apologizing',
      number: '1.',
      title: 'APOLOGIZING',
      subtitle: 'The staff apologizes for the problem.',
      accentColor: '#c94a38',
      comicQuote: "I'm very sorry about that.",
      expressions: [
        "I'm very sorry for the inconvenience.",
        'I apologize for the mistake.',
        "That's our fault.",
        "I'm sorry we didn't meet your expectations.",
        'Please accept our apologies.',
      ],
    },
    {
      id: 'accepting',
      number: '2.',
      title: 'ACCEPTING AN APOLOGY',
      subtitle: 'The customer accepts the apology.',
      accentColor: '#3f7a5c',
      comicQuote: "That's okay, thank you.",
      expressions: [
        "That's okay.",
        'Thank you.',
        'I appreciate your apology.',
        "It's alright.",
        'No worries.',
      ],
    },
    {
      id: 'refusing',
      number: '3.',
      title: 'REFUSING AN APOLOGY',
      subtitle: 'The customer is not satisfied and does not accept yet.',
      accentColor: '#6d3b7d',
      comicQuote: "I'm still not satisfied with this.",
      expressions: [
        "I'm still not happy with this.",
        "That's not acceptable.",
        "I don't think that's enough.",
        'I would like a better solution.',
        "I'm disappointed.",
      ],
    },
  ];

  selectedColumnId = signal<LanguageColumn['id']>('apologizing');
  activeAudioKey = signal<string | null>(null);

  selectColumn(id: LanguageColumn['id']): void {
    this.selectedColumnId.set(id);
  }

  speakText(text: string, key: string, event?: Event): void {
    event?.stopPropagation();

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (this.activeAudioKey() === key) {
      window.speechSynthesis.cancel();
      this.activeAudioKey.set(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.94;
    utterance.onstart = () => this.activeAudioKey.set(key);
    utterance.onend = () => this.activeAudioKey.set(null);
    utterance.onerror = () => this.activeAudioKey.set(null);

    window.speechSynthesis.speak(utterance);
  }

  playSectionAudio(col: LanguageColumn): void {
    this.selectedColumnId.set(col.id);
    const script = `${col.title}. ${col.comicQuote} Useful expressions: ${col.expressions.join('. ')}`;
    this.speakText(script, `section-${col.id}`);
  }
}