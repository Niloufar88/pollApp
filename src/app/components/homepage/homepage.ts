import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Hero } from '../hero/hero';

@Component({
  imports: [Header, Hero],
  selector: 'app-homepage',
  styleUrl: './homepage.scss',
  templateUrl: './homepage.html',
})
export class Homepage {}
