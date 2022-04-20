import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {getBaseUrl} from "../../../main";

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css']
})
export class NotFoundComponent implements OnInit {
  randId?: number;
  url: string;

  constructor(activatedRoute: ActivatedRoute) {
    this.url = activatedRoute.snapshot.url.map(x => decodeURI(x.path)).join('/');
  }

  ngOnInit(): void {
    this.randId = Math.floor(Math.random() * 100000);
  }

  async triggerTv() {
    await fetch(getBaseUrl() + "api/tv/trigger")
    console.log("TV triggered");
  }
}
