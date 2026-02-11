import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'iconYear'
})
export class IconYearPipe implements PipeTransform {

  // Add your transformation logic here
  // Note this function when you used custom pipe as  ... | iconYear So, this case return string
  transform(value: number): string {
    if (value < 3) return 'https://img.icons8.com/?size=100&id=I3hdxOb4sHoy&format=png&color=000000';
    else return 'https://img.icons8.com/?size=100&id=vYInlDXPq3od&format=png&color=000000'
  }
}
