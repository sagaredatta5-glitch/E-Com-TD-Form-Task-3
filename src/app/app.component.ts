import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'E-Com-TD-Form-Task-3';
  @ViewChild('reviewForm') reviewForm!:NgForm

  onsubmit(){
console.log(this.reviewForm.value);
this.reviewForm.reset()

  }
}
