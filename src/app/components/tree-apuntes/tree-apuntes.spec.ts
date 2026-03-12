import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeApuntes } from './tree-apuntes';

describe('TreeApuntes', () => {
  let component: TreeApuntes;
  let fixture: ComponentFixture<TreeApuntes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreeApuntes],
    }).compileComponents();

    fixture = TestBed.createComponent(TreeApuntes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
