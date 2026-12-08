import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  activeUsers = signal(['Max', 'Anna']);
  inactiveUsers = signal(['Chris', 'Manu']);

  onSetToInactive(id: number) {
    const user = this.activeUsers()[id];
    this.activeUsers.update((users) => users.filter((_, i) => i !== id));
    this.inactiveUsers.update((users) => [...users, user]);
  }

  onSetToActive(id: number) {
    const user = this.inactiveUsers()[id];
    this.inactiveUsers.update((users) => users.filter((_, i) => i !== id));
    this.activeUsers.update((users) => [...users, user]);
  }
}
