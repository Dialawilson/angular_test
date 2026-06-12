import { Component } from '@angular/core';

@Component({
  selector: 'app-search-bar',
  imports: [],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  term =''
event: any;
onInput(value: string) {
  
}
onFormSubmit(event:any){
  event.prevrntDefault();
   console.log(this.term)
}

}
