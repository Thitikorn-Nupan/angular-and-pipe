import {Component, OnInit} from '@angular/core';
import {StudentService} from "../../services/student.service";
import {Student} from "../../models/student";

@Component({
  selector: 'app-pipe',
  templateUrl: './pipe.component.html',
  styleUrl: './pipe.component.css'
})
export class PipeComponent implements OnInit{

  protected readonly Object : ObjectConstructor = Object;
  private studentService:StudentService
  protected declare students:Student[]

  constructor() {
    this.studentService = new StudentService();
  }

  ngOnInit(): void {
    this.students = this.studentService.getStudents()
  }


}
