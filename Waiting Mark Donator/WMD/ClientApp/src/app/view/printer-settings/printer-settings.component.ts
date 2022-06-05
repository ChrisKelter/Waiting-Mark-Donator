import {Component, OnInit} from '@angular/core';
import {PrinterService} from "../../service/printer.service";
import {PrinterConfiguration} from "../../dto/printerConfiguration";
import {AuthService} from "../../service/auth.service";


@Component({
  selector: 'app-printer-settings',
  templateUrl: './printer-settings.component.html',
  styleUrls: ['./printer-settings.component.css']
})


export class PrinterSettingsComponent implements OnInit {
  configuration: PrinterConfiguration = new PrinterConfiguration(false, "");
  isAuthenticated = false;
  error = "";
  printerConnected = false;
  dot = "&#9679;";

  constructor(private printService: PrinterService, private authService: AuthService) {
  }


  ngOnInit(): void {
    this.configuration = this.printService.loadConfiguration();
    this.isAuthenticated = this.authService.isAuthenticated();
    this.printService.checkConnection().subscribe(connected => this.printerConnected = connected);
  }

  saveConfig() {
    if (this.configuration) {
      this.printService.saveConfiguration(this.configuration)
      this.printService.checkConnection()
        .subscribe((success) => this.printerConnected = success);
    }
  }

  configChanged(): boolean {
    let storedConfiguration = this.printService.loadConfiguration();
    let currentConfiguration = this.configuration;
    return JSON.stringify(storedConfiguration) === JSON.stringify(currentConfiguration);
  }

  login(subject: string, password: string) {
    this.error = "";
    this.authService.token(subject, password).subscribe(() => {
        this.isAuthenticated = this.authService.isAuthenticated();
      },
      () => {
        this.error = "Login failed";
      });
  }

  logout() {
    this.authService.logout();
    this.isAuthenticated = this.authService.isAuthenticated();
  }
}
