import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-notificaciones',
  imports: [],
  templateUrl: './notificaciones.component.html',
  styleUrl: './notificaciones.component.css'
})
export class NotificacionesComponent {
@Input() type: 'success' | 'error' = 'success';
  @Input() Message: string = "Error";

  @Output() isOpen =new EventEmitter<boolean>();

  closeMessagge(){
    this.isOpen.emit(false);
  }
}
