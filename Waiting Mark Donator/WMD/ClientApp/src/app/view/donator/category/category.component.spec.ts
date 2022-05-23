import {ComponentFixture, TestBed} from '@angular/core/testing';
import {MatDialogModule} from '@angular/material/dialog';
import {RouterTestingModule} from '@angular/router/testing';
import {ApiService} from 'src/app/service/api.service';
import {MockApiService} from 'src/app/spec/mocks/mock-api.service';

import {CategoryComponent} from './category.component';
import {TranslateModule} from "@ngx-translate/core";

describe('CategoryComponent', () => {
  let component: CategoryComponent;
  let fixture: ComponentFixture<CategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CategoryComponent],
      imports: [RouterTestingModule, MatDialogModule, TranslateModule.forRoot()],
      providers: [
        {provide: ApiService, useClass: MockApiService},
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
