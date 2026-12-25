import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface VocabItem {
  id: number;
  term: string;
  meaning: string;
  imageUrl: string;
  audioSpeechText: string;
}

@Component({
  selector: 'app-slide5-vocabulary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slide5-vocabulary.html',
  styleUrl: './slide5-vocabulary.scss',
})
export class Slide5Vocabulary {
  readonly items: VocabItem[] = [
    {
      id: 1,
      term: 'undercooked',
      meaning: 'not cooked enough',
      imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'undercooked. Not cooked enough.',
    },
    {
      id: 2,
      term: 'dish',
      meaning: 'a type of prepared food',
      imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'dish. A type of prepared food.',
    },
    {
      id: 3,
      term: 'kitchen',
      meaning: 'the place where food is cooked',
      imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'kitchen. The place where food is cooked.',
    },
    {
      id: 4,
      term: 'chef',
      meaning: 'the main cook in a restaurant',
      imageUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb4c?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'chef. The main cook in a restaurant.',
    },
    {
      id: 5,
      term: 'patience',
      meaning: 'waiting calmly',
      imageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'patience. Waiting calmly.',
    },
    {
      id: 6,
      term: 'offer',
      meaning: 'to give something',
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'offer. To give something.',
    },
    {
      id: 7,
      term: 'free drink',
      meaning: 'a drink with no cost',
      imageUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'free drink. A drink with no cost.',
    },
    {
      id: 8,
      term: 'bill',
      meaning: 'the paper showing the total cost',
      imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'bill. The paper showing the total cost.',
    },
    {
      id: 9,
      term: 'remove from the bill',
      meaning: 'not charge money for something',
      imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'remove from the bill. Not charge money for something.',
    },
    {
      id: 10,
      term: 'make sure',
      meaning: 'check carefully',
      imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
      audioSpeechText: 'make sure. Check carefully.',
    },
  ];

  selectedItem = signal<VocabItem>(this.items[0]);
  playingId = signal<number | null>(null);
  brokenImages = signal<Record<number, boolean>>({});

  selectItem(item: VocabItem): void {
    this.selectedItem.set(item);
  }

  playAudio(item: VocabItem, event?: Event): void {
    event?.stopPropagation();
    this.selectedItem.set(item);

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(item.audioSpeechText);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    utterance.onstart = () => this.playingId.set(item.id);
    utterance.onend = () => this.playingId.set(null);
    utterance.onerror = () => this.playingId.set(null);

    window.speechSynthesis.speak(utterance);
  }

  markImageError(id: number): void {
    this.brokenImages.update((prev) => ({ ...prev, [id]: true }));
  }
}