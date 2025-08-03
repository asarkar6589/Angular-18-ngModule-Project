import { Component } from '@angular/core';
import { AppRoutingModule } from "./app-routing.module";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  // template: `<div>Hello ng module</div>`,
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title:string = 'Angular ng module project';
}
