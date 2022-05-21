import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ScanComponent} from './scan.component';
import {RouterTestingModule} from "@angular/router/testing";
import {ApiService} from "../../../service/api.service";
import {MockApiService} from "../../../spec/mocks/mock-api.service";
import {TranslateModule} from "@ngx-translate/core";

describe('ScanComponent', () => {
  let component: ScanComponent;
  let fixture: ComponentFixture<ScanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ScanComponent],
      imports: [RouterTestingModule, TranslateModule.forRoot()],
      providers: [
        {provide: ApiService, useClass: MockApiService},
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
