import {Component, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {ActivatedRoute, Router} from '@angular/router';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import {MobileService} from 'src/app/service/mobile.service';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  categories?: string[];
  error?: string;
  faTrash = faTrash;

  constructor(private mobileService: MobileService, private route: ActivatedRoute, private matDialog: MatDialog, private router: Router) {
  }

  ngOnInit(): void {

    this.mobileService.loadCategories().subscribe(
      (data: string[]) => {
        this.categories = data.sort((a, b) => a.localeCompare(b));
      },
      (error: any) => {
        console.error(error);
        this.error = error.message;
      }
    );
  }

  navigateToCancel() {
    this.router.navigate(['/cancel']);
  }

  navigateToCategory(category: string) {
    this.router.navigate(['/category', category]);
  }
}
