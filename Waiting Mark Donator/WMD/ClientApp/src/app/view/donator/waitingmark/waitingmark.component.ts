/* eslint-disable @angular-eslint/no-empty-lifecycle-method */
import {Component, Inject, OnInit} from '@angular/core';
import {MatDialog, MatDialogConfig} from '@angular/material/dialog';
import {ActivatedRoute, Router} from '@angular/router';
import {faCamera, faHome, faPrint, faTimes} from '@fortawesome/free-solid-svg-icons';
import {ConfirmData} from 'src/app/component/confirm-dialog/delete-confirm-dialog.component';
import {ErrorConfirmDialogComponent} from 'src/app/component/error-confirm-dialog/error-confirm-dialog.component';
import {StatusUpdate} from 'src/app/dto/statusUpdate';
import {DonatorService} from "../../../service/donator.service";
import {CancelService} from "../../../service/cancel.service";
import {TranslateService} from "@ngx-translate/core";
import {Subject} from "rxjs";
import {PrinterService} from "../../../service/printer.service";
import {DatePipe} from "@angular/common";
import {PrintRequest} from "../../../dto/printRequest";

@Component({
  selector: 'app-waitingmark',
  templateUrl: './waitingmark.component.html',
  styleUrls: ['./waitingmark.component.css'],
  providers: [DatePipe]
})
export class WaitingmarkComponent implements OnInit {
  resetTimeoutDialog: Subject<number> = new Subject<number>();

  statusUpdate?: StatusUpdate;
  faTimes = faTimes;
  faPrint = faPrint;
  faCamera = faCamera;
  error?: string;
  timeouts: any[] = [];
  faHome = faHome;
  private id?: string;
  isPrinting = false;

  constructor(
    private donatorService: DonatorService,
    private cancelService: CancelService,
    private route: ActivatedRoute,
    private matDialog: MatDialog,
    private router: Router,
    public translate: TranslateService,
    private printerService: PrinterService,
    private datePipe: DatePipe,
    @Inject('BASE_URL') private baseUrl: string) {
  }

  get version(): string {
    const version = localStorage.getItem('version');
    return version?.toUpperCase() ? version : 'A';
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
          const timeout = this.statusUpdate.status === 'Ready' ? 20 : 2 * 60;
          this.resetTimeoutDialog.next(timeout);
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
        if (this.statusUpdate) this.statusUpdate.status = "Canceled";
        // display timout dialog after 20 seconds
        this.resetTimeoutDialog.next(20);
      },
      (error: any) => {
        console.error(error);
        this.error = error.message;
      }
    );
  }

  pictureTaken() {
    if (this.statusUpdate) this.statusUpdate.status = "Canceled";
    this.navigateToHome();
  }

  printWaitingMark() {
    let request = PrintRequest.fromStatusUpdate(this.statusUpdate!, this.translate, this.datePipe);
    this.isPrinting = true;

    this.printerService.print(request).subscribe(
      () => {
        console.log("successfully printed");
        this.isPrinting = false;
        this.navigateToHome();
      },
      (error: Error) => {
        console.error(error)
        this.isPrinting = false;
        this.showError(error.message);
      }
    )
  }

  navigateToHome() {
    this.router.navigate(['select']);
  }

  private showError(message: string) {
    const data: ConfirmData = {
      text: message,
    };

    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = data;

    const ref = this.matDialog.open(ErrorConfirmDialogComponent, dialogConfig);
    ref.afterClosed().subscribe(ok => {
      if (ok) {
        this.cancelService.cancel(this.statusUpdate?.cancelNumber!).subscribe(
          () => {
            if (this.statusUpdate) this.statusUpdate.status = "Canceled";
            console.info("Canceled");
            this.navigateToHome();
          },
          (error: any) => {
            console.error(error);
            this.error = error.message;
          }
        );
      }
    })
  }
}
