import { Component, Input, OnInit } from '@angular/core';
import {  FormsModule } from '@angular/forms';
import {  NgStyle } from '@angular/common';

@Component({
  selector: 'app-profile-card',
  imports: [FormsModule, NgStyle],
  templateUrl: './profile-card.component.html',
  styleUrl: './profile-card.component.css',
})
export class ProfileCardComponent implements OnInit {
  @Input() profile!: Profile;
  protected rating!: number;
  constructor() {}
  ngOnInit() {
    // Логику инициализации, зависящую от входящих данных, лучше делать тут
    this.rating = Math.random() * 101;
  }
}
export class Profile {
  name: string = 'Name';
  role: string = 'user';
  isOnline: boolean = false;

  constructor(name: string, role: string, isOnline: boolean = false) {
    this.name = name;
    this.role = role;
    this.isOnline = isOnline;
  }
}
