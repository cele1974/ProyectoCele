import { TestBed } from '@angular/core/testing';

import { Curiosidades } from './curiosidades';

describe('Curiosidades', () => {
  let service: Curiosidades;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Curiosidades);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
