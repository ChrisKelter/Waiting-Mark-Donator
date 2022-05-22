import {TranslateService} from "@ngx-translate/core";

export class Translatable {
  private readonly value: Map<string, string>;

  constructor(x: any) {
    this.value = new Map(Object.entries(x));
  }

  localized(translate: TranslateService): string | undefined {
    if (!this.value) {
      console.error("Translatable not initialized", this);
      return undefined;
    }

    const lang = translate.currentLang;
    if (!lang) {
      console.error("TranslateService not initialized", this);
      return undefined;
    }

    return this.translated(lang);
  };

  translated(language: string): string | undefined {
    const translated = this.value.get(language);
    if (!translated) {
      console.error("No translation for language", language, this);
    }
    return translated;
  }
}
