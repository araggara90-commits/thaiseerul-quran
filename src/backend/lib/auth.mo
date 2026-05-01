module {
  public func verifyPin(storedPin : Text, inputPin : Text) : Bool {
    storedPin == inputPin;
  };

  // Returns ?Text with new pin if current pin is correct, null otherwise
  public func updatePin(storedPin : Text, currentPin : Text, newPin : Text) : ?Text {
    if (storedPin == currentPin) { ?newPin } else { null };
  };
};
