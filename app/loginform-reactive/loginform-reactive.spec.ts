import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginformReactive } from './loginform-reactive';

describe('LoginformReactive', () => {
  let component: LoginformReactive;
  let fixture: ComponentFixture<LoginformReactive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoginformReactive]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginformReactive);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
