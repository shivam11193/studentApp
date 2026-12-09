import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private apiUrl = 'http://localhost:3000/students';

  constructor(private http: HttpClient) {}

  //to add student
  addStudent(student: any) {
    // return this.http.post(`${this.baseURL}`, student);
    return this.http.post(this.apiUrl, student);
  }

  //to see list of student
  getStudent() {
    // return this.http.get(`${this.apiUrl}`);
    return this.http.get<any[]>(this.apiUrl);
  }

  //update student
  updateStudent(id: number, student: any) {
    return this.http.put(`${this.apiUrl}/${id}`, student);
  }

  //Delete Student
  deleteStudent(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  //Get student by ID
  getStudentById(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
