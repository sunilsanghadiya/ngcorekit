import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthApiService } from '../../apiServices/authApiService/authApi.service';
import { ToastService } from 'src/app/ngcorekit/core/services/toastService/toast.service';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {

  registerForm!: FormGroup;
  

  constructor(
    private _authApiService: AuthApiService,
    private _formBuilder: FormBuilder,
    private _toastService: ToastService
  ) { }

  ngOnInit() {
    
  }

  createRegisterForm() {
    this.registerForm = this._formBuilder.group({
      id: [0],
      email: [null, [Validators.required]],
      password: [null, [Validators.required]],
      confirmPassword: [null, [Validators.required]]
    })
  }

  register() {
    if(this.registerForm.invalid) return;

    const formValue = this.registerForm.getRawValue();

    let payload: any = {
      id: 0,
      email: formValue?.email,
      password: formValue?.password,
      confirmPassword: formValue?.confirmPassword
    }

    this._authApiService.register(payload).subscribe({
      next: (response: any) => {
        if(response) {
          this._toastService.success('Congratulation you have successfully registered', 'Success');
        }
      },
      error: (error: any) => {
        console.log(error);
        this._toastService.error('Something want wrong', 'Internal server error');
      }
    })
  }

}
