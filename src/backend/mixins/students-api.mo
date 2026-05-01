import List "mo:core/List";
import Common "../types/common";
import StudentTypes "../types/students";
import StudentsLib "../lib/students";

mixin (students : List.List<StudentTypes.Student>, nextStudentId : { var value : Nat }) {
  public func addStudent(
    name : Text,
    contactNumber : Text,
    parentName : Text,
    houseName : Text,
  ) : async StudentTypes.Student {
    let (student, newId) = StudentsLib.addStudent(students, nextStudentId.value, name, contactNumber, parentName, houseName);
    nextStudentId.value := newId;
    student;
  };

  public func getStudents() : async [StudentTypes.Student] {
    StudentsLib.getStudents(students);
  };

  public func getStudent(id : Common.StudentId) : async ?StudentTypes.Student {
    StudentsLib.getStudent(students, id);
  };

  public func updateStudent(
    id : Common.StudentId,
    name : Text,
    contactNumber : Text,
    parentName : Text,
    houseName : Text,
  ) : async Bool {
    StudentsLib.updateStudent(students, id, name, contactNumber, parentName, houseName);
  };

  public func deleteStudent(id : Common.StudentId) : async Bool {
    StudentsLib.deleteStudent(students, id);
  };

  public func updatePaymentStatus(id : Common.StudentId, status : Common.PaymentStatus) : async Bool {
    StudentsLib.updatePaymentStatus(students, id, status);
  };
};
