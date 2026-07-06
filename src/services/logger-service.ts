import { Injectable ,signal} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoggerService {
  public isEnabled = signal<boolean>(true);

  constructor() {}
  log(message: string): void {
    if (this.isEnabled()) {
      const timestamp = new Date().toLocaleTimeString();
      console.log(`[${timestamp}] LOG: ${message}`);
    }
  }
}
