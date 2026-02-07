import { Component } from '@angular/core';
import { Intro } from "../intro/intro";

@Component({
  selector: 'app-blog',
  imports: [Intro],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {

}
