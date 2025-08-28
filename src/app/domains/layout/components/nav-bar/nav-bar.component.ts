import { Component } from '@angular/core';
import { TokenService } from '../../../../services/token.service';
import { RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLinkWithHref],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {

  constructor(
    private readonly tokenService:TokenService,
  ) { }
logout() {
    this.tokenService.removeToken();
    window.location.reload();
  }
}
