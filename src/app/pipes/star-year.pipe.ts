import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'starYear'
})
export class StarYearPipe implements PipeTransform {

  // Add your transformation logic here
  // Note this function when you used custom pipe as  ... | startYear So, this case return string
  transform(value: number): string {
    const star: any = '⭐️'
    let totalStar = ''
    for (let i : number = 1; i <= value; i++) {
      totalStar += ' '+star
    }
    return totalStar;
  }

}
