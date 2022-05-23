import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ConfirmData} from "../confirm-dialog/delete-confirm-dialog.component";
import {TranslateService} from "@ngx-translate/core";
import {MatDialog, MatDialogConfig, MatDialogRef} from "@angular/material/dialog";
import {ErrorConfirmDialogComponent} from "../error-confirm-dialog/error-confirm-dialog.component";
import {Observable, Subject, Subscription} from "rxjs";

@Component({
  selector: 'app-timeout-dialog',
  templateUrl: './timeout-dialog.component.html',
  styleUrls: ['./timeout-dialog.component.css']
})
export class TimeoutDialogComponent implements OnInit, OnDestroy {
  public waitForDialogTimeout = 10; // in seconds (wait until dialog will be displayed)
  public timeoutId?: ReturnType<typeof setTimeout>;
  private dialogRef?: MatDialogRef<ErrorConfirmDialogComponent>;
  private resetSubscription?: Subscription;

  @Output() timeout = new EventEmitter<boolean>();
  @Input() reset?: Observable<number>;


  constructor(public translate: TranslateService, private dialog: MatDialog) { }

  ngOnDestroy(): void {
    this.resetSubscription?.unsubscribe();
    clearTimeout(this.timeoutId);
  }

  ngOnInit(): void {
    this.resetSubscription = this.reset?.subscribe(timeout => {
      this.waitForDialogTimeout = timeout
      this.resetTimer()
    });
  }

  private waitForDialog(seconds: number): void {
    this.timeoutId = setTimeout(() => {
      this.displayDialog(10);
    }, 1000 * seconds);
  }

  private displayDialog(seconds: number): void {
    const data: ConfirmData = {
      title: 'inactivity',
      text: this.translate.instant('inactivity_warning', {seconds: seconds}),
      confirm: 'extend'};

    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = data;
    dialogConfig.disableClose = true;
    this.dialogRef = this.dialog.open(ErrorConfirmDialogComponent, dialogConfig);
    this.dialogRef.afterClosed().subscribe(extendTime => {
      // just if really pressed on extend button do:
      if (extendTime) {
        // after dialog has been closed by user clear timeout and restart with waitForDialog
        this.resetTimer();
      }
    });

    this.updateDialog(seconds);
  }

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
      this.timeout.emit(true);
    }
  }

  private resetTimer(): void {
    clearTimeout(this.timeoutId);
    this.waitForDialog(this.waitForDialogTimeout);
  }
}
