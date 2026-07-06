import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { DynamicStylesComponent } from '../pages/dynamic-styles-component/dynamic-styles.component';
import { MyDirectiveComponent } from '../pages/my-directive-component/my-directive-component';
import { ParentChildComponent } from '../pages/parent-child-component/parent-child-component';
import { ChildViewComponent } from '../pages/child-view-component/child-view-component';
import { LogPageComponent } from '../pages/log-page.component/log-page.component';
import { LoginFormComponent } from '../pages/login-form-component/login-form-component';

export const routes: Routes = [
  { path: '', component: DynamicStylesComponent },
  { path: 'dynamic-styles', component: DynamicStylesComponent },
  { path: 'my-directive', component: MyDirectiveComponent },
  { path: 'parent-child', component: ParentChildComponent },
  { path: 'parent-child-component', component: ChildViewComponent },
  { path: 'log', component: LogPageComponent },
  { path: 'reactive-forms', component: LoginFormComponent },
];
