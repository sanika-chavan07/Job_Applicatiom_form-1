import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = 'Job_Application_Form';

  submitted = false;

  skills = {
    html: false,
    css: false,
    js: false,
    angular: false
  };

  @ViewChild('JobForm')
  JobForm!: NgForm;

  isSkillSelect(): boolean {
    return Object.values(this.skills).some(skill => skill);
  }

  onjobsubmit() {

    this.submitted = true;

    if (!this.isSkillSelect()) {
      return this.JobForm.control.markAllAsTouched();
    }

    if (this.JobForm.invalid) {
      return this.JobForm.control.markAllAsTouched();
    }

    console.log(this.JobForm.value);

    this.JobForm.reset();

    this.skills = {
      html: false,
      css: false,
      js: false,
      angular: false
    };

    this.submitted = false;
  }
}