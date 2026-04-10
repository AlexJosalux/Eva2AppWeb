import { Component, OnInit } from '@angular/core';
import { inject } from '@angular/core';
import { FuturamaService } from '../../services/futurama';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-staff',
  imports: [],
  templateUrl: './staff.html',
  styleUrl: './staff.css',
})
export class StaffComponent implements OnInit {
  private futuramaService = inject(FuturamaService);
  private cdr = inject(ChangeDetectorRef); 
  
  personajes: any[] = [];

  ngOnInit(): void {
    this.cargarStaff();
  }

  cargarStaff() {
    console.log('Cargando staff automáticamente...');
    this.futuramaService.getCharacters().subscribe({
      next: (data: any) => {
        // Accedemos a la propiedad .items que confirmamos en consola
        this.personajes = data.items || [];
        console.log('Personajes listos:', this.personajes);
        
        // Forzamos a Angular a pintar los cambios de inmediato
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('Error al cargar:', err);
      }
    });
  }
}
