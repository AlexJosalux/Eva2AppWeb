import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import ChartsEmbedSDK from '@mongodb-js/charts-embed-dom';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit, AfterViewInit {

  // URL Base de tu proyecto en Atlas
  private sdk = new ChartsEmbedSDK({
    baseUrl: 'https://charts.mongodb.com/charts-covidecuador-vpiwptu'
  });

  // Los 5 IDs que confirmamos anteriormente
  chartIds: string[] = [
    '198c877e-bd11-4ba9-816e-5bf36f85df91',
    '7670220f-981f-4942-a5f5-a71e1a256fc2',
    'df0eb164-4f56-4d4e-8607-62782b2f1f5f',
    'da9354e9-1de7-4c3f-991d-d1b1e1613b79',
    'e7ee5913-d19b-4e1d-b5a9-807922a365b3'
  ];

  constructor() { }

  ngOnInit(): void { }

  ngAfterViewInit(): void {
    // Usamos un pequeño delay para asegurar que Angular terminó de pintar el HTML
    setTimeout(() => {
      this.renderAllCharts();
    }, 800);
  }

  renderAllCharts(): void {
    this.chartIds.forEach((id, index) => {
      const elementId = `chart-${index}`;
      const container = document.getElementById(elementId);
      
      if (container) {
        const chart = this.sdk.createChart({
          chartId: id,
          theme: 'light',
          autoRefresh: true
        });

        chart.render(container)
          .then(() => console.log(`Gráfico ${index + 1} renderizado correctamente`))
          .catch((err: any) => console.error(`Fallo al cargar ID ${id}:`, err));
      } else {
        console.error(`Error: No se encontró el div con id: ${elementId}`);
      }
    });
  }
}