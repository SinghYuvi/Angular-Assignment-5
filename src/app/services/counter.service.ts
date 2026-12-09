import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CounterService {
  activeToInactive = signal(0);
  inactiveToActive = signal(0);

  countActiveToInactive(): void {
    this.activeToInactive.update((count) => count + 1);
  }

  countInactiveToActive(): void {
    this.inactiveToActive.update((count) => count + 1);
  }
}
