import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  Image,
  Alert,
  Switch,
  Button,
  StatusBar,
  TextInput,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";

import CheckBackgroundMessagesNativeModule from "../CheckBackgroundMessagesNativeModule";
import { getObject, storeObject } from "./utils/StorageUtils";
import { USER_INFO_KEY } from "./utils/constant";
import { checkAndRequestPermissions } from "./utils/MailUtils";

const App: () => JSX.Element = () => {
  const [formData, setFormData] = useState({
    senderEmail: "",
    senderPassword: "",
    recipientEmail: "",
    isForwarding: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleChange = (name: string, value: any) => {
    const updatedFormData = {
      ...formData,
      [name]: value,
    };
    setFormData(updatedFormData);
    storeObject(USER_INFO_KEY, updatedFormData); // Store updatedFormData instead of formData
  };

  const readData = async () => {
    await checkAndRequestPermissions();

    const fromObj = await getObject(USER_INFO_KEY);
    if (fromObj) {
      setFormData(fromObj);
    }
  };

  const removeSpaces = (str: any) => {
    return str.replace(/\s/g, "");
  };

  useEffect(() => {
    readData();
  }, []);

  const handleStartStopForwarding = (value: boolean) => {
    const { senderEmail, senderPassword, recipientEmail } = formData;
    if (senderEmail && senderPassword && recipientEmail) {
      if (value) {
        CheckBackgroundMessagesNativeModule.startService();
      } else {
        CheckBackgroundMessagesNativeModule.stopService();
      }
      handleChange("isForwarding", value);
    } else {
      Alert.alert(
        "Required Fields",
        "Sender's email, sender's password, and recipient's email are required."
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <StatusBar
          animated={true}
          translucent
          backgroundColor={"white"}
          barStyle={"dark-content"}
          showHideTransition={"fade"}
        />
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Image
              source={require("./Images/forward.png")}
              style={styles.appIcon}
            />
          </View>
          <Text style={styles.heading}>SMS To Email Forwarder</Text>
          <Text style={styles.description}>
            This app will forward your all new messages to your specified
            recipient's email addresses.
          </Text>
          <View style={styles.form}>
            <Text style={styles.label}>Sender's Email:</Text>
            <TextInput
              maxLength={35}
              style={styles.input}
              value={formData.senderEmail}
              onChangeText={(value) => handleChange("senderEmail", value)}
              placeholder="Enter sender's email"
            />
            <Text style={styles.label}>Sender's Password:</Text>
            <View style={styles.pass}>
              <TextInput
                style={styles.width}
                maxLength={35}
                secureTextEntry={!showPassword}
                value={formData.senderPassword}
                onChangeText={(value) =>
                  handleChange("senderPassword", removeSpaces(value))
                }
                placeholder="Enter app password for sender email"
              />
              <TouchableOpacity onPress={handleTogglePasswordVisibility}>
                <Image
                  source={
                    showPassword
                      ? require("./Images/show.png")
                      : require("./Images/hide.png")
                  }
                  style={styles.eye}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.label}>Recipient's Email:</Text>
            <TextInput
              maxLength={35}
              style={styles.input}
              value={formData.recipientEmail}
              onChangeText={(value) => handleChange("recipientEmail", value)}
              placeholder="Enter recipient's email"
            />
          </View>

          <View style={styles.buttonContainer}>
            <Text
              style={[
                styles.switchLabel,
                { color: formData.isForwarding ? "#05b79d" : "#55dda5" },
              ]}
            >
              Forwarding:
            </Text>
            <Switch
              value={formData.isForwarding}
              onValueChange={handleStartStopForwarding}
            />
          </View>
          <Button
            color={formData.isForwarding ? "#05b79d" : "#55dda5"}
            title={
              formData.isForwarding ? "Stop Forwarding" : "Start Forwarding"
            }
            onPress={() => handleStartStopForwarding(!formData.isForwarding)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  scroll: {
    flex: 1,
    justifyContent: "center",
  },
  content: {
    width: "100%",
    alignItems: "center",
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  appIcon: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  pass: {
    width: "98%",
    height: 40,
    borderWidth: 1,
    borderColor: "#21c59f",
    borderRadius: 5,
    paddingHorizontal: 10,
    alignItems: "center",
    marginBottom: 20,
    flexDirection: "row",
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#11bd9e",
  },
  description: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
    color: "#e28743",
  },
  form: {
    width: "100%",
  },
  width: {
    width: "90%",
  },
  eye: {
    width: 24,
    height: 24,
    marginLeft: 10,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#1bc29f",
  },
  input: {
    width: "98%",
    height: 40,
    borderWidth: 1,
    borderColor: "#21c59f",
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    marginTop: 20,
  },
  switchLabel: {
    fontSize: 16,
    marginRight: 10,
  },
});

export default App;
