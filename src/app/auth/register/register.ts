import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-register',
  imports: [RouterLink, MatButtonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {}
