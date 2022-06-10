import {Component, ElementRef, ViewChild} from '@angular/core';
import {Router} from "@angular/router";
import {faDeleteLeft, faHome, faTimes} from "@fortawesome/free-solid-svg-icons";
import {CancelService} from "../../../service/cancel.service";


@Component({
  selector: 'app-cancel',
  templateUrl: './cancel.component.html',
  styleUrls: ['./cancel.component.css']
})

export class CancelComponent {
  @ViewChild('cancelInput') cancelNumberRef?: ElementRef;
  NUM_DIGITS = 6;
  faDeleteLeft = faDeleteLeft;
  faHome = faHome;
  faTimes = faTimes;
  showSuccess = false;
  showError = false;
  loading: boolean = false;
  private homeTimeoutId?: any;

  constructor(private cancelService: CancelService, private router: Router) {

  }


  doCancel(number: string) {
    this.showError = false;
    this.showSuccess = false;
    this.loading = true;
    this.cancelService.cancel(number).subscribe(
      success => {
        this.showSuccess = true
        this.homeTimeoutId = setTimeout(() => this.navigateToHome(), 10 * 1000)
        this.loading = false;
      },
      error => {
        this.showError = true;
        console.log(error);
        this.loading = false;
      }
    );
  }

  navigateToHome() {
    clearTimeout(this.homeTimeoutId);
    this.router.navigate(['/select']);
  }

  enterDigit(i: number) {
    const cancelNumber = this.cancelNumberRef?.nativeElement;
    if (!cancelNumber) return;
    if (cancelNumber.value.length >= this.NUM_DIGITS) return;
    cancelNumber.value += i;
    this.showError = false;
  }

  deleteDigit() {
    const cancelNumber = this.cancelNumberRef?.nativeElement;
    if (!cancelNumber) return;
    if (cancelNumber.length < 1) return;
    cancelNumber.value = cancelNumber.value.slice(0, -1);
    this.showError = false;

  }
}
