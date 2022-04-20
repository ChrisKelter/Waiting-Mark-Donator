/* eslint-disable @angular-eslint/no-empty-lifecycle-method */
import {Component, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {ActivatedRoute, Router} from '@angular/router';
import {faCamera, faHome, faPrint, faTimes} from '@fortawesome/free-solid-svg-icons';
import {StatusUpdate} from 'src/app/dto/statusUpdate';
import {MobileService} from 'src/app/service/mobile.service';

@Component({
  selector: 'app-waitingmark',
  templateUrl: './waitingmark.component.html',
  styleUrls: ['./waitingmark.component.css']
})
export class WaitingmarkComponent implements OnInit {

  statusUpdate?: StatusUpdate;
  faTimes = faTimes;
  faPrint = faPrint;
  faCamera = faCamera;
  error?: string;
  private id?: number;
  timeouts: any[] = [];
  faHome = faHome;

  constructor(private mobileService: MobileService, private route: ActivatedRoute, private matDialog: MatDialog, private router: Router) {
  }

  get waitingTimeDate(): Date | undefined {
    if (!this.statusUpdate?.waitingTime) return undefined;
    return new Date(this.statusUpdate?.waitingTime * 1000);
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.id = params['id'];

      if (this.id == null) {
        this.error = "No id provided in route parameter.";
        return;
      }
      this.mobileService.selectCategory(this.id).subscribe(
        (data: StatusUpdate) => {
          this.statusUpdate = data;
          const timeout = this.statusUpdate.status === 'ready' ? 20 * 1000 : 2 * 60 * 1000;
          this.timeouts.push(setTimeout(() => {
            this.navigateToHome();
          }, timeout));

        },
        (error: any) => {
          console.error(error);
          this.error = error.message;
        }
      );
    });
  }

  cancel() {
        this.mobileService.cancel(this.statusUpdate?.cancelNumber!).subscribe(
          () => {
            if (this.statusUpdate) this.statusUpdate.status = "canceled";
            console.info("Canceled");
            setTimeout(() => {
              this.navigateToHome();
            }, 5000);
          },
          (error: any) => {
            console.error(error);
            this.error = error.message;
          }
        );
  }

  pictureTaken() {
    this.navigateToHome();
  }

  printWaitingMark() {
    // TODO: call printer and wait for print to finish
    this.navigateToHome();
  }

  navigateToHome() {
    this.timeouts.forEach(timeout => clearTimeout(timeout));
    this.router.navigate(['select']);
  }
}
