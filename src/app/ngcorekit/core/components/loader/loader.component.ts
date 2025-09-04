import { Component } from '@angular/core';
import { UtilityService } from '../../services/utilityservice/utility.service';

@Component({
  selector: 'app-loader',
  imports: [],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.css'
})
export class LoaderComponent {

  constructor(public _utilityService: UtilityService) { }
}
