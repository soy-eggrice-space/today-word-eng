package com.dayeon.today;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

public class MainActivity extends Activity {

    private static final int REQ_FILE = 1001;
    private static final String PREFS = "today_study";
    private static final String KEY_DATA = "data";

    private WebView web;
    private ValueCallback<Uri[]> fileCallback;
    private TextToSpeech tts;
    private SharedPreferences prefs;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        prefs = getSharedPreferences(PREFS, Context.MODE_PRIVATE);

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        getWindow().setStatusBarColor(Color.parseColor("#FFF6E9"));
        getWindow().setNavigationBarColor(Color.parseColor("#FFF6E9"));

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#FFF6E9"));
        setContentView(web);
        hideSystemBars();

        WebSettings ws = web.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setMediaPlaybackRequiresUserGesture(false);
        ws.setTextZoom(100);
        ws.setCacheMode(WebSettings.LOAD_DEFAULT);

        web.addJavascriptInterface(new Bridge(), "Android");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {

                String sc = request.getUrl().getScheme();
                if ("file".equals(sc)) return false;
                if ("https".equals(sc) || "http".equals(sc)) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl())); } catch (Exception e) { }
                }
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;

                boolean wantsImage = false;
                for (String t : params.getAcceptTypes()) {
                    if (t != null && t.startsWith("image")) wantsImage = true;
                }
                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType(wantsImage ? "image/*" : "*/*");
                try {
                    startActivityForResult(Intent.createChooser(intent, wantsImage ? "사진 고르기" : "파일 고르기"), REQ_FILE);
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }
        });

        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS && tts != null) {
                tts.setLanguage(Locale.KOREAN);
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { }
                    @Override public void onDone(String id) { notifyDone(id); }
                    @Override public void onError(String id) { notifyDone(id); }
                    @Override public void onStop(String id, boolean interrupted) { }
                });
            }
        });

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl("file:///android_asset/index.html");
        }
    }

    private void notifyDone(String id) {
        if (web == null || id == null) return;
        final String safe = id.replaceAll("[^A-Za-z0-9_]", "");
        runOnUiThread(() -> web.evaluateJavascript("window.__ttsDone && window.__ttsDone('" + safe + "')", null));
    }

    private void hideSystemBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_FILE && fileCallback != null) {
            Uri[] result = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) {
                result = new Uri[]{data.getData()};
            }
            fileCallback.onReceiveValue(result);
            fileCallback = null;
        }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.appBack && window.appBack()) ? 'yes' : 'no'", value -> {
            if (value == null || !value.contains("yes")) finish();
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) {
            tts.stop();
            tts.shutdown();
            tts = null;
        }
        if (web != null) web.destroy();
        super.onDestroy();
    }

    private class Bridge {
        private final String PACK_URL = "https://oneulgongbu-6nu.pages.dev/vp/";

        private File packRoot() { File d = new File(getFilesDir(), "vp"); d.mkdirs(); return d; }
        private boolean packName(String n) { return n != null && n.matches("[a-z]{2,8}(-[0-9]{1,2})?"); }
        private byte[] readAll(java.io.InputStream in) throws java.io.IOException {
            java.io.ByteArrayOutputStream bo = new java.io.ByteArrayOutputStream(); byte[] buf = new byte[16384]; int k;
            while ((k = in.read(buf)) > 0) bo.write(buf, 0, k); in.close(); return bo.toByteArray();
        }
        private void wipe(File f) { if (f == null || !f.exists()) return; File[] fs = f.listFiles(); if (fs != null) for (File x : fs) wipe(x); f.delete(); }
        private void packJs(String js) { if (web != null) runOnUiThread(() -> web.evaluateJavascript(js, null)); }

        @JavascriptInterface
        public String packBase() { return "file://" + packRoot().getAbsolutePath() + "/"; }

        @JavascriptInterface
        public String packMaps() {
            org.json.JSONArray out = new org.json.JSONArray();
            File[] ds = packRoot().listFiles();
            if (ds != null) for (File d : ds) {
                File ix = new File(d, "index.json");
                if (!d.isDirectory() || !packName(d.getName()) || !ix.exists()) continue;
                try {
                    org.json.JSONObject o = new org.json.JSONObject(new String(readAll(new java.io.FileInputStream(ix)), StandardCharsets.UTF_8));
                    org.json.JSONObject x = new org.json.JSONObject();
                    x.put("n", d.getName()); x.put("h", o.optString("h")); x.put("items", o.optJSONObject("items"));
                    out.put(x);
                } catch (Exception e) { }
            }
            return out.toString();
        }

        @JavascriptInterface
        public void packIndex() {
            new Thread(() -> {
                String body = null;
                try {
                    java.net.HttpURLConnection c = (java.net.HttpURLConnection) new java.net.URL(PACK_URL + "index.json?t=" + System.currentTimeMillis()).openConnection();
                    c.setConnectTimeout(10000); c.setReadTimeout(15000); c.setUseCaches(false);
                    if (c.getResponseCode() == 200) body = new String(readAll(c.getInputStream()), StandardCharsets.UTF_8);
                    c.disconnect();
                } catch (Exception e) { }
                if (body != null) packJs("window.onPackIdx && window.onPackIdx(" + org.json.JSONObject.quote(body) + ")");
            }).start();
        }

        @JavascriptInterface
        public void packGet(String n, String h) {
            if (!packName(n) || h == null || !h.matches("[0-9a-f]{6,40}")) { packJs("window.onPackDone && window.onPackDone('', false)"); return; }
            new Thread(() -> {
                boolean ok = false;
                File tmp = new File(packRoot(), n + ".part"), zip = new File(getCacheDir(), n + ".zip");
                try {
                    java.net.HttpURLConnection c = (java.net.HttpURLConnection) new java.net.URL(PACK_URL + n + ".zip?h=" + h).openConnection();
                    c.setConnectTimeout(15000); c.setReadTimeout(30000);
                    if (c.getResponseCode() == 200) {
                        java.io.InputStream in = c.getInputStream(); OutputStream o = new FileOutputStream(zip);
                        byte[] buf = new byte[32768]; int k; while ((k = in.read(buf)) > 0) o.write(buf, 0, k);
                        o.close(); in.close();
                        wipe(tmp); tmp.mkdirs();
                        java.util.zip.ZipInputStream zi = new java.util.zip.ZipInputStream(new java.io.FileInputStream(zip));
                        java.util.zip.ZipEntry e; int files = 0;
                        while ((e = zi.getNextEntry()) != null) {
                            String name = e.getName();
                            if (e.isDirectory() || !name.matches("[A-Za-z0-9_.-]{1,40}") || name.startsWith(".")) continue;
                            OutputStream fo = new FileOutputStream(new File(tmp, name));
                            while ((k = zi.read(buf)) > 0) fo.write(buf, 0, k);
                            fo.close(); files++;
                        }
                        zi.close();
                        File ix = new File(tmp, "index.json");
                        if (files > 1 && ix.exists()) {
                            org.json.JSONObject o2 = new org.json.JSONObject(new String(readAll(new java.io.FileInputStream(ix)), StandardCharsets.UTF_8));
                            o2.put("h", h);
                            OutputStream io = new FileOutputStream(ix); io.write(o2.toString().getBytes(StandardCharsets.UTF_8)); io.close();
                            File dst = new File(packRoot(), n); wipe(dst); ok = tmp.renameTo(dst);
                        }
                    }
                    c.disconnect();
                } catch (Exception e) { ok = false; }
                zip.delete(); if (!ok) wipe(tmp);
                packJs("window.onPackDone && window.onPackDone('" + n + "', " + ok + ")");
            }).start();
        }

        @JavascriptInterface
        public int appVersion() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; } catch (Exception e) { return 0; }
        }

        @JavascriptInterface
        public void checkUpdate(String url) {
            if (url == null || !url.startsWith("https://")) return;
            new Thread(() -> {
                String body = null;
                try {
                    java.net.HttpURLConnection c = (java.net.HttpURLConnection) new java.net.URL(url + "?t=" + System.currentTimeMillis()).openConnection();
                    c.setConnectTimeout(8000); c.setReadTimeout(8000); c.setUseCaches(false);
                    if (c.getResponseCode() == 200) {
                        java.io.BufferedReader r = new java.io.BufferedReader(new java.io.InputStreamReader(c.getInputStream(), "UTF-8"));
                        StringBuilder sb = new StringBuilder(); String line; int n = 0;
                        while ((line = r.readLine()) != null && n++ < 20) sb.append(line);
                        r.close(); body = sb.toString();
                    }
                    c.disconnect();
                } catch (Exception e) { }
                if (body == null || web == null) return;
                final String safe = org.json.JSONObject.quote(body);
                runOnUiThread(() -> web.evaluateJavascript("window.__upd && window.__upd(" + safe + ")", null));
            }).start();
        }

        @JavascriptInterface
        public void speakTo(String text, String lang, float pitch, float rate, String id) {
            if (tts == null || text == null) { notifyDone(id); return; }
            Locale loc = (lang != null && lang.startsWith("en")) ? Locale.US : Locale.KOREAN;
            tts.setLanguage(loc);
            tts.setPitch(pitch > 0 ? pitch : 1.4f);
            tts.setSpeechRate(rate > 0 ? rate : 1.0f);
            int r = tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id);
            if (r != TextToSpeech.SUCCESS) notifyDone(id);
        }

        @JavascriptInterface
        public void stopSpeak() {
            if (tts != null) tts.stop();
        }

        @JavascriptInterface
        public void speak(String text) {
            speakTo(text, "ko", 1.4f, 1.0f, "x");
        }

        @JavascriptInterface
        public String loadData() {
            return prefs.getString(KEY_DATA, null);
        }

        @JavascriptInterface
        public void saveData(String json) {
            if (json != null) prefs.edit().putString(KEY_DATA, json).apply();
        }

        @JavascriptInterface
        public void vibrate(int ms) {
            try {
                Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (v != null && v.hasVibrator()) {
                    v.vibrate(VibrationEffect.createOneShot(Math.max(10, ms), VibrationEffect.DEFAULT_AMPLITUDE));
                }
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public String exportBackup(String fileName, String json) {
            byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
            try {
                if (Build.VERSION.SDK_INT >= 29) {
                    ContentValues cv = new ContentValues();
                    cv.put(MediaStore.Downloads.DISPLAY_NAME, fileName);
                    cv.put(MediaStore.Downloads.MIME_TYPE, "application/json");
                    cv.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                    ContentResolver cr = getContentResolver();
                    Uri uri = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                    if (uri == null) return "저장하지 못했어요. 저장 공간을 확인해 주세요";
                    try (OutputStream os = cr.openOutputStream(uri)) {
                        if (os == null) return "저장하지 못했어요. 저장 공간을 확인해 주세요";
                        os.write(bytes);
                    }
                    return "'다운로드' 폴더에 백업을 저장했어요";
                } else {
                    File dir = getExternalFilesDir(null);
                    File f = new File(dir, fileName);
                    try (FileOutputStream fos = new FileOutputStream(f)) {
                        fos.write(bytes);
                    }
                    return "저장했어요: " + f.getAbsolutePath();
                }
            } catch (Exception e) {
                return "저장하지 못했어요: " + e.getMessage();
            }
        }
    }
}
