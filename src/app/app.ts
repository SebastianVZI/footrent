import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopBar } from './layout/top-bar/top-bar';
import { Header } from './layout/header/header';
import { NavMenu } from './layout/nav-menu/nav-menu';
import { Footer } from './layout/footer/footer';
import { Newsletter } from './home/newsletter/newsletter';

@Component({
  imports: [RouterOutlet, TopBar, Header, NavMenu, Footer, Newsletter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
