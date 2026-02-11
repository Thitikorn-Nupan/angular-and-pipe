import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MenubarComponent } from './components/menubar/menubar.component';
import { PipeComponent } from './components/pipe/pipe.component';
import { CustomPipeComponent } from './components/custom-pipe/custom-pipe.component';
import { ReverseTextPipe } from './pipes/reverse-text.pipe';
import { IconSorePipe } from './pipes/icon-sore.pipe';
import { IconYearPipe } from './pipes/icon-year.pipe';
import { StarYearPipe } from './pipes/star-year.pipe';

@NgModule({
  declarations: [
    AppComponent,
    MenubarComponent,
    PipeComponent,
    CustomPipeComponent,
    // All custom pipe declare here ...
    ReverseTextPipe,
    IconSorePipe,
    IconYearPipe,
    StarYearPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
