import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type ProductCard = {
  title: string;
  detail: string;
  image: string;
  alt: string;
  featured?: boolean;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly navItems = ['Collections', 'High Jewelry', 'Watches', 'Services'];

  readonly products: ProductCard[] = [
    {
      title: 'Celestial Orbs',
      detail: 'Sapphire & Platinum',
      image: '/assets/Celestial Orbs.png',
      alt: 'Blue gemstone earrings on a dark sculptural surface'
    },
    {
      title: 'The Obsidian Series',
      detail: 'Black Diamonds & White Gold',
      image: '/assets/The Obsidian Series.png',
      alt: 'Diamond ring with a dark dramatic background',
      featured: true
    },
    {
      title: "L' Ombre",
      detail: 'Bracelets',
      image: "/assets/L' Ombre.png",
      alt: 'Engraved bracelet detail'
    },
    {
      title: 'Tempo Midnight',
      detail: 'Timepieces',
      image: '/assets/Tempo Midnight.png',
      alt: 'Blue dial luxury watch'
    }
  ];

  readonly footerLinks = [
    'Privacy Policy',
    'Terms of Service',
    'Contact',
    'Store Guide'
  ];
}
