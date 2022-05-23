import {ComponentFixture, TestBed} from '@angular/core/testing';

import {MobileComponent} from './mobile.component';
import {RouterTestingModule} from "@angular/router/testing";
import {ApiService} from "../../service/api.service";
import {MockApiService} from "../../spec/mocks/mock-api.service";
import {MatDialogModule} from "@angular/material/dialog";
import {TranslateModule} from "@ngx-translate/core";

describe('MobileComponent', () => {
  let component: MobileComponent;
  let fixture: ComponentFixture<MobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MobileComponent],
      imports: [RouterTestingModule, MatDialogModule, TranslateModule.forRoot()],
      providers: [
        {provide: ApiService, useClass: MockApiService},
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
