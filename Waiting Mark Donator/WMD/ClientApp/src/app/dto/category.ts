import {Translatable} from "./Translatable";

export class Category {
  name: Translatable;
  id: string;

  constructor(categoryJson: { name: Translatable, id: string }) {
    Object.assign(this, categoryJson);
    this.name = new Translatable(categoryJson.name);
    this.id = categoryJson.id;
  }
}
