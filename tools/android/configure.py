"""Configure le projet Android généré par Capacitor :
- signature TOUJOURS identique (clé signing/debug.keystore), pour que les mises à jour s'installent par-dessus ;
- numéro de version qui augmente à chaque construction.
Usage : python tools/android/configure.py <versionCode> <versionName>"""
import re, sys, pathlib
code, name = sys.argv[1], sys.argv[2]
p = pathlib.Path('android/app/build.gradle')
s = p.read_text()
ks = (pathlib.Path('signing/debug.keystore').resolve()).as_posix()
s = re.sub(r'versionCode \d+', f'versionCode {int(code)}', s, count=1)
s = re.sub(r'versionName "[^"]*"', f'versionName "{name}"', s, count=1)
sign = f'''    signingConfigs {{
        elyra {{
            storeFile file("{ks}")
            storePassword "android"
            keyAlias "androiddebugkey"
            keyPassword "android"
        }}
    }}
    buildTypes {{
        debug {{
            signingConfig signingConfigs.elyra
        }}'''
assert '    buildTypes {' in s, 'bloc buildTypes introuvable'
s = s.replace('    buildTypes {', sign, 1)
p.write_text(s)
print('build.gradle configuré :', code, name)

# Petite icône des rappels (notification) : le bourgeon ELYRA, en silhouette blanche.
d = pathlib.Path('android/app/src/main/res/drawable'); d.mkdir(parents=True, exist_ok=True)
(d / 'ic_stat_elyra.xml').write_text('''<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24">
  <path android:fillColor="#FFFFFFFF" android:fillType="evenOdd" android:pathData="M12,2C13.4,5.4 19,9.9 19,15.2A7,7 0,0 1,5,15.2C5,9.9 10.6,5.4 12,2ZM9,14.6A0.9,1.1 0,1 0,10.8,14.6A0.9,1.1 0,1 0,9,14.6ZM13.2,14.6A0.9,1.1 0,1 0,15,14.6A0.9,1.1 0,1 0,13.2,14.6Z"/>
</vector>''')
print('icône de notification ajoutée')

# Micro pour la conversation à voix haute (la permission est demandée à la première utilisation).
m = pathlib.Path('android/app/src/main/AndroidManifest.xml')
x = m.read_text()
for perm in ('android.permission.RECORD_AUDIO', 'android.permission.MODIFY_AUDIO_SETTINGS'):
    if perm not in x:
        x = x.replace('</manifest>', f'    <uses-permission android:name="{perm}" />\n</manifest>', 1)
m.write_text(x)
print('permissions micro ajoutées')

# Raccourcis sur l'icône (appui long) : SOS et Respirer. Ouvrent elyra://sos et elyra://respirer.
import json
app_id = json.load(open('capacitor.config.json'))['appId']
xd = pathlib.Path('android/app/src/main/res/xml'); xd.mkdir(parents=True, exist_ok=True)
def sc(i, lab, icon):
    return f'''  <shortcut android:shortcutId="{i}" android:enabled="true" android:icon="@mipmap/ic_launcher" android:shortcutShortLabel="@string/sc_{i}" android:shortcutLongLabel="@string/sc_{i}">
    <intent android:action="android.intent.action.VIEW" android:targetPackage="{app_id}" android:targetClass="{app_id}.MainActivity" android:data="elyra://{i}" />
  </shortcut>'''
(xd / 'shortcuts.xml').write_text('<?xml version="1.0" encoding="utf-8"?>\n<shortcuts xmlns:android="http://schemas.android.com/apk/res/android">\n' + sc('sos', 'SOS', '') + '\n' + sc('respirer', 'Respirer', '') + '\n' + sc('inquietude', 'Une inquiétude', '') + '\n</shortcuts>\n')
sv = pathlib.Path('android/app/src/main/res/values/strings.xml'); t = sv.read_text()
for k, v in (('sc_sos', 'SOS anxiété'), ('sc_respirer', 'Respirer'), ('sc_inquietude', 'Ranger une inquiétude')):
    if k not in t: t = t.replace('</resources>', f'    <string name="{k}">{v}</string>\n</resources>', 1)
sv.write_text(t)
x = m.read_text()
if 'android.app.shortcuts' not in x:
    x = re.sub(r'(<activity[^>]*MainActivity[^>]*>)', r'''\1
            <meta-data android:name="android.app.shortcuts" android:resource="@xml/shortcuts" />
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="elyra" />
            </intent-filter>''', x, count=1, flags=re.S)
    assert 'android.app.shortcuts' in x, 'activité principale introuvable'
m.write_text(x)
print('raccourcis SOS et Respirer ajoutés')

# Les séances enchaînent leurs phrases toutes seules : la WebView peut lancer le son sans toucher l'écran.
for ma in pathlib.Path('android/app/src/main/java').rglob('MainActivity.java'):
    j = ma.read_text()
    if 'setMediaPlaybackRequiresUserGesture' not in j:
        pkg = re.search(r'^package [^;]+;', j, re.M)
        j = (pkg.group(0) if pkg else '') + """

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try { this.bridge.getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false); } catch (Exception e) { }
    }
}
"""
        ma.write_text(j)
        print('lecture audio automatique autorisée')

