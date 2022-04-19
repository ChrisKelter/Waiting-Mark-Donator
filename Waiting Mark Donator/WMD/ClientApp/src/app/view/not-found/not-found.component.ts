import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css']
})
export class NotFoundComponent implements OnInit {
  randId?: number;

  constructor() {
  }

  ngOnInit(): void {
    this.randId = Math.floor(Math.random() * 100000);
  }
}
