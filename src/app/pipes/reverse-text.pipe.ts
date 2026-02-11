import { Pipe, PipeTransform } from '@angular/core';

/**
  Creating a custom pipe in Angular involves generating a pipe class and implementing
  the PipeTransform interface and its transform method. Pipes are a great way to format data consistently in your templates.
*/
@Pipe({
  name: 'reverseText'
})
export class ReverseTextPipe implements PipeTransform {

  // Add your transformation logic here
  // Note this function when you used custom pipe as  ... | reverseText So, this case return string
  transform(value:string): string {
    if (!value) return '';
    return value.split('').reverse().join('');
  }

}
