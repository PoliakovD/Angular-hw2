import { Component, inject } from '@angular/core';
import { LoggerService } from '../../services/logger-service';
import { ParentChildComponent } from '../parent-child-component/parent-child-component';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-log-page',
  imports: [ParentChildComponent, NgClass],
  templateUrl: './log-page.component.html',
  styleUrl: './log-page.component.css',
})
export class LogPageComponent {
  protected logger: LoggerService = inject(LoggerService);
  changeLogging() {
    this.logger.isEnabled.set(!this.logger.isEnabled());
  }
}
