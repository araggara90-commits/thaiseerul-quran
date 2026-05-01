import Common "common";

module {
  public type AttendanceRecord = {
    studentId : Common.StudentId;
    date : Text; // YYYY-MM-DD
    present : Bool;
  };
};
