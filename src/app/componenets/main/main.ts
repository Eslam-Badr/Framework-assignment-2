import { Component } from '@angular/core';
import { Intro } from "../intro/intro";

@Component({
  selector: 'app-main',
  imports: [Intro],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {

}
