import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface DialogueLine {
  speaker: 'Customer' | 'Waiter';
  text: string;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
}

@Component({
  selector: 'app-slide3-video-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './slide3-video-quiz.html',
  styleUrl: './slide3-video-quiz.scss',
})
export class Slide3VideoQuiz {
  private readonly youtubeVideoId = 'xrjELw1ZKe8';
  readonly youtubeEmbedUrl: SafeResourceUrl;

  readonly dialogue: DialogueLine[] = [
    { speaker: 'Customer', text: 'Excuse me. Could I tell you something about my food?' },
    { speaker: 'Waiter', text: "Of course. What's the problem?" },
    { speaker: 'Customer', text: 'My chicken pasta is cold and the chicken looks a little undercooked.' },
    { speaker: 'Waiter', text: "I'm very sorry about that. That shouldn't happen. Let me take it back to the kitchen." },
    { speaker: 'Customer', text: 'Thank you.' },
    { speaker: 'Waiter', text: 'Would you like the same dish again or something different?' },
    { speaker: 'Customer', text: "The same dish is fine, but please make sure it's cooked well." },
    { speaker: 'Waiter', text: "No problem. I'll tell the chef. Thank you for your patience." },
    { speaker: 'Customer', text: 'Thanks for helping.' },
    { speaker: 'Waiter', text: 'While you wait, can I offer you a free drink? Maybe a soft drink or some water?' },
    { speaker: 'Customer', text: 'A glass of water would be great. Thank you.' },
    { speaker: 'Waiter', text: "Of course. I'll bring that right away." },
    { speaker: 'Waiter', text: "Here is your new chicken pasta. Could you check if it's okay now?" },
    { speaker: 'Customer', text: "Yes, it's hot and tastes good now." },
    { speaker: 'Waiter', text: 'Wonderful. We also removed it from your bill.' },
    { speaker: 'Customer', text: 'Oh, thank you very much.' },
    { speaker: 'Waiter', text: "You're welcome. Enjoy the rest of your meal." },
  ];

  readonly quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: 'What was wrong with the chicken pasta?',
      options: ['It was too spicy', 'It was cold and undercooked', 'It had no sauce'],
      correctIndex: 1,
    },
    {
      id: 2,
      question: 'What free drink did the customer choose?',
      options: ['A glass of water', 'A soda', 'Coffee'],
      correctIndex: 0,
    },
    {
      id: 3,
      question: 'How did the waiter compensate the customer?',
      options: ['A discount coupon', 'Removed the dish from the bill', 'A free dessert'],
      correctIndex: 1,
    },
  ];

  showQuiz = signal<boolean>(false);
  selectedAnswers = signal<Record<number, number>>({});
  submitted = signal<boolean>(false);
  isSpeaking = signal<boolean>(false);

  constructor(private sanitizer: DomSanitizer) {
    this.youtubeEmbedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${this.youtubeVideoId}?rel=0&cc_load_policy=1&hl=en`
    );
  }

  selectOption(questionId: number, optionIndex: number): void {
    if (this.submitted()) return;
    this.selectedAnswers.update((curr) => ({ ...curr, [questionId]: optionIndex }));
  }

  submitQuiz(): void {
    this.submitted.set(true);
  }

  resetQuiz(): void {
    this.selectedAnswers.set({});
    this.submitted.set(false);
  }

  get score(): number {
    const answers = this.selectedAnswers();
    return this.quizQuestions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
  }

  toggleEnglishNarration(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (this.isSpeaking()) {
      window.speechSynthesis.cancel();
      this.isSpeaking.set(false);
      return;
    }

    window.speechSynthesis.cancel();
    const fullText = this.dialogue.map((d) => `${d.speaker}: ${d.text}`).join(' ');
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.onend = () => this.isSpeaking.set(false);
    utterance.onerror = () => this.isSpeaking.set(false);

    this.isSpeaking.set(true);
    window.speechSynthesis.speak(utterance);
  }
}