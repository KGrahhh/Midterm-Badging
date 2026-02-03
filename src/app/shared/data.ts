// src/app/shared/data.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Post } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  private postsSubject = new BehaviorSubject<Post[]>([]);
  posts$: Observable<Post[]> = this.postsSubject.asObservable();
  constructor(private http: HttpClient) {}

  fetchPosts(): void {
    this.http.get<Post[]>(this.apiUrl).subscribe(posts => {
      this.postsSubject.next(posts);
    });
  }
}
