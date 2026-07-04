import SmsListener from "./SmsListener";
import { sendEmail } from "./src/utils/MailUtils";

// var filter = {
//   includes: [{ id: "1", text: "" }],
//   phoneNumber: "",
//   body: "",
// };

var lastMessage = null;
const CheckBackgroundMessages = async (taskData) => {
  // const { includes, phoneNumber, body } = filter;
  // const includeData = includes.map((item) => item.text);
  SmsListener.addListener((message) => {
    if (message?.timestamp != lastMessage?.timestamp) {
      lastMessage = message;
      console.log("CheckBackgroundMessages -> message", message);
      sendEmail(message)
        .then(() => console.log("Mail sent successfully.."))
        .catch((err) => console.log(err));
    }
  });
};

export default CheckBackgroundMessages;
