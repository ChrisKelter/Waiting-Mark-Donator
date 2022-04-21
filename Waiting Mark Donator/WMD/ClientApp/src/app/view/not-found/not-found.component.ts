import {Component, Inject, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.css']
})
export class NotFoundComponent implements OnInit {
  markId: string = "";
  url: string;

  constructor(activatedRoute: ActivatedRoute, @Inject('BASE_URL') private baseUrl: string) {
    this.url = activatedRoute.snapshot.url.map(x => decodeURI(x.path)).join('/');
  }

  ngOnInit(): void {
    this.markId = `${Math.floor(Math.random() * 6)}_${Math.floor(Math.random() * 100000)}`;
  }

  async triggerTv() {
    await fetch(this.baseUrl + "api/tv/trigger")
    console.log("TV triggered");
  }

  async triggerWaitingMark(id: string) {
    await fetch(this.baseUrl + "api/mobile/trigger/" + id)
    console.log("mobile triggered", id);
  }
}
