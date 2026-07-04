# message forwarder for smartphones

Project for forwarding messages on smartphone.
Like:

- SMS to e-mail
- SMS to telegram
- SMS to multi-SMS
- SMS to whatsapp

## SMS to e-mail

## Native Android SMS Listener Integration

- Implements an SMS listener in native Android Java code.
- Integrated into a React Native project using the React Native bridge.
- The SMS listener intercepts incoming SMS messages in the background without the need for the app to be in the foreground.
- Provides seamless communication between native Android code and the React Native app through the bridge.

## Email Notification

- Upon receiving a new SMS message, triggers an email containing the message details.
- Utilizes a function (`sendEmail`) to handle the email sending process.

## Background Service Management

- The main React Native app component controls the native background service.
- User interface elements, likely toggles or switches, enable users to start or stop the background service.
- State management ensures the persistence of background service status across app sessions.
