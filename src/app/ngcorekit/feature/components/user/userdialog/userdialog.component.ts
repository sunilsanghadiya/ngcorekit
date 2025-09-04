import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserApiService } from '../../../apiServices/userapiservice/userapi.service';

@Component({
  selector: 'app-userdialog',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './userdialog.component.html',
  styleUrl: './userdialog.component.css'
})
export class UserdialogComponent implements OnInit {

  userPostsForm!: FormGroup;

  constructor(
    private _formBuilder: FormBuilder,
    private _userApiService: UserApiService
  ) { }

  ngOnInit() {
    this.prepareUserPostForm();
  }

  prepareUserPostForm() {
    this.userPostsForm = this._formBuilder.group({
      id: [],
      userId: [],
      title: [],
      body: []
    })
  }

  get f() { return this.userPostsForm.controls }

  onSave() {
    if (this.userPostsForm.invalid) {
      return;
    }
    let formData: any = this.userPostsForm.getRawValue()

    let payload: any = {
      id: 0,
      userId: 1,
      title: formData.title,
      body: formData.body
    }

    this._userApiService.post(payload).subscribe({
      next: (response: any) => {
        if (response) {
          console.log("Post success " + response)
        }
      },
      error: (error: any) => {
        console.log(error)
      }
    })
    return formData; // This will be passed as result
  }

  onCancel() {
    return { action: 'cancel' }; // This will be passed as result
  }

}
