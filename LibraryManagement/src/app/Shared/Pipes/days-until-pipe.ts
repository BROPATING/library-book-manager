import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'daysUntil',
  standalone: true,
  pure: true
})
export class DaysUntilPipe implements PipeTransform {

  transform(value: string | Date): string {
    if (!value) return '';

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(value);
    dueDate.setHours(0, 0, 0, 0);

    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return '1 day left';
    if (diffDays > 1) return `${diffDays} days left`;
    if (diffDays === -1) return '1 day overdue';
    
    return `${Math.abs(diffDays)} days overdue`;
  }

}
