import {Component} from '@angular/core';

@Component({
  selector: 'app-logo',
  templateUrl: './logo.component.html',
  styleUrls: ['./logo.component.css']
})
export class LogoComponent {
  imagePath: string = "assets/wsw.png";
  name: string = "Elberfeld";

  constructor() {
  }
}
