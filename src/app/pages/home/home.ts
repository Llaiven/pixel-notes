import { Component, signal, OnInit } from '@angular/core';
import { Blog, Post } from '../../services/blog';
import { PostCard } from '../../components/post-card/post-card';

@Component({
  selector: 'app-home',
  imports: [PostCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit{
  posts = signal<Post[]>([]);

  constructor(private blogService: Blog) {}

  ngOnInit(): void {
    this.blogService.getPosts().subscribe(posts => {
      this.posts.set(posts);
    });
  }
}
