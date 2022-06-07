import {Component, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {ActivatedRoute, Router} from '@angular/router';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import {Category} from 'src/app/dto/category';
import {StatusUpdate} from 'src/app/dto/statusUpdate';
import {DonatorService} from "../../../service/donator.service";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  categories?: Category[];
  error?: string;
  faTrash = faTrash;

  constructor(private donatorService: DonatorService, private route: ActivatedRoute, private matDialog: MatDialog, private router: Router
    , public translate: TranslateService) {
  }

  ngOnInit(): void {
    this.donatorService.loadCategories().subscribe(
      (data: Category[]) => {
        this.categories = data.sort((a, b) => {
            const aName = a.name?.translated("de")!;
            const bName = b.name?.translated("de")!;
            return aName.localeCompare(bName);
          }
        );
      },
      (error: any) => {
        console.error(error);
        this.error = error.message;
        if (error.status == 401) {
          this.router.navigate(['/config']);
        }
      }
    );
  }

  navigateToCancel() {
    this.router.navigate(['/cancel']);
  }

  navigateToCategory(categoryId: number) {
    this.donatorService.selectCategory(categoryId).subscribe(
      (data: StatusUpdate) => {
        this.router.navigate(['/waitingmark'], {queryParams: {id: categoryId}});
      },
      (error: any) => {
        console.error(error);
        this.error = error.message;
      }
    );
  }
}
