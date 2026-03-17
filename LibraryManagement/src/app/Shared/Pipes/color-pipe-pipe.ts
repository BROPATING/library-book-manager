import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'colorPipe',
})
export class ColorPipePipe implements PipeTransform {

  transform(fine: any): string {
  if (fine === null || fine === undefined || fine === '') {
    return '#2ed573'; // Green
  }

  const value = Number(fine);

  if (value <= 0) {
    return '#2ed573'; // Neon Green
  } else if (value > 20) {
    return '#ff4757'; // Neon Red
  } else {
    return '#ffa502'; // Amber
  }
}
}
