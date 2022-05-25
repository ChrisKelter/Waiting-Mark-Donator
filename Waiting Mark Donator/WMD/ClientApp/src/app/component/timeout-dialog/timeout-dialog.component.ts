import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ConfirmData} from "../confirm-dialog/delete-confirm-dialog.component";
import {TranslateService} from "@ngx-translate/core";
import {MatDialog, MatDialogConfig, MatDialogRef} from "@angular/material/dialog";
import {ErrorConfirmDialogComponent} from "../error-confirm-dialog/error-confirm-dialog.component";
import {Observable, Subscription} from "rxjs";

@Component({
  selector: 'app-timeout-dialog',
  templateUrl: './timeout-dialog.component.html',
  styleUrls: ['./timeout-dialog.component.css']
})
export class TimeoutDialogComponent implements OnInit, OnDestroy {
  public waitForDialogTimeout = 10; // in seconds (wait until dialog will be displayed)
  public timeoutId?: ReturnType<typeof setTimeout>;
  public intervalId?: ReturnType<typeof setInterval>;
  public timeoutProgress: number = 0;

  private dialogRef?: MatDialogRef<ErrorConfirmDialogComponent>;
  private resetSubscription?: Subscription;

  // tell the parent that a timeout occured
  @Output() timeoutEvent = new EventEmitter<boolean>();

  // parent told us to reset the timer
  @Input() reset?: Observable<number>;

  // if true the progress bar will be displayed
  @Input() displayProgress: boolean = false;


  constructor(public translate: TranslateService, private dialog: MatDialog) { }

  ngOnDestroy(): void {
    this.resetSubscription?.unsubscribe();
    clearTimeout(this.timeoutId);
    clearInterval(this.intervalId);
  }

  ngOnInit(): void {
    this.resetSubscription = this.reset?.subscribe(timeout => {
      this.waitForDialogTimeout = timeout
      this.resetTimer()
    });
  }

  /**
   * Waits given seconds until a dialog will be displayed that the view will be reset due to inactivity
   * @param seconds to wait
   */
  private waitForDialog(seconds: number): void {
    this.timeoutId = setTimeout(() => {
      this.displayDialog(10);
    }, 1000 * seconds);

    // interval for progress
    const progressPerSecond = (1 / seconds) * 100;
    this.timeoutProgress = progressPerSecond;

    this.intervalId = setInterval(() => {
      this.timeoutProgress += progressPerSecond;
      if (this.timeoutProgress >= 100) {
        clearInterval(this.intervalId);
      }
    }, 1000);
  }

  /**
   * Displays the dialog which says that the view will be reset due to inactivity in the given seconds and
   * the user has given seconds time to extend to stay at the view
   * @param seconds until the view will be reset
   */
  private displayDialog(seconds: number): void {
    const data: ConfirmData = {
      title: 'inactivity',
      text: this.translate.instant('inactivity_warning', {seconds: seconds}),
      confirm: 'extend'
    };

    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = data;
    dialogConfig.disableClose = true;
    this.dialogRef = this.dialog.open(ErrorConfirmDialogComponent, dialogConfig);
    this.dialogRef.afterClosed().subscribe(extendTime => {
      // just if really pressed on extend button do:
      if (extendTime) {
        // after dialog has been closed by user clear timeout and interval and restart with waitForDialog
        this.resetTimer();
      }
    });

    this.updateDialog(seconds);
  }

  /**
   * Updates the text displayed in the view
   * @param seconds which will be updated in the view
   */
  private updateDialog(seconds: number): void {
    if (seconds >= 0) {
      this.timeoutId = setTimeout(() => {
        if (this.dialogRef && this.dialogRef.componentInstance) {
          this.dialogRef.componentInstance.data.text = this.translate.instant('inactivity_warning', {seconds: seconds});
        }

        this.updateDialog(seconds -1);
      }, 1000);
    } else {
      this.dialogRef?.close();
      this.timeoutEvent.emit(true);
    }
  }

  /**
   * Resets the timer for waiting to display the view to tell the user that he/she is inactive
   */
  private resetTimer(): void {
    clearTimeout(this.timeoutId);
    clearInterval(this.intervalId);
    this.waitForDialog(this.waitForDialogTimeout);
  }
}
