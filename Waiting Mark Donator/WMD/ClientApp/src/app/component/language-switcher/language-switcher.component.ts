import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'app-language-switcher',
  templateUrl: './language-switcher.component.html',
  styleUrls: ['./language-switcher.component.css']
})
export class LanguageSwitcherComponent implements OnInit {

  languages: { code: string, flag: string }[] = [{
    code: 'en',
    flag: '🇺🇸'
  }, {
    code: 'de',
    flag: '🇩🇪'
  }];

  constructor() {
  }

  ngOnInit(): void {
  }

}
