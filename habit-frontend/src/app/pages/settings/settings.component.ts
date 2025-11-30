import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html'
})
export class SettingsComponent {
  export() {
    window.location.href = 'http://localhost:4000/api/settings/export';
  }
}
