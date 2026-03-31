import { Component } from '@angular/core';
import { Home } from './home/home';   // ✅ correct path

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Home],                   // ✅ REQUIRED
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}