import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-personaje',
  imports: [],
  templateUrl: './personaje.html',
  styleUrl: './personaje.css',
})
export class Personaje {
  private personajeService = inject(Personaje);
  personaje = this.personajeService.obtenerPersonajes();

}

