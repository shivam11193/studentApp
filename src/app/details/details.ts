import { Component, computed, effect, OnInit, signal } from '@angular/core';
import { StudentService } from '../services/student-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SingleSelectComponent } from 'cats-ui-lib';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-details',
  imports: [RouterLink, ReactiveFormsModule, FormsModule],
  templateUrl: './details.html',
  styleUrl: './details.scss',
})
export class Details implements OnInit {
  constructor(
    private studentService: StudentService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
  ) {
    // Side effect
    effect(() => {
      console.log('Total:', this.total());
    });
  }

  details: any;
  form!: FormGroup;

  // State List
  states = [
    { id: 1, name: 'Uttar Pradesh' },
    { id: 2, name: 'Delhi' },
    { id: 3, name: 'Maharashtra' },
  ];

  // Master City List
  cities = [
    { id: 1, stateId: 1, name: 'Ghaziabad' },
    { id: 2, stateId: 1, name: 'Noida' },
    { id: 3, stateId: 1, name: 'Lucknow' },
    { id: 4, stateId: 1, name: 'Kanpur' },

    { id: 5, stateId: 2, name: 'Dwarka' },
    { id: 6, stateId: 2, name: 'Rohini' },
    { id: 7, stateId: 2, name: 'New Delhi' },

    { id: 8, stateId: 3, name: 'Mumbai' },
    { id: 9, stateId: 3, name: 'Pune' },
  ];

  filteredCities: any[] = [];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log(id);

    this.studentService.getStudentById(id).subscribe({
      next: (response: any) => {
        this.details = response;
        console.log('Student Details by ID', this.details);
      },
    });

    // form
    this.form = this.fb.group({
      state: [null],
      city: [null],
    });

    this.form.get('state')?.valueChanges.subscribe((value: any) => {
      console.log('Selected State:', value);

      // If dropdown returns object
      const stateId = value?.id ?? value;

      this.filteredCities = this.cities.filter((city) => city.stateId == stateId);

      console.log('Filtered Cities:', this.filteredCities);

      this.form.patchValue({ city: null }, { emitEvent: false });
    });
  }

  getGender(gender: number) {
    switch (gender) {
      case 1:
        return 'Male';
      case 2:
        return 'Female';
      default:
        return 'Other';
    }
  }

  getHobby(data: any[]) {
    // return data.join(',');
    return data.map((item) => item.name).join(',');
  }

  submit() {
    console.log(this.form.value);
  }

  //type and show value
  messages: string[] = [];
  addMessage(value: string) {
    if (value.trim()) {
      console.log('v', value);

      this.messages.push(value);
    }
  }

  // Event binding with Data
  name = '';
  onNameChange(event: any) {
    const input = event.target as HTMLInputElement;
    console.log('input', input.value);
    this.name = input.value;
    console.log('change', event);
  }

  //two way binding
  stuName = '';

  //coumputed and effects

  price = signal(100);
  quantity = signal(1);

  // Derived value
  total = computed(() => {
    return this.price() * this.quantity();
  });

  increaseQuantity() {
    this.quantity.update((value) => value + 1);
  }

  //form Array Example

  employees: any[] = [];
  editIndex: number | null = null;
  employeeForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    skills: new FormArray([new FormControl('', [Validators.required])]),
  });

  get skills(): FormArray {
    return this.employeeForm.get('skills') as FormArray;
  }

  addSkill() {
    this.skills.push(new FormControl('', [Validators.required]));
  }
  removeSkill(index: number) {
    this.skills.removeAt(index);
  }
  submitForm() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      console.log('Form isnInvalid');
      return;
    }

    if (this.editIndex !== null) {
      //update
      this.employees[this.editIndex] = this.employeeForm.value;
    } else {
      this.employees.push(this.employeeForm.value);
      console.log('From Value is :', this.employeeForm.value);
    }

    this.clear();
    this.editIndex = null;
  }
  clear() {
    this.employeeForm.reset();
    this.skills.clear();
    this.skills.push(new FormControl('', Validators.required));
  }
  onEdit(employee: any, index: number) {
    this.editIndex = index;
    this.employeeForm.patchValue({
      name: employee.name,
      email: employee.email,
    });

    this.skills.clear();
    console.log('index', index);

    employee.skills.forEach((skill: string) => {
      this.skills.push(new FormControl(skill, [Validators.required]));
    });
    console.log('Final Form Value:', this.employeeForm.value);
  }

  deleteEmp(emp: number) {
    this.employees.splice(emp, 1);
    console.log('Employee Deleted');
  }
}
