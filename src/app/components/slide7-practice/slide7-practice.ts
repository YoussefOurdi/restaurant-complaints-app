import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ReorderItem {
  id: number;
  correctSentence: string;
  shuffledTokens: string[];
}

@Component({
  selector: 'app-slide7-practice',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slide7-practice.html',
  styleUrl: './slide7-practice.scss',
})
export class Slide7Practice {
  readonly items: ReorderItem[] = [
    {
      id: 1,
      correctSentence: 'This dish is too spicy.',
      shuffledTokens: ['spicy.', 'This', 'too', 'dish', 'is'],
    },
    {
      id: 2,
      correctSentence: "There's a mistake with my order.",
      shuffledTokens: ['my', "There's", 'order.', 'mistake', 'with', 'a'],
    },
    {
      id: 3,
      correctSentence: 'The chicken sandwich is too spicy.',
      shuffledTokens: ['sandwich', 'too', 'The', 'spicy.', 'chicken', 'is'],
    },
    {
      id: 4,
      correctSentence: 'The food is completely cold.',
      shuffledTokens: ['completely', 'The', 'cold.', 'is', 'food'],
    },
    {
      id: 5,
      correctSentence: 'The steak is overcooked.',
      shuffledTokens: ['overcooked.', 'is', 'steak', 'The'],
    },
    {
      id: 6,
      correctSentence: 'The steak is undercooked.',
      shuffledTokens: ['undercooked.', 'The', 'is', 'steak'],
    },
    {
      id: 7,
      correctSentence: 'This is the wrong order.',
      shuffledTokens: ['wrong', 'This', 'order.', 'the', 'is'],
    },
  ];

  currentIndex = signal<number>(0);
  selectedTokens = signal<string[]>([]);
  usedIndices = signal<number[]>([]);
  feedback = signal<'idle' | 'correct' | 'wrong'>('idle');
  completedCount = signal<number>(0);

  get currentItem(): ReorderItem {
    return this.items[this.currentIndex()];
  }

  get remainingTokens(): { token: string; idx: number }[] {
    const used = new Set(this.usedIndices());
    return this.currentItem.shuffledTokens
      .map((token, idx) => ({ token, idx }))
      .filter((entry) => !used.has(entry.idx));
  }

  pickToken(token: string, idx: number): void {
    if (this.usedIndices().includes(idx)) return;
    this.selectedTokens.update((arr) => [...arr, token]);
    this.usedIndices.update((arr) => [...arr, idx]);
    this.feedback.set('idle');
  }

  removeLastToken(): void {
    const tokens = this.selectedTokens();
    const indices = this.usedIndices();
    if (!tokens.length) return;

    this.selectedTokens.set(tokens.slice(0, -1));
    this.usedIndices.set(indices.slice(0, -1));
    this.feedback.set('idle');
  }

  clearCurrent(): void {
    this.selectedTokens.set([]);
    this.usedIndices.set([]);
    this.feedback.set('idle');
  }

  checkCurrent(): void {
    const built = this.selectedTokens().join(' ').trim();
    if (built === this.currentItem.correctSentence) {
      if (this.feedback() !== 'correct') {
        this.completedCount.update((c) => Math.min(this.items.length, c + 1));
      }
      this.feedback.set('correct');
    } else {
      this.feedback.set('wrong');
    }
  }

  selectItem(index: number): void {
    this.currentIndex.set(index);
    this.clearCurrent();
  }

  prevItem(): void {
    const next = (this.currentIndex() - 1 + this.items.length) % this.items.length;
    this.selectItem(next);
  }

  nextItem(): void {
    const next = (this.currentIndex() + 1) % this.items.length;
    this.selectItem(next);
  }

  speakSentence(text: string, event?: Event): void {
    event?.stopPropagation();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.94;
    window.speechSynthesis.speak(utter);
  }
}