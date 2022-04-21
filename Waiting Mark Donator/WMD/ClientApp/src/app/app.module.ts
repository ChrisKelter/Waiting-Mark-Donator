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
import {DeleteConfirmDialogComponent} from './component/confirm-dialog/delete-confirm-dialog.component';
import {MatDialogModule} from "@angular/material/dialog";
import {CategoryComponent} from "./view/donator/category/category.component";
import {WaitingmarkComponent} from './view/donator/waitingmark/waitingmark.component';
import {ErrorConfirmDialogComponent} from './component/error-confirm-dialog/error-confirm-dialog.component';
import {QRCodeModule} from "angularx-qrcode";
import {ScanComponent} from './view/mobile/scan/scan.component';
import {DonatorSignalrService} from "./service/signalr/donator-signalr.service";
import {TvSignalrService} from "./service/signalr/tv-signalr.service";
import {MobileSignalrService} from "./service/signalr/mobile-signalr.service";
import {CancelComponent} from "./view/donator/cancel/cancel.component";

@NgModule({
  declarations: [
    AppComponent,
    MobileComponent,
    NotFoundComponent,
    LogoComponent,
    DeleteConfirmDialogComponent,
    CategoryComponent,
    WaitingmarkComponent,
    CancelComponent,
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
      {path: 'cancel', component: CancelComponent},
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
    TvSignalrService,
    {
      provide: APP_INITIALIZER,
      useFactory: (tvSignalrService: TvSignalrService, donatorSignalrService: DonatorSignalrService, mobileSignalrService: MobileSignalrService) => async () => {
        await tvSignalrService.initiateConnection();
        await donatorSignalrService.initiateConnection();
        await mobileSignalrService.initiateConnection();
      },
      deps: [TvSignalrService, DonatorSignalrService, MobileSignalrService],
      multi: true,
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
