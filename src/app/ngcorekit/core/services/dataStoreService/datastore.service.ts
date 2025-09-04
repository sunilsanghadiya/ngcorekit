import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataStoreService {

  private dataSource = new BehaviorSubject<any>(null);  // Initial state is null

  // Observable stream
  public data$ = this.dataSource.asObservable();

  // Method to update the data
  updateData(newData: any): void {
    this.dataSource.next(newData);
  }

  // Optional: Get current value synchronously
  getCurrentData(): any {
    return this.dataSource.getValue();
  }
}
