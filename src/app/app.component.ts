import { Component } from '@angular/core';
import { UserService } from './services/user.service';
import { CounterService } from './services/counter.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  constructor(
    private userService: UserService,
    private counterService: CounterService,
  ) {}

  onSetToInactive(id: number): void {
    this.userService.setToInactive(id);
  }

  onSetToActive(id: number): void {
    this.userService.setToActive(id);
  }
}
