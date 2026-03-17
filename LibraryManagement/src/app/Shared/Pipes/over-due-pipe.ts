import { Pipe, PipeTransform } from '@angular/core';
import { Issue } from '../../Models/issue-model';

@Pipe({
  name: 'overDue',
  standalone: true,
  pure: true
})
export class OverDuePipe implements PipeTransform {

  transform(issue: Issue): 'active' | 'overdue' | 'returned' {
    if (issue.status === 'returned') return 'returned';

    const today = new Date();
    const dueDate = new Date(issue.dueDate);

    return dueDate < today ? 'overdue' : 'active';
  }

}
