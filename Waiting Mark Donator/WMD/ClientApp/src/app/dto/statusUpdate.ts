import {Translatable} from "./Translatable";

export class StatusUpdate {
  waitingNumber?: string;
  waitingCategory?: Translatable;
  cancelNumber?: string;
  waitingTime?: number;
  roomNumber?: string;
  status?: Status;
  id?: string;

  constructor(statusUpdateJson: any) {
    Object.assign(this, statusUpdateJson);
    this.waitingCategory = new Translatable(statusUpdateJson.waitingCategory);
  }

  get waitingTimeDate(): Date | undefined {
    if (this.waitingTime) {
      // multiplied by 1000 so that the argument is in milliseconds, not seconds.
      return new Date(this.waitingTime * 1000);
    }
    return undefined;
  }
}

type Status = "Waiting" | "Ready" | "Canceled";
