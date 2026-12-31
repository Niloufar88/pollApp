import { Component, inject, OnInit, signal } from '@angular/core';
import { Questionare } from '../../services/questionare';

@Component({
  imports: [],
  selector: 'app-ending-soon-surveys',
  styleUrl: './ending-soon-surveys.scss',
  templateUrl: './ending-soon-surveys.html',
})
export class EndingSoonSurveys implements OnInit {
  questionare = inject(Questionare);

  surveys = signal<any[]>([]);

  async ngOnInit() {
    const rows = await this.questionare.loadEndingSoonRows();
    if (rows) this.surveys.set(rows);

    console.log(this.questionare.formatDate('2027-01-02'));
  }

  getEndTextFor(endDate: string): string | null {
    const daysLeft = this.questionare.getDaysLeft(endDate);
    return this.questionare.getEndText(daysLeft);
  }
}
