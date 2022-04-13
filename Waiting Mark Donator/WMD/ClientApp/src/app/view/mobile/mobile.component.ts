import {Component, OnInit} from '@angular/core';
import {faTrash} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-mobile',
  templateUrl: './mobile.component.html',
  styleUrls: ['./mobile.component.css']
})
export class MobileComponent implements OnInit {
  waitingNumber: number = 127;
  waitingCategory: string = 'Sepa Lastschrift Mandat';
  cancelNumber: string = '351-654';
  waitingTime: string = '13 Minuten';
  roomNumber: string = "3W03";
  status: string = "waiting";
  // status: string = "ready";

  faTrash = faTrash;

  constructor() {
  }

  ngOnInit(): void {
  }

  cancel() {
    let confirmed = confirm("Sind Sie sicher, dass Sie ihre Wartemarke stornieren möchten?");
    if (confirmed) {
      // TODO: api call to cancel
      this.status = "canceled";
    }
  }
}
