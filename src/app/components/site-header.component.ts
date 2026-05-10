import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type NavItem = {
  label: string;
  route: string;
  fragment?: string;
};

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.css'
})
export class SiteHeaderComponent {
  readonly navItems: NavItem[] = [
    {
      label: 'Collections',
      route: '/',
      fragment: 'curation'
    },
    {
      label: 'High Jewelry',
      route: '/',
      fragment: 'curation'
    },
    {
      label: 'Watches',
      route: '/',
      fragment: 'curation'
    },
    {
      label: 'Services',
      route: '/',
      fragment: 'private-circle'
    },
    {
      label: 'About Us',
      route: '/about'
    }
  ];
}
