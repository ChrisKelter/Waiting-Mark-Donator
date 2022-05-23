export class PrintRequest {
  constructor(
    public category: string,
    public estimatedTime: string,
    public waitingMark: string,
    public cancelationNr: string
  ) {
  }
}
