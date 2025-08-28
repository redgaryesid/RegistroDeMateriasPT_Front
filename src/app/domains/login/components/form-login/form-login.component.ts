import { Component } from '@angular/core';
import { FormBuilder, Validators,ReactiveFormsModule } from '@angular/forms';
import { LoginService } from '../../../../services/login.service';
import { Router, RouterLinkWithHref } from '@angular/router';
import { DBService } from '../../../../services/db.service';
import { NotificacionesComponent } from '../../../notificaciones/notificaciones.component';

@Component({
  selector: 'app-form-login',
  imports: [ReactiveFormsModule,RouterLinkWithHref,NotificacionesComponent],
  templateUrl: './form-login.component.html',
  styleUrl: './form-login.component.css'
})
export class FormLoginComponent {

  form;
  show:boolean = false;
  type: 'success' | 'error' = 'success';
  Message:string = "";
  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly loginService: LoginService,
    private readonly router: Router,
    private readonly db:DBService
  ) { 
    this.form = this.formBuilder.nonNullable.group({
      email: ['', [ Validators.required]]
    });
  }
  doLogin() {
    console.log('Form value:', this.form.getRawValue());
    if (this.form.invalid) {
      console.log('Form is invalid');
      this.show = true;
        this.Message ='Form is invalid';
        this.type = "error";
      return;
    }
    const { email } = this.form.getRawValue();
    this.loginService.login(email).subscribe({
      next: (response) => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Login failed:', error);
        this.show = true;
        this.Message ='Login failed';
        this.type = "error";
      }
    });
  }

  IniciarBD(){
    this.db.createDB();
  }
  EliminarBD(){
    this.db.deleteDB();
  }

  closeNotificacion(){
    this.show = false;
  }
}
