import { Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '../../services/translateService/translate.service';

@Pipe({
  name: 'jsonKeyViewer',
  pure: false
})
export class JsonKeyViewerPipe implements PipeTransform {

  constructor(private _translationService: TranslateService) { }

  transform(keyPath: string): string {
    return this._translationService.getTranslation(keyPath);
  }

}
