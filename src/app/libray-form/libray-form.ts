import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  FormsModule,
} from '@angular/forms';
import {
  InputConfig,
  SingleSelectConfig,
  SingleSelectComponent,
  InputComponent,
  RadioButtonComponent,
  RadioButtonConfig,
  MultiSelectComponent,
  MultiSelectConfig,
  CheckboxButtonComponent,
  CheckBoxConfig,
  ToogleButtonComponent,
  ToggleConfig,
  CustomDatePickerComponent,
} from 'cats-ui-lib';
import { StudentService } from '../services/student-service';
import { CatsDataGridComponent, CommonRendererComponent } from 'cats-data-grid';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-libray-form',
  imports: [
    ReactiveFormsModule,
    SingleSelectComponent,
    InputComponent,
    FormsModule,
    RadioButtonComponent,
    MultiSelectComponent,
    CheckboxButtonComponent,
    ToogleButtonComponent,
    CustomDatePickerComponent,
    CatsDataGridComponent,
    CommonModule,
  ],
  templateUrl: './libray-form.html',
  styleUrl: './libray-form.scss',
})
export class LibrayForm implements OnInit {
  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router,
  ) {}

  libForm!: FormGroup;
  students: any[] = [];

  ngOnInit(): void {
    this.libForm = this.fb.group({
      id: [0],
      name: ['', [Validators.required]],
      country: ['', [Validators.required]],
      hobbies: ['', [Validators.required]],
      DOB: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      skills: [''],
      accept: [false],
    });

    this.loadStudents();
  }
  // input text
  inputConfig: InputConfig = {
    type: 'text',
    placeholder: 'Enter Full Name',
  };

  //Single Select
  options = [
    { id: 1, name: 'India', disable: false },
    { id: 2, name: 'South Africa', disable: false },
  ];

  singleConfig: SingleSelectConfig = {
    idField: 'id',
    textField: 'name',
    disabledField: 'disable',
    placeholder: 'Select Country',
  };

  onSelection(dt: any) {
    console.log('Selected:', dt);
  }

  //Multiselect
  multiSelectConfig: MultiSelectConfig = {
    idField: 'id',
    textField: 'name',
    disabledField: 'disable',
    placeholder: 'Select Hobbies',
    prefixLabel: '',
    enableSearch: true,
    chipLimit: 2,
    selectAll: true,
    required: false,
  };

  optionsMulti = [
    { id: 1, name: 'Cricket', disable: false },
    { id: 2, name: 'Badminton', disable: false },
    { id: 3, name: 'Table Tenis', disable: false },
    { id: 4, name: 'Football', disable: false },
  ];

  onSelectionMulti(dt1: any) {
    console.log('Selected:', dt1);
  }

  //Date time Picker
  displayData(event: any) {}

  //Radio
  radioConfig: RadioButtonConfig = {
    valueField: 'id',
    textField: 'name',
    name: 'gender',
    disabled: 'disable',
  };

  radioOptions = [
    { id: 1, name: 'Male', disable: false },
    { id: 2, name: 'Female', disable: false },
    { id: 3, name: 'Other', disable: false },
  ];

  onRadio(data: any) {
    console.log('radio', data);
    // this.libForm.patchValue({
    //   gender: data.name,
    // });
  }

  getGender(gender: any) {
    // event?.preventDefault();
    // console.log('test', gender);

    switch (gender) {
      case 1:
        return 'Male';
        break;
      case 2:
        return 'Female';
        break;
      default:
        return 'Other';
    }

    // return gender == 1 ? 'Male' : 'Female';
  }

  //Checkbox
  checkBoxConfig: CheckBoxConfig = {
    idField: 'id',
    textField: 'name',
    name: 'check23',
    disabledField: 'disable',
  };

  taskOptions = [
    { id: '101', name: 'HTML', disable: false },
    { id: '102', name: 'SCSS', disable: false },
    { id: '103', name: 'Angular', disable: false },
  ];

  checkBox(data: any) {
    console.log('checkbox selection', data);
    // this.libForm.patchValue({
    //   skills: data,
    // });
  }

  //toggle
  toggleConfig: ToggleConfig = {
    disabled: false,
    checked: true,
  };

  onToggled(data: any) {
    console.log('toggled', data);
    this.libForm.patchValue({
      accept: data,
    });
  }

  editId: any = 0;
  //submit
  submit() {
    // console.log('FormData', this.libForm.value);

    if (this.libForm.get('id')?.value != 0) {
      // UPDATE existing student
      this.studentService
        .updateStudent(this.libForm.get('id')?.value, this.libForm.value)
        .subscribe({
          next: (response: any) => {
            console.log('✅ Student updated');
            console.log(response);
            this.loadStudents();
            this.libForm.reset();
          },
          error: (err) => {
            console.log('❌ Update Error');
            console.log(err);
          },
        });
    } else {
      this.studentService.addStudent(this.libForm.value).subscribe({
        next: (response: any) => {
          this.loadStudents();
          console.log('✅ Success');
          console.log('response', response);
          console.log('name -', response.name);

          this.libForm.reset();
          // const data = response.skills.map((data: any) => {
          //   return data.name;
          // });
          // console.log('Final Data', data);
        },
        error: (err) => {
          console.log('❌ Error');
          console.log(err);
        },

        complete: () => {
          console.log('🏁 Complete');
        },
      });
    }
  }

  loadStudents() {
    this.studentService.getStudent().subscribe({
      next: (data: any) => {
        this.students = data.map((dt: any) => {
          return {
            ...dt,
            genderText: this.getGender(dt.gender),
            skillsText: dt.skills?.filter((skill: any) => skill.checked),
            acceptText: dt.accept ? 'Yes' : 'No',
          };
        });
        console.log('get', this.students);
      },
    });
  }

  pageNumber = 1;
  pageSize = 10;
  totalRecords = 3;

  colDefs = [
    { headerName: 'ID', fieldName: 'id', width: 100, filterType: 'number', headerLocked: true },
    {
      headerName: 'Name',
      fieldName: 'name',
      width: 200,
      filterType: 'text',
      cellRenderer: CommonRendererComponent,
      cellRendererParams: {
        type: 'link',
        onLinkClick: (event: any) => this.onCustomerClick(event),
      },
    },
    {
      headerName: 'Country',
      fieldName: 'country.name',
      width: 200,
      filterType: 'text',
    },
    {
      headerName: 'Hobbies',
      fieldName: 'hobbies',
      width: 200,
      filterType: 'text',
      cellRenderer: CommonRendererComponent,
      cellRendererParams: {
        type: 'tag',
        subType: 'badge',
        tagKey: 'name',
      },
    },
    { headerName: 'DOB', fieldName: 'DOB.date', width: 200, filterType: 'text' },
    { headerName: 'Gender', fieldName: 'genderText', width: 200 },

    {
      headerName: 'Skills',
      fieldName: 'skillsText',
      width: 200,
      filterType: 'text',
      cellRenderer: CommonRendererComponent,
      cellRendererParams: {
        type: 'tag',
        subType: 'badge',
        tagKey: 'name',
      },
    },
    { headerName: 'Accept', fieldName: 'acceptText', width: 200, filterType: 'text' },

    // {
    //   headerName: 'Status',
    //   fieldName: 'status',
    //   width: 160,
    //   filterType: 'set',
    //   cellRenderer: CommonRendererComponent,
    //   cellRendererParams: { type: 'tag', tagKey: 'name' },
    // },
    {
      headerName: 'Action',
      fieldName: 'action',
      width: 90,
      filterable: false,
      columnAction: false,
      isAction: true,
      cellRenderer: CommonRendererComponent,
      cellRendererParams: {
        type: 'action-menu',
        actions: [
          { label: 'View', value: 'view', image: '../images/eye.svg' },
          { label: 'Edit', value: 'edit', image: 'images/edit.svg' },
          { label: 'Delete', value: 'delete', image: 'images/delete.svg' },
        ],
        onAction: (event: any) => this.onAction(event),
      },
    },
  ];

  // rowData = this.students;

  onPaginationChange(e: { page: number; pageSize: number }) {
    this.pageNumber = e.page;
    this.pageSize = e.pageSize;
  }
  onCheckboxSelection(rows: any[]) {
    console.log('selection', rows);
  }
  onRowClicked(e: any) {
    console.log('rowCLicked', e);
  }
  onCellClicked(e: any) {
    console.log('Cell CLicked', e);
  }
  onCellEdit(e: any) {
    console.log('Cell Edit', e);
  }

  onCustomerClick(e: any) {
    console.log('Link Click', e);
    this.router.navigate(['details', e.row.id]);
  }
  onColConfigChange(fields: string[]) {}
  onAction(event: any) {
    console.log('Action Event:', event);

    if (event.action.value === 'view') {
      console.log('View Clicked');
      console.log(event.row);
    }

    if (event.action.value === 'edit') {
      console.log('Edit Clicked');
      console.log(event.row);
      this.libForm.patchValue(event.row);
    }
    if (event.action.value === 'delete') {
      console.log('Delete Clicked');
      this.deleteStudent(event.row.id);
    }
  }
  //to delete record
  deleteStudent(id: number) {
    const isDelete = confirm('Are you sure you want to delete this student?');
    if (!isDelete) {
      return;
    }

    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        this.loadStudents();
        console.log('Deleted Successfully');
      },
    });
  }
}
