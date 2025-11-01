import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  username = '';
  todos: string[] = [];
  newTodo = '';

  constructor(private router: Router) {}

  ngOnInit() {
    const activeUser = localStorage.getItem('activeUser');
    if (!activeUser) {
      this.router.navigate(['/login']);
      return;
    }

    this.username = JSON.parse(activeUser).username;
    this.loadTodos();
  }

  loadTodos() {
    const saved = localStorage.getItem(`todos_${this.username}`);
    this.todos = saved ? JSON.parse(saved) : [];
  }

  saveTodos() {
    localStorage.setItem(`todos_${this.username}`, JSON.stringify(this.todos));
  }

  addTodo() {
    if (!this.newTodo.trim()) return;
    this.todos.push(this.newTodo.trim());
    this.newTodo = '';
    this.saveTodos();
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
    this.saveTodos();
  }

  logout() {
    localStorage.removeItem('activeUser');
    this.router.navigate(['/login']);
  }
}
