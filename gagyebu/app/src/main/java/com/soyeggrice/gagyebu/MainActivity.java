package com.soyeggrice.gagyebu;

import android.Manifest;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentUris;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.Rect;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.text.Text;
import com.google.mlkit.vision.text.TextRecognition;
import com.google.mlkit.vision.text.TextRecognizer;
import com.google.mlkit.vision.text.korean.KoreanTextRecognizerOptions;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.LinkedHashMap;
import java.util.Map;

public class MainActivity extends Activity {

    private static final int REQ_PHOTOS = 7;
    private static final String BG = "#FCFBF8";
    private WebView web;
    private TextRecognizer reader;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.parseColor(BG));
        getWindow().setNavigationBarColor(Color.parseColor(BG));

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor(BG));
        setContentView(web);
        int f = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        if (Build.VERSION.SDK_INT >= 26) f |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        getWindow().getDecorView().setSystemUiVisibility(f);

        WebSettings ws = web.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setTextZoom(100);

        web.addJavascriptInterface(new Bridge(), "Android");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !"file".equals(request.getUrl().getScheme());
            }
        });

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.evaluateJavascript("window.onAppResume&&onAppResume()", null);
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(function(){try{return window.goBack&&goBack()?'1':'0'}catch(e){return '0'}})()",
                v -> { if (!"\"1\"".equals(v)) MainActivity.super.onBackPressed(); });
    }

    private String photoPerm() {
        return Build.VERSION.SDK_INT >= 33 ? Manifest.permission.READ_MEDIA_IMAGES : Manifest.permission.READ_EXTERNAL_STORAGE;
    }

    private boolean hasPhotos() {
        return checkSelfPermission(photoPerm()) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_PHOTOS) js("window.onPerm&&onPerm(" + hasPhotos() + ")");
    }

    private void js(String code) {
        runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    private Uri uriOf(long id) {
        return ContentUris.withAppendedId(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, id);
    }

    private TextRecognizer reader() {
        if (reader == null) reader = TextRecognition.getClient(new KoreanTextRecognizerOptions.Builder().build());
        return reader;
    }

    class Bridge {
        /** 사진 권한: 있으면 "ok", 없으면 물어보고 "ask" (결과는 onPerm) */
        @JavascriptInterface
        public String perm() {
            if (hasPhotos()) return "ok";
            runOnUiThread(() -> requestPermissions(new String[]{photoPerm()}, REQ_PHOTOS));
            return "ask";
        }

        @JavascriptInterface
        public void openSettings() {
            runOnUiThread(() -> {
                Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", getPackageName(), null));
                startActivity(i);
            });
        }

        /** 폰 안 사진 폴더 이름과 사진 수 */
        @JavascriptInterface
        public String folders() {
            Map<String, Integer> m = new LinkedHashMap<>();
            String[] p = {MediaStore.Images.Media.BUCKET_DISPLAY_NAME};
            try (Cursor c = getContentResolver().query(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, p, null, null,
                    MediaStore.Images.Media.DATE_ADDED + " DESC")) {
                if (c != null) while (c.moveToNext()) {
                    String n = c.getString(0);
                    if (n == null) continue;
                    Integer v = m.get(n);
                    m.put(n, v == null ? 1 : v + 1);
                }
            } catch (Exception e) {
                return "[]";
            }
            JSONArray a = new JSONArray();
            try {
                for (Map.Entry<String, Integer> e : m.entrySet())
                    a.put(new JSONObject().put("n", e.getKey()).put("c", e.getValue()));
            } catch (Exception ignored) { }
            return a.toString();
        }

        /** 폴더 안 사진 목록: id, 찍은 때(ms) */
        @JavascriptInterface
        public String list(String folder) {
            JSONArray a = new JSONArray();
            String[] p = {MediaStore.Images.Media._ID, MediaStore.Images.Media.DATE_TAKEN, MediaStore.Images.Media.DATE_ADDED};
            try (Cursor c = getContentResolver().query(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, p,
                    MediaStore.Images.Media.BUCKET_DISPLAY_NAME + "=?", new String[]{folder},
                    MediaStore.Images.Media.DATE_ADDED + " ASC")) {
                if (c != null) while (c.moveToNext()) {
                    long t = c.isNull(1) ? 0 : c.getLong(1);
                    if (t <= 0) t = c.getLong(2) * 1000L;
                    a.put(new JSONObject().put("id", String.valueOf(c.getLong(0))).put("t", t));
                }
            } catch (Exception e) {
                return "[]";
            }
            return a.toString();
        }

        /** 사진을 작게 줄여 data: 주소로 */
        @JavascriptInterface
        public String photo(String id, int maxPx) {
            try {
                Uri u = uriOf(Long.parseLong(id));
                BitmapFactory.Options o = new BitmapFactory.Options();
                o.inJustDecodeBounds = true;
                try (InputStream in = getContentResolver().openInputStream(u)) { BitmapFactory.decodeStream(in, null, o); }
                int s = 1;
                while (Math.max(o.outWidth, o.outHeight) / (s * 2) >= maxPx) s *= 2;
                BitmapFactory.Options o2 = new BitmapFactory.Options();
                o2.inSampleSize = s;
                Bitmap b;
                try (InputStream in = getContentResolver().openInputStream(u)) { b = BitmapFactory.decodeStream(in, null, o2); }
                if (b == null) return "";
                ByteArrayOutputStream out = new ByteArrayOutputStream();
                b.compress(Bitmap.CompressFormat.JPEG, 82, out);
                b.recycle();
                return "data:image/jpeg;base64," + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP);
            } catch (Exception e) {
                return "";
            }
        }

        /** 글자가 잘 읽히게 다듬기: 어두운 화면은 밝게 뒤집고, 작은 사진은 키운다 */
        private Bitmap prepare(Uri u) {
            try {
                Bitmap b;
                try (InputStream in = getContentResolver().openInputStream(u)) { b = BitmapFactory.decodeStream(in); }
                if (b == null) return null;
                int w = b.getWidth(), h = b.getHeight();
                if ((long) w * h > 24000000L) return b;
                int[] px = new int[w * h];
                b.getPixels(px, 0, w, 0, 0, w, h);
                long sum = 0; int n = 0;
                for (int i = 0; i < px.length; i += 37) { int c = px[i]; sum += (Color.red(c) * 3 + Color.green(c) * 6 + Color.blue(c)) / 10; n++; }
                boolean dark = n > 0 && sum / n < 100;
                if (dark) {
                    for (int i = 0; i < px.length; i++) px[i] = (px[i] & 0xFF000000) | (~px[i] & 0x00FFFFFF);
                    Bitmap o = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                    o.setPixels(px, 0, w, 0, 0, w, h);
                    b.recycle(); b = o;
                }
                if (w < 1000 && (long) w * h < 3000000L) {
                    float k = Math.min(2f, 1300f / w);
                    Bitmap o = Bitmap.createScaledBitmap(b, Math.round(w * k), Math.round(h * k), true);
                    if (o != b) { b.recycle(); b = o; }
                }
                return b;
            } catch (Throwable e) {
                return null;
            }
        }

        /** 폰 안에서 글자 읽기. 결과는 onOcr(id, json) */
        @JavascriptInterface
        public void ocr(String id) {
            final String q = JSONObject.quote(id);
            runOnUiThread(() -> {
                try {
                    InputImage img;
                    Bitmap pre = prepare(uriOf(Long.parseLong(id)));
                    if (pre != null) img = InputImage.fromBitmap(pre, 0);
                    else img = InputImage.fromFilePath(MainActivity.this, uriOf(Long.parseLong(id)));
                    final int w = img.getWidth(), h = img.getHeight();
                    reader().process(img)
                            .addOnSuccessListener(text -> {
                                JSONObject r = new JSONObject();
                                JSONArray lines = new JSONArray();
                                try {
                                    r.put("w", w).put("h", h);
                                    for (Text.TextBlock bl : text.getTextBlocks())
                                        for (Text.Line ln : bl.getLines()) {
                                            Rect bb = ln.getBoundingBox();
                                            JSONObject l = new JSONObject().put("t", ln.getText());
                                            if (bb != null) l.put("x", bb.left).put("y", bb.top).put("w", bb.width()).put("h", bb.height());
                                            lines.put(l);
                                        }
                                    r.put("lines", lines);
                                } catch (Exception ignored) { }
                                js("window.onOcr&&onOcr(" + q + "," + JSONObject.quote(r.toString()) + ")");
                            })
                            .addOnFailureListener(e -> js("window.onOcr&&onOcr(" + q + ",null)"));
                } catch (Exception e) {
                    js("window.onOcr&&onOcr(" + q + ",null)");
                }
            });
        }

        @JavascriptInterface
        public void copy(String text) {
            runOnUiThread(() -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("gagyebu-backup", text));
            });
        }

        @JavascriptInterface
        public void vibrate(int ms) {
            Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            if (v == null) return;
            if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
            else v.vibrate(ms);
        }
    }
}
