import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteFooterComponent } from '../components/site-footer.component';
import { SiteHeaderComponent } from '../components/site-header.component';

type ProductCard = {
  title: string;
  detail: string;
  image: string;
  alt: string;
};

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {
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
      alt: 'Diamond ring with a dark dramatic background'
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
}
