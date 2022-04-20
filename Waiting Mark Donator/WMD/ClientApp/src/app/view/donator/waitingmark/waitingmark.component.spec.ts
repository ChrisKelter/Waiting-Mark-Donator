import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaitingmarkComponent } from './waitingmark.component';

describe('WaitingmarkComponent', () => {
  let component: WaitingmarkComponent;
  let fixture: ComponentFixture<WaitingmarkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WaitingmarkComponent ]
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
