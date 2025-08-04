const otpService = require("../service/otpService");

exports.sendOtp = async (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ success: false, message: "Phone number is required" });
  }

  try {
    const result = await otpService.sendOtp(phone);
    res.status(200).json(result);
  } catch (err) {
    console.log(err)
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.verifyOtp = async (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({ success: false, message: "Phone and OTP are required" });
  }

  try {
   
    const result = await otpService.verifyOtp(phone, otp);


    if (result.success) {
      return res.status(200).json(result); 
    } else {
      return res.status(401).json(result);
    }

  } catch (err) {
    console.error(err); // 🧠 log server-side error
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

