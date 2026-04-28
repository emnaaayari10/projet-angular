import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { KeycloackService } from './services/keycloack.service';
import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HeaderComponent } from './header/header.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeComponent } from './home/home.component';
import { httpTokenInterceptor } from './interceptor/http-token.interceptor';

export function kcFactory(kcService: KeycloackService) {
  return () => kcService.init();
}

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HomeComponent
  ],
  imports: [
    CommonModule,
    BrowserModule,
    FormsModule,
    AppRoutingModule,

  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      deps: [KeycloackService],
      useFactory: kcFactory,
      multi: true
    },
    provideHttpClient(
      withInterceptors([httpTokenInterceptor]),
    ),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
