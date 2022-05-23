/* eslint-disable @angular-eslint/no-empty-lifecycle-method */
import {Component, Inject, OnDestroy, OnInit} from '@angular/core';
import {MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
import {ActivatedRoute, Router} from '@angular/router';
import {faCamera, faHome, faPrint, faTimes} from '@fortawesome/free-solid-svg-icons';
import {ConfirmData} from 'src/app/component/confirm-dialog/delete-confirm-dialog.component';
import {ErrorConfirmDialogComponent} from 'src/app/component/error-confirm-dialog/error-confirm-dialog.component';
import {StatusUpdate} from 'src/app/dto/statusUpdate';
import {DonatorService} from "../../../service/donator.service";
import {CancelService} from "../../../service/cancel.service";
import {TranslateService} from "@ngx-translate/core";
import {PrinterService} from "../../../service/printer.service";
import {formatDate} from "@angular/common";
import {PrintRequest} from "../../../dto/printRequest";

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
  private counter = 10;
  private dialogRef: MatDialogRef<ErrorConfirmDialogComponent> | undefined

  constructor(
    private donatorService: DonatorService,
    private cancelService: CancelService,
    private route: ActivatedRoute,
    private matDialog: MatDialog,
    private router: Router,
    public translate: TranslateService,
    private printerService: PrinterService,
    @Inject('BASE_URL') private baseUrl: string) {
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
          const timeout = this.statusUpdate.status === 'ready' ? 20 * 1000 : 2 * 60 * 1000;
          this.timeouts.push(setTimeout(() => {
            this.navigateToHome();
            this.dialogRef?.close();
          }, timeout));
          this.counter = timeout / 1000;
          this.doTimer(this.timeouts[this.timeouts.length - 1]);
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
        const timeout = 30 * 1000;
        this.timeouts.push(setTimeout(() => {
          this.navigateToHome();
        }, timeout));
        this.counter = timeout / 1000;
        this.doTimer(this.timeouts[this.timeouts.length - 1]);
      },
      (error: any) => {
        console.error(error);
        this.error = error.message;
      }
    );
  }

  pictureTaken() {
    if (this.statusUpdate) this.statusUpdate.status = "exited";
    this.navigateToHome();
  }

  printWaitingMark() {
    // TODO: call printer and wait for print to finish


    let request = new PrintRequest(
      this.statusUpdate?.waitingCategory?.localized(this.translate)!,
      formatDate(this.statusUpdate?.waitingTime!, "H:mm", this.translate.currentLang),
      this.statusUpdate?.waitingNumber!,
      this.statusUpdate?.cancelNumber!
    );

    this.printerService.print(request).subscribe(
      () => {
        console.log("successfully printed");
        this.navigateToHome();
      },
      (error: any) => {
        console.error(error)
        // TODO: error handling
        this.showError();
      }
    )
  }

  navigateToHome() {
    this.router.navigate(['select']);
  }

  delay(delay: number) {
    return new Promise(r => {
      setTimeout(r, delay);
    })
  }

  async doTimer(timer: any) {
    let dialogExtended = false;

    while (this.counter > 0) {
      await this.delay(1000);
      this.counter = this.counter - 1;
      if (this.counter < 10) {

        let data: ConfirmData = {
          title: 'inactivity',
          text: this.translate.instant('inactivity_warning', {seconds: this.counter}),
          confirm: 'extend'
        };

        if (!this.dialogRef && this.statusUpdate?.status === 'waiting') {
          const dialogConfig = new MatDialogConfig();
          dialogConfig.data = data;
          this.dialogRef = this.matDialog.open(ErrorConfirmDialogComponent, dialogConfig);
          this.dialogRef.afterClosed().subscribe(ok => {
            if (ok) {
              clearTimeout(timer);
              let timeout = 30 * 1000
              this.timeouts.push(setTimeout(() => {
                this.navigateToHome();
              }, timeout));
              this.counter = timeout / 1000;
              dialogExtended = true;
              this.dialogRef = undefined;
              this.doTimer(this.timeouts[this.timeouts.length - 1]);
            }
          });
        }
        if (dialogExtended) {
          return;
        }
        if (this.dialogRef && this.dialogRef.componentInstance) {
          this.dialogRef.componentInstance.data = data;
          if (this.counter == 0) {
            this.dialogRef.close();
            this.navigateToHome();
          }
        }

      }
    }
  }

  ngOnDestroy(): void {
    this.timeouts.forEach(timer => clearTimeout(timer));
  }

  private showError() {
    const data: ConfirmData = {
      text: "printer_paper_error",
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
    })
  }
}
