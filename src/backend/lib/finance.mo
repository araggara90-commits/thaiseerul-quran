import List "mo:core/List";
import StudentTypes "../types/students";
import FinanceTypes "../types/finance";

module {
  let MONTHLY_FEE : Nat = 250;

  public func getFinanceSummary(students : List.List<StudentTypes.Student>) : FinanceTypes.FinanceSummary {
    let count = students.size();
    let totalExpected = count * MONTHLY_FEE;
    let totalPaid = students.foldLeft(
      0,
      func(acc, s) {
        switch (s.paymentStatus) {
          case (#Paid) { acc + MONTHLY_FEE };
          case (#Pending) { acc };
        };
      },
    );
    let totalPending = totalExpected - totalPaid;
    { totalExpected; totalPaid; totalPending; studentCount = count };
  };
};
