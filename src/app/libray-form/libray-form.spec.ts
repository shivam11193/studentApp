import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibrayForm } from './libray-form';

describe('LibrayForm', () => {
  let component: LibrayForm;
  let fixture: ComponentFixture<LibrayForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibrayForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibrayForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
