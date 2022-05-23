import {Component} from '@angular/core';
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'app';


  constructor(public translate: TranslateService) {
    // Register translation languages
    translate.addLangs(['de', 'en']);
    translate.setDefaultLang('de');
    translate.use(translate.getBrowserLang()!);
  }
}
