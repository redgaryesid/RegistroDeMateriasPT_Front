import { Component } from '@angular/core';
import { FormBuilder, Validators,ReactiveFormsModule } from '@angular/forms';
import { EstudianteService } from '../../services/estudiante.service';
import { Estudiante } from '../../models/Estudiante.model';
import { Router} from '@angular/router';

@Component({
  selector: 'app-registro-estudiante',
  imports: [ReactiveFormsModule],
  templateUrl: './registro-estudiante.component.html',
  styleUrl: './registro-estudiante.component.css'
})
export class RegistroEstudianteComponent {

   form;
   estudiante:Estudiante = {} as Estudiante;
  
   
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
      
    }else{
      const {email,nombre} = this.form.getRawValue();
      this.estudiante.correo = email;
      this.estudiante.nombre = nombre;
      this.estudiante.id = "";
      this.estudianteService.CrearEstudiante(this.estudiante).subscribe({
        next:(response) =>{
          console.log(response)
          this.router.navigate(['/']);
        },
        error:(error)=>{
          console.log(error)
        }
      });
    }
    
  }
}
