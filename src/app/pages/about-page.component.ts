import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteFooterComponent } from '../components/site-footer.component';
import { SiteHeaderComponent } from '../components/site-header.component';

type BrandStat = {
  value: string;
  label: string;
};

type Principle = {
  title: string;
  description: string;
};

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule, RouterLink, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.css'
})
export class AboutPageComponent {
  readonly stats: BrandStat[] = [
    {
      value: '1924',
      label: 'Year founded'
    },
    {
      value: '4',
      label: 'Generations of makers'
    },
    {
      value: '100+',
      label: 'Years of atelier craft'
    }
  ];

  readonly principles: Principle[] = [
    {
      title: 'Quiet Mastery',
      description:
        'We design with restraint, allowing proportion, material and finish to carry the emotion.'
    },
    {
      title: 'Rare Materials',
      description:
        'Gemstones are sourced for depth, fire and character so each piece feels singular before it is set.'
    },
    {
      title: 'Lifelong Care',
      description:
        'Every object is supported by expert maintenance, restoration and guidance for years to come.'
    }
  ];
}
