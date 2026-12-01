import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  todos = signal<Todo[]>([]);
  newTodoTitle = '';
  private nextId = 1;

  addTodo() {
    const title = this.newTodoTitle.trim();
    if (!title) return;
    this.todos.update((list) => [...list, { id: this.nextId++, title, completed: false }]);
    this.newTodoTitle = '';
  }

  toggleTodo(todo: Todo) {
    this.todos.update((list) => list.map((t) => (t.id === todo.id ? { ...t, completed: !t.completed } : t)));
  }

  deleteTodo(id: number) {
    this.todos.update((list) => list.filter((t) => t.id !== id));
  }

  get remainingCount() {
    return this.todos().filter((t) => !t.completed).length;
  }
}