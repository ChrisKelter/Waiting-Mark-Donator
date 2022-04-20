import {Injectable} from '@angular/core';
import * as signalR from '@microsoft/signalr';
import {BehaviorSubject} from "rxjs";
import {ActiveQueue} from "../dto/activeQueue";
import {WaitingQueue} from "../dto/waitingQueue";
import {getBaseUrl} from "../../main";

@Injectable({
  providedIn: 'root'
})
export class SignalrService {
  private connection: signalR.HubConnection | undefined;
  hubHelloMessage: BehaviorSubject<string>;

  // CUSTOM CODE
  hubActiveQueue: BehaviorSubject<Array<ActiveQueue>>;
  hubWaitingQueue: BehaviorSubject<Array<WaitingQueue>>;


  constructor() {
    this.hubHelloMessage = new BehaviorSubject<string>("");
    this.hubActiveQueue = new BehaviorSubject<ActiveQueue[]>([]);
    this.hubWaitingQueue = new BehaviorSubject<WaitingQueue[]>([]);
  }

  public initiateSignalrConnection(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.connection = new signalR.HubConnectionBuilder()
        .withUrl(getBaseUrl() + 'tvhub') // the SignalR server url
        .build();

      this.setSignalrClientMethods();

      this.connection
        .start()
        .then(() => {
          console.log(`SignalR connection success! connectionId: ${this.connection?.connectionId} `);
          resolve();
        })
        .catch((error) => {
          console.log(`SignalR connection error: ${error}`);
          reject();
        });
    });
  }

  private setSignalrClientMethods(): void {
    this.connection?.on('DisplayMessage', (message: string) => {
      this.hubHelloMessage.next(message);
    });

    // CUSTOM CODE
    this.connection?.on("DisplayActiveQueue", (message: ActiveQueue[]) => {
      this.hubActiveQueue.next(message);
    });

    // CUSTOM CODE
    this.connection?.on("DisplayWaitingQueue", (message: WaitingQueue[]) => {
      this.hubWaitingQueue.next(message);
    });
  }

  public invokeHello(): void {
    this.connection?.invoke('Hello')
      .catch((error: any) => {
          console.log(`SignalrDemoHub.Hello() error: ${error}`);
        }
      );
  }
}
