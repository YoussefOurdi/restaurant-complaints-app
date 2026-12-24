import { Component, Input, OnChanges, SimpleChanges, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface McqQuestion {
  id: number;
  question: string;
  options: { key: 'a' | 'b' | 'c'; label: string }[];
  answer: 'a' | 'b' | 'c';
  triggerAtSec: number;
}

interface FillQuestion {
  id: number;
  prefix: string;
  suffix: string;
  answer: string;
  triggerAtSec: number;
}

interface TfQuestion {
  id: number;
  statement: string;
  answer: boolean;
  triggerAtSec: number;
}

@Component({
  selector: 'app-slide4-video-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slide4-video-quiz.html',
  styleUrl: './slide4-video-quiz.scss',
})
export class Slide4VideoQuiz implements OnChanges {
  @Input() videoCurrentTimeSec: number | null = null;
  @Input() autoPlayDuringVideo = true;

  readonly mcqQuestions: McqQuestion[] = [
    {
      id: 1,
      question: 'What was wrong with the pasta?',
      options: [
        { key: 'a', label: 'It was too spicy' },
        { key: 'b', label: 'It was cold' },
        { key: 'c', label: 'It was expensive' },
      ],
      answer: 'b',
      triggerAtSec: 16,
    },
    {
      id: 2,
      question: 'What did the waiter offer the customer?',
      options: [
        { key: 'a', label: 'A dessert' },
        { key: 'b', label: 'A free drink' },
        { key: 'c', label: 'Another table' },
      ],
      answer: 'b',
      triggerAtSec: 38,
    },
    {
      id: 3,
      question: 'What happened at the end?',
      options: [
        { key: 'a', label: 'The customer left angry' },
        { key: 'b', label: 'The food stayed cold' },
        { key: 'c', label: 'The restaurant removed the dish from the bill' },
      ],
      answer: 'c',
      triggerAtSec: 55,
    },
  ];

  readonly fillQuestions: FillQuestion[] = [
    {
      id: 4,
      prefix: 'The chicken pasta was',
      suffix: '.',
      answer: 'cold',
      triggerAtSec: 18,
    },
    {
      id: 5,
      prefix: 'The waiter offered a free',
      suffix: '.',
      answer: 'drink',
      triggerAtSec: 40,
    },
  ];

  readonly tfQuestions: TfQuestion[] = [
    {
      id: 6,
      statement: 'The customer asked for a different dish.',
      answer: false,
      triggerAtSec: 28,
    },
    {
      id: 7,
      statement: 'The waiter listened politely and solved the problem.',
      answer: true,
      triggerAtSec: 58,
    },
  ];

  mcqAnswers = signal<Record<number, 'a' | 'b' | 'c'>>({});
  fillAnswers = signal<Record<number, string>>({});
  tfAnswers = signal<Record<number, boolean>>({});
  activeQuestionId = signal<number | null>(null);
  submitted = signal<boolean>(false);
  showAnswers = signal<boolean>(false);

  private triggeredIds = new Set<number>();

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['videoCurrentTimeSec'] &&
      this.autoPlayDuringVideo &&
      typeof this.videoCurrentTimeSec === 'number' &&
      !this.submitted()
    ) {
      this.syncWithVideoTime(this.videoCurrentTimeSec);
    }
  }

  private syncWithVideoTime(currentSec: number): void {
    const allTriggers = [
      ...this.mcqQuestions.map((q) => ({ id: q.id, at: q.triggerAtSec })),
      ...this.fillQuestions.map((q) => ({ id: q.id, at: q.triggerAtSec })),
      ...this.tfQuestions.map((q) => ({ id: q.id, at: q.triggerAtSec })),
    ];

    for (const item of allTriggers) {
      if (currentSec >= item.at && !this.triggeredIds.has(item.id)) {
        this.triggeredIds.add(item.id);
        this.activeQuestionId.set(item.id);
      }
    }
  }

  selectMcq(id: number, key: 'a' | 'b' | 'c'): void {
    if (this.submitted()) return;
    this.mcqAnswers.update((prev) => ({ ...prev, [id]: key }));
  }

  updateFill(id: number, value: string): void {
    if (this.submitted()) return;
    this.fillAnswers.update((prev) => ({ ...prev, [id]: value }));
  }

  selectTf(id: number, value: boolean): void {
    if (this.submitted()) return;
    this.tfAnswers.update((prev) => ({ ...prev, [id]: value }));
  }

  submitQuiz(): void {
    this.submitted.set(true);
    this.showAnswers.set(true);
  }

  toggleAnswers(): void {
    this.showAnswers.update((v) => !v);
  }

  resetQuiz(): void {
    this.mcqAnswers.set({});
    this.fillAnswers.set({});
    this.tfAnswers.set({});
    this.submitted.set(false);
    this.showAnswers.set(false);
    this.activeQuestionId.set(null);
    this.triggeredIds.clear();
  }

  isFillCorrect(q: FillQuestion): boolean {
    const userVal = (this.fillAnswers()[q.id] ?? '').trim().toLowerCase();
    return userVal === q.answer.toLowerCase();
  }

  get score(): number {
    let total = 0;

    for (const q of this.mcqQuestions) {
      if (this.mcqAnswers()[q.id] === q.answer) total++;
    }
    for (const q of this.fillQuestions) {
      if (this.isFillCorrect(q)) total++;
    }
    for (const q of this.tfQuestions) {
      if (this.tfAnswers()[q.id] === q.answer) total++;
    }

    return total;
  }

  get totalQuestions(): number {
    return (
      this.mcqQuestions.length +
      this.fillQuestions.length +
      this.tfQuestions.length
    );
  }
}