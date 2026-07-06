import { Component } from '@angular/core';
import { Profile, ProfileCardComponent } from './profile-card-component/profile-card.component';


@Component({
  selector: 'app-dynamic-styles',
  imports: [ProfileCardComponent],
  templateUrl: './dynamic-styles.component.html',
  styleUrl: './dynamic-styles.component.css',
})
export class DynamicStylesComponent {
  public profiles: Profile[] = [
    new Profile('John', 'admin', true),
    new Profile('Dan', 'admin', false),
    new Profile('Jake', 'user', false),
    new Profile('Mike', 'user', true),
    new Profile('Derek', 'admin', true),
  ];
}

