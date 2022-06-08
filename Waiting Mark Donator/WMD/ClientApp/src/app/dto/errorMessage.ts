import { PrinterConfiguration } from "./printerConfiguration";

export interface ErrorMessage {
    errorMessage : string;
    isThermal : boolean;
    host: string;
}
