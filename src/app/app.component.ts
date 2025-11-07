import { Component } from '@angular/core';
import { ComponenteComponent } from './componente/componente.component';
import { RouterModule } from '@angular/router';
import { ComponenteHijoComponent } from './componente-hijo/componente-hijo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ComponenteComponent, ComponenteHijoComponent, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  show = true;
}
