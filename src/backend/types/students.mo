import Common "common";

module {
  public type Student = {
    id : Common.StudentId;
    name : Text;
    contactNumber : Text;
    parentName : Text;
    houseName : Text;
    monthlyFee : Nat;
    paymentStatus : Common.PaymentStatus;
  };
};
