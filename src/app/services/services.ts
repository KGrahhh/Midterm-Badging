
import { Component, OnInit } from '@angular/core';
import { DataService } from '../shared/data';
import { Post } from '../models/post';
import { Observable, of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class Services implements OnInit {
  posts$: Observable<Post[]> = of([]);
  searchText: string = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.fetchPosts();
    this.posts$ = this.dataService.posts$.pipe(
      map(posts => this.filterPosts(posts, this.searchText))
    );
  }

  filterPosts(posts: Post[], searchText: string): Post[] {
    if (!searchText) return posts;
    return posts.filter(post =>
      post.title.toLowerCase().includes(searchText.toLowerCase()) ||
      post.body.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  onSearchChange(): void {

  }
}
