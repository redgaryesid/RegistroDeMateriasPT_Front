import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Estudiante } from '../../models/Estudiante.model';
import { TokenService } from '../../services/token.service';
import { EstudianteService } from '../../services/estudiante.service';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';

@Component({
  selector: 'app-layout',
  imports: [RouterModule,NavBarComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  estudiante:Estudiante | null = null;

  constructor(
    private readonly tokenService:TokenService,
    private readonly estudianteService:EstudianteService
  ) {
    this.getEstudianteData();
  }

  getEstudianteData() {
    const token = this.tokenService.getToken();
    if (token) {
      this.estudianteService.getEstudianteByToken(token).subscribe({
        next: (estudiante) => {
          console.log('Estudiante data fetched successfully:', estudiante);
          this.estudiante = estudiante.data;
        },
        error: (err) => {
          console.error('Error fetching estudiante data:', err);
          this.tokenService.removeToken();
          window.location.reload();
        }
      });
    }
  }

  

}
