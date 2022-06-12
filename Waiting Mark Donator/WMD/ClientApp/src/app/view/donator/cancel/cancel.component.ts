import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {Router} from "@angular/router";
import {faDeleteLeft, faHome, faTimes} from "@fortawesome/free-solid-svg-icons";
import {CancelService} from "../../../service/cancel.service";
import {Observable, Subject} from "rxjs";


@Component({
  selector: 'app-cancel',
  templateUrl: './cancel.component.html',
  styleUrls: ['./cancel.component.css']
})

export class CancelComponent implements AfterViewInit {
  resetTimeoutDialog: Subject<number> = new Subject<number>();
  resetObserver: Observable<number>;
  @ViewChild('cancelInput') cancelNumberRef?: ElementRef;
  NUM_DIGITS = 6;
  faDeleteLeft = faDeleteLeft;
  faHome = faHome;
  faTimes = faTimes;
  showSuccess = false;
  showError = false;
  loading: boolean = false;

  constructor(private cancelService: CancelService, private router: Router) {
    this.resetObserver = this.resetTimeoutDialog.asObservable()
  }

  ngAfterViewInit(): void {
    this.resetTimeout();
  }


  doCancel(number: string) {
    this.showError = false;
    this.showSuccess = false;
    this.loading = true;
    this.cancelService.cancel(number).subscribe(
      success => {
        this.showSuccess = true
        this.resetTimeout()
        this.loading = false;
      },
      error => {
        this.showError = true;
        console.log(error);
        this.loading = false;
      }
    );
  }

  enterDigit(i: number) {
    this.resetTimeout();
    const cancelNumber = this.cancelNumberRef?.nativeElement;
    if (!cancelNumber) return;
    if (cancelNumber.value.length >= this.NUM_DIGITS) return;
    cancelNumber.value += i;
    this.showError = false;
  }

  deleteDigit() {
    this.resetTimeout();
    const cancelNumber = this.cancelNumberRef?.nativeElement;
    if (!cancelNumber) return;
    if (cancelNumber.length < 1) return;
    cancelNumber.value = cancelNumber.value.slice(0, -1);
    this.showError = false;

  }

  navigateToHome() {
    this.router.navigate(['select']).then();
  }

  private resetTimeout(timeout=10): void {
    this.resetTimeoutDialog.next(timeout); // reset timeout with 10 secs
  }
}
