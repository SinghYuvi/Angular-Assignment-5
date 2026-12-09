import { Injectable, signal } from '@angular/core';
import { CounterService } from './counter.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  readonly activeUsers = signal(['Max', 'Anna']);
  readonly inactiveUsers = signal(['Chris', 'Manu']);

  constructor(private counterService: CounterService) {}

  setToInactive(id: number): void {
    const user = this.activeUsers()[id];
    if (user === undefined) return;

    this.activeUsers.update((users) => users.filter((_, i) => i !== id));
    this.inactiveUsers.update((users) => [...users, user]);
    this.counterService.countActiveToInactive();
  }

  setToActive(id: number): void {
    const user = this.inactiveUsers()[id];
    if (user === undefined) return;

    this.inactiveUsers.update((users) => users.filter((_, i) => i !== id));
    this.activeUsers.update((users) => [...users, user]);
    this.counterService.countInactiveToActive();
  }
}
