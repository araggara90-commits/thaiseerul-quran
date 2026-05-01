import List "mo:core/List";
import Nat "mo:core/Nat";
import StudentTypes "../types/students";
import AttendanceTypes "../types/attendance";

module {
  public func exportData(
    students : List.List<StudentTypes.Student>,
    attendance : List.List<AttendanceTypes.AttendanceRecord>,
    pin : Text,
  ) : Text {
    var json = "{\"pin\":\"" # pin # "\",\"students\":[";
    var firstStudent = true;
    students.forEach(func(s) {
      if (not firstStudent) { json #= "," };
      firstStudent := false;
      let status = switch (s.paymentStatus) { case (#Paid) "Paid"; case (#Pending) "Pending" };
      json #= "{\"id\":" # s.id.toText() #
        ",\"name\":\"" # s.name #
        "\",\"contactNumber\":\"" # s.contactNumber #
        "\",\"parentName\":\"" # s.parentName #
        "\",\"houseName\":\"" # s.houseName #
        "\",\"monthlyFee\":" # s.monthlyFee.toText() #
        ",\"paymentStatus\":\"" # status # "\"}";
    });
    json #= "],\"attendance\":[";
    var firstRecord = true;
    attendance.forEach(func(r) {
      if (not firstRecord) { json #= "," };
      firstRecord := false;
      let present = if (r.present) "true" else "false";
      json #= "{\"studentId\":" # r.studentId.toText() #
        ",\"date\":\"" # r.date #
        "\",\"present\":" # present # "}";
    });
    json #= "]}";
    json;
  };

  // Simple JSON parser for import — parses the known format produced by exportData.
  // Returns true on success, false if format is unrecognizable.
  public func importData(
    students : List.List<StudentTypes.Student>,
    attendance : List.List<AttendanceTypes.AttendanceRecord>,
    json : Text,
  ) : Bool {
    // Validate basic structure
    if (not json.startsWith(#text "{")) { return false };

    // Clear existing data
    students.clear();
    attendance.clear();

    // Parse students section using simple string splitting
    let studentsMarker = "\"students\":[";
    let attendanceMarker = "\"attendance\":[";

    // Find students array
    switch (extractSection(json, studentsMarker)) {
      case null { return false };
      case (?studentsSection) {
        let studentEntries = splitObjects(studentsSection);
        for (entry in studentEntries.values()) {
          switch (parseStudent(entry)) {
            case (?s) { students.add(s) };
            case null {}; // skip malformed entries
          };
        };
      };
    };

    // Find attendance array
    switch (extractSection(json, attendanceMarker)) {
      case null {}; // attendance section optional
      case (?attendanceSection) {
        let attendanceEntries = splitObjects(attendanceSection);
        for (entry in attendanceEntries.values()) {
          switch (parseAttendance(entry)) {
            case (?r) { attendance.add(r) };
            case null {};
          };
        };
      };
    };

    true;
  };

  // Extract the content of an array section like "students":[...]
  private func extractSection(json : Text, marker : Text) : ?Text {
    // Find the marker in the json string
    let parts = json.split(#text marker);
    switch (parts.next()) {
      case null { null };
      case (?_before) {
        switch (parts.next()) {
          case null { null };
          case (?afterMarker) {
            // afterMarker starts at the array content, find closing ]
            let endParts = afterMarker.split(#text "]");
            switch (endParts.next()) {
              case null { null };
              case (?content) { ?content };
            };
          };
        };
      };
    };
  };

  // Split a flat JSON array content "{...},{...}" into individual object strings
  private func splitObjects(arrayContent : Text) : List.List<Text> {
    let result = List.empty<Text>();
    // Split by "},{"
    let parts = arrayContent.split(#text "},{");
    var first = true;
    for (part in parts) {
      var obj = part;
      if (first) {
        // Remove leading {
        switch (obj.stripStart(#text "{")) {
          case (?stripped) { obj := stripped };
          case null {};
        };
        first := false;
      };
      // Remove trailing }
      switch (obj.stripEnd(#text "}")) {
        case (?stripped) { obj := stripped };
        case null {};
      };
      if (not obj.isEmpty()) { result.add(obj) };
    };
    result;
  };

  // Parse a student object from flattened JSON fields (without outer braces)
  private func parseStudent(fields : Text) : ?StudentTypes.Student {
    let id = switch (extractField(fields, "\"id\":")) {
      case (?v) { switch (Nat.fromText(v)) { case (?n) n; case null { return null } } };
      case null { return null };
    };
    let name = switch (extractStringField(fields, "\"name\":\"")) { case (?v) v; case null { return null } };
    let contactNumber = switch (extractStringField(fields, "\"contactNumber\":\"")) { case (?v) v; case null "" };
    let parentName = switch (extractStringField(fields, "\"parentName\":\"")) { case (?v) v; case null "" };
    let houseName = switch (extractStringField(fields, "\"houseName\":\"")) { case (?v) v; case null "" };
    let monthlyFee = switch (extractField(fields, "\"monthlyFee\":")) {
      case (?v) { switch (Nat.fromText(v)) { case (?n) n; case null 250 } };
      case null 250;
    };
    let paymentStatus : { #Paid; #Pending } = switch (extractStringField(fields, "\"paymentStatus\":\"")) {
      case (?v) { if (v == "Paid") #Paid else #Pending };
      case null #Pending;
    };
    ?{ id; name; contactNumber; parentName; houseName; monthlyFee; paymentStatus };
  };

  // Parse an attendance record from flattened JSON fields
  private func parseAttendance(fields : Text) : ?AttendanceTypes.AttendanceRecord {
    let studentId = switch (extractField(fields, "\"studentId\":")) {
      case (?v) { switch (Nat.fromText(v)) { case (?n) n; case null { return null } } };
      case null { return null };
    };
    let date = switch (extractStringField(fields, "\"date\":\"")) { case (?v) v; case null { return null } };
    let present = switch (extractField(fields, "\"present\":")) {
      case (?v) { v == "true" };
      case null false;
    };
    ?{ studentId; date; present };
  };

  // Extract a numeric/boolean field value after a given key
  private func extractField(json : Text, key : Text) : ?Text {
    let parts = json.split(#text key);
    switch (parts.next()) {
      case null { null };
      case (?_) {
        switch (parts.next()) {
          case null { null };
          case (?after) {
            // value ends at comma or end of string
            let valueParts = after.split(#text ",");
            switch (valueParts.next()) {
              case null { null };
              case (?value) {
                // Trim any trailing } as well
                switch (value.stripEnd(#text "}")) {
                  case (?trimmed) { ?trimmed };
                  case null { ?value };
                };
              };
            };
          };
        };
      };
    };
  };

  // Extract a string field value (between quotes) after a given key prefix including opening quote
  private func extractStringField(json : Text, keyWithQuote : Text) : ?Text {
    let parts = json.split(#text keyWithQuote);
    switch (parts.next()) {
      case null { null };
      case (?_) {
        switch (parts.next()) {
          case null { null };
          case (?after) {
            // value ends at the next closing quote
            let valueParts = after.split(#text "\"");
            switch (valueParts.next()) {
              case null { null };
              case (?value) { ?value };
            };
          };
        };
      };
    };
  };
};
