package com.harun.zikirmatik;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(ZikirHapticsPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
