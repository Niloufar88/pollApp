import { Service } from '@angular/core';

@Service()
export class SurveyDates {
  convertDate(date: string | undefined) {
    if (!date) return null;
    const parts = date?.split('.');
    const day = parts[0];
    const month = parts[1];
    const year = parts[2];

    return year + '-' + month + '-' + day;
  }

  getToday(): string {
    const now = new Date();
    const year = String(now.getFullYear());
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  getStatusText(endDate: string | null): string | null {
    if (!endDate) return `No End Date.`;

    if (this.isSurveyActive(endDate)) return this.getEndTextFor(endDate);
    else return this.getPassedTextFor(endDate);
  }

  isSurveyActive(endDate: string | null): boolean {
    if (!endDate) return true;

    return endDate >= this.getToday();
  }

  formatDate(date: string | null): string {
    if (!date) return '';

    const parts = date.split('-');
    const year = parts[0];
    const month = parts[1];
    const day = parts[2];

    return `${day}.${month}.${year}`;
  }

  getDaysLeft(endDate: string): number {
    const today = new Date(this.getToday());
    const end = new Date(endDate);
    const miliSecondsLeft = end.getTime() - today.getTime();
    const miliSecondsPerDay = 24 * 60 * 60 * 1000;

    return Math.round(miliSecondsLeft / miliSecondsPerDay);
  }

  getPassedDays(endDate: string): number {
    const today = new Date(this.getToday());
    const ended = new Date(endDate);
    const miliSecondPassed = today.getTime() - ended.getTime();
    const miliSecondsPerDay = 24 * 60 * 60 * 1000;

    return Math.round(miliSecondPassed / miliSecondsPerDay);
  }

  getEndText(daysLeft: number): string | null {
    if (daysLeft < 0) return null;
    if (daysLeft === 0) return `Ends today`;
    else if (daysLeft === 1) return `Ends in ${daysLeft} Day`;
    else return `Ends in ${daysLeft} Days`;
  }

  getPassedText(daysPassed: number): string | null {
    if (daysPassed <= 0) return null;
    if (daysPassed === 1) return `Ended Yesterday`;
    else return `Ended ${daysPassed} Days ago`;
  }

  getPassedTextFor(endedDate: string): string | null {
    const daysPassed = this.getPassedDays(endedDate);
    return this.getPassedText(daysPassed);
  }

  getEndTextFor(endDate: string): string | null {
    const daysLeft = this.getDaysLeft(endDate);
    return this.getEndText(daysLeft);
  }
}
