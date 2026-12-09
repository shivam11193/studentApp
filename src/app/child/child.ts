import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.scss',
})
export class Child {
  @Input() name = ''; //student name
  @Input() username: string | undefined; // to get username
  @Input() userList!: string; // to get user list

  @Output() selectedUser = new EventEmitter();
  @Output() deleteUser = new EventEmitter();
  @Output() message = new EventEmitter();

  //child to parent
  @Output() messageEvent = new EventEmitter();

  showMsg() {
    this.message.emit('Test Message');
  }

  whichUser(name: string | undefined) {
    console.log(name);
    this.selectedUser.emit(name);
  }
  delete(name: string | undefined) {
    this.deleteUser.emit(name);
  }

  sendMessage() {
    this.messageEvent.emit('Hello from Child ');
  }
}
