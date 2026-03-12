import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Apuntes } from './apuntes';

describe('Apuntes', () => {
  let component: Apuntes;
  let fixture: ComponentFixture<Apuntes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Apuntes],
    }).compileComponents();

    fixture = TestBed.createComponent(Apuntes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
