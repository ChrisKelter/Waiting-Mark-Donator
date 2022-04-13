import {Component, OnInit} from '@angular/core';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import {MobileService} from "../../service/mobile.service";
import {ActivatedRoute} from "@angular/router";
import {StatusUpdate} from "../../dto/statusUpdate";

@Component({
  selector: 'app-mobile',
  templateUrl: './mobile.component.html',
  styleUrls: ['./mobile.component.css']
})
export class MobileComponent implements OnInit {
  statusUpdate?: StatusUpdate;
  faTrash = faTrash;
  private id?: string;
  error?: string;

  get waitingTimeDate(): Date | undefined {
    if (!this.statusUpdate?.waitingTime) return undefined;
    return new Date(this.statusUpdate?.waitingTime * 1000);
  }


  constructor(private mobileService: MobileService, private route: ActivatedRoute) {
  }


  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.id = params['id'];

      if (this.id == null) {
        this.error = "No id provided in route parameter.";
        return;
      }
      this.mobileService.load(this.id).subscribe(
        (data: StatusUpdate) => {
          this.statusUpdate = data;
        },
        (error: any) => {
          console.error(error);
          this.error = error.message;
        }
      );
    });
  }

  cancel() {
    let confirmed = confirm("Sind Sie sicher, dass Sie ihre Wartemarke stornieren möchten?");
    if (confirmed) {
      // TODO: api call to cancel
      this.mobileService.cancel(this.statusUpdate?.cancelNumber!).subscribe(
        () => {
          if(this.statusUpdate) this.statusUpdate.status = "canceled";
          console.info("Canceled");
        },
        (error: any) => {
          console.error(error);
          this.error = error.message;
        }
      );
    }
  }
}
