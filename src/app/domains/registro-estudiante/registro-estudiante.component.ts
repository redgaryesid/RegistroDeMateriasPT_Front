import { Component } from '@angular/core';
import { FormBuilder, Validators,ReactiveFormsModule } from '@angular/forms';
import { EstudianteService } from '../../services/estudiante.service';
import { Estudiante } from '../../models/Estudiante.model';
import { Router} from '@angular/router';
import { NotificacionesComponent } from '../notificaciones/notificaciones.component';

@Component({
  selector: 'app-registro-estudiante',
  imports: [ReactiveFormsModule,NotificacionesComponent],
  templateUrl: './registro-estudiante.component.html',
  styleUrl: './registro-estudiante.component.css'
})
export class RegistroEstudianteComponent {

   form;
   estudiante:Estudiante = {} as Estudiante;

   show:boolean = false;
  type: 'success' | 'error' = 'success';
  Message:string = "";
  
   
  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly estudianteService:EstudianteService,
    private readonly router:Router
  ) { 
    this.form = this.formBuilder.nonNullable.group({
      email: ['', [ Validators.required]],
      nombre:['',[Validators.required]]
    });
  }
 
  CrearEstudiante(){
    if(this.form.invalid){
      console.log("Campos invalidos")
      this.show = true;
        this.Message ='Campos invalidos';
        this.type = "error";
      
    }else{
      const {email,nombre} = this.form.getRawValue();
      this.estudiante.correo = email;
      this.estudiante.nombre = nombre;
      this.estudiante.id = "";
      this.estudianteService.CrearEstudiante(this.estudiante).subscribe({
        next:(response) =>{
          console.log(response)
          if(response.success){
            this.show = true;
        this.Message ='Registro exitoso';
        this.type = "success";
            this.router.navigate(['/']);
          }else{
            this.show = true;
        this.Message ='El correo ya se encuentra registrado';
        this.type = "error";
          }
          
        },
        error:(error)=>{
          console.log(error)
          this.show = true;
          this.Message ='Error';
          this.type = "error";
        }
      });
    }
    
  }

  closeNotificacion(){
    this.show = false;
  }
}
