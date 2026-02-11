import {Student} from "../models/student";

export class StudentService {

  private readonly students : Student[]

  constructor() {
    this.students = [
      {id : 10000,name:"john john", year:1,birthday:new Date(),incomePerMonth:7500,outcomePerMonth:3500,score:0.75},
      {id : 20000,name:"jason jason", year:2,birthday:new Date(),incomePerMonth:7500,outcomePerMonth:3500 ,score:0.75},
      {id : 30000,name:"jack jack", year:3,birthday:new Date(),incomePerMonth:7500,outcomePerMonth:3500 ,score:0.75},
      {id : 40000,name:"jenkins jenkins", year:4,birthday:new Date(),incomePerMonth:7500,outcomePerMonth:3500 , score:0.75},
    ]
  }

  public getStudents() : Student[] {
    return this.students;
  }

  public getFirstStudent() : Student {
    return this.students[0];
  }

  public addStudent(student : Student) : void {
    this.students.push(student);
  }

}
