import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IonicModule } from '@ionic/angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TaskService } from './core/services/task.service';
import { CategoryService } from './core/services/category.service';


import{  FormsModule} from '@angular/forms';



@NgModule({
  declarations: [
    AppComponent
  ],
 // entryComponents: [],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
     FormsModule,
    AppRoutingModule,
 
    
  ],
  providers: [
    TaskService,
    CategoryService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }