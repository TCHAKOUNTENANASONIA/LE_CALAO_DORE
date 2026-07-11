import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isMenuOpen = false;
  isMobile: boolean = false;
  activeLink = 'Accueil';
  links = ['Accueil', 'Menu', 'Témoignages', 'Horaires', 'Contact'];

 menuOpen = false;


  toggleMenu(){
    this.menuOpen = !this.menuOpen;
    
  }

}