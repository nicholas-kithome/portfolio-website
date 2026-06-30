import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Project, Skill } from '../models/project.model';

export interface PortfolioState {
  highlight: string;
  skills: Skill[];
  projects: Project[];
  contactEmail: string;
}

const initialState: PortfolioState = {
  highlight: 'Full-stack Angular developer focused on reactive applications and scalable SCSS systems.',
  skills: [
    { name: 'Angular', level: 'Expert', detail: 'Component-driven architecture, standalone components, and advanced routing.' },
    { name: 'RxJS', level: 'Advanced', detail: 'BehaviorSubject, Observables, and reactive state mapping for UI consistency.' },
    { name: 'SCSS', level: 'Advanced', detail: 'Design tokens, responsive mixins, and maintainable BEM-inspired styling.' },
    { name: 'AI Systems', level: 'Intermediate', detail: 'Interactive dashboards, evaluation flows, and prototype-driven UX.' }
  ],
  projects: [
    {
      title: 'Enterprise Dashboard',
      description: 'A highly interactive analytics portal using Angular, RxJS observables, and advanced state encapsulation.',
      tags: ['Angular', 'RxJS', 'Design Systems'],
      url: '#'
    },
    {
      title: 'AI Evaluation Toolkit',
      description: 'A prototype application for evaluating machine learning models, organized around data-driven UX and modular tooling.',
      tags: ['AI', 'Data', 'UX'],
      url: '#'
    }
  ],
  contactEmail: 'nicholas@example.com'
};

@Injectable({ providedIn: 'root' })
export class PortfolioStateService {
  private readonly state$ = new BehaviorSubject<PortfolioState>(initialState);

  readonly highlight$: Observable<string> = this.state$.pipe(map(state => state.highlight));
  readonly skills$: Observable<Skill[]> = this.state$.pipe(map(state => state.skills));
  readonly projects$: Observable<Project[]> = this.state$.pipe(map(state => state.projects));
  readonly contactEmail$: Observable<string> = this.state$.pipe(map(state => state.contactEmail));

  getState(): PortfolioState {
    return this.state$.getValue();
  }

  updateHighlight(highlight: string): void {
    this.state$.next({ ...this.state$.getValue(), highlight });
  }
}
