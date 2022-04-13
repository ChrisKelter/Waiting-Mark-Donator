import {Component} from '@angular/core';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css']
})
export class NotFoundComponent {

  constructor() {
  }

  randId() {
    // TODO: remove this, just for testing
    return Math.floor(Math.random() * 100000);
  }
}
