import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastService } from 'src/app/ngcorekit/core/services/toastService/toast.service';
import { customEmailValidator } from 'src/app/ngcorekit/core/validators/customEmailValidator';
import { Environment } from 'src/environments/environment.dev';
import { JsonKeyViewerPipe } from "../../../core/pipes/jsonKeyViewer/jsonKeyViewer.pipe";
import { AuthApiService } from '../../apiServices/authApiService/authApi.service';
import { LoginResponse } from '../../models/interfaces/loginResponse';
import { UtilityService } from 'src/app/ngcorekit/core/services/utilityservice/utility.service';


@Component({
  selector: 'app-login',
  imports: [
    RouterModule,
    ReactiveFormsModule,
    CommonModule,
    JsonKeyViewerPipe
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {

  loginResponse: any;
  loginForm!: FormGroup;
  accessTokenKey: string = Environment.accessToken

  constructor(
    private _authApiService: AuthApiService,
    public _formBuilder: FormBuilder,
    private _router: Router,
    private _toastService: ToastService,
    private _utilityService: UtilityService
  ) { }

  ngOnInit() {
    this.createLoginForm();
  }

  createLoginForm() {
    return this.loginForm = this._formBuilder.group({
      email: [null, [Validators.required, customEmailValidator]],
      password: [null, [Validators.required, Validators.minLength(6)]]
    })
  }

  login() {
    if (this.loginForm.invalid) {
      this._toastService.error("Email and password invalid", "Invalid");
      return
    };

    const formValue = this.loginForm.getRawValue();

    let payload = {
      email: formValue?.email,
      password: formValue?.password
    }

    this._authApiService.login(payload).subscribe({
      next: (response: LoginResponse) => {
        if (response.statusCode === 200) {
          if(response?.data?.accessToken) {
            localStorage.setItem(this.accessTokenKey, response?.data?.accessToken);
            this._router.navigate(['/profile']);
            this._toastService.success('Successfully LoggedIn', 'Success');
          }
        } else {
          this._toastService.warning(`Something wan't wrong! ${response.message}`, "Bad request", 5000);
          localStorage.clear();
        }
      },
      error: (error: any) => {
        console.log(error);
        this._toastService.error('Something want wrong', 'Internal server error');
        localStorage.clear();
      }
    })
  }

}
