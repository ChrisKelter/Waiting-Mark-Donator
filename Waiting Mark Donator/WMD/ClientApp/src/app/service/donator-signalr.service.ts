import {Injectable} from '@angular/core';
import * as signalR from "@microsoft/signalr";
import {HubConnection} from "@microsoft/signalr";
import {BehaviorSubject} from "rxjs";
import {getBaseUrl} from "../../main";

// TODO: refactor and combine common code of signal services into abstract signal service

@Injectable({
  providedIn: 'root'
})
export class DonatorSignalrService {

  hubScanned: BehaviorSubject<string> = new BehaviorSubject<string>('');
  private connection?: HubConnection;

  public initiateSignalrConnection(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.connection = new signalR.HubConnectionBuilder()
        .withUrl(getBaseUrl() + 'donatorhub')
        .build();

      this.setSignalrClientMethods();

      this.startConnection(resolve, reject);
    });
  }

  private startConnection(resolve: () => void, reject: (reason?: any) => void) {
    this.connection!
      .start()
      .then(() => {
        console.log(`DonatorHub connection success! connectionId: ${this.connection?.connectionId} `);
        resolve();
      })
      .catch((error) => {
        console.log(`DonatorHub connection error: ${error}`);
        reject();
      });
  }

  private setSignalrClientMethods(): void {
    this.connection?.on('Scanned', (id: string) => this.hubScanned.next(id));
  }
}
