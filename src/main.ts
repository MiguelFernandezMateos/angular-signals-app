import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),  // ✅ evita error "No provider for HttpClient"
    provideRouter([]),
  ],
}).catch(err => console.error(err));
