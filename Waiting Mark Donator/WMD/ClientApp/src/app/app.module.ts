import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {HttpClient, HttpClientModule} from '@angular/common/http';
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
import {CancelComponent} from "./view/donator/cancel/cancel.component";
import {SpinnerComponent} from './component/spinner/spinner.component';
import {LanguageSwitcherComponent} from './component/language-switcher/language-switcher.component';
import {TranslateLoader, TranslateModule} from "@ngx-translate/core";
import {TranslateHttpLoader} from "@ngx-translate/http-loader";
import { TimeoutDialogComponent } from './component/timeout-dialog/timeout-dialog.component';
import {PrinterSettingsComponent} from "./view/printer-settings/printer-settings.component";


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
    SpinnerComponent,
    LanguageSwitcherComponent,
    PrinterSettingsComponent,
    TimeoutDialogComponent,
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
      {path: 'config', component: PrinterSettingsComponent},
      {path: '**', component: NotFoundComponent}
    ]),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory(http: HttpClient) {
          return new TranslateHttpLoader(http);
        },
        deps: [HttpClient]
      }
    }),
    BrowserAnimationsModule,
    FontAwesomeModule,
    MatDialogModule,
    QRCodeModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
