import {Translatable} from "./Translatable";

export class Category {
  name?: Translatable;
  id?: number;

  constructor(categoryJson: any) {
    Object.assign(this, categoryJson);
    this.name = new Translatable(categoryJson.name);
  }
}
