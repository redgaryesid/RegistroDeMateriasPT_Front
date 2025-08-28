import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Registro } from '../../models/Registro.model';
import { RegistrosService } from '../../services/registros.service';
import { TokenService } from '../../services/token.service';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent {
 
@Output() isOpen =new EventEmitter<boolean>();
@Input() idMateria: string = '';

registros:Registro[] = [];
  data = [
    { nombre: 'Juan', edad: 22 },
    { nombre: 'María', edad: 28 },
    { nombre: 'Pedro', edad: 35 }
  ];

  constructor(
    private readonly tokenService:TokenService,
    private readonly registrosService:RegistrosService,
  ){
  
  }
  ngOnInit(){
    this.getEstudiantes()
  }
  getEstudiantes(){
    console.log(this.idMateria);
    var token = this.tokenService.getToken();
    if(token){
      this.registrosService.getEstudiantesInscritosPorMateria(token,this.idMateria).subscribe({
        next: (response)=>{
          console.log("response",response)
          this.registros = response.data;
        },error: (err) => {
          console.error('Error fetching registros count:', err);
        }
      });
    }
    
  }

  closeModal(){
    this.isOpen.emit(false);
  }
}
