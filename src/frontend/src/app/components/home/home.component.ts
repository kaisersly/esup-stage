import { Component, OnInit } from '@angular/core';
import { AuthService } from "../../services/auth.service";
import { ContenuService } from "../../services/contenu.service";

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss'],
    standalone: false
})
export class HomeComponent implements OnInit {

  texteAccueil: string = '';
  texteProfil: string = '';

  constructor(
    private authService: AuthService,
    private contenuService: ContenuService
  ) { }

  ngOnInit(): void {
    this.contenuService.get('TEXTE_ACCUEIL').subscribe((response: any) => {
      this.texteAccueil = response.texte;
    })
    if (this.authService.isAdmin() || this.authService.isGestionnaire()) {
      this.contenuService.get('TEXTE_ACCUEIL_GESTIONNAIRE').subscribe((response: any) => {
        this.texteProfil += "<div>"
        this.texteProfil += response.texte
        this.texteProfil += "</div>"
      })
    } 
    if (this.authService.isEnseignant()) {
      this.contenuService.get('TEXTE_ACCUEIL_ENSEIGNANT').subscribe((response: any) => {
        this.texteProfil += "<div>"
        this.texteProfil += response.texte
        this.texteProfil += "</div>"
      })
    } 
    if (this.authService.isEtudiant()) {
      this.contenuService.get('TEXTE_ACCUEIL_ETUDIANT').subscribe((response: any) => {
        this.texteProfil += "<div>"
        this.texteProfil += response.texte
        this.texteProfil += "</div>"
      })
    }
  }

}
