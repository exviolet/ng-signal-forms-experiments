import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-feedback',
  imports: [RouterLink, MatButtonModule],
  templateUrl: './feedback.html',
  styleUrl: './feedback.scss',
})
export class Feedback {}
