import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-logo',
  templateUrl: './logo.component.html',
  styleUrls: ['./logo.component.css']
})
export class LogoComponent implements OnInit {
  imagePath: string = "assets/wsw.png";
  name:string =  "Wuppertaler Stadtwerke";

  constructor() { }

  ngOnInit(): void {
  }

}
