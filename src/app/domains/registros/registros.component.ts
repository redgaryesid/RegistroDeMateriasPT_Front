import { Component } from '@angular/core';
import { MateriasService } from '../../services/materias.service';
import { Materia } from '../../models/Materia.model';
import { TokenService } from '../../services/token.service';
import { RegistrosService } from '../../services/registros.service';
import { Registro, RegistroOnlyMateria } from '../../models/Registro.model';
import {  Router } from '@angular/router';
@Component({
  selector: 'app-registros',
  imports: [],
  templateUrl: './registros.component.html',
  styleUrl: './registros.component.css'
})
export class RegistrosComponent {

  materias:Materia [] = [];
  materiaSeleccionada:Materia | null = null;
  registrosCount:number = 0;
  ListaRegistros:Registro[] = [];
  registro:RegistroOnlyMateria = {} as RegistroOnlyMateria;
  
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
      }
    });
    
    this.registrosService.getCounRegistrosByEstudiante(token || '').subscribe({
      next: (res) => {
        console.log('Registros count fetched successfully:', res);
        this.registrosCount = res.data.length;
        this.ListaRegistros = res.data;
        console.log("this.registrosCount",this.registrosCount)
      } ,error: (err) => {
        console.error('Error fetching registros count:', err);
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
            this.router.navigate(['/']);
          } ,error: (err) => {
            console.error('Error creando el registro:', err);
          }
        });
      }
    }
    }else{
      console.log("No se puede crear el registro, ya existe uno igual.")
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



}
