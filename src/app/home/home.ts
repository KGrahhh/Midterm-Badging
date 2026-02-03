
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UpperCasePipe, TitleCasePipe, SlicePipe } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  providers: [UpperCasePipe, TitleCasePipe, SlicePipe]
})
export class Home {
  posts = [
    { title: 'Angular Tutorial', body: 'Learn Angular step by step' },
    { title: 'Standalone Components', body: 'Understand standalone components in Angular' },
  ];
}
