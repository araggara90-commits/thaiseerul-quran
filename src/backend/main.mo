import List "mo:core/List";
import StudentTypes "types/students";
import AttendanceTypes "types/attendance";
import AuthMixin "mixins/auth-api";
import StudentsMixin "mixins/students-api";
import AttendanceMixin "mixins/attendance-api";
import FinanceMixin "mixins/finance-api";
import DataMixin "mixins/datamanagement-api";

actor {
  let students = List.empty<StudentTypes.Student>();
  let attendance = List.empty<AttendanceTypes.AttendanceRecord>();
  let adminPin = { var value : Text = "4411" };
  let nextStudentId = { var value : Nat = 1 };

  include AuthMixin(adminPin);
  include StudentsMixin(students, nextStudentId);
  include AttendanceMixin(attendance);
  include FinanceMixin(students);
  include DataMixin(students, attendance, adminPin, nextStudentId);
};
