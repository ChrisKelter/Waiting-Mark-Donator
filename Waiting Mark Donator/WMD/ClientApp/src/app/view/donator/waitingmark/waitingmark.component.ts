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
  timeout = 120000;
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
          if(this.statusUpdate.status === 'ready'){
            this.timeout = 20000; // if person can go directly to counter then redirect to main page after 20 sec
          }else{
            this.timeout = 120000;
          }
          setTimeout(() => {
            this.router.navigate(['/select']);
          }, this.timeout); 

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
              this.router.navigate(['/select']);
            }, 5000); 
          },
          (error: any) => {
            console.error(error);
            this.error = error.message;
          }
        );
      }

  pictureTaken() {
    this.router.navigate(['select']);
  }

  printWaitingMark() {
    this.router.navigate(['select']);
  }
}
