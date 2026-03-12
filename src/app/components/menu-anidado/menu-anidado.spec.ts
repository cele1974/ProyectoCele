import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuAnidado } from './menu-anidado';

describe('MenuAnidado', () => {
  let component: MenuAnidado;
  let fixture: ComponentFixture<MenuAnidado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuAnidado],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuAnidado);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
