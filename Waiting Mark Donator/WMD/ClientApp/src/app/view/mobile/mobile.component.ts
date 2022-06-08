import {Component, OnInit} from '@angular/core';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import {MobileService} from "../../service/mobile.service";
import {ActivatedRoute} from "@angular/router";
import {StatusUpdate} from "../../dto/statusUpdate";
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import {
  ConfirmData,
  DeleteConfirmDialogComponent
} from "../../component/confirm-dialog/delete-confirm-dialog.component";
import {CancelService} from "../../service/cancel.service";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-mobile',
  templateUrl: './mobile.component.html',
  styleUrls: ['./mobile.component.css']
})
export class MobileComponent implements OnInit {
  statusUpdate?: StatusUpdate;
  faTrash = faTrash;
  error?: string;
  private id?: string;

  constructor(private mobileService: MobileService,
              private cancelService: CancelService,
              private route: ActivatedRoute,
              private matDialog: MatDialog,
              public translate: TranslateService) {
  }

  get waitingTimeDate(): Date | undefined {
    if (!this.statusUpdate?.waitingTime) return undefined;
    return new Date(this.statusUpdate?.waitingTime * 1000);
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.id = params['id'] ?? localStorage.getItem('id');

      if (this.id == null) {
        this.error = "No id provided in route parameter or local storage";
        return;
      }
      this.mobileService.joinGroup(this.id).subscribe(() => {
        // successfully joined group
      }, error => {
        console.error(error);
      });
      this.loadMark();
    });

    this.mobileService.waitingMarkUpdate$.subscribe(
      (id: string) => {
        console.log("MobileComponent: Waiting mark update: " + id);
        if (this.id === id) {
          this.loadMark();
        }
      }
    );
  }

  cancel() {
    const data: ConfirmData = {
      title: 'Cancel',
      text: this.translate.instant("cancel_confirm", {
        number: this.statusUpdate?.waitingNumber,
        category: this.statusUpdate?.waitingCategory?.localized(this.translate)
      }),
      deny: `no`,
      confirm: `Cancel`
    };

    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = data;

    const ref = this.matDialog.open(DeleteConfirmDialogComponent, dialogConfig);
    ref.afterClosed().subscribe(ok => {
      if (ok) {
        this.cancelService.cancelMobile(this.statusUpdate?.cancelNumber!, this.id!).subscribe(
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

  private loadMark() {
    if (!this.id) return;
    this.mobileService.load(this.id).subscribe(
      (data: StatusUpdate) => {
        this.statusUpdate = data;
      },
      (error: any) => {
        console.error(error);
        this.error = error.message;
      }
    );
  }
}
