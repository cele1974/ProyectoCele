import { TestBed } from '@angular/core/testing';

import { Glosario } from './glosario';

describe('Glosario', () => {
  let service: Glosario;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Glosario);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
