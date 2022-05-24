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
  configuration?: PrinterConfiguration;
  isAuthenticated = false;
  error = "";
  success = "";

  constructor(private printService: PrinterService, private authService: AuthService) {
  }


  ngOnInit(): void {
    this.configuration = this.printService.loadConfiguration();
    this.isAuthenticated = this.authService.isAuthenticated();
  }

  saveConfig() {
    if (this.configuration) {
      this.printService.saveConfiguration(this.configuration);
    }
  }

  login(subject: string, password: string) {
    this.error = "";
    this.success = "";
    this.authService.token(subject, password).subscribe(() => {
        this.success = "Login successful";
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
