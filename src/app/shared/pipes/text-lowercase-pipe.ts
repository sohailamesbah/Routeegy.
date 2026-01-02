import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'textLowercase'
})
export class TextLowercasePipe implements PipeTransform {

  transform(value: string ): string {
    return value.toLowerCase()
  }

}
