import * as signalR from '@microsoft/signalr';

export type ClientMethod = { methodName: string; method: (...args: any[]) => void };

export abstract class SignalrService {
  private readonly hubUrl: string;
  protected abstract clientMethods: ClientMethod[];

  private connection?: signalR.HubConnection;

  protected constructor(hubUrl: string) {
    this.hubUrl = hubUrl;
  }

  public initiateConnection(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.connection = new signalR.HubConnectionBuilder()
        .withUrl(this.hubUrl) // the SignalR server url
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
