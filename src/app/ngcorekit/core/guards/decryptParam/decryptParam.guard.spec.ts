import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { decryptParamGuard } from './decryptparam.guard';


describe('decryptParamGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => decryptParamGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
