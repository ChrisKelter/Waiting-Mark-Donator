export class WaitingQueue {
  constructor(public waitingNumber: string,
              public waitingTime: string) {
  }

  public get waitingTimeDate(): Date {
    return new Date(this.waitingTime);
  }
}
