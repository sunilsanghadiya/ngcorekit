import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouteEncryptionService } from '../../services/routeEncryptionService/routeEncryption.service';

@Component({
  selector: 'app-test',
  imports: [],
  templateUrl: './test.component.html',
  styleUrl: './test.component.css'
})
export class TestComponent implements OnInit {

  ngOnInit(): void {
    const decryptedId = history.state?.decryptedParams?.id;
    if (decryptedId) {
      console.log('Decrypted ID from state:', decryptedId);
    } else {
      const decryptedId = this.route.snapshot.paramMap.get('id');
      this._routeEncryptionService.decrypt(decryptedId ?? '').subscribe(decrypted => {
        console.log('Fallback decrypted:', decrypted);
      });
    }
  }

  constructor(private route: ActivatedRoute, public _routeEncryptionService: RouteEncryptionService) {
    
  }

}
