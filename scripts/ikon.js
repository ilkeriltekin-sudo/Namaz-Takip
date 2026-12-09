const fs=require("fs"),path=require("path");
const R="android/app/src/main/res";
if(!fs.existsSync(R)){console.log("IKON: res yok, atlandı");process.exit(0)}
for(const f of ["drawable-v24/ic_launcher_foreground.xml","drawable/ic_launcher_background.xml"]){try{fs.rmSync(path.join(R,f),{force:true})}catch(e){}}
function cp(src,dst){fs.mkdirSync(dst,{recursive:true});for(const e of fs.readdirSync(src,{withFileTypes:true})){const s=path.join(src,e.name),d=path.join(dst,e.name);e.isDirectory()?cp(s,d):fs.copyFileSync(s,d)}}
cp("res-overrides",R);
console.log("IKON: kopyalandı");
for(const d of fs.readdirSync(R))if(d.startsWith("mipmap"))console.log(d,fs.readdirSync(path.join(R,d)).join(" "));

// AndroidManifest: bildirim izinleri (cap add android projeyi yeniden üretir, bu yüzden burada eklenir)
try{
  const mf="android/app/src/main/AndroidManifest.xml";
  if(fs.existsSync(mf)){
    let x=fs.readFileSync(mf,"utf8");
    const need=["android.permission.POST_NOTIFICATIONS","android.permission.SCHEDULE_EXACT_ALARM","android.permission.RECEIVE_BOOT_COMPLETED","android.permission.VIBRATE"];
    let add="";for(const p of need)if(!x.includes(p))add+='    <uses-permission android:name="'+p+'" />\n';
    if(add){x=x.replace(/<\/manifest>/,add+"</manifest>");fs.writeFileSync(mf,x);console.log("MANIFEST: izinler eklendi")}
  }
}catch(e){console.log("MANIFEST hata",e.message)}

// Ekranı dikey sabitle (yan dönünce düzen bozulmasın)
try{
  const mf="android/app/src/main/AndroidManifest.xml";
  if(fs.existsSync(mf)){
    let x=fs.readFileSync(mf,"utf8");
    x=x.replace(/\sandroid:screenOrientation="[^"]*"/g,"");
    x=x.replace(/<activity\b/,'<activity android:screenOrientation="portrait"');
    fs.writeFileSync(mf,x);console.log("MANIFEST: dikey kilit eklendi");
  }
}catch(e){console.log("ORIENT hata",e.message)}
