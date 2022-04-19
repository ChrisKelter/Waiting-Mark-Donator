import {Component, ElementRef, ViewChild} from '@angular/core';
import {MobileService} from "../../../service/mobile.service";
import {Router} from "@angular/router";
import {faDeleteLeft} from "@fortawesome/free-solid-svg-icons";


@Component({
  selector: 'app-cancel',
  templateUrl: './cancel.component.html',
  styleUrls: ['./cancel.component.css']
})

export class CancelComponent {
  @ViewChild('cancelInput') cancelNumberRef?: ElementRef;
  NUM_DIGITS = 9;
  faDeleteLeft = faDeleteLeft;

  constructor(private mobileService: MobileService, private router: Router) {

  }

  doCancel(number: string) {
    this.mobileService.cancel(number).subscribe(
      success => {
        //TODO: add visual feedback
        console.log("successfully cancelled " + number);
      },
      error => {
        //TODO: add visual feedback
        console.log(error);
      }
    );
  }

  navigateToHome() {
    this.router.navigate(['/select']);
  }

  enterDigit(i: number) {
    const cancelNumber = this.cancelNumberRef?.nativeElement;
    if (!cancelNumber) return;
    if (cancelNumber.value.length >= this.NUM_DIGITS) return;
    cancelNumber.value += i;
  }

  deleteDigit() {
    const cancelNumber = this.cancelNumberRef?.nativeElement;
    if (!cancelNumber) return;
    if (cancelNumber.length < 1) return;
    cancelNumber.value = cancelNumber.value.slice(0, -1);
  }
}
