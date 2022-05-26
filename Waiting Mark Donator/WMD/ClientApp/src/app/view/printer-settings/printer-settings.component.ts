import {Component, OnInit} from '@angular/core';
import {PrinterService} from "../../service/printer.service";
import {PrinterConfiguration} from "../../dto/printerConfiguration";


@Component({
  selector: 'app-printer-settings',
  templateUrl: './printer-settings.component.html',
  styleUrls: ['./printer-settings.component.css']
})


export class PrinterSettingsComponent implements OnInit {
  configuration?: PrinterConfiguration;

  constructor(private printService: PrinterService) {
  }


  ngOnInit(): void {
    this.configuration = this.printService.loadConfiguration();
  }

  save() {
    if (this.configuration) {
      this.printService.saveConfiguration(this.configuration);
    }
  }
}
