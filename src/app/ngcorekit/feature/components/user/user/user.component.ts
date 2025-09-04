import { OverlayModule } from '@angular/cdk/overlay';
import { ChangeDetectorRef, Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { TranslateService } from 'src/app/ngcorekit/core/services/translateService/translate.service';
import { RouteEncryptionService } from '../../../../core/services/routeEncryptionService/routeEncryption.service';
import { ToastService } from '../../../../core/services/toastService/toast.service';
import { JsonKeyViewerPipe } from 'src/app/ngcorekit/core/pipes/jsonKeyViewer/jsonKeyViewer.pipe';
import { DialogService } from '../../../../core/services/dialogService/dialog.service';
import { UserApiService } from '../../../apiServices/userapiservice/userapi.service';
import { UserdialogComponent } from '../userdialog/userdialog.component';
// import { ImgComponent } from '../../../../core/components/img/img.component';

@Component({
  selector: 'app-user',
  imports: [
    OverlayModule,
    RouterModule,
    JsonKeyViewerPipe
    // ImgComponent
],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {

  posts: any;
  postById: any;
  photos: any;
  photoById: any;
  currentLang = 'en';

  constructor(
    private _dialogService: DialogService,
    private _toastService: ToastService,
    private _routeEncryptionService: RouteEncryptionService,
    private _router: Router,
    private _userApiService: UserApiService,
    private cd: ChangeDetectorRef,
    private _translateService: TranslateService
  ) { }

  openLogin() {
    const dialogRef = this._dialogService.open(UserdialogComponent, {
      title: 'User Info'
    });

    dialogRef.afterClosed$.subscribe((result: any) => {
      if (result?.action === 'save') {
      } else if (result?.action === 'cancel') {
      }
    });
  }

  showSuccess(): void {
    this._toastService.success('Operation completed successfully!', 'Success', 3000);
  }

  showError(): void {
    this._toastService.error('Something went wrong!', 'Error', 3000);
  }

  showInfo(): void {
    this._toastService.info('Here is some information for you.', 'Info', 3000);
  }

  showWarning(): void {
    this._toastService.warning('Please be careful with this action.', 'Warning', 3000);
  }

  checkEncrypt() {
    const id = '1';
    this._routeEncryptionService.encrypt(id).subscribe((res: any) => {
      this._router.navigateByUrl(`/user/test/${res}`);
    })
  }

  checkEncrypt2() {
    const id = '2';
    this._routeEncryptionService.encrypt(id).subscribe((res: any) => {
      this._router.navigateByUrl(`/user/check/${res}`);
    })
  }

  getPosts() {
    this._userApiService.getPosts().subscribe({
      next: (response: any) => {
        if (response) {
          this.posts = response;
        }
      },
      error: (error: any) => {
        console.log(error)
      }
    })
  }

  GetPostById() {
    this._userApiService.getPostById({ id: 1 }).subscribe({
      next: (response: any) => {
        if (response) {
          this.postById = response;
        }
      },
      error: (error: any) => {
        console.log(error)
      }
    })
  }

  GetPhotos() {
    this._userApiService.getPhotos().subscribe({
      next: (response: any) => {
        if (response) {
          this.photos = response;
        }
      },
      error: (error: any) => {
        console.log(error)
      }
    })
  }

  GetPhotoById() {
    this._userApiService.getPhotoById({ id: 1 }).subscribe({
      next: (response: any) => {
        if (response) {
          this.photoById = response;
        }
      },
      error: (error: any) => {
        console.log(error)
      }
    })
  }


  changeLanguage(e: any) {
    if (e) {
      const lang = e.target.value;
      if (lang !== localStorage.getItem('lang')) {
        localStorage.setItem('lang', lang);
        this._translateService.setLanguage(lang).then(() => {
          this.cd.detectChanges();
        });
      }
    }
  }
}
