import { Component } from '@angular/core';
import { TokenService } from '../../services/token.service';
import { RegistrosService } from '../../services/registros.service';
import { Registro } from '../../models/Registro.model';
import { ModalComponent } from '../modal/modal.component';
import { Materia } from '../../models/Materia.model';

@Component({
  selector: 'app-home',
  imports: [ModalComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  registros:Registro[] = [];

  isModalOpen = false;
  registroSeleccionada:Registro = {} as Registro;

  

  
  constructor(
    private readonly tokenService:TokenService,
    private readonly registrosService:RegistrosService,
  ){
    let token = this.tokenService.getToken();
    this.registrosService.getCounRegistrosByEstudiante(token || '').subscribe({
      next: (res) => {
        console.log('Registros count fetched successfully:', res);
        this.registros = res.data;
        console.log("this.registrosCount",this.registros)
      } ,error: (err) => {
        console.error('Error fetching registros count:', err);
      }
    });
  }

  eliminarRegistro(id:string){
    console.log("Eliminar registro con id:",id)
    this.registrosService.DeleteRegistroById(this.tokenService.getToken() || '',id).subscribe({
      next: (res) => {
        console.log('Registro eliminado exitosamente:', res);
        // Actualizar la lista de registros después de eliminar
        this.registros = this.registros.filter(registro => registro.id !== id);
      } ,error: (err) => {
        console.error('Error eliminando el registro:', err);
      }
    });
  }

  openModal(idRegistro:string) {
    this.isModalOpen = true;
    this.registroSeleccionada = this.registros.filter(registro=>registro.id==idRegistro)[0];
    console.log(this.registroSeleccionada,"this.registroSeleccionada")
  }

  closeModal() {
    this.isModalOpen = false;
  }
}
