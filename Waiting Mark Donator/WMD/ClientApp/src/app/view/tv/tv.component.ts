import { Component, OnInit } from '@angular/core';
import {WaitingQueue} from "../../dto/waitingQueue";
import {ActiveQueue} from "../../dto/activeQueue";

@Component({
  selector: 'app-tv',
  templateUrl: './tv.component.html',
  styleUrls: ['./tv.component.css']
})
export class TvComponent implements OnInit {
  waitingQueue: WaitingQueue[] = [
    new WaitingQueue('1', 100),
    new WaitingQueue('2', 200),
    new WaitingQueue('5', 50),
    new WaitingQueue('10', 350)
  ];

  activeQueue: ActiveQueue[] = [
    new ActiveQueue('3', '200'),
    new ActiveQueue('4', '210'),
    new ActiveQueue('7', '235'),
    new ActiveQueue('9', '240')
  ]

  constructor() { }

  ngOnInit(): void {
  }

}
