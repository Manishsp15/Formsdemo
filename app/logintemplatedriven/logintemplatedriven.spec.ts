import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Logintemplatedriven } from './logintemplatedriven';

describe('Logintemplatedriven', () => {
  let component: Logintemplatedriven;
  let fixture: ComponentFixture<Logintemplatedriven>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Logintemplatedriven]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Logintemplatedriven);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
