/* eslint-disable @angular-eslint/no-empty-lifecycle-method */
import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { faCamera, faPrint, faTimes, faTrash } from '@fortawesome/free-solid-svg-icons';
import { ConfirmData, DeleteConfirmDialogComponent } from 'src/app/component/confirm-dialog/delete-confirm-dialog.component';
import { StatusUpdate } from 'src/app/dto/statusUpdate';
import { MobileService } from 'src/app/service/mobile.service';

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
        },
        (error: any) => {
          console.error(error);
          this.error = error.message;
        }
      );
    });
  }

  cancel() {
    const data: ConfirmData = {
      title: 'Wartemarke stornieren',
      text: `Sind Sie sicher, dass Sie ihre Wartemarke NR ${this.statusUpdate?.waitingNumber} für '${this.statusUpdate?.waitingCategory}' stornieren möchten?`,
      deny: `Nein`,
      confirm: `Stornieren`
    };

    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = data;

    const ref = this.matDialog.open(DeleteConfirmDialogComponent, dialogConfig);
    ref.afterClosed().subscribe(ok => {
      if (ok) {
        this.mobileService.cancel(this.statusUpdate?.cancelNumber!).subscribe(
          () => {
            if (this.statusUpdate) this.statusUpdate.status = "canceled";
            console.info("Canceled");
          },
          (error: any) => {
            console.error(error);
            this.error = error.message;
          }
        );
      }
    });
  }

  pictureTaken(){
    this.router.navigate(['/']);
  }

  printWaitingMark(){
    this.router.navigate(['/']);
  }
}
