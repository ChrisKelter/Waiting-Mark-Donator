import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

export interface ConfirmData {
  title?: string;
  text: string;
  confirm?: string;
  deny?: string;
}

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './delete-confirm-dialog.component.html',
  styleUrls: ['./delete-confirm-dialog.component.css']
})
export class DeleteConfirmDialogComponent {

  faTrash = faTrash;

  constructor(@Inject(MAT_DIALOG_DATA) public data: ConfirmData) {
  }

}
