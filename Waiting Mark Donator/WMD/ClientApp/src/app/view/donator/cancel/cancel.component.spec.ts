import {ComponentFixture, TestBed} from '@angular/core/testing';

import {CancelComponent} from './cancel.component';
import {ApiService} from "../../../service/api.service";
import {MockApiService} from "../../../spec/mocks/mock-api.service";
import {RouterTestingModule} from "@angular/router/testing";
import {TranslateModule} from "@ngx-translate/core";

describe('CancelComponent', () => {
  let component: CancelComponent;
  let fixture: ComponentFixture<CancelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CancelComponent],
      imports: [RouterTestingModule, TranslateModule.forRoot()],
      providers: [
        {provide: ApiService, useClass: MockApiService},
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CancelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
