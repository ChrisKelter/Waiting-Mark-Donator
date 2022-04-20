import {Injectable} from '@angular/core';
import * as signalR from '@microsoft/signalr';
import {getBaseUrl} from "../../../main";

@Injectable({
  providedIn: 'root'
})
export abstract class SignalrService {
  protected abstract hubUrl: string;
  protected abstract clientMethods: { methodName: string; method: (...args: any[]) => void }[];

  private connection?: signalR.HubConnection;

  public initiateConnection(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.connection = new signalR.HubConnectionBuilder()
        .withUrl(getBaseUrl() + this.hubUrl) // the SignalR server url
        .build();

      this.setSignalrClientMethods();

      this.connection
        .start()
        .then(() => {
          console.info(`SignalR connection to ${this.hubUrl} success! connectionId: ${this.connection?.connectionId}`);
          resolve();
        })
        .catch((error) => {
          console.error(`SignalR connection to ${this.hubUrl} error: ${error}`);
          reject();
        });
    });
  }


  private setSignalrClientMethods(): void {
    this.clientMethods.forEach(m => this.connection?.on(m.methodName, m.method));
  }
}
