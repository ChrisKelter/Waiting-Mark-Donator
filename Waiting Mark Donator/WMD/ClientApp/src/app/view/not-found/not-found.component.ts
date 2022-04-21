import {Component, Inject, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css']
})
export class NotFoundComponent implements OnInit {
  randId?: number;
  url: string;

  constructor(activatedRoute: ActivatedRoute, @Inject('BASE_URL') private baseUrl: string) {
    this.url = activatedRoute.snapshot.url.map(x => decodeURI(x.path)).join('/');
  }

  ngOnInit(): void {
    this.randId = Math.floor(Math.random() * 100000);
  }

  async triggerTv() {
    await fetch(this.baseUrl + "api/tv/trigger")
    console.log("TV triggered");
  }
}
