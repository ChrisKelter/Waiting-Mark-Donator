/* eslint-disable @angular-eslint/no-empty-lifecycle-method */
import {Component, OnInit} from '@angular/core';
import {MatDialog, MatDialogConfig} from '@angular/material/dialog';
import {ActivatedRoute, Router} from '@angular/router';
import {faCamera, faHome, faPrint, faTimes} from '@fortawesome/free-solid-svg-icons';
import {ConfirmData} from 'src/app/component/confirm-dialog/delete-confirm-dialog.component';
import {ErrorConfirmDialogComponent} from 'src/app/component/error-confirm-dialog/error-confirm-dialog.component';
import {StatusUpdate} from 'src/app/dto/statusUpdate';
import {MobileService} from 'src/app/service/mobile.service';
import {getBaseUrl} from "../../../../main";
import {DonatorSignalrService} from "../../../service/signalr/donator-signalr.service";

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

  constructor(private mobileService: MobileService, private route: ActivatedRoute, private matDialog: MatDialog, private router: Router, private donatorSignalrService: DonatorSignalrService) {
  }

  get waitingTimeDate(): Date | undefined {
    if (!this.statusUpdate?.waitingTime) return undefined;
    return new Date(this.statusUpdate?.waitingTime * 1000);
  }

  ngOnInit(): void {
    this.donatorSignalrService.hubScanned$.subscribe(id => {
      if (id === this.statusUpdate?.id) {
        // Successfully scanned
        this.navigateToHome();
      }
    });

    this.route.queryParams.subscribe(params => {
      this.id = params['id'];

      if (this.id == null) {
        this.error = "No id provided in route parameter.";
        return;
      }
      this.mobileService.selectCategory(this.id).subscribe(
        (data: StatusUpdate) => {
          this.statusUpdate = data;
          console.info(this.qrData);
          const timeout = this.statusUpdate.status === 'ready' ? 20 * 1000 : 3 * 60 * 1000;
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

    const data: ConfirmData = {
      title: 'Fehler',
      text: `Der Drucker hat kein Papier mehr. Das Servicepersonal wurde bereits kontaktiert`,
      confirm: `Verstanden`
    };

    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = data;

    const ref = this.matDialog.open(ErrorConfirmDialogComponent, dialogConfig);
    ref.afterClosed().subscribe(ok => {
      if (ok) {
        this.mobileService.cancel(this.statusUpdate?.cancelNumber!).subscribe(
          () => {
            if (this.statusUpdate) this.statusUpdate.status = "canceled";
            console.info("Canceled");
            this.navigateToHome();
          },
          (error: any) => {
            console.error(error);
            this.error = error.message;
          }
        );
      }
    });
  }

  get qrData() {
    return getBaseUrl() + 'scan/?id=' + this.statusUpdate?.id;
  }

  navigateToHome() {
    this.timeouts.forEach(timeout => clearTimeout(timeout));
    this.router.navigate(['select']);
  }
}
