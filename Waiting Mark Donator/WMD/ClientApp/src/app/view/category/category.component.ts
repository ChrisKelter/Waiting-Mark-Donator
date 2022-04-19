import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { ConfirmData, DeleteConfirmDialogComponent } from 'src/app/component/confirm-dialog/delete-confirm-dialog.component';
import { MobileService } from 'src/app/service/mobile.service';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  categories?: string[];
  error?: string;
  faTrash = faTrash;
  
  constructor(private mobileService: MobileService, private route: ActivatedRoute, private matDialog: MatDialog) {
  }

  ngOnInit(): void {

    this.mobileService.loadCategories().subscribe(
      (data: string[]) => {
        this.categories = data;
      },
      (error: any) => {
        console.error(error);
        this.error = error.message;
      }
    );
  }

  cancel() {
    const data: ConfirmData = {
      title: 'Wartemarke stornieren',
      text: `Sind Sie sicher, dass Sie ihre Wartemarke NR  für stornieren möchten?`,
      deny: `Nein`,
      confirm: `Stornieren`
    };

    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = data;

    const ref = this.matDialog.open(DeleteConfirmDialogComponent, dialogConfig);
    ref.afterClosed().subscribe(ok => {
      if (ok) {
       
      }
    });
  }

}
