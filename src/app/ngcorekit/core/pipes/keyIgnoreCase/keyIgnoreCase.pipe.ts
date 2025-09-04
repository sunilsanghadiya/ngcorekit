import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'keyIgnoreCase'
})
export class KeyIgnoreCasePipe implements PipeTransform {

  //avoid case sensetive

  transform<T>(items: T[], searchText: string, key?: keyof T): T[] {
    if (!items) return [];
    if (!searchText) return items;

    const lowerSearchText = searchText.toLowerCase();

    return items.filter(item => {
      let valueToCheck: string;

      if (key && item[key] != null) {
        valueToCheck = String(item[key]);
      } else {
        valueToCheck = JSON.stringify(item);
      }

      return valueToCheck.toLowerCase().includes(lowerSearchText);
    });
  }

}
