import List "mo:core/List";
import Common "../types/common";
import StudentTypes "../types/students";

module {
  let MONTHLY_FEE : Nat = 250;

  public func addStudent(
    students : List.List<StudentTypes.Student>,
    nextId : Nat,
    name : Text,
    contactNumber : Text,
    parentName : Text,
    houseName : Text,
  ) : (StudentTypes.Student, Nat) {
    let student : StudentTypes.Student = {
      id = nextId;
      name;
      contactNumber;
      parentName;
      houseName;
      monthlyFee = MONTHLY_FEE;
      paymentStatus = #Pending;
    };
    students.add(student);
    (student, nextId + 1);
  };

  public func getStudents(students : List.List<StudentTypes.Student>) : [StudentTypes.Student] {
    students.toArray();
  };

  public func getStudent(students : List.List<StudentTypes.Student>, id : Common.StudentId) : ?StudentTypes.Student {
    students.find(func(s) { s.id == id });
  };

  public func updateStudent(
    students : List.List<StudentTypes.Student>,
    id : Common.StudentId,
    name : Text,
    contactNumber : Text,
    parentName : Text,
    houseName : Text,
  ) : Bool {
    var found = false;
    students.mapInPlace(
      func(s) {
        if (s.id == id) {
          found := true;
          { s with name; contactNumber; parentName; houseName };
        } else { s };
      }
    );
    found;
  };

  public func deleteStudent(students : List.List<StudentTypes.Student>, id : Common.StudentId) : Bool {
    let sizeBefore = students.size();
    let filtered = students.filter(func(s) { s.id != id });
    students.clear();
    students.append(filtered);
    students.size() < sizeBefore;
  };

  public func updatePaymentStatus(
    students : List.List<StudentTypes.Student>,
    id : Common.StudentId,
    status : Common.PaymentStatus,
  ) : Bool {
    var found = false;
    students.mapInPlace(
      func(s) {
        if (s.id == id) {
          found := true;
          { s with paymentStatus = status };
        } else { s };
      }
    );
    found;
  };
};
