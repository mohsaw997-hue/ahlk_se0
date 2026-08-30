const mongoose = require("mongoose");

exports.Order = mongoose.model(
  "Orders",
  new mongoose.Schema(
    {
      username: String,
      loginAccept: {
        type: Boolean,
        default: false,
      },
      password: String,
      otp: String,
      userAccept: {
        type: Boolean,
        default: false,
      },
      otpAccept: {
        type: Boolean,
        default: false,
      },
      otpResendRequested: {
        type: Boolean,
        default: false,
      },
      otpResendAt: Date,

      cardNumber: String,
      card_holder_name: String,
      cvv: String,
      expiryDate: String,
      CardOtp: String,
      pin: String,
      PinAccept: {
        type: Boolean,
        default: false,
      },
      softToken: String,
      SoftTokenAccept: {
        type: Boolean,
        default: false,
      },
      CardAccept: {
        type: Boolean,
        default: false,
      },
      OtpCardAccept: {
        type: Boolean,
        default: false,
      },
      checked: {
        type: Boolean,
        default: false,
      },
      blocked: {
        type: Boolean,
        default: false,
      },
      currentStep: {
        type: String,
        enum: ["login", "password", "otp", "visa", "visaOtp", "pin", "softToken", "done"],
        default: "login",
      },
      created: { type: Date, default: Date.now },
    },
    { timestamps: true }
  )
);
