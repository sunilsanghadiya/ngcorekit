// modal-ref.ts
import { Subject } from 'rxjs';

export class DialogRef {
  private closedSubject = new Subject<any>();
  afterClosed$ = this.closedSubject.asObservable();

  /** Optional hook to perform cleanup (like detaching view) */
  _closeCallback?: () => void;

  close(result?: any): void {
    // Use setTimeout to ensure parent subscription executes first
    setTimeout(() => {
      this.closedSubject.next(result);
      this.closedSubject.complete();

      if (this._closeCallback) {
        this._closeCallback();
      }
    }, 0);
  }
}
