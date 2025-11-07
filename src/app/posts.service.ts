import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { Signal } from '@angular/core';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  // Signal que contiene los posts desde la API
  posts!: Signal<Post[]>;

  constructor(private http: HttpClient) {
    this.posts = toSignal(
      this.http.get<Post[]>('https://jsonplaceholder.typicode.com/posts'),
      { initialValue: [] as Post[] }
    );
  }
}
