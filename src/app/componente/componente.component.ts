import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostsService } from '../posts.service';

@Component({
  selector: 'app-componente',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente.component.html',
  styleUrl: './componente.component.css'
})
export class ComponenteComponent {
  userId = signal<number | null>(null); // Signal para filtrar

  constructor(private postsService: PostsService) {}

  get posts() {
    return this.postsService.posts;
  }

  // Computed (envolvemos una signal dentro de otra)
  filteredPosts = computed(() => {
    const all = this.posts();
    const filter = this.userId();
    return filter == null ? all : all.filter(p => p.userId === filter);
  });

  filterByUser(id: number) {
    this.userId.set(id);
  }

  clearFilter() {
    this.userId.set(null);
  }
}

