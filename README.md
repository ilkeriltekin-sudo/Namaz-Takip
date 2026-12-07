# Namaz-Takip (Android)

Dairesel namaz vakitleri saati ve kılma takibi. `www/index.html` uygulamanın kendisidir; GitHub Actions bunu Capacitor ile Android APK'sına çevirir.

## APK nasıl alınır

1. GitHub'da yeni bir depo aç (ör. `namaz-takip`).
2. Bu klasördeki **tüm dosyaları** depoya yükle. `.github` klasörü gizli görünebilir, onu da yüklemeyi unutma.
   - Web'den: depo sayfasında *Add file → Upload files*, klasörü sürükle bırak.
   - Ya da komutla: `git init`, `git add .`, `git commit -m "ilk"`, `git branch -M main`, `git remote add origin <depo-adresi>`, `git push -u origin main`.
3. Depoda **Actions** sekmesine gir. *Android APK* iş akışı kendiliğinden başlar (başlamazsa *Run workflow*'a bas).
4. İş bitince (birkaç dakika) çalıştırmaya tıkla, en altta **Artifacts → namaz-takip-apk** dosyasını indir.
5. ZIP'in içinden `app-debug.apk` çıkar, telefona at ve aç. Android "bilinmeyen kaynaktan yükleme" izni isteyebilir.

## Notlar

- Bu bir *debug* APK'dır: telefona kurulur, ama Google Play'e yüklenmez.
- İşaretlediğin veriler telefondaki uygulama alanında tutulur. Uygulamayı silersen ya da verileri temizlersen gider.
- Sayfayı güncellemek için sadece `www/index.html` dosyasını değiştirip yükle, APK yeniden derlenir.
- Uygulama adı ve paket adı `capacitor.config.json` içinde.
- Derleme hata verirse Actions sayfasındaki günlüğü kopyalayıp bana gönder.
