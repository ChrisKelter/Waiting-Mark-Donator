import {BrowserModule} from '@angular/platform-browser';
import {APP_INITIALIZER, NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import {RouterModule} from '@angular/router';

import {AppComponent} from './app.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MobileComponent} from "./view/mobile/mobile.component";
import {NotFoundComponent} from './view/not-found/not-found.component';
import {LogoComponent} from './component/logo/logo.component';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {TvComponent} from './view/tv/tv.component';
import {SignalrService} from "./service/signalr.service";
import {DeleteConfirmDialogComponent} from './component/confirm-dialog/delete-confirm-dialog.component';
import {MatDialogModule} from "@angular/material/dialog";
import {CategoryComponent} from "./view/donator/category/category.component";
import {WaitingmarkComponent} from './view/donator/waitingmark/waitingmark.component';
import {ErrorConfirmDialogComponent} from './component/error-confirm-dialog/error-confirm-dialog.component';
import {QRCodeModule} from "angularx-qrcode";
import {ScanComponent} from './view/mobile/scan/scan.component';
import {DonatorSignalrService} from "./service/donator-signalr.service";

@NgModule({
  declarations: [
    AppComponent,
    MobileComponent,
    NotFoundComponent,
    LogoComponent,
    DeleteConfirmDialogComponent,
    CategoryComponent,
    WaitingmarkComponent,
    TvComponent,
    ErrorConfirmDialogComponent,
    ScanComponent,
  ],
  imports: [
    BrowserModule.withServerTransition({appId: 'ng-cli-universal'}),
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot([
      {path: 'mobile', component: MobileComponent},
      {path: 'select', component: CategoryComponent},
      {path: 'waitingmark', component: WaitingmarkComponent},
      {path: 'tv', component: TvComponent},
      {path: 'scan', component: ScanComponent},
      {path: '**', component: NotFoundComponent}
    ]),
    BrowserAnimationsModule,
    FontAwesomeModule,
    MatDialogModule,
    QRCodeModule
  ],
  providers: [
    SignalrService,
    {
      provide: APP_INITIALIZER,
      useFactory: (signalrService: SignalrService, donatorService: DonatorSignalrService) => async () => {
        await signalrService.initiateSignalrConnection();
        await donatorService.initiateSignalrConnection();
      },
      deps: [SignalrService, DonatorSignalrService],
      multi: true,
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
