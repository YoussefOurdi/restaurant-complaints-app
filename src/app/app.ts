import { Component } from '@angular/core';
import { Slide1Intro } from './components/slide1-intro/slide1-intro';
import { Slide2Warmup } from './components/slide2-warmup/slide2-warmup';
import { Slide3VideoQuiz } from './components/slide3-video-quiz/slide3-video-quiz';
import { Slide4VideoQuiz } from './components/slide4-video-quiz/slide4-video-quiz';
import { Slide5Vocabulary } from './components/slide5-vocabulary/slide5-vocabulary';
import { Slide6NewLanguage } from './components/slide6-new-language/slide6-new-language';
import { Slide7Practice } from './components/slide7-practice/slide7-practice';

@Component({
  imports: [Slide1Intro, Slide2Warmup,Slide3VideoQuiz, Slide4VideoQuiz, Slide5Vocabulary, Slide6NewLanguage, Slide7Practice],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}