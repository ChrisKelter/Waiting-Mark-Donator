import {ComponentFixture, TestBed} from '@angular/core/testing';

import {WaitingmarkComponent} from './waitingmark.component';
import {RouterTestingModule} from '@angular/router/testing';
import {MatDialogModule} from '@angular/material/dialog';
import {ApiService} from 'src/app/service/api.service';
import {MockApiService} from 'src/app/spec/mocks/mock-api.service';
import {TranslateModule} from "@ngx-translate/core";
import {HttpClientTestingModule} from "@angular/common/http/testing";

describe('WaitingmarkComponent', () => {
  let component: WaitingmarkComponent;
  let fixture: ComponentFixture<WaitingmarkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WaitingmarkComponent],
      imports: [RouterTestingModule, MatDialogModule, TranslateModule.forRoot(), HttpClientTestingModule],
      providers: [
        {provide: ApiService, useClass: MockApiService},
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WaitingmarkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
