const redis = require("../../config/redis_connection");
const otpGenerator = require("otp-generator");
const sendSms = require("./smsService");

exports.sendOtp = async (phone) => {
  const otp = otpGenerator.generate(6, {
    digits: true,
    lowerCaseAlphabets: false,
    upperCaseAlphabets: false,
    specialChars: false,
  });

await redis.set(`otp:${phone}`, otp, 'EX', 300); // TTL = 5 mins
  await sendSms(phone, `Your OTP is ${otp}`);

  return { success: true, message: "OTP sent successfully",data:{otp:otp} };
};

exports.verifyOtp = async (phone, userOtp) => {
  const savedOtp = await redis.get(`otp:${phone}`);

  if (savedOtp === userOtp) {
    await redis.del(`otp:${phone}`);
    return { success: true, message: "OTP verified successfully" };
  } else {
    return { success: false, message: "Invalid or expired OTP" };
  }
};

