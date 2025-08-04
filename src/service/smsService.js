const twilio = require("twilio");

const client = twilio(
  process.env.SID,
  process.env.AUTHTOKEN
);

module.exports = async function sendSms(phone, message) {
  return await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to:  phone,
  });
};
