import { Component, inject, OnInit, signal } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { PlayerService, Team, Player } from './player.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [BaseChartDirective, MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private playerService = inject(PlayerService);

  isLoaded = signal(false);
  teamName = signal('');
  players = signal<Player[]>([]);

  // Теперь здесь массив выбранных игроков
  selectedPlayers: Player[] = [];

  public radarChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 20, color: '#9B9B9B', backdropColor: 'transparent' },
        grid: { color: '#4D4D4D' },
        angleLines: {
          color: '#4D4D4D',
        },
        pointLabels: { font: { size: 12 }, color: '#9B9B9B' },
      },
    },
    plugins: {
      legend: { display: true, position: 'top' },
      tooltip: { enabled: true },
    },
  };

  public radarChartType: ChartType = 'radar';

  public radarChartData: ChartData<'radar'> = {
    labels: ['Speed', 'Strikes', 'Passes', 'Dribbling', 'Defense', 'Physical'],
    datasets: [],
  };

  ngOnInit(): void {
    this.loadTeamData();
  }

  loadTeamData() {
    this.playerService.getTeamStats().subscribe({
      next: (team: Team) => {
        this.teamName.set(team.name);
        this.players.set(team.players);

        // По умолчанию выбираем первых двух игроков для сравнения (или 11, если хочешь)
        if (team.players.length > 0) {
          // Берем первых двух игроков для старта
          this.selectedPlayers = team.players.slice(0, 2);
          this.updateChart();
        }

        this.isLoaded.set(true);
      },
      error: (err) => console.error('Ошибка:', err),
    });
  }

  // Метод вызывается при изменении выбора в Multi-Select
  onPlayersChange(players: Player[]) {
    this.selectedPlayers = players;
    this.updateChart();
  }

  updateChart() {
    // Маппим каждого выбранного игрока в отдельный Dataset
    const datasets = this.selectedPlayers.map((player, index) => {
      // Генерируем цвет для игрока (чтобы они отличались)
      const color = this.getColor(index);

      return {
        data: [
          player.specifications.speed,
          player.specifications.strikes,
          player.specifications.passes,
          player.specifications.dribbling,
          player.specifications.defense,
          player.specifications.physical_training,
        ],
        label: player.username, // Имя в легенде
        backgroundColor: color.bg, // Полупрозрачный фон
        borderColor: color.border, // Яркая граница
        pointBackgroundColor: color.border,
        pointBorderColor: '#fff',
      };
    });

    // Обновляем весь объект данных (иначе chart.js может не подхватить изменения)
    this.radarChartData = {
      labels: ['Speed', 'Strikes', 'Passes', 'Dribbling', 'Defense', 'Physical'],
      datasets: datasets,
    };
  }

  // Простая функция для выдачи разных цветов
  // В реальном проекте можно использовать массив предопределенных красивых цветов
  getColor(index: number) {
    const colors = [
      { border: 'rgba(255, 99, 132, 1)', bg: 'rgba(255, 99, 132, 0.2)' }, // Красный
      { border: 'rgba(54, 162, 235, 1)', bg: 'rgba(54, 162, 235, 0.2)' }, // Синий
      { border: 'rgba(255, 206, 86, 1)', bg: 'rgba(255, 206, 86, 0.2)' }, // Желтый
      { border: 'rgba(75, 192, 192, 1)', bg: 'rgba(75, 192, 192, 0.2)' }, // Бирюзовый
      { border: 'rgba(153, 102, 255, 1)', bg: 'rgba(153, 102, 255, 0.2)' }, // Фиолетовый
      { border: 'rgba(255, 159, 64, 1)', bg: 'rgba(255, 159, 64, 0.2)' }, // Оранжевый
    ];
    // Если игроков больше чем цветов, берем по кругу
    return colors[index % colors.length];
  }
}
