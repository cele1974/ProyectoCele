import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeHistoria } from './tree-historia';

describe('TreeHistoria', () => {
  let component: TreeHistoria;
  let fixture: ComponentFixture<TreeHistoria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreeHistoria],
    }).compileComponents();

    fixture = TestBed.createComponent(TreeHistoria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
