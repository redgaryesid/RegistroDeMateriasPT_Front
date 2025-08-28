import { Component } from '@angular/core';
import { FormBuilder, Validators,ReactiveFormsModule } from '@angular/forms';
import { LoginService } from '../../../../services/login.service';
import { Router, RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-form-login',
  imports: [ReactiveFormsModule,RouterLinkWithHref],
  templateUrl: './form-login.component.html',
  styleUrl: './form-login.component.css'
})
export class FormLoginComponent {

  form;
  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly loginService: LoginService,
    private readonly router: Router
  ) { 
    this.form = this.formBuilder.nonNullable.group({
      email: ['', [ Validators.required]]
    });
  }
  doLogin() {
    console.log('Form value:', this.form.getRawValue());
    if (this.form.invalid) {
      console.log('Form is invalid');
      return;
    }
    const { email } = this.form.getRawValue();
    this.loginService.login(email).subscribe({
      next: (response) => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Login failed:', error);
      }
    });
  }
}
