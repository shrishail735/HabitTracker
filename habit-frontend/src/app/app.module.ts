import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { CreateHabitModalComponent } from './pages/onboard/create-habit-modal.component';
import { HabitsComponent } from './pages/habits/habits.component';
import { HabitDetailComponent } from './pages/habit-detail/habit-detail.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { SettingsComponent } from './pages/settings/settings.component';

import { AuthInterceptor } from './interceptors/auth.interceptor';
import { HeatmapComponent } from './pages/heatmap/heatmap.component';
import { HabitCardComponent } from './components/habit-card/habit-card.component';
import { NavbarComponent } from './components/navbar/navbar.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    CreateHabitModalComponent,
    HabitsComponent,
    HabitDetailComponent,
    DashboardComponent,
    SettingsComponent,
    HeatmapComponent,
    HabitCardComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    BrowserAnimationsModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
