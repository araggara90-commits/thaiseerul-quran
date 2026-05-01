import AuthLib "../lib/auth";

mixin (adminPin : { var value : Text }) {
  public func verifyPin(inputPin : Text) : async Bool {
    AuthLib.verifyPin(adminPin.value, inputPin);
  };

  public func updatePin(currentPin : Text, newPin : Text) : async Bool {
    switch (AuthLib.updatePin(adminPin.value, currentPin, newPin)) {
      case (?newValue) {
        adminPin.value := newValue;
        true;
      };
      case null { false };
    };
  };
};
