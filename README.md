# SMS Forwarder

A React Native application that automatically forwards incoming SMS messages to one or more destinations.

This project demonstrates how to listen for incoming SMS messages in the background using native Android modules and React Native.

> **Android Only**
>
> Due to Android platform restrictions, SMS interception and forwarding are not supported on iOS.

---

## Features

- 📩 Listen for incoming SMS messages
- 🔄 Automatically forward SMS
- 📧 Forward SMS via Email (SMTP)
- 👥 Select contacts from device
- ⚡ Background service support
- 🚀 Native Android implementation
- 📱 React Native UI
- 💾 Persistent configuration using AsyncStorage
- 🔒 Lightweight and customizable

---

## Built With

- React Native
- Java (Native Android Modules)
- Redux
- Redux Persist
- AsyncStorage
- react-native-smtp-mailer
- react-native-select-contact

---

## Project Structure

```
android/
src/
components/
native modules/
sms listener/
background receiver/

App.tsx
MailUtils.ts
CheckBackgroundMessages.js
```

---

## Requirements

- Node.js >= 18
- React Native CLI
- Android Studio
- JDK 17
- Android SDK
- Physical Android Device (SMS cannot be tested reliably on emulator)

---

## Installation

Clone the repository

```bash
git clone https://github.com/yourusername/sms-forwarder.git
```

Install dependencies

```bash
npm install
```

or

```bash
yarn
```

Install Android dependencies

```bash
cd android
./gradlew clean
cd ..
```

Run

```bash
npx react-native run-android
```

---

## Android Permissions

The application requires the following permissions:

```xml
<uses-permission android:name="android.permission.RECEIVE_SMS"/>
<uses-permission android:name="android.permission.READ_SMS"/>
<uses-permission android:name="android.permission.SEND_SMS"/>
<uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED"/>
<uses-permission android:name="android.permission.INTERNET"/>
```

Depending on your Android version, runtime permissions are also required.

---

## Configuration

Configure your forwarding destination inside the application.

Example:

- SMTP Email
- Recipient Email
- Sender Credentials
- Contact Selection

The forwarding logic can easily be modified for:

- REST APIs
- Telegram Bots
- Slack
- Discord
- Firebase
- Custom Webhooks
- SMS Gateway

---

## Background Operation

The application registers native Android Broadcast Receivers to receive SMS events.

It also supports:

- Device reboot handling
- Background processing
- React Native bridge communication

---

## Project Architecture

```
Incoming SMS
      │
      ▼
BroadcastReceiver
      │
      ▼
Native Java Module
      │
      ▼
React Native Bridge
      │
      ▼
Business Logic
      │
      ▼
Email / API / Custom Destination
```

---

## Dependencies

Major libraries used:

- react-native
- react
- @reduxjs/toolkit
- react-redux
- redux-persist
- @react-native-async-storage/async-storage
- react-native-select-contact
- react-native-smtp-mailer

---

## Customization

You can easily modify the forwarding logic to:

- Forward only specific senders
- Filter by keywords
- Ignore OTP messages
- Forward to REST API
- Upload to Firebase
- Send to Telegram
- Send to Slack
- Save locally
- Encrypt messages

---

## Limitations

- Android only
- Android 4.4+ recommended
- Background behavior may vary depending on device manufacturer (Samsung, Xiaomi, Oppo, Vivo, Huawei, etc.)
- Battery optimization settings may affect reliability
- Google Play policies restrict SMS-related apps. This project is intended primarily for educational purposes or enterprise/internal distribution.

---

## Security Notice

This project processes SMS messages.

If you deploy it:

- Obtain user consent.
- Protect forwarded data.
- Secure SMTP/API credentials.
- Follow local privacy laws and regulations.

---

## Development

Start Metro

```bash
npm start
```

Run Android

```bash
npx react-native run-android
```

Clean project

```bash
cd android
./gradlew clean
```

---

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request

---

## License

MIT License

See the `LICENSE` file for details.

---

## Disclaimer

This software is provided for educational, research, and authorized enterprise use only.

The authors are not responsible for any misuse of this software. Users are responsible for ensuring compliance with applicable laws, regulations, privacy requirements, and platform policies before using this project.

---

## Author

**Bhola Kumar**

If you find this project useful, consider giving it a ⭐ on GitHub.
