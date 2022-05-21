import {Translatable} from "./Translatable";

export class StatusUpdate {
  waitingNumber?: string;
  waitingCategory?: Translatable;
  cancelNumber?: string;
  waitingTime?: number;
  roomNumber?: string;
  status?: string;
  id?: string;

  constructor(statusUpdateJson: any) {
    console.log("StatusUpdate constructor", statusUpdateJson);
    Object.assign(this, statusUpdateJson);
    this.waitingCategory = new Translatable(statusUpdateJson.waitingCategory);
  }

  get waitingTimeDate(): Date | undefined {
    console.info(this)
    if (this.waitingTime) {
      // multiplied by 1000 so that the argument is in milliseconds, not seconds.
      let date = new Date(this.waitingTime * 1000);
      console.info(date);
      return date;
    }
    return undefined;
  }
}
