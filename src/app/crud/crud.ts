import { Component, computed, effect, signal, ViewChild } from '@angular/core';
import {
  FormControl,
  FormControlName,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { CrudChild } from './crud-child/crud-child';

@Component({
  selector: 'app-crud',
  imports: [FormsModule, ReactiveFormsModule, CrudChild],
  templateUrl: './crud.html',
  styleUrl: './crud.scss',
})
export class Crud {
  data: any[] = [];
  editIndex: number = -1;
  isEdit = false;

  crudForm = new FormGroup({
    name: new FormControl(''),
  });

  submitName() {
    const value = this.crudForm.value;
    // console.log('Name Added', value);
    if (this.isEdit) {
      this.data[this.editIndex] = value;
      // console.log(this.data);
      this.crudForm.reset();
    } else {
      console.log('In Submit mode');
      this.data.push(value);
      this.crudForm.reset();
    }
    this.isEdit = false;
  }

  //to edit data
  editData(index: number) {
    this.editIndex = index;
    this.isEdit = true;
    this.crudForm.patchValue(this.data[index]);
    // console.log('edit me ', index, this.editIndex);
  }

  //to delete data
  delete(index: number) {
    this.data.splice(index, 1);
  }

  //Signal
  name = signal('Sudhir');
  changeName() {
    this.name.set('Rahul');
  }

  constructor() {
    effect(() => {
      console.log('Name changed:', this.name());
      console.log('Students', this.students());
    });
  }

  count = signal(0);
  increment() {
    this.count.update((value) => value + 1);
  }

  decrement() {
    this.count.update((value) => Math.max(0, value - 1));
  }
  reset() {
    this.count.set(0);
  }

  name1 = signal('');
  changeName1(event: Event) {
    const input = event.target as HTMLInputElement;
    this.name.set(input.value);
    console.log('value', input.value);
  }

  //computed Signal

  firstName = signal('Sudhir');
  lastName = signal('Shukla');

  fullName = computed(() => {
    // this.firstName.set('Rahul');
    return this.firstName() + ' ' + this.lastName();
  });

  // Real Angular example — Shopping Cart

  price = signal(50);
  quantity = signal(20);
  total = computed(() => {
    return this.price() * this.quantity();
  });

  decreaseQuantity() {
    this.quantity.update((qty) => Math.max(0, qty - 1));
  }

  increaseQuantity() {
    this.quantity.update((qty) => qty + 1);
  }

  //signal with Array
  students = signal(['Rahul', 'Amit', 'Neha']);

  studentCount = computed(() => {
    return this.students().length;
  });

  addStudent() {
    this.students.update((students) => [...students, 'Pooja']);
  }

  // child to parent communication

  name2 = 'Laptop';
  cartMsg = 0;

  onAddToCart(product: number) {
    this.cartMsg++;
  }
  @ViewChild(CrudChild) child!: CrudChild;
  focusChild() {
    this.child.focusInput();
  }
}
