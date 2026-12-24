import { Component } from '@angular/core';
import { Slide1Intro } from './components/slide1-intro/slide1-intro';
import { Slide2Warmup } from './components/slide2-warmup/slide2-warmup';

@Component({
  imports: [Slide1Intro, Slide2Warmup],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}