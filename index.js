/**
 * @format
 */
import React from "react";
import { AppRegistry } from "react-native";
import { name as appName } from "./app.json";
import CheckBackgroundMessages from "./CheckBackgroundMessages";
import App from "./src/App";

const Root = () => <App />;

AppRegistry.registerHeadlessTask(
  "CheckBackgroundMessages",
  () => CheckBackgroundMessages
);
AppRegistry.registerComponent(appName, () => Root);
