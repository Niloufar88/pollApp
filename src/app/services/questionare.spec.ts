import { TestBed } from '@angular/core/testing';
import { Questionare } from './questionare';

describe('Questionare', () => {
  let service: Questionare;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Questionare);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
