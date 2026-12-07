const fs=require("fs"),path=require("path");
const R="android/app/src/main/res";
if(!fs.existsSync(R)){console.log("IKON: res yok, atlandı");process.exit(0)}
for(const f of ["drawable-v24/ic_launcher_foreground.xml","drawable/ic_launcher_background.xml"]){try{fs.rmSync(path.join(R,f),{force:true})}catch(e){}}
function cp(src,dst){fs.mkdirSync(dst,{recursive:true});for(const e of fs.readdirSync(src,{withFileTypes:true})){const s=path.join(src,e.name),d=path.join(dst,e.name);e.isDirectory()?cp(s,d):fs.copyFileSync(s,d)}}
cp("res-overrides",R);
console.log("IKON: kopyalandı");
for(const d of fs.readdirSync(R))if(d.startsWith("mipmap"))console.log(d,fs.readdirSync(path.join(R,d)).join(" "));
