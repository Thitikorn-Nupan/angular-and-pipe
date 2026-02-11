import {Component, OnInit} from '@angular/core';
import {StudentService} from "../../services/student.service";
import {Student} from "../../models/student";

@Component({
  selector: 'app-custom-pipe',
  templateUrl: './custom-pipe.component.html',
  styleUrl: './custom-pipe.component.css'
})
export class CustomPipeComponent implements OnInit {

  protected readonly Object : ObjectConstructor = Object;
  private studentService:StudentService
  protected declare students:Student[]

  constructor() {
    this.studentService = new StudentService();
    this.studentService.addStudent({id : 50000,name:"jim jim", year:3,birthday:new Date(),incomePerMonth:7500,outcomePerMonth:3500 ,score:0.49},)
    this.studentService.addStudent({id : 60000,name:"jaw jaw", year:3,birthday:new Date(),incomePerMonth:7500,outcomePerMonth:3500 ,score:0.48},)
  }

  ngOnInit(): void {
    this.students = this.studentService.getStudents()
  }

}
