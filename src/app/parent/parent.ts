import { Component, signal } from '@angular/core';
import { Child } from '../child/child';
import { InputComponent } from 'cats-ui-lib';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  imports: [Child, CommonModule],
  templateUrl: './parent.html',
  styleUrl: './parent.scss',
})
export class Parent {
  isActive = true;
  studentName = 'Rahul mishra';

  userName = signal('sudhir');
  users = signal(['Anil', 'Peter', 'Sam', 'Bruce']);
  newUser = signal('');
  selectUserName = signal('');

  addNewUser() {
    this.users.update((data) => [...data, this.newUser()]);
    this.newUser.set('');
  }
  selectedUser(name: string) {
    console.log(name);
    this.selectUserName.set(name);
  }

  deleteUser(name: string) {
    console.log(name);
    this.users.update((data) => data.filter((item) => item != name));
  }

  getMessage(event: any) {
    console.log(event);
  }

  //child to parent
  message = '';
  recieveMessage(event: string) {
    // console.log(event);
    this.message = event;
  }
}
