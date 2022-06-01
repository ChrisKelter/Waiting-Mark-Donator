import {StatusUpdate} from "./statusUpdate";
import {TranslateService} from "@ngx-translate/core";
import {DatePipe} from "@angular/common";

export class PrintRequest {
  constructor(
    public category: string,
    public estimatedTime: string,
    public waitingmark: string,
    public cancelationNr: string
  ) {
  }

  static fromStatusUpdate(statusUpdate: StatusUpdate, translate: TranslateService, datePipe: DatePipe): PrintRequest {
    let category = this.formatForPrinter(statusUpdate?.waitingCategory?.localized(translate)!);
    let estimatedTime = translate.instant('estimated_time_until')! + ": " + datePipe.transform(statusUpdate.waitingTimeDate, 'H:mm')!;
    let waitingMark = statusUpdate?.waitingNumber!;
    let cancelationNr = translate.instant('cancel_number')! + ": " + statusUpdate?.cancelNumber!;
    console.log(category);
    

    return new PrintRequest(
      category,
      estimatedTime,
      waitingMark,
      cancelationNr
    );
  }

  static formatForPrinter(data: string): string {
    if(data.length <= 15){
      return data; }
    
    var result = data.split(" ").join("\n");
      
    return result;
  }

}
