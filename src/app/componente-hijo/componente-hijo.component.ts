import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostsService } from '../posts.service';

@Component({
  selector: 'app-componente-hijo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente-hijo.component.html',
  styleUrls: []
})
export class ComponenteHijoComponent {
  constructor(private postsService: PostsService) {}

  // Signal original traída desde el servicio (accedida mediante getter
  // para evitar usar la propiedad inyectada antes de la ejecución del constructor)
  get posts() {
    return this.postsService.posts;
  }

  // Signal local para filtrar por userId
  userId = signal<number | null>(null);

  // Envolver una signal dentro de otra con computed (ejemplo de composición)
  filteredPosts = computed(() => {
    const all = this.posts();
    const filter = this.userId();
    return filter == null ? all : all.filter(p => p.userId === filter);
  });

  selectUser(id: number) {
    this.userId.set(id);
  }

  clear() {
    this.userId.set(null);
  }
}
 
