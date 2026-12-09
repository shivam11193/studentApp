import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrudChild } from './crud-child';

describe('CrudChild', () => {
  let component: CrudChild;
  let fixture: ComponentFixture<CrudChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrudChild]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrudChild);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
