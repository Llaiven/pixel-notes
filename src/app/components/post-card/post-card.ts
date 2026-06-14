import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Post } from '../../services/blog';

@Component({
  selector: 'app-post-card',
  imports: [RouterLink],
  templateUrl: './post-card.html',
  styleUrl: './post-card.scss',
})
export class PostCard {
  post = input.required<Post>();
}
