import { Component } from '@angular/core';

interface CancerType {
  name: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  menuOpen = false;

  cancerTypes: CancerType[] = [
    { name: 'Breast Cancer', icon: '🩷', description: 'Understand screening, symptoms and early warning signs.' },
    { name: 'Lung Cancer', icon: '🫁', description: 'Learn about risk factors, diagnosis and prevention.' },
    { name: 'Prostate Cancer', icon: '💙', description: 'Explore screening options and available treatment paths.' },
    { name: 'Skin Cancer', icon: '☀️', description: 'Know the signs and protect yourself from UV exposure.' },
    { name: 'Colon Cancer', icon: '🧡', description: 'Discover screening recommendations and healthy habits.' },
    { name: 'Blood Cancer', icon: '🩸', description: 'Find information on leukemia, lymphoma and myeloma.' }
  ];

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  scrollTo(sectionId: string): void {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    this.menuOpen = false;
  }
}
