import { Pipe, PipeTransform } from '@angular/core';
import { UtilityService } from '../../services/utilityservice/utility.service';

@Pipe({
  name: 'truncateWithTooltip'
})
export class TruncateWithTooltipPipe implements PipeTransform {

  constructor(private _utilityService: UtilityService) { }

  transform(value: string, limit: number = this._utilityService.textTruncateLimit, showTooltip: boolean = true): string {
    if (!value) return '';
    const truncated = value.length > limit ? `${value.substring(0, limit)}...` : value;
    return showTooltip ? truncated : truncated.replace(/"/g, '&quot;'); // to avoid HTML issue
  }

}
