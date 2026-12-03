package com.netgamer.dragonsurvivor;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.Display;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.WebSettings;
import android.webkit.WebView;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

/**
 * 전체화면(엣지투엣지) 게임 화면.
 *
 * 시스템 바를 숨기고(스와이프로 일시 표시), 상태바/내비바 영역까지 WebView를
 * 채운다. 세로 고정은 AndroidManifest의 screenOrientation="portrait".
 *
 * 플레이 중 화면 꺼짐 방지, WebView 하드웨어 레이어/오버스크롤 제거,
 * 고주사율 패널(90/120Hz)에서 지원되는 가장 높은 주사율 모드 선호까지
 * 네이티브 레이어에서 처리한다. 모두 실패해도 게임은 그대로 돈다.
 */
public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Window window = getWindow();
        // 한 판(3분+) 동안 화면이 꺼지지 않게: 게임 중 절전은 곧 패배다
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        WindowCompat.setDecorFitsSystemWindows(window, false);
        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(window, window.getDecorView());
        if (controller != null) {
            controller.hide(WindowInsetsCompat.Type.systemBars());
            controller.setSystemBarsBehavior(
                    WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        }

        tuneWebView();
        preferHighestRefreshRate(window);
    }

    /** WebView를 게임 캔버스로 쓸 때의 렌더링/저장소 설정. */
    private void tuneWebView() {
        try {
            if (getBridge() == null) return;
            WebView webView = getBridge().getWebView();
            if (webView == null) return;

            // WebGL 캔버스를 GPU 레이어로 직접 합성 (CPU 래스터 경로 회피)
            webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
            webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
            webView.setBackgroundColor(Color.BLACK);
            webView.setVerticalScrollBarEnabled(false);
            webView.setHorizontalScrollBarEnabled(false);

            WebSettings s = webView.getSettings();
            // 진행 상황·세이브(localStorage)를 WebView 저장소에 유지
            s.setDomStorageEnabled(true);
            s.setDatabaseEnabled(true);
            // 시스템 글자 크기 설정이 게임 UI 레이아웃을 깨지 않게 고정
            s.setTextZoom(100);
            s.setSupportZoom(false);
            s.setBuiltInZoomControls(false);
            s.setDisplayZoomControls(false);
            // 오디오는 첫 터치 뒤에 재생될 수 있게 (자동 재생 강제 아님)
            s.setMediaPlaybackRequiresUserGesture(false);
        } catch (Throwable ignored) {
            // 설정을 못 바꿔도 기본 WebView 성능으로 플레이는 계속된다
        }
    }

    /**
     * 90/120Hz 패널이면 같은 해상도의 가장 높은 주사율 모드를 선호한다.
     * API 23 미만이거나 모드를 못 읽으면 아무것도 하지 않는다.
     */
    private void preferHighestRefreshRate(Window window) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return;
        try {
            WindowManager wm = window.getWindowManager();
            Display display = wm.getDefaultDisplay();
            Display.Mode current = display.getMode();
            int w = current.getPhysicalWidth();
            int h = current.getPhysicalHeight();
            Display.Mode best = current;
            for (Display.Mode mode : display.getSupportedModes()) {
                if (mode.getPhysicalWidth() != w || mode.getPhysicalHeight() != h) continue;
                if (mode.getRefreshRate() > best.getRefreshRate()) best = mode;
            }
            if (best.getModeId() == current.getModeId()) return;
            WindowManager.LayoutParams lp = window.getAttributes();
            lp.preferredDisplayModeId = best.getModeId();
            window.setAttributes(lp);
        } catch (Throwable ignored) {
            // 일부 제조사 WebView 기기에서 모드 열거가 실패한다: 기본 주사율 유지
        }
    }
}
