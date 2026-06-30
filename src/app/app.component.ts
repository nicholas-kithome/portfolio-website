import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AsyncPipe, NgIf, NgFor } from '@angular/common';
import { PortfolioStateService } from './services/portfolio-state.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, AsyncPipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  readonly highlight$ = this.portfolioState.highlight$;
  readonly skills$ = this.portfolioState.skills$;
  readonly projects$ = this.portfolioState.projects$;
  readonly contactEmail$ = this.portfolioState.contactEmail$;

  constructor(private readonly portfolioState: PortfolioStateService) {}
}
