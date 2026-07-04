//  Created by react-native-create-bridge

package com.smstoemailforwarder.checkbackgroundmessages;

import android.content.Intent;
import android.os.Bundle;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;


import javax.annotation.Nonnull;

public class CheckBackgroundMessagesModule extends ReactContextBaseJavaModule {
    public static final String REACT_CLASS = "CheckBackgroundMessages";
    private static ReactApplicationContext reactContext;
    private Intent currentServiceIntent;

    public CheckBackgroundMessagesModule(@Nonnull ReactApplicationContext reactContext) {
        super(reactContext);
        CheckBackgroundMessagesModule.reactContext = reactContext;
    }

    @Nonnull
    @Override
    public String getName() {
        return REACT_CLASS;
    }

    @ReactMethod
    public void startService() {
            if (currentServiceIntent != null) reactContext.stopService(currentServiceIntent);
            Bundle bundle = new Bundle();
            bundle.putString("foo", "bar");
            currentServiceIntent = new Intent(reactContext, CheckBackgroundMessagesService.class);
            currentServiceIntent.putExtras(bundle);
            reactContext.startService(currentServiceIntent);
    }

    @ReactMethod
    public void stopService() {
        if (currentServiceIntent != null)
            reactContext.stopService(currentServiceIntent);
    }
}
