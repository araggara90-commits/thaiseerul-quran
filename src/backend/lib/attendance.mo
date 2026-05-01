import List "mo:core/List";
import Common "../types/common";
import AttendanceTypes "../types/attendance";

module {
  public func markAttendance(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    studentId : Common.StudentId,
    date : Text,
    present : Bool,
  ) {
    // Remove existing record for same student+date, then add updated one
    let filtered = records.filter(func(r) { not (r.studentId == studentId and r.date == date) });
    records.clear();
    records.append(filtered);
    records.add({ studentId; date; present });
  };

  public func getAttendanceByMonth(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    yearMonth : Text,
  ) : [AttendanceTypes.AttendanceRecord] {
    records.filter(func(r) { r.date.startsWith(#text yearMonth) }).toArray();
  };

  public func getAttendanceByDate(
    records : List.List<AttendanceTypes.AttendanceRecord>,
    date : Text,
  ) : [AttendanceTypes.AttendanceRecord] {
    records.filter(func(r) { r.date == date }).toArray();
  };
};
