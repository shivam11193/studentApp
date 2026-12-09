import { Component, EventEmitter, Input, input, Output } from '@angular/core';

@Component({
  selector: 'app-child1',
  imports: [],
  templateUrl: './child1.html',
  styleUrl: './child1.scss',
})
export class Child1 {
  @Input() name: string = '';
  @Output() delete = new EventEmitter<string>();

  deleteCustomer() {
    this.delete.emit(this.name);
  }
}
