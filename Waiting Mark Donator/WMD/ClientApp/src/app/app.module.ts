import { BrowserModule } from '@angular/platform-browser';
import {APP_INITIALIZER, NgModule} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MobileComponent} from "./view/mobile/mobile.component";
import { NotFoundComponent } from './view/not-found/not-found.component';
import { LogoComponent } from './component/logo/logo.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TvComponent } from './view/tv/tv.component';
import {SignalrService} from "./service/signalr.service";

@NgModule({
  declarations: [
    AppComponent,
    MobileComponent,
    NotFoundComponent,
    LogoComponent,
    TvComponent,
  ],
  imports: [
    BrowserModule.withServerTransition({ appId: 'ng-cli-universal' }),
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot([
      { path: 'mobile', component: MobileComponent },
      { path: 'tv', component: TvComponent},
      { path: '**', component: NotFoundComponent }
    ]),
    BrowserAnimationsModule,
    FontAwesomeModule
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
export class AppModule { }
