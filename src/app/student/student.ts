import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LibrayForm } from '../libray-form/libray-form';

@Component({
  selector: 'app-student',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './student.html',
  styleUrl: './student.scss',
})
export class Student implements OnInit {
  studentForm!: FormGroup;
  students: any[] = [];
  isEdit: boolean = false;
  // QlistData: any[] = ['BCA', 'MCA', 'B.Tech'];
  constructor(public fb: FormBuilder) {}

  ngOnInit(): void {
    this.studentForm = this.fb.group({
      selectedId: [0],
      name: ['', [Validators.required, Validators.pattern('^[a-zA-Z\\s]*$')]],
      age: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]+$'),
          Validators.min(12),
          Validators.max(60),
        ],
      ],
      email: ['', [Validators.required, Validators.email]],
      gender: ['', [Validators.required]],
      qualification: ['', [Validators.required]],
      skills: ['', [Validators.required]],
      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]+$'),
          Validators.minLength(10),
          Validators.maxLength(10),
        ],
      ],
      multiMobile: this.fb.array([]), //form Array
      addresses: this.fb.array([]),
      // address: ['', [Validators.required, Validators.minLength(5)]],
      // city: ['', [Validators.required]],
      // pin: ['', [Validators.required]],
      // photo: [null],
      agree: ['', [Validators.requiredTrue]],
    });
    this.addMobile(); // to show atleast 1 mobile field
    this.addAddress(); // to show address on load
  }
  //getter for mobile
  get multiMobile(): FormArray {
    return this.studentForm.get('multiMobile') as FormArray;
  }
  //add multiple mobile fields
  addMobile() {
    this.multiMobile.push(
      this.fb.control('', [
        Validators.required,
        Validators.pattern('^[0-9]+$'),
        Validators.minLength(10),
        Validators.maxLength(10),
      ]),
    );
  }
  //Remove multiple mobile fields
  removeMobile(index: number) {
    this.multiMobile.removeAt(index);
  }
  //getter for address
  get addresses(): FormArray {
    return this.studentForm.get('addresses') as FormArray;
  }

  //add multi Address
  addAddress() {
    const addressGroup = this.fb.group({
      address: ['', [Validators.required, Validators.minLength(5)]],
      city: ['', Validators.required],
      pin: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
    });

    this.addresses.push(addressGroup);
  }
  //Remove Address
  removeAddress(index: number) {
    this.addresses.removeAt(index);
  }

  //Add student
  saveStudent() {
    this.students.push(this.studentForm.value);
    console.log('data', this.students);
    // this.studentForm.reset();
  }
  //Edit Student
  editStudent(data: any) {
    this.isEdit = true;
    this.studentForm.patchValue(data);
  }

  //Update Student
  createEditStudent() {
    // debugger;
    if (this.isEdit) {
      this.students[this.studentForm.get('selectedId')?.value] = this.studentForm.value;
      console.log('updated data', this.students);
    } else {
      this.students.push(this.studentForm.value);
    }
    this.studentForm.reset();
    this.isEdit = false; // to change button text after update data
  }

  // to delete student DAta
  deleteStudent(id: any) {
    debugger;
    this.students.splice(id, 1);
  }
}
