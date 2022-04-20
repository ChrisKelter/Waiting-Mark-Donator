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
import { WaitingmarkComponent } from './view/donator/waitingmark/waitingmark.component';
import { ErrorConfirmDialogComponent } from './component/error-confirm-dialog/error-confirm-dialog.component';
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
      {path: '**', component: NotFoundComponent}
    ]),
    BrowserAnimationsModule,
    FontAwesomeModule,
    MatDialogModule
  ],
  providers: [
    SignalrService,
    {
      provide: APP_INITIALIZER,
      useFactory: (signalrService: SignalrService) => () => signalrService.initiateSignalrConnection(),
      deps: [SignalrService],
      multi: true,
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
