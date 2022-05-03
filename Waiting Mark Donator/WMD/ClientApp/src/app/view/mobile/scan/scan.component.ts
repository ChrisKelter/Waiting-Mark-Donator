import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {MobileService} from "../../../service/mobile.service";

@Component({
  selector: 'app-scan',
  templateUrl: './scan.component.html',
  styleUrls: ['./scan.component.css']
})
export class ScanComponent implements OnInit {
  error?: any = null;

  constructor(private activatedRoute: ActivatedRoute, private mobileService: MobileService, private router: Router) {
  }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(params => {
      if (params.id) {
        this.mobileService.scanned(params.id).subscribe(() => {
          localStorage.setItem('id', params.id);
          this.router.navigate(['/mobile'], {queryParams: {id: params.id}, replaceUrl: true});
        }, error => {
          console.log(error);
          this.error = error?.error ?? error?.message ?? JSON.stringify(error);
        });
      } else {
        console.log("No id in param");
        this.error = "No id parameter";
      }
    });
  }

}
