
import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe, TitleCasePipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css'],
  providers: [DatePipe, UpperCasePipe, TitleCasePipe]
})
export class About {
  currentDate: string;

  constructor(private datePipe: DatePipe) {
    this.currentDate = this.datePipe.transform(new Date(), 'short')!;
  }
}
