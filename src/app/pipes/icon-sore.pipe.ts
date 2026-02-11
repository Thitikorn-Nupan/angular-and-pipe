import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'iconSore'
})
export class IconSorePipe implements PipeTransform {

  // Add your transformation logic here
  // Note this function when you used custom pipe as  ... | iconSore So, this case return string
  transform(score:number): string {
    if (score >= 0.50) return 'assets/icons/cr.png'
    else return 'assets/icons/icr.png'
  }

}
