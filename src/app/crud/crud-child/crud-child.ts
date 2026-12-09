import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-crud-child',
  imports: [],
  templateUrl: './crud-child.html',
  styleUrl: './crud-child.scss',
})
export class CrudChild {
  @Input() productName = '';

  @Output() addtoCart = new EventEmitter();

  addProduct() {
    this.addtoCart.emit(this.productName);
    console.log('Product Added');
  }

  @ViewChild('myInput') input!: ElementRef;
  focusInput() {
    this.input.nativeElement.focus();
  }
}
