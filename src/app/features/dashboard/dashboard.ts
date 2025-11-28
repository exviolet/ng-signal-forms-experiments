import { Component, inject, OnInit, signal } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartEvent, ChartType } from 'chart.js';
import { PlayerService, Player } from './player.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private playerService = inject(PlayerService);

  isLoaded = signal(false);
  playerName = signal('');

  public radarChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
          color: '#9B9B9B',
          backdropColor: 'rgba(255, 255, 255, 0)',
        },
        grid: {
          color: '#4D4D4D',
        },
        angleLines: {
          color: '#4D4D4D',
        },
        pointLabels: {
          color: '#9B9B9B',
        },
      },
    },
    elements: {
      line: {
        borderWidth: 1,
      },
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
    },
  };

  public radarChartType: ChartType = 'radar';

  public radarChartData: ChartData<'radar'> = {
    labels: ['Speed', 'Strikes', 'Passes', 'Dribbling', 'Defense', 'Physical'],
    datasets: [{ data: [], label: 'Loading...' }],
  };

  ngOnInit(): void {
    this.loadPlayerData();
  }

  loadPlayerData() {
    this.playerService.getPlayerStats().subscribe({
      next: (player: Player) => {
        this.playerName.set(`${player.first_name} ${player.last_name}`);

        const stats = [
          player.specifications.speed,
          player.specifications.strikes,
          player.specifications.passes,
          player.specifications.dribbling,
          player.specifications.defense,
          player.specifications.physical_training,
        ];

        this.radarChartData = {
          labels: ['Speed', 'Strikes', 'Passes', 'Dribbling', 'Defense', 'Physical'],
          datasets: [
            {
              data: stats,
              label: `${player.username} Stats`,
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              borderColor: 'rgba(54, 162, 235, 1)',
              pointBackgroundColor: 'rgba(54, 162, 235, 1)',
              pointBorderColor: '#fff',
              pointHoverBackgroundColor: '#fff',
              pointHoverBorderColor: 'rgba(54, 162, 235, 1)',
            },
          ],
        };

        this.isLoaded.set(true);
      },
      error: (err) => console.error('Ошибка загрузки данных:', err),
    });
  }
}
