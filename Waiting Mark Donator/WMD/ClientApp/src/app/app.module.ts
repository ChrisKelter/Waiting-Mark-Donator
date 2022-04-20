import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import {RouterModule} from '@angular/router';

import {AppComponent} from './app.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {MobileComponent} from "./view/mobile/mobile.component";
import {NotFoundComponent} from './view/not-found/not-found.component';
import {LogoComponent} from './component/logo/logo.component';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {DeleteConfirmDialogComponent} from './component/confirm-dialog/delete-confirm-dialog.component';
import {MatDialogModule} from "@angular/material/dialog";
import {CategoryComponent} from "./view/donator/category/category.component";
import { WaitingmarkComponent } from './view/donator/waitingmark/waitingmark.component';

@NgModule({
  declarations: [
    AppComponent,
    MobileComponent,
    NotFoundComponent,
    LogoComponent,
    DeleteConfirmDialogComponent,
    CategoryComponent,
    WaitingmarkComponent,
  ],
  imports: [
    BrowserModule.withServerTransition({appId: 'ng-cli-universal'}),
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot([
      {path: 'mobile', component: MobileComponent},
      {path: 'select', component: CategoryComponent},
      {path: 'waitingmark', component: WaitingmarkComponent},
      {path: '**', component: NotFoundComponent}
    ]),
    BrowserAnimationsModule,
    FontAwesomeModule,
    MatDialogModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
