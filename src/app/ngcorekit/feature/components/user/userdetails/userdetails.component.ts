import { Component } from '@angular/core';
import { UserApiService } from '../../../apiServices/userapiservice/userapi.service';

@Component({
  selector: 'app-userdetails',
  imports: [],
  templateUrl: './userdetails.component.html',
  styleUrl: './userdetails.component.css',
  providers: [
    UserApiService
  ]
})
export class UserdetailsComponent {

}
