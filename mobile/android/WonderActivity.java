package org.wondertrail.learn.arcade;

import android.Manifest;
import android.app.Activity;
import android.os.Bundle;
import android.net.Uri;
import android.content.*;
import android.content.pm.PackageManager;
import android.speech.tts.*;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

public final class WonderActivity extends Activity {
    private static final String ORIGIN="https://appassets.androidplatform.net";
    private static final String ENTRY=ORIGIN+"/game/index.html";
    private WebView web;
    private TextToSpeech speech;
    private volatile boolean ready, active;
    private PermissionRequest mic;
    private ValueCallback<Uri[]> pick;
    private String pending;
    private void tell(String text){Toast.makeText(this,text,Toast.LENGTH_LONG).show();}
    private boolean trusted(){return active && web!=null && ENTRY.equals(web.getUrl());}

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        web=new WebView(this);
        FrameLayout root=new FrameLayout(this);
        root.setBackgroundColor(0xffe7f4f2);
        if(android.os.Build.VERSION.SDK_INT>=35)root.setOnApplyWindowInsetsListener((v,w)->{
            android.graphics.Insets i=w.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
            v.setPadding(i.left,i.top,i.right,i.bottom);
            return w;
        });
        root.addView(web,new FrameLayout.LayoutParams(-1,-1));setContentView(root);
        WebSettings s=web.getSettings();
        s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setSupportMultipleWindows(false);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);s.setGeolocationEnabled(false);
        CookieManager.getInstance().setAcceptCookie(false);
        speech=new TextToSpeech(this,result->{ready=result==TextToSpeech.SUCCESS;});
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
                if(r.isForMainFrame() && "GET".equals(r.getMethod()) && ENTRY.equals(r.getUrl().toString())){
                    try{return new WebResourceResponse("text/html","UTF-8",getAssets().open("index.html"));}
                    catch(IOException ex){runOnUiThread(()->tell("Game files unavailable."));}
                }
                return new WebResourceResponse("text/plain","UTF-8",403,"Blocked",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public void onPermissionRequest(PermissionRequest r){
                String[] a=r.getResources();
                if(!trusted() || mic!=null || !ORIGIN.equals(r.getOrigin().toString().replaceFirst("/$","")) || a.length!=1 || !PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(a[0])){r.deny();return;}
                if(checkSelfPermission(Manifest.permission.RECORD_AUDIO)==PackageManager.PERMISSION_GRANTED)r.grant(a);
                else {mic=r;requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO},101);}
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest r){if(mic==r)mic=null;}
            @Override public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> cb,FileChooserParams p){
                if(!trusted()||pick!=null)return false;
                pick=cb;
                try{startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"),102);}
                catch(ActivityNotFoundException e){pick=null;cb.onReceiveValue(null);tell("File picker unavailable.");}
                return true;
            }
        });
        web.addJavascriptInterface(new LocalTools(),"WonderNative");
        if(android.os.Build.VERSION.SDK_INT>=33)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,this::handleBack);
        web.loadUrl(ENTRY);
    }
    private Voice voice(String tag){
        if(!ready || speech==null || tag==null || tag.length()>40)return null;
        Locale lang=Locale.forLanguageTag(tag);
        Voice fallback=null;
        Set<Voice> voices=speech.getVoices();
        if(voices!=null)for(Voice v:voices){
            if(v.isNetworkConnectionRequired() || !lang.getLanguage().equals(v.getLocale().getLanguage()))continue;
            if(v.getFeatures()!=null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED))continue;
            if(lang.equals(v.getLocale()))return v;
            fallback=v;
        }
        return fallback;
    }
    public final class LocalTools {
        @JavascriptInterface public boolean hasVoice(String code){
            try{return active&&voice(code)!=null;}catch(Exception ex){return false;}
        }
        @JavascriptInterface public void speak(String text,String code,boolean slow){
            if(text==null||text.length()>3900)return;
            runOnUiThread(()->{
                if(!trusted())return;
                try{
                    Voice v=voice(code);
                    if(v!=null&&speech.setVoice(v)==TextToSpeech.SUCCESS){
                        speech.setSpeechRate(slow?.67f:.94f);
                        speech.speak(text,TextToSpeech.QUEUE_FLUSH,null,"practice");
                    }
                }catch(Exception ex){tell("No local voice available.");}
            });
        }
        @JavascriptInterface public void stop(){runOnUiThread(()->{if(speech!=null)speech.stop();});}
        @JavascriptInterface public void backup(String json){
            if(json==null||!json.startsWith("{\"format\":\"Wondertrail-profile\"")||json.getBytes(StandardCharsets.UTF_8).length>8500000)return;
            runOnUiThread(()->{
                if(!trusted()||pending!=null)return;
                pending=json;
                Intent out=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("application/json").putExtra(Intent.EXTRA_TITLE,"Wondertrail-profile.json");
                try{startActivityForResult(out,103);}
                catch(ActivityNotFoundException e){pending=null;tell("No document picker available.");}
            });
        }
    }
    @Override protected void onActivityResult(int request,int result,Intent intent){
        super.onActivityResult(request,result,intent);
        Uri uri=result==RESULT_OK&&intent!=null?intent.getData():null;
        if(uri!=null&&!"content".equals(uri.getScheme()))uri=null;
        if(request==102&&pick!=null){
            ValueCallback<Uri[]> done=pick;pick=null;
            done.onReceiveValue(uri==null?null:new Uri[]{uri});
        }
        if(request==103&&pending!=null){
            String json=pending;pending=null;
            if(uri==null)return;
            final Uri destination=uri;
            new Thread(()->{
                try(OutputStream output=getContentResolver().openOutputStream(destination,"wt")){
                    if(output==null)throw new IOException();
                    output.write(json.getBytes(StandardCharsets.UTF_8));
                }catch(Exception e){runOnUiThread(()->tell("Could not save backup."));return;}
                runOnUiThread(()->tell("Backup saved."));
            }).start();
        }
    }
    @Override public void onRequestPermissionsResult(int code,String[] names,int[] results){
        super.onRequestPermissionsResult(code,names,results);
        if(code==101&&mic!=null){
            PermissionRequest answer=mic;mic=null;
            if(ENTRY.equals(web.getUrl())&&results.length==1&&results[0]==PackageManager.PERMISSION_GRANTED)
                answer.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            else answer.deny();
        }
    }
    private void handleBack(){
        web.evaluateJavascript("typeof deviceBack==='function' && deviceBack()",result->{if(!"true".equals(result))finish();});
    }
    @Override public void onBackPressed(){handleBack();}
    @Override protected void onResume(){super.onResume();active=true;web.onResume();}
    @Override protected void onPause(){active=false;web.onPause();if(speech!=null)speech.stop();super.onPause();}
    @Override protected void onDestroy(){
        if(pick!=null)pick.onReceiveValue(null);
        if(mic!=null)mic.deny();
        ready=false;
        if(speech!=null){speech.shutdown();speech=null;}
        web.removeJavascriptInterface("WonderNative");web.destroy();web=null;
        super.onDestroy();
    }
}
