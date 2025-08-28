import { Component } from '@angular/core';
import { MateriasService } from '../../services/materias.service';
import { Materia } from '../../models/Materia.model';
import { TokenService } from '../../services/token.service';
import { RegistrosService } from '../../services/registros.service';
import { Registro, RegistroOnlyMateria } from '../../models/Registro.model';
import {  Router } from '@angular/router';
import { NotificacionesComponent } from '../notificaciones/notificaciones.component';
@Component({
  selector: 'app-registros',
  imports: [NotificacionesComponent],
  templateUrl: './registros.component.html',
  styleUrl: './registros.component.css'
})
export class RegistrosComponent {

  materias:Materia [] = [];
  materiaSeleccionada:Materia | null = null;
  registrosCount:number = 0;
  ListaRegistros:Registro[] = [];
  registro:RegistroOnlyMateria = {} as RegistroOnlyMateria;

  show:boolean = false;
  type: 'success' | 'error' = 'success';
  Message:string = "";
  
  constructor(
    private readonly materiasService:MateriasService,
    private readonly tokenService:TokenService,
    private readonly registrosService:RegistrosService,
    private readonly router:Router
  ) { 
    let token = this.tokenService.getToken();
    this.materiaSeleccionada = null;
    if(token){
      this.materiasService.getAllMaterias(token).subscribe({
      next: (materias) => {
        console.log('Materias data fetched successfully:', materias);
        this.materias = materias.data;
      }
      ,error: (err) => {
        console.error('Error fetching materias data:', err);
        this.show = true;
          this.Message ="Error fetching materias data.";
          this.type = "error";
      }
    });
    
    this.registrosService.getCounRegistrosByEstudiante(token || '').subscribe({
      next: (res) => {
        this.registrosCount = res.data.length;
        this.ListaRegistros = res.data;
        
      } ,error: (err) => {
        console.error('Error fetching registros count:', err);
        this.show = true;
          this.Message ="Error fetching registros count.";
          this.type = "error";
      }
    });

    }
    
  }

  onMateriaChange(event:any) {
    
    this.materiaSeleccionada = this.materias.find(materia => materia.id === event.target.value) || null;
    
  }

  CrearRegistro(){
    if(this.canCreateRegistro()){
      if(this.materiaSeleccionada){
      let token = this.tokenService.getToken();
      if(token){
        this.registro.IdMateria = this.materiaSeleccionada.id;
        this.registrosService.CrearRegistro(token,this.registro).subscribe({
          next: (res) => {
            console.log('Registro creado exitosamente:', res);
            this.show = true;
          this.Message ="Registro creado exitosamente.";
          this.type = "success";
            this.router.navigate(['/']);
          } ,error: (err) => {
            console.error('Error creando el registro:', err);
            this.show = true;
          this.Message ="Error creando el registro.";
          this.type = "error";
          }
        });
      }
    }
    }else{
      console.log("No se puede crear el registro, ya existe uno igual.")
      this.show = true;
          this.Message ="No se puede crear el registro, ya existe uno igual.";
          this.type = "error";
    }
    
  }

  canCreateRegistro():boolean{
    if(this.materiaSeleccionada){
      let existe = this.ListaRegistros.find(registro => registro.idMateria === this.materiaSeleccionada?.id || registro.materia.idProfesor === this.materiaSeleccionada?.idProfesor);
      if(existe){
        return false;
      }else{
        return true;
      }
    }
    return false;
  }

closeNotificacion(){
    this.show = false;
  }

}
