import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {WaitingQueue} from "../../dto/waitingQueue";
import {ActiveQueue} from "../../dto/activeQueue";
import {TvService} from "../../service/tv.service";

@Component({
  selector: 'app-tv',
  templateUrl: './tv.component.html',
  styleUrls: ['./tv.component.css']
})
export class TvComponent implements OnInit, AfterViewInit {
  @ViewChild('content') content?: ElementRef;
  @ViewChild('waiting_header') contentHeader?: ElementRef;
  @ViewChild('waiting_item') contentItem?: ElementRef;

  waitingQueue: WaitingQueue[] = []
  waitingQueueVisible: WaitingQueue[] = []
  activeQueue: ActiveQueue[] = []
  activeQueueVisible: ActiveQueue[] = []

  waitingQueuePosition: number = 0;
  activeQueuePosition: number = 0;
  maxQueueItems: number = 0;
  iterateTimer: number = 10; // all 10 seconds show another page

  get currentDate(): Date {
    return new Date();
  }

  constructor(public tvService: TvService) {
  }

  ngOnInit(): void {
    this.loadQueues();
  }

  ngAfterViewInit() {
    this.maxQueueItems = TvComponent.maxVisibleElements(this.content, this.contentHeader, this.contentItem)
    this.iterateOverQueues();
  }

  private loadQueues(): void {
    this.tvService.getWaitingQueue().subscribe(
      success => {
        this.waitingQueue = success;
        this.waitingQueuePosition = 0;
        this.iterateOverWaitingQueue();
      },
      error => {
        console.error(error)
      }
    );

    this.tvService.getActiveQueue().subscribe(
      success => {
        this.activeQueue = success
        this.activeQueuePosition = 0;
        this.iterateOverActiveQueue();
      },
      error => {
        console.error(error)
      }
    );
  }

  private iterateOverWaitingQueue(): void {
    const lastElementPosition = this.waitingQueuePosition + this.maxQueueItems;
    this.waitingQueueVisible = this.waitingQueue.slice(this.waitingQueuePosition, lastElementPosition);
    this.waitingQueuePosition = this.waitingQueuePosition + this.maxQueueItems;
    if (this.waitingQueuePosition >= this.waitingQueue.length) {
      this.waitingQueuePosition = 0;
    }
  }

  private iterateOverActiveQueue(): void {
    const lastElementPosition = this.activeQueuePosition + this.maxQueueItems;
    this.activeQueueVisible = this.activeQueue.slice(this.activeQueuePosition, lastElementPosition);
    this.activeQueuePosition = this.activeQueuePosition + this.maxQueueItems;
    if (this.activeQueuePosition >= this.activeQueue.length) {
      this.activeQueuePosition = 0;
    }
  }

  private iterateOverQueues(): void {
    this.iterateOverActiveQueue();
    this.iterateOverWaitingQueue();
    setTimeout(() => {
      this.iterateOverQueues();
    }, this.iterateTimer * 1000);
  }



  private static maxVisibleElements(container: ElementRef | undefined, header: ElementRef | undefined, item: ElementRef | undefined) {
    const containerHeight = container?.nativeElement.offsetHeight;
    const waitingHeaderHeight = TvComponent.getAbsoluteHeight(header?.nativeElement);
    const waitingItemHeight = item?.nativeElement.offsetHeight;
    return Math.floor((containerHeight - waitingHeaderHeight) / waitingItemHeight) - 1;
  }

  private static getAbsoluteHeight(el: any): number {
    return el.offsetHeight + el.style.marginTop + el.style.marginBottom;
  }

}
