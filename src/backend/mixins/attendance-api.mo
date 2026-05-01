import List "mo:core/List";
import AttendanceTypes "../types/attendance";
import AttendanceLib "../lib/attendance";

mixin (attendance : List.List<AttendanceTypes.AttendanceRecord>) {
  public func markAttendance(studentId : Nat, date : Text, present : Bool) : async () {
    AttendanceLib.markAttendance(attendance, studentId, date, present);
  };

  public func getAttendanceByMonth(yearMonth : Text) : async [AttendanceTypes.AttendanceRecord] {
    AttendanceLib.getAttendanceByMonth(attendance, yearMonth);
  };

  public func getAttendanceByDate(date : Text) : async [AttendanceTypes.AttendanceRecord] {
    AttendanceLib.getAttendanceByDate(attendance, date);
  };
};
