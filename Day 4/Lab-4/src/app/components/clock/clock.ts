import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  OnChanges,
  SimpleChanges,
  Input,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-clock',
  standalone: true,
  template: `
    <div
      style="text-align: center; margin-top: 50px; padding: 40px; background-color: #222; color: #0f0; border-radius: 10px;"
    >
      <h1>Live Clock</h1>
      <h2 style="font-size: 4rem; margin: 0;">{{ currentTime() }}</h2>
    </div>
  `,
})
export class Clock implements OnInit, OnDestroy, AfterViewInit, OnChanges {
  @Input() dummyInput?: string;

  currentTime = signal(new Date().toLocaleTimeString());
  intervalId: any;

  ngOnChanges(changes: SimpleChanges): void {
    console.log('OnChanges:', changes);
  }

  ngOnInit(): void {
    console.log('ngOnInit: Clock started.');
    this.intervalId = setInterval(() => {
      this.currentTime.set(new Date().toLocaleTimeString());
    }, 1000);
  }

  ngAfterViewInit(): void {
    console.log('ngAfterViewInit: View initialized.');
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy: Clock destroyed.');
    clearInterval(this.intervalId);
  }
}
