import { Component } from '@angular/core';
import { VueMedecin } from './medecin/vue-medecin';
import { PanneauSimulateur } from './simulateur/panneau-simulateur';

@Component({
  selector: 'app-root',
  imports: [VueMedecin, PanneauSimulateur],
  template: `
    <main>
      <app-vue-medecin />
      <app-panneau-simulateur />
    </main>
    `
})

export class App { };
