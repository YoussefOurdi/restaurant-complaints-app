import { Component, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MatchPair {
  id: number;
  color: string;
  tenant: string;
  neighbour: string;
}

interface LeaderboardEntry {
  rank: string;
  color: string;
  name: string;
  score: number | null;
  time: string | null;
}

type ModalView = 'complete' | 'leaderboard' | 'my-answers' | 'correct-answers';

@Component({
  selector: 'app-slide2-warmup',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slide2-warmup.html',
  styleUrl: './slide2-warmup.scss',
})
export class Slide2Warmup implements OnDestroy {
  readonly pairs: MatchPair[] = [
    {
      id: 1,
      color: '#2596be',
      tenant: 'Tenant: May I suggest, can you adjust the timer of the washing machine to start at the morning.',
      neighbour: 'Neighbour: Yes, of course. That is a good idea. I didn’t think of it. I am going to try adjust the timer. Thank you for your suggestion.',
    },
    {
      id: 2,
      color: '#2e8b57',
      tenant: 'Tenant: Every evening at around 10 o’clock. I hear the sound of a washing machine.',
      neighbour: 'Neighbour: I’m so sorry. That is from my flat. I need to repair the washing machine but I haven’t had time because I have been working so hard.',
    },
    {
      id: 3,
      color: '#c0392b',
      tenant: 'Tenant: Thank you very much for your listening to me. Have a great night.',
      neighbour: 'Neighbour: You too.',
    },
    {
      id: 4,
      color: '#8e44ad',
      tenant: 'Tenant: Thank you, I’m fine. I just want to speak with you about excessive noise. I’m not sure if the noise is coming from your flat.',
      neighbour: 'Neighbour: Oh really? Can you describe the noise that you can hear?',
    },
    {
      id: 5,
      color: '#e67e22',
      tenant: 'Tenant: Hi, I’m Wilson I live next door to you. I’m your neighbour. How are you?',
      neighbour: 'Neighbour: Hi Wilson. I’m Simge. I’m OK, thank you, how about you?',
    },
    {
      id: 6,
      color: '#2952a3',
      tenant: 'Tenant: Can you use the washing machine in the morning until it is repaired?',
      neighbour: 'Neighbour: Sorry, Wilson I can’t because I work in the mornings. But don’t worry. I am going to repair washing machine this weekend.',
    },
  ];

  readonly correctAnswersGrid = [
    { color: '#1f78b4', tenant: 'Tenant: Hi, excuse me. Your music is very loud at night. Could you please turn it down?', neighbour: 'Neighbour: Sorry! I’m having a small party tonight, but I’ll lower the music.' },
    { color: '#2b8a6e', tenant: 'Tenant: Could you please stop parking in front of my garage?', neighbour: 'Neighbour: I’m really sorry. I’ll park somewhere else from now on.' },
    { color: '#c0392b', tenant: 'Tenant: Your dog keeps barking very early in the morning. I can’t sleep well.', neighbour: 'Neighbour: I’m sorry about that. I’ll try to keep the dog inside at night.' },
    { color: '#8e44ad', tenant: 'Tenant: The washing machine is very loud every evening. Can you do the laundry earlier?', neighbour: 'Neighbour: Of course. That is a good idea. I will try to finish before 8 p.m.' },
    { color: '#e67e22', tenant: 'Tenant: There is a bad smell coming from your apartment sometimes.', neighbour: 'Neighbour: Oh, I didn’t realize that. I’ll check the problem.' },
  ];

  readonly leaderboardEntries: LeaderboardEntry[] = [
    { rank: '1st', color: '#e67e22', name: 'Htez', score: 3, time: '16.7s' },
    { rank: '2nd', color: '#2e8b57', name: 'Gtdk', score: 1, time: '16.4s' },
    { rank: '3rd', color: '#9b59b6', name: '', score: null, time: null },
    { rank: '4th', color: '#2952a3', name: '', score: null, time: null },
    { rank: '5th', color: '#2b8a6e', name: '', score: null, time: null },
  ];

  bank = signal<MatchPair[]>([...this.pairs]);
  placements = signal<Record<number, MatchPair>>({});
  results = signal<Record<number, 'correct' | 'wrong'>>({});
  score = signal<number>(0);
  seconds = signal<number>(0);
  isPaused = signal<boolean>(false);
  isSubmitted = signal<boolean>(false);
  isGrading = signal<boolean>(false);
  showCompleteModal = signal<boolean>(false);
  modalView = signal<ModalView>('complete');
  visibleLeaderboardCount = signal<number>(0);

  private draggedItem: MatchPair | null = null;
  private timerId: ReturnType<typeof setInterval> | null = null;
  private leaderboardTimers: ReturnType<typeof setTimeout>[] = [];
  private isDestroyed = false;

  constructor() {
    this.startTimer();
  }

  ngOnDestroy(): void {
    this.isDestroyed = true;
    this.stopTimer();
    this.clearLeaderboardTimers();
  }

  private startTimer(): void {
    this.stopTimer();
    this.timerId = setInterval(() => {
      if (!this.isPaused() && !this.showCompleteModal()) {
        this.seconds.update((s) => s + 1);
      }
    }, 1000);
  }

  private stopTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private clearLeaderboardTimers(): void {
    this.leaderboardTimers.forEach((t) => clearTimeout(t));
    this.leaderboardTimers = [];
  }

  get formattedTime(): string {
    const total = this.seconds();
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  togglePause(): void {
    this.isPaused.update((p) => !p);
  }

  onDragStart(item: MatchPair): void {
    if (this.isSubmitted() || this.isGrading()) return;
    this.draggedItem = item;
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDropSlot(slotIndex: number): void {
    if (!this.draggedItem || this.isSubmitted() || this.isGrading()) return;

    const currentPlacements = { ...this.placements() };
    const prevSlot = Object.keys(currentPlacements).find(
      (k) => currentPlacements[Number(k)].id === this.draggedItem!.id
    );
    if (prevSlot !== undefined) {
      delete currentPlacements[Number(prevSlot)];
    }

    const displaced = currentPlacements[slotIndex];
    currentPlacements[slotIndex] = this.draggedItem;

    const nextBank = this.bank().filter((b) => b.id !== this.draggedItem!.id);
    if (displaced) {
      nextBank.push(displaced);
    }

    this.placements.set(currentPlacements);
    this.bank.set(nextBank);
    this.draggedItem = null;
  }

  onDropBank(): void {
    if (!this.draggedItem || this.isSubmitted() || this.isGrading()) return;
    const currentPlacements = { ...this.placements() };
    const slotKey = Object.keys(currentPlacements).find(
      (k) => currentPlacements[Number(k)].id === this.draggedItem!.id
    );
    if (slotKey !== undefined) {
      delete currentPlacements[Number(slotKey)];
      this.placements.set(currentPlacements);
      this.bank.update((b) => [...b, this.draggedItem!]);
    }
    this.draggedItem = null;
  }

  async submitAnswers(): Promise<void> {
    if (this.isSubmitted() || this.isGrading()) return;
    this.isGrading.set(true);
    this.results.set({});
    this.score.set(0);

    let correctCount = 0;
    const current = this.placements();

    // Animation dyal X / check wahed b wahed b delay 450ms
    for (let i = 0; i < this.pairs.length; i++) {
      if (this.isDestroyed) return;
      const placed = current[i];
      const expected = this.pairs[i];
      const isCorrect = placed?.id === expected.id;
      if (isCorrect) correctCount++;

      this.results.update((r) => ({
        ...r,
        [i]: isCorrect ? 'correct' : 'wrong',
      }));
      this.score.set(correctCount);

      await this.delay(450);
    }

    if (this.isDestroyed) return;
    this.isGrading.set(false);
    this.isSubmitted.set(true);
    await this.delay(550);
    if (this.isDestroyed) return;
    this.modalView.set('complete');
    this.showCompleteModal.set(true);
  }

  openLeaderboard(): void {
    this.modalView.set('leaderboard');
    this.visibleLeaderboardCount.set(0);
    this.clearLeaderboardTimers();

    this.leaderboardEntries.forEach((_, idx) => {
      const timer = setTimeout(() => {
        if (!this.isDestroyed) {
          this.visibleLeaderboardCount.set(idx + 1);
        }
      }, idx * 320);
      this.leaderboardTimers.push(timer);
    });
  }

  openMyAnswers(): void {
    this.clearLeaderboardTimers();
    this.modalView.set('my-answers');
  }

  openCorrectAnswers(): void {
    this.clearLeaderboardTimers();
    this.modalView.set('correct-answers');
  }

  backToComplete(): void {
    this.clearLeaderboardTimers();
    this.modalView.set('complete');
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  startAgain(): void {
    this.clearLeaderboardTimers();
    this.bank.set([...this.pairs]);
    this.placements.set({});
    this.results.set({});
    this.score.set(0);
    this.seconds.set(0);
    this.isSubmitted.set(false);
    this.isGrading.set(false);
    this.showCompleteModal.set(false);
    this.modalView.set('complete');
    this.visibleLeaderboardCount.set(0);
    this.isPaused.set(false);
  }
}