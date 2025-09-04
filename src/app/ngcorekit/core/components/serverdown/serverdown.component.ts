import { Component, OnInit } from '@angular/core';
import { UtilityService } from '../../services/utilityservice/utility.service';

@Component({
  selector: 'app-serverdown',
  imports: [],
  templateUrl: './serverdown.component.html',
  styleUrl: './serverdown.component.css'
})
export class ServerdownComponent implements OnInit {

  serverDown: boolean = false;
  constructor(public _utilityService: UtilityService) { }

  ngOnInit() {
    this.checkServerRunning()
  }

  checkServerRunning() {
    this._utilityService.checkApiStatus().subscribe((response) => {
      response === false ? this.serverDown = true : this.serverDown;
    });
  }

}
