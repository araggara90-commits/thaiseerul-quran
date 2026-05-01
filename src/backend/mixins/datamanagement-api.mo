import List "mo:core/List";
import StudentTypes "../types/students";
import AttendanceTypes "../types/attendance";
import DataLib "../lib/datamanagement";

mixin (
  students : List.List<StudentTypes.Student>,
  attendance : List.List<AttendanceTypes.AttendanceRecord>,
  adminPin : { var value : Text },
  nextStudentId : { var value : Nat },
) {
  public func resetAllData() : async () {
    students.clear();
    attendance.clear();
    adminPin.value := "4411";
    nextStudentId.value := 1;
  };

  public func exportData() : async Text {
    DataLib.exportData(students, attendance, adminPin.value);
  };

  public func importData(json : Text) : async Bool {
    let ok = DataLib.importData(students, attendance, json);
    if (ok) {
      // Reset nextStudentId to max existing id + 1 to avoid collisions
      var maxId : Nat = 0;
      students.forEach(func(s) {
        if (s.id >= maxId) { maxId := s.id + 1 };
      });
      nextStudentId.value := maxId;
    };
    ok;
  };
};
