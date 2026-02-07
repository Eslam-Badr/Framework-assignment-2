import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
 private readonly httpClient = inject(HttpClient);


  callPosts(): Observable<any> {
    return this.httpClient.get<any>('/assets/data/posts.json');
  }
}
