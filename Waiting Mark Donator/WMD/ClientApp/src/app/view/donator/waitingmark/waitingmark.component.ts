/* eslint-disable @angular-eslint/no-empty-lifecycle-method */
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { faCamera, faHome, faPrint, faTimes } from '@fortawesome/free-solid-svg-icons';
import { ConfirmData } from 'src/app/component/confirm-dialog/delete-confirm-dialog.component';
import { ErrorConfirmDialogComponent } from 'src/app/component/error-confirm-dialog/error-confirm-dialog.component';
import { StatusUpdate } from 'src/app/dto/statusUpdate';
import { DonatorService } from "../../../service/donator.service";
import { CancelService } from "../../../service/cancel.service";

@Component({
  selector: 'app-waitingmark',
  templateUrl: './waitingmark.component.html',
  styleUrls: ['./waitingmark.component.css']
})
export class WaitingmarkComponent implements OnInit, OnDestroy {

  statusUpdate?: StatusUpdate;
  faTimes = faTimes;
  faPrint = faPrint;
  faCamera = faCamera;
  error?: string;
  timeouts: any[] = [];
  faHome = faHome;
  private id?: number;

  constructor(private donatorService: DonatorService, private cancelService: CancelService, private route: ActivatedRoute, private matDialog: MatDialog, private router: Router, @Inject('BASE_URL') private baseUrl: string) {
  }

  get waitingTimeDate(): Date | undefined {
    if (!this.statusUpdate?.waitingTime) return undefined;
    return new Date(this.statusUpdate?.waitingTime * 1000);
  }

  get qrData() {
    return this.baseUrl + 'scan/?id=' + this.statusUpdate?.id;
  }

  ngOnInit(): void {
    this.donatorService.hubScanned$.subscribe(id => {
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
      this.donatorService.selectCategory(this.id).subscribe(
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
    this.cancelService.cancel(this.statusUpdate?.cancelNumber!).subscribe(
      () => {
        if (this.statusUpdate) this.statusUpdate.status = "canceled";
        console.info("Canceled");
        this.timeouts.push(setTimeout(() => {
          this.navigateToHome();
        }, 5 * 1000));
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
        this.cancelService.cancel(this.statusUpdate?.cancelNumber!).subscribe(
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

  navigateToHome() {
    this.timeouts.forEach(timeout => clearTimeout(timeout));
    this.router.navigate(['select']);
  }

  ngOnDestroy(): void {
    this.timeouts.forEach(timer => clearTimeout(timer));
  }
}
