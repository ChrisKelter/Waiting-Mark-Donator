import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import {faExclamationTriangle, faTrash} from '@fortawesome/free-solid-svg-icons';

export interface DialogData {
  title?: string;
  text: string;
  confirm?: string;
  deny?: string;
}
@Component({
  selector: 'app-error-confirm-dialog',
  templateUrl: './error-confirm-dialog.component.html',
  styleUrls: ['./error-confirm-dialog.component.css']
})
export class ErrorConfirmDialogComponent {

  faExclamationTriangle = faExclamationTriangle;


  constructor(@Inject(MAT_DIALOG_DATA) public data: DialogData) {
  }

}
