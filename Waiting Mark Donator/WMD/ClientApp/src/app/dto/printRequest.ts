import {StatusUpdate} from "./statusUpdate";
import {TranslateService} from "@ngx-translate/core";
import {DatePipe} from "@angular/common";

export class PrintRequest {
  constructor(
    public category: string,
    public estimatedTime: string,
    public waitingmark: string,
    public cancellationNr: string
  ) {
  }

  static fromStatusUpdate(statusUpdate: StatusUpdate, translate: TranslateService, datePipe: DatePipe): PrintRequest {
    let category = statusUpdate?.waitingCategory?.localized(translate)!;
    let estimatedTime = translate.instant('estimated_time_until')! + ": " + datePipe.transform(statusUpdate.waitingTimeDate, 'H:mm')!;
    let waitingMark = statusUpdate?.waitingNumber!;
    let cancellationNr = translate.instant('cancel_number')! + ": " + statusUpdate?.cancelNumber!;

    return new PrintRequest(
      category,
      estimatedTime,
      waitingMark,
      cancellationNr
    );
  }
}
