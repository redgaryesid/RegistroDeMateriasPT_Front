import { Component } from '@angular/core';
import { TokenService } from '../../services/token.service';
import { RegistrosService } from '../../services/registros.service';
import { Registro } from '../../models/Registro.model';
import { ModalComponent } from '../modal/modal.component';
import { NotificacionesComponent } from '../notificaciones/notificaciones.component';

@Component({
  selector: 'app-home',
  imports: [ModalComponent,NotificacionesComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  registros:Registro[] = [];

  isModalOpen = false;
  registroSeleccionada:Registro = {} as Registro;

  show:boolean = false;
  type: 'success' | 'error' = 'success';
  Message:string = "";

  

  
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
        this.show = true;
          this.Message ='Error fetching registros count';
          this.type = "error";
      }
    });
  }

  eliminarRegistro(id:string){
    console.log("Eliminar registro con id:",id)
    this.registrosService.DeleteRegistroById(this.tokenService.getToken() || '',id).subscribe({
      next: (res) => {
        console.log('Registro eliminado exitosamente:', res);
        this.show = true;
          this.Message ='Registro eliminado exitosamente';
          this.type = "success";
        // Actualizar la lista de registros después de eliminar
        this.registros = this.registros.filter(registro => registro.id !== id);
      } ,error: (err) => {
        console.error('Error eliminando el registro:', err);
        this.show = true;
          this.Message ='Error eliminando el registro';
          this.type = "error";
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

  closeNotificacion(){
    this.show = false;
  }
}
