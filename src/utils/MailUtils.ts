import RNSmtpMailer from "react-native-smtp-mailer";
import { getObject } from "./StorageUtils";

import { USER_INFO_KEY } from "./constant";
import { Alert, PermissionsAndroid } from "react-native";

export const sendEmail = async (message: any) => {
  const fromObj = await getObject(USER_INFO_KEY);

  if (
    fromObj?.senderEmail &&
    fromObj?.senderPassword &&
    fromObj?.recipientEmail
  ) {
    await RNSmtpMailer.sendMail({
      mailhost: "smtp.gmail.com",
      port: "465",
      ssl: true,
      username: fromObj?.senderEmail ?? "",
      password: fromObj?.senderPassword ?? "",
      recipients: fromObj?.recipientEmail ?? "",
      subject: "Mobile Message Forwarder",
      htmlBody: "" + message?.body ?? message,
      attachmentNames: [
        "image.jpg",
        "firstFile.txt",
        "secondFile.csv",
        "pdfFile.pdf",
        "zipExample.zip",
        "pngImage.png",
      ],
    });
  }
};

const permissions = [
  PermissionsAndroid.PERMISSIONS.READ_SMS,
  PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
  PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
  PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
];

export const checkAndRequestPermissions = async () => {
  const granted = await PermissionsAndroid.requestMultiple(permissions);
  if (granted) {
    console.log("All permissions granted");
    // Proceed with your logic here
  } else {
    console.log("Some or all permissions were not granted");
    // Handle the case where permissions were not granted
  }
};
