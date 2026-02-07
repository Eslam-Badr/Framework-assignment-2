import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../services/posts-service';
import { PostInterface, SiteInfo } from '../../interfaces/post-interface';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  private readonly postsService = inject(PostsService);

  siteInfo!: SiteInfo;
  
  ngOnInit(): void {
    this.postsService.callPosts().subscribe({
      next: (res: PostInterface) => {
        console.log(res);
        this.siteInfo = res.siteInfo;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}