import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MembershipComponent } from './membership/membership.component';
import { AboutComponent } from './about/about.component';
import { MembershipInfoComponent } from './membership-info/membership-info.component';
import { ContactComponent } from './contact/contact.component'; // 👈 add this

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'join', component: MembershipComponent },
  { path: 'about', component: AboutComponent },
  { path: 'membership-info', component: MembershipInfoComponent },
  { path: 'contact', component: ContactComponent },               // 👈 add this
];
