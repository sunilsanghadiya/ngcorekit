import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-cypress-test',
  imports: [ReactiveFormsModule],
  templateUrl: './cypress-test.component.html',
  styleUrl: './cypress-test.component.css'
})
export class CypressTestComponent implements OnInit {

  cypressTestForm!: FormGroup;
  formValues: any;

  constructor(
    private _formBuilder: FormBuilder
  ) { }

  ngOnInit() {
    this.prepareCypressTestForm();
  }

  prepareCypressTestForm() {
    this.cypressTestForm = this._formBuilder.group({
      fieldOne: [],
      fieldTwo: []
    })
  }

  submit() {
    if (this.cypressTestForm.invalid) return;
    const formValue = this.cypressTestForm.getRawValue();
    this.formValues.push(formValue);
  }

  get f() { return this.cypressTestForm.controls };
}
