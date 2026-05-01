import List "mo:core/List";
import StudentTypes "../types/students";
import FinanceTypes "../types/finance";
import FinanceLib "../lib/finance";

mixin (students : List.List<StudentTypes.Student>) {
  public func getFinanceSummary() : async FinanceTypes.FinanceSummary {
    FinanceLib.getFinanceSummary(students);
  };
};
