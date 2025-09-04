import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';
import { LoaderComponent } from './ngcorekit/core/components/loader/loader.component';
import { ToastComponent } from "./ngcorekit/core/components/toast/toast/toast.component";
import { TranslateService } from './ngcorekit/core/services/translateService/translate.service';
import { UtilityService } from './ngcorekit/core/services/utilityservice/utility.service';
import { HomeComponent } from './ngcorekit/feature/components/home/home.component';

@Component({
  selector: 'app-root',
  imports: [
    HomeComponent,
    LoaderComponent,
    ToastComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  title = 'ngCoreKit';
  currentLang = 'en';

  constructor(
    private router: Router,
    private _utilityService: UtilityService,
    private _translateService: TranslateService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.showLoaderOnRouteChange();
  }

  ngOnInit() {
    this.loadLanguage();
     
  }

  translate(key: string): string {
    return this._translateService.getTranslation(key);
  }


  private showLoaderOnRouteChange() {
    this.router.events.subscribe((event: any) => {
      if (event instanceof NavigationStart) {
        this._utilityService.show(true);
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this._utilityService.hide(false);
      }
    });
  }

  private loadLanguage() {
    const storedLang = localStorage.getItem('lang') || 'en';
    this.currentLang = storedLang;
    this._translateService.setLanguage(this.currentLang);
    this._translateService.language$.subscribe(lang => {
      this.currentLang = lang;
    });
  }

}