# ---------- Widget d'écran d'accueil : humeur en un geste, ma séance, une inquiétude, SOS ----------
res = pathlib.Path('android/app/src/main/res')
(res / 'layout').mkdir(parents=True, exist_ok=True); (res / 'drawable').mkdir(parents=True, exist_ok=True)
(res / 'drawable' / 'widget_bg.xml').write_text('''<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <solid android:color="#F7F4EE"/><corners android:radius="22dp"/><stroke android:width="1dp" android:color="#E7E1D6"/></shape>''')
(res / 'drawable' / 'widget_btn.xml').write_text('''<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <solid android:color="#FFFFFF"/><corners android:radius="14dp"/><stroke android:width="1dp" android:color="#E4DED3"/></shape>''')
(res / 'drawable' / 'widget_dark.xml').write_text('''<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <solid android:color="#23213A"/><corners android:radius="14dp"/></shape>''')
(res / 'drawable' / 'widget_sos.xml').write_text('''<shape xmlns:android="http://schemas.android.com/apk/res/android" android:shape="rectangle">
  <solid android:color="#B8574A"/><corners android:radius="14dp"/></shape>''')
humeurs = ['À plat', 'Sous tension', 'Bof', 'Calme', 'Bien']
def bouton(i, txt, fond, couleur, poids, gras=False, dernier=False):
    return f'''    <TextView android:id="@+id/{i}" android:layout_width="0dp" android:layout_height="40dp" android:layout_weight="{poids}" {'' if dernier else 'android:layout_marginEnd="5dp"'}
      android:gravity="center" android:background="@drawable/{fond}" android:text="{txt}" android:textColor="{couleur}" android:textSize="11sp" android:maxLines="2" {'android:textStyle="bold"' if gras else ''}/>'''
(res / 'layout' / 'elyra_widget.xml').write_text(f'''<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android" android:layout_width="match_parent" android:layout_height="match_parent"
  android:orientation="vertical" android:padding="12dp" android:background="@drawable/widget_bg">
  <LinearLayout android:layout_width="match_parent" android:layout_height="wrap_content" android:orientation="horizontal" android:gravity="center_vertical">
    <ImageView android:layout_width="26dp" android:layout_height="26dp" android:src="@mipmap/ic_launcher_round" android:contentDescription="ELYRA"/>
    <TextView android:layout_width="wrap_content" android:layout_height="wrap_content" android:layout_marginStart="8dp" android:text="Comment te sens-tu ?" android:textColor="#23213A" android:textSize="14sp" android:textStyle="bold"/>
  </LinearLayout>
  <LinearLayout android:layout_width="match_parent" android:layout_height="wrap_content" android:orientation="horizontal" android:layout_marginTop="8dp">
{chr(10).join(bouton('m%d' % (k + 1), h, 'widget_btn', '#4A4658', 1, dernier=(k == 4)) for k, h in enumerate(humeurs))}
  </LinearLayout>
  <LinearLayout android:layout_width="match_parent" android:layout_height="wrap_content" android:orientation="horizontal" android:layout_marginTop="6dp">
{bouton('b_seance', 'Ma séance', 'widget_dark', '#FFFFFF', 1.2, True)}
{bouton('b_inq', 'Une inquiétude', 'widget_btn', '#23213A', 1.2)}
{bouton('b_sos', 'SOS', 'widget_sos', '#FFFFFF', 0.8, True, True)}
  </LinearLayout>
</LinearLayout>''')
(xd / 'elyra_widget_info.xml').write_text('''<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android" android:minWidth="250dp" android:minHeight="110dp"
  android:targetCellWidth="4" android:targetCellHeight="2" android:resizeMode="horizontal|vertical" android:widgetCategory="home_screen"
  android:updatePeriodMillis="0" android:initialLayout="@layout/elyra_widget" android:previewLayout="@layout/elyra_widget" android:description="@string/widget_desc"/>''')
t = sv.read_text()
if 'widget_desc' not in t:
    t = t.replace('</resources>', '    <string name="widget_desc">Ton humeur en un geste, ta séance du jour, une inquiétude à ranger et le SOS.</string>\n</resources>', 1)
sv.write_text(t)
for ma in pathlib.Path('android/app/src/main/java').rglob('MainActivity.java'):
    pkg = re.search(r'^package ([^;]+);', ma.read_text(), re.M).group(1)
    (ma.parent / 'ElyraWidget.java').write_text(f'''package {pkg};

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.widget.RemoteViews;

/** Widget ELYRA : chaque bouton ouvre l'appli au bon endroit (elyra://humeur/3, elyra://seance, elyra://inquietude, elyra://sos). */
public class ElyraWidget extends AppWidgetProvider {{
    private PendingIntent lien(Context c, String u, int code) {{
        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(u), c, MainActivity.class);
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }}

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {{
        int[] h = {{ R.id.m1, R.id.m2, R.id.m3, R.id.m4, R.id.m5 }};
        for (int id : ids) {{
            RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.elyra_widget);
            for (int k = 0; k < 5; k++) v.setOnClickPendingIntent(h[k], lien(c, "elyra://humeur/" + (k + 1), 10 + k));
            v.setOnClickPendingIntent(R.id.b_seance, lien(c, "elyra://seance", 20));
            v.setOnClickPendingIntent(R.id.b_inq, lien(c, "elyra://inquietude", 21));
            v.setOnClickPendingIntent(R.id.b_sos, lien(c, "elyra://sos", 22));
            m.updateAppWidget(id, v);
        }}
    }}
}}
''')
x = m.read_text()
if 'ElyraWidget' not in x:
    x = x.replace('</application>', '''    <receiver android:name=".ElyraWidget" android:exported="false" android:label="ELYRA">
            <intent-filter><action android:name="android.appwidget.action.APPWIDGET_UPDATE" /></intent-filter>
            <meta-data android:name="android.appwidget.provider" android:resource="@xml/elyra_widget_info" />
        </receiver>
    </application>''', 1)
    assert 'ElyraWidget' in x, 'balise application introuvable'
m.write_text(x)
print('widget ELYRA ajouté')
