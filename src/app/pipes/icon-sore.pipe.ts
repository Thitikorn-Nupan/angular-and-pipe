import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'iconSore'
})
export class IconSorePipe implements PipeTransform {

  // Add your transformation logic here
  // Note this function when you used custom pipe as  ... | iconSore So, this case return string
  transform(score:number): string {
    if (score >= 0.50) return 'https://img.icons8.com/?size=100&id=O9gFFs8Wy3Cf&format=png&color=000000'
    else return 'https://img.icons8.com/?size=100&id=S7l4pxBr45nJ&format=png&color=000000'
  }

}
