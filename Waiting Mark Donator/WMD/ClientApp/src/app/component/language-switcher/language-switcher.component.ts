import {Component} from '@angular/core';
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-language-switcher',
  templateUrl: './language-switcher.component.html',
  styleUrls: ['./language-switcher.component.css']
})
export class LanguageSwitcherComponent {

  constructor(private translate: TranslateService) {
  }

  languages: { code: string, flag: string }[] = [{
    code: 'en',
    flag: '🇬🇧'
  }, {
    code: 'de',
    flag: '🇩🇪'
  }];

  get currentLang(): string {
    return this.translate.currentLang;
  };

  changeLanguage(language: string) {
    this.translate.use(language);
  }

}
