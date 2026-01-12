import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResiterStudent } from './resiter-student';

describe('ResiterStudent', () => {
  let component: ResiterStudent;
  let fixture: ComponentFixture<ResiterStudent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ResiterStudent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResiterStudent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
