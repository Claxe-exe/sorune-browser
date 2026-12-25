// Every Sorune release, newest first: shown by the patch notes page, and by the what's new page
// for the releases since the version that was installed before. Each line carries its own
// English text (a long document; kept out of the shared dictionary).
"use strict";

window.RELEASES = [
    {
        version: "1.0.7",
        date: "2026-12-25",
        name: ["Ekran kartı koruması", "Graphics card protection"],
        items: [
            ["**Ekran kartı koruması:** pencere boyutu değişirken ekran kartı sürücüsünün çökmesine karşı. Sorune'nin çerçevesini artık işlemci çiziyor, videolar da ayrı donanım katmanı kullanmıyor. Ayarlar → Hareket ve performans'tan kapatılabilir.", "**Graphics card protection:** against the graphics driver crashing while the window is resized. The processor now draws Sorune's own frame, and videos no longer use a separate hardware plane. It can be turned off under Settings → Motion and performance."],
            ["**Kendini toparlama:** ekran kartı sürücüsü yine de sıfırlanırsa Sorune donmuş hâlde kalmıyor; sekmeleri kaydedip kendiliğinden yeniden açılıyor.", "**Self-recovery:** if the graphics driver is reset anyway, Sorune no longer stays frozen; it saves your tabs and starts again by itself."],
        ],
    },
    {
        version: "1.0.6",
        date: "2026-11-03",
        name: ["Ses paneli düzeltmesi", "Volume panel fix"],
        items: [
            ["**Düzeltme:** ses paneli ile yeni site görünümü panelindeki yazılar boş kutu olarak görünüyordu; artık okunuyor.", "**Fix:** text in the volume panel and the new site look panel showed as empty boxes; it now reads properly."],
            ["**Ses paneli yenilendi:** sesi büyük yazıyla gösteriyor, %50–%300 arası hızlı seçim düğmeleri var.", "**Refreshed volume panel:** it shows the level in large type and has quick buttons from 50% to 300%."],
        ],
    },
    {
        version: "1.0.5",
        date: "2026-11-03",
        name: ["Ses yükseltme", "Volume boost"],
        items: [
            ["**Ses yükseltme:** sekmenin sesi artık %300'e kadar açılıyor. Üç nokta menüsünden ya da sekmenin ses düzeyinden ayarlanır, sekme başına ayrı kalır. Başka adresten korumasız gelen bazı ses ve videolar %100'de kalır.", "**Volume boost:** a tab's sound now goes up to 300%. Set it from the three-dot menu or the tab's volume, separately for each tab. Some media served from other addresses without CORS stays at 100%."],
            ["**Düzeltme:** üç nokta menüsü açıkken düğmeye yeniden basınca kapanıp tekrar açılıyordu; artık kapanıyor.", "**Fix:** pressing the three-dot button with its menu open closed and reopened it; now it closes."],
        ],
    },
    {
        version: "1.0.4",
        date: "2026-11-03",
        name: ["Site görünümü", "Site look"],
        items: [
            ["**Site görünümü:** adres çubuğunun yanındaki palet düğmesiyle her sitenin görünümünü ayrı ayrı değiştir. Her değişiklik sayfada anında görünür ve o siteye her girişinde uygulanır.", "**Site look:** with the palette button next to the address bar, change the look of each site on its own. Every change shows on the page right away and applies whenever you return."],
            ["**Temama uydur:** sitenin ana rengini temanın vurgu rengine çevirir; resim ve videolar kendi renginde kalır. Renk tonu, doygunluk ve parlaklığı elle de ayarlayabilirsin.", "**Match my theme:** turns the site's main colour into your theme's accent, while pictures and videos keep theirs. Hue, saturation and brightness can also be set by hand."],
            ["**Öğe gizle:** istemediğin öğenin üstüne gelip tıkla, bir daha görünmesin. Tekerlekle daha büyük bir alan seçebilirsin; Esc bitirir.", "**Hide elements:** point at what you don't want and click, and it stays gone. The wheel selects a larger area; Esc finishes."],
            ["**Yazı tipi ve özel CSS:** siteye yazı tipi seç ya da kendi CSS'ini yaz. Değiştirdiğin bütün siteler Ayarlar → Site görünümü'nde; yedeklemeye de dahil.", "**Font and custom CSS:** pick a font for the site or write your own CSS. Every site you changed is under Settings → Site look, and backups include them."],
        ],
    },
    {
        version: "1.0.3",
        date: "2026-11-02",
        name: ["Canlı arka planlar", "Live backgrounds"],
        items: [
            ["**Canlı arka planlar:** yeni sekmede duvar kâğıdının yerine kutup ışığı, tül, galaksi, piksel kar, ipek ya da sıvı ışık seçebilirsin. Temanın renklerini kullanırlar; sekme görünmezken dururlar. Ayarlar → Yeni sekme.", "**Live backgrounds:** on the new tab, pick aurora, veil, galaxy, pixel snow, silk or liquid light instead of the wallpaper. They use your theme's colours and pause while the tab is hidden. Settings → New tab."],
            ["**Kart ışığı:** kısayollar ve widget'lar fare yaklaşınca parlar.", "**Card light:** shortcuts and widgets glow as the pointer nears."],
            ["**Selamlama animasyonu:** yeni sekme açılırken selamlama yazılarak ya da bulanıktan belirerek gelir.", "**Greeting animation:** when a new tab opens, the greeting is typed out or sharpens from a blur."],
            ["**Canlı ayarlar:** düğmeler esneyip yerine oturuyor, seçim kutularında seçili alan lastik gibi kayıyor, sürgüler kenardan öteye çekilince esniyor.", "**Lively settings:** switches squash into place, the selected segment slides like rubber, and sliders stretch when pulled past their ends."],
            ["**Tema kartları:** fareye doğru eğiliyor ve hologram gibi parlıyor. Ayarların başlığında da bir ışık geçiyor.", "**Theme cards:** they lean towards the pointer with a holographic shine, and a sheen sweeps across the settings title."],
            ["**Bildirimler:** kalan süreyi gösteren bir çizgileri var, aşağı çekince kapanıyorlar.", "**Notifications:** a thin line shows the time left, and a pull downwards dismisses them."],
            ["**Tıklama kıvılcımı:** isteğe bağlı; yeni sekme ve ayarlar sayfasında tıklayınca kıvılcım çıkar. Ayarlar → Hareket ve performans.", "**Click sparks:** optional; a spark on every click on the new tab and settings pages. Settings → Motion and performance."],
        ],
    },
    {
        version: "1.0.2",
        date: "2026-11-02",
        name: ["Dallı ayarlar menüsü", "Branched settings menu"],
        items: [
            ["**Yeni ayarlar menüsü:** bölümler katlanan dört gruba ayrıldı; okuduğun bölüme giden çizgi kendini çiziyor, sayfayı kaydırdıkça menü de seni takip ediyor.", "**New settings menu:** sections now sit in four folding groups; a line draws itself to the section you are reading, and the menu follows as you scroll."],
            ["**Düzeltme:** \"Kendi temaların\", \"Sekmeler\" ve \"Yedekle ve taşı\" kartlarının simgesi dolu bir kare görünüyordu; artık kendi simgeleri var.", "**Fix:** the \"Your themes\", \"Tabs\" and \"Back up and move\" cards showed a filled square as their icon; they now have their own icons."],
        ],
    },
    {
        version: "1.0.1",
        date: "2026-10-29",
        name: ["Uyuyan sekme düzeltmesi", "Sleeping tab fix"],
        items: [
            ["**Düzeltme:** bir süre açılmayıp uyutulan sekme artık hiç donuk kalmıyor. Uyanırken önce belleği geri veriliyor; yine de beş saniyede yanıt vermezse sayfa kendiliğinden yeniden yükleniyor.", "**Fix:** a tab put to sleep after a while unused no longer stays frozen. It gets its memory back before waking; if it still doesn't answer within five seconds, the page reloads by itself."],
        ],
    },
    {
        version: "1.0.0",
        date: "2026-10-27",
        name: ["Çoklu pencere", "Multiple windows"],
        items: [
            ["**Sekmeyi dışarı sürükle:** bir sekmeyi şeritten aşağı çekip bırakınca kendi penceresinde açılır; sayfa yeniden yüklenmez, girişler ve yazdıkların yerinde kalır.", "**Drag a tab out:** pull a tab down off the strip and let go, and it opens in a window of its own; the page doesn't reload, sign-ins and what you typed stay."],
            ["**Pencereler arası:** sekmeyi başka bir Sorune penceresinin sekmelerine bırak, oraya geçsin. Pencerenin tek sekmesini sürüklemek pencereyi taşır; başka pencerenin sekmelerine bırakınca ikisi birleşir.", "**Between windows:** drop a tab on another Sorune window's tabs to move it there. Dragging a window's only tab moves the window; drop it on another window's tabs and they merge."],
            ["**Yeni pencere:** Ctrl+N, sekmenin menüsünde \"Yeni pencereye taşı\", bağlantının menüsünde \"Bağlantıyı yeni pencerede aç\".", "**New window:** Ctrl+N, \"Move to new window\" in the tab menu, \"Open link in new window\" in the link menu."],
            ["**Hepsi birlikte:** geçmiş, yer imleri, indirmeler, ayarlar ve tema bütün pencerelerde ortak; Sorune yeniden açılınca her pencere sekmeleri ve yeriyle geri gelir.", "**All together:** history, bookmarks, downloads, settings and the theme are shared by every window; when Sorune starts again, each window comes back with its tabs and position."],
        ],
    },
    {
        version: "0.9.9",
        date: "2026-10-24",
        name: ["Yeni sekmede yazı tipleri", "New tab fonts"],
        items: [
            ["**Yazı tipleri:** Ayarlar › Yeni sekme'den saat ve kısayol adları için Orbitron, Bebas, Pacifico, Piksel, Righteous ya da El yazısı seç (telefondaki gibi).", "**Fonts:** pick Orbitron, Bebas, Pacifico, Pixel, Righteous or Handwriting for the clock and shortcut names in Settings › New tab (as on the phone)."],
            ["**Kart koyuluğu:** kısayol ve widget kartlarının ne kadar koyu olacağını çubukla ayarla; duvar kâğıdı daha çok görünsün.", "**Card darkness:** set how dark the shortcut and widget cards are with a slider, so more of the wallpaper shows."],
            ["**Selamlama:** saatin üstündeki \"Günaydın\" yazısı kapatılabiliyor.", "**Greeting:** the \"Good morning\" above the clock can be turned off."],
        ],
    },
    {
        version: "0.9.8",
        date: "2026-10-24",
        name: ["Güvenli DNS düzeltmesi", "Secure DNS fix"],
        items: [
            ["**Güvenli DNS:** seçili hizmete ulaşılamazsa diğerleri sırayla deneniyor; hiçbiri cevap vermezse son doğru adres kullanılıyor. Engelli sitelerde operatörün engel sayfasına düşüp takılmıyor.", "**Secure DNS:** if the chosen service cannot be reached the others are tried in turn; if none answers, the last good address is used. Blocked sites no longer get stuck on the provider's block page."],
        ],
    },
    {
        version: "0.9.7",
        date: "2026-10-24",
        name: ["Güvenli DNS", "Secure DNS"],
        items: [
            ["**Güvenli DNS (engelli siteler):** Ayarlar › Gizlilik ve veriler. Açınca Sorune site adreslerini operatöre değil, seçtiğin hizmete şifreli olarak sorar; DNS ile yapılan erişim engelleri kalkar. Bilgisayarın geri kalanı etkilenmez. Yeniden başlatınca uygulanır.", "**Secure DNS (blocked sites):** Settings › Privacy and data. When on, Sorune looks site addresses up with the service you choose, encrypted, instead of asking your provider, so DNS-based blocks fall away. The rest of the computer is not affected. Applied after a restart."],
            ["**Beş hizmet:** Cloudflare (önerilen), Google, AdGuard (reklamları da engeller), OpenDNS ve DNS.SB (kayıt tutmaz).", "**Five services:** Cloudflare (recommended), Google, AdGuard (also blocks ads), OpenDNS and DNS.SB (keeps no logs)."],
        ],
    },
    {
        version: "0.9.6",
        date: "2026-10-23",
        name: ["Üç nokta menüsü, otomatik ekran çevirisi", "Three-dot menu, automatic screen translation"],
        items: [
            ["**Üç nokta menüsü:** ekran görüntüsü, bölünmüş ekran ve profiller araç çubuğunda tek bir düğmede toplandı; sayfa çevirisi ve ekran çevirisi de orada.", "**Three-dot menu:** screenshot, split screen and profiles are now one toolbar button; page and screen translation are there too."],
            ["**Otomatik ekran çevirisi:** üç nokta menüsünden aç, çubukla 3–20 saniye arası bir süre seç. Sayfa durduğunda ve ekran değiştiğinde (kaydırınca, yeni bölüm, resimler yüklenince) kendiliğinden çevirir; aynı ekranı iki kez göndermez.", "**Automatic screen translation:** turn it on in the three-dot menu and pick 3–20 seconds with the slider. When the page stands still on a new screen (scrolled, new chapter, pictures loaded), it translates by itself; the same screen is never sent twice."],
            ["**Düzeltme:** ekran çevirisi sürerken kaydırınca çeviri artık doğru yere konuyor; aynı ekran tekrar çevrilince eski çeviri üst üste binmiyor.", "**Fix:** scrolling while a screen is being translated no longer misplaces the translation, and translating a screen again replaces the old one instead of stacking."],
        ],
    },
    {
        version: "0.9.5",
        date: "2026-10-23",
        name: ["Ekran çevirisi çalışıyor", "Screen translation works"],
        items: [
            ["**Ekran çevirisi** artık Google Çeviri'nin resim çevirisini kullanıyor: daha hızlı (birkaç saniye) ve güvenilir. Yalnızca yazıların değiştiği yerler (balonlar, yazılar) sayfanın üstüne konuyor.", "**Screen translation** now uses Google Translate's image translation: faster (a few seconds) and reliable. Only the parts where text changed (bubbles, captions) are laid over the page."],
            ["**Düzeltme:** çeviri sırasında ikinci ekranda açılan pencere artık hiçbir ekranda görünmüyor.", "**Fix:** the window that showed up on a second screen during translation no longer appears on any screen."],
        ],
    },
    {
        version: "0.9.4",
        date: "2026-10-23",
        name: ["Ekran çevirisi düzeltmesi 2", "Screen translation fix 2"],
        items: [
            ["**Düzeltme:** ekran çevirisi Lens sayfasındaki resmi ve \"Resimdeki metni çevir\" düğmesini bazı durumlarda bulamıyordu.", "**Fix:** screen translation sometimes couldn't find the picture or the \"Translate text in image\" button on the Lens page."],
        ],
    },
    {
        version: "0.9.3",
        date: "2026-10-23",
        name: ["Ekran çevirisi düzeltmesi", "Screen translation fix"],
        items: [
            ["**Düzeltme:** ekran çevirisi \"Google Lens zamanında yanıt vermedi\" diyordu; Lens'i çalıştıran görünmez pencere çok küçüktü. Artık tam boy.", "**Fix:** screen translation said \"Google Lens didn't answer in time\"; the hidden window running Lens was too small. It's full size now."],
        ],
    },
    {
        version: "0.9.2",
        date: "2026-10-23",
        name: ["Ekran çevirisi (deneme)", "Screen translation (preview)"],
        items: [
            ["**Ekranı çevir (resimler dahil):** sağ tık ya da Ctrl+Shift+E. Görünen ekran Google Lens'e gönderilir; resimlerdeki yazılar dahil çeviri sayfanın üstüne, yazıların yerine konur. Yabancı webtoon okumak için: her ekranda bir kez bas, aşağı kaydır, tekrar bas. Sağ alttaki düğme çeviriyi kaldırır. Deneme sürümü: Google Lens sayfası değişirse çalışmayabilir.", "**Translate screen (including pictures):** right click or Ctrl+Shift+E. The visible screen goes to Google Lens; the translation, text in pictures included, is laid over the page in place. For foreign webtoons: press once per screen, scroll, press again. The button at the bottom right removes it. Preview: may stop working if Google changes the Lens page."],
        ],
    },
    {
        version: "0.9.1",
        date: "2026-10-23",
        name: ["Daha az bellek", "Less memory"],
        items: [
            ["**Kullanılmayan panelleri boşalt:** WhatsApp, Discord gibi paneller kapatılınca da arka planda açık kalıp her biri 100–300 MB bellek kullanıyordu. Ayarlar › Kenar çubuğu'ndan seçtiğin süre (15 dk – 2 sa) boyunca açılmayan panel artık boşaltılıyor.", "**Unload unused panels:** panels like WhatsApp and Discord stayed open in the background after closing, each using 100–300 MB. A panel not opened for the time you pick in Settings › Sidebar (15 min – 2 hr) is now unloaded."],
        ],
    },
    {
        version: "0.9.0",
        date: "2026-10-23",
        name: ["Sayfa çevirisi", "Page translation"],
        items: [
            ["**Sayfa çevirisi:** sağ tık › \"Sayfayı Türkçeye çevir\". Google Çeviri sayfayı yerinde çevirir; adres çubuğundaki \"İngilizce → Türkçe\" düğmesiyle orijinale dönülür. Sekmede sonraki sayfalar ve sonradan yüklenen yazılar da çevrilir.", "**Page translation:** right click › \"Translate page to English\". Google Translate translates the page in place; the \"… → English\" button in the address bar brings the original back. Later pages and text loaded afterwards are translated too."],
            ["**Düzeltme:** yenilikler sayfası her güncellemede aynı kartları gösteriyordu; artık yalnızca senin sürümünden sonra gelenleri gösteriyor.", "**Fix:** the what's new page showed the same cards after every update; now it shows only what came after your version."],
        ],
    },
    {
        version: "0.8.5",
        date: "2026-10-23",
        name: ["Sayfadaki videoyu indir", "Download the video on a page"],
        items: [
            ["**Mini araçlar › Video:** açık sayfadaki video dosyalarını bulur, tek tıkla İndirmeler klasörüne kaydeder. YouTube desteklenmez; parça parça yayınlanan videolar dosya olmadığı için bulunamaz.", "**Mini tools › Video:** finds video files on the open page and saves them to Downloads in one click. YouTube isn't supported; streamed videos aren't files, so they can't be found."],
        ],
    },
    {
        version: "0.8.4",
        date: "2026-10-22",
        name: ["SmartScreen anahtarı", "SmartScreen switch"],
        items: [
            ["**SmartScreen uyarıları** artık kapatılabiliyor: Ayarlar › Gizlilik ve veriler. Kapalıyken kırmızı \"güvenli olmadığı bildirildi\" sayfası hiç çıkmaz.", "**SmartScreen warnings** can now be turned off in Settings › Privacy and data. When off, the red \"reported as unsafe\" page never appears."],
        ],
    },
    {
        version: "0.8.3",
        date: "2026-10-22",
        name: ["Arama önerileri", "Search suggestions"],
        items: [
            ["**Arama önerileri:** adres çubuğuna yazarken Chrome'daki gibi arama motorunun (Google, DuckDuckGo, Bing, Brave) önerileri çıkıyor. Ayarlar › Arama'dan kapatılabilir; gizli sekmelerde hiç kullanılmaz.", "**Search suggestions:** the search engine's suggestions (Google, DuckDuckGo, Bing, Brave) appear while you type in the address bar, like in Chrome. Can be turned off in Settings › Search; never used in InPrivate tabs."],
        ],
    },
    {
        version: "0.8.2",
        date: "2026-10-22",
        name: ["Google ile giriş düzeltmesi", "Google sign-in fix"],
        items: [
            ["**Google ile giriş** (ör. Kling AI) \"Devam et\"e basınca tarayıcıyı kapatıyordu: giriş penceresi kapanırken WebView2 bütün pencereye kapan diyordu. Artık yalnızca o sekme kapanıyor.", "**Google sign-in** (e.g. Kling AI) closed the browser after \"Continue\": as the sign-in window closed, WebView2 told the whole window to close. Now only that tab closes."],
        ],
    },
    {
        version: "0.8.1",
        date: "2026-10-22",
        name: ["Düzeltme", "Fix"],
        items: [
            ["Bir site kendi sekmesini kapattığında (ör. giriş penceresi işini bitirince) son sekmeyse artık tarayıcı kapanmıyor; yerine yeni sekme açılıyor.", "When a site closes its own tab (e.g. a sign-in window that is done) and it is the last one, the browser no longer quits; a new tab opens instead."],
            ["Pencere kapandığında nedeni günlüğe yazılıyor, beklenmedik kapanmalar bulunabilsin diye.", "The reason the window closes is now written to the log, so unexpected closes can be tracked down."],
        ],
    },
    {
        version: "0.8.0",
        date: "2026-10-22",
        name: ["Kendi temaların", "Your own themes"],
        items: [
            ["**Orta tıkla açılan sekmeler** artık Chrome gibi arka planda, açan sekmenin hemen yanında açılır; seni o sekmeye atmaz.", "**Middle-clicked links** now open in the background next to their tab, like Chrome, instead of jumping to the new tab."],
            ["**Kendi temaların:** şu anki görünümü (tema, duvar kâğıdı, renkler, cam, köşeler, yeni sekme ve sesler) bir adla kaydet, tek tıkla geri dön.", "**Your own themes:** save the current look (theme, wallpaper, colours, glass, corners, new tab and sounds) under a name and switch back in one click."],
            ["**Yedekle ve taşı:** ayarlar, temalar, duvar kâğıtları, yer imleri, paneller ve widget'lar tek bir .sorune dosyasına; yeni bilgisayarda geri yükle.", "**Back up and move:** settings, themes, wallpapers, bookmarks, panels and widgets in one .sorune file; restore it on a new computer."],
            ["**Dikey sekmeler** (isteğe bağlı): sekmeler solda alt alta bir liste olur; sürükleyip sıralanır, genişliği ayarlanır.", "**Vertical tabs** (optional): tabs become a list on the left; drag to reorder, width is adjustable."],
            ["**Sitelerde koyu mod:** sitelere koyu ya da açık tema iste; deneysel \"tüm siteleri karart\" seçeneği koyu teması olmayan siteleri de karartır.", "**Dark mode for sites:** ask sites for their dark or light theme; the experimental \"darken all sites\" option also darkens sites without one."],
            ["**Yama notları:** bu sayfa. Mini araçlar panelinden açılır.", "**Patch notes:** this page, opened from the mini tools panel."],
            ["**Düzeltme:** uyutulan sekmeler açılınca donuk kalmıyor, hemen uyanıyor.", "**Fix:** slept tabs no longer stay frozen when you open them; they wake up right away."],
        ],
    },
    {
        version: "0.7.0",
        date: "2026-10-22",
        name: ["Zaman makinesi", "Time machine"],
        items: [
            ["**Sekme zaman makinesi:** Ctrl+Shift+T kapattığın sekmeyi eski yerine, sabitlemesi ve grubuyla geri getirir; son 30 günün kapatılan sekmeleri ve önceki oturumlar Kitaplık'ta.", "**Tab time machine:** Ctrl+Shift+T brings a closed tab back to its old place with its pin and group; the last 30 days of closed tabs and previous sessions live in the Library."],
            ["**Profiller:** iş, okul, oyun… her profil kendi çerezleri, geçmişi, ayarları ve eklentileriyle ayrı pencerede.", "**Profiles:** work, school, games… each profile has its own cookies, history, settings and extensions in its own window."],
            ["**Görev yöneticisi** (Shift+Esc): hangi sekme ne kadar bellek ve işlemci kullanıyor, canlı.", "**Task manager** (Shift+Esc): live memory and CPU use per tab."],
            ["**Bağlantı önizlemesi:** sağ tık › Bağlantıyı önizle; sayfa yeni sekme açmadan küçük bir pencerede açılır.", "**Link preview:** right click › Preview link opens the page in a small window without a new tab."],
        ],
    },
    {
        version: "0.6.0",
        date: "2026-10-22",
        name: ["Kişiselleştirme", "Personalisation"],
        items: [
            ["**Eklentiler:** uBlock Origin Lite ve Bitwarden tek tıkla; açılmış Chromium eklentileri de yüklenebilir.", "**Extensions:** uBlock Origin Lite and Bitwarden in one click; unpacked Chromium extensions can be loaded too."],
            ["**Ekran görüntüsü:** görünen alan, tam sayfa ya da seçilen bölge.", "**Screenshots:** visible area, full page or a selected region."],
            ["**Okuma modu:** makaleler reklamsız, sade bir sayfada.", "**Reader mode:** articles on a clean page without ads."],
            ["**Konuşan maskot** ve kendi maskot görselin; **ses paketleri**.", "**Talking mascot** and your own mascot picture; **sound packs**."],
            ["Yeni sekme görünüm ayarları (efekt, karartma, bulanıklık, yerleşim) ve **duvar kâğıdından vurgu rengi**.", "New tab look settings (effect, dim, blur, layout) and **accent colour from the wallpaper**."],
            ["**Karşılama turu**, birim testleri ve otomatik derleme denetimi.", "**Welcome tour**, unit tests and automatic build checks."],
        ],
    },
    {
        version: "0.5.2",
        date: "2026-10-22",
        name: ["Siteye uyan renkler", "Colours that match the site"],
        items: [
            ["Sekme şeridi ve kenar çubuğu da açık sitenin rengine uyar.", "The tab strip and the sidebar also take on the open site's colour."],
        ],
    },
    {
        version: "0.5.1",
        date: "2026-10-22",
        name: ["Çerçeveli sayfa", "Framed page"],
        items: [
            ["Araç çubuğu açık sitenin rengine yumuşakça geçer (ayarlardan kapatılabilir).", "The toolbar fades into the open site's colour (can be turned off)."],
            ["**Çerçeveli sayfa:** sayfa ince parlayan bir kenarla içeride durur.", "**Framed page:** the page sits inset with a thin glowing edge."],
        ],
    },
    {
        version: "0.5.0",
        date: "2026-10-22",
        name: ["Güç araçları", "Power tools"],
        items: [
            ["**Çökme kurtarma:** beklenmedik kapanmadan sonra sekmeler geri gelir.", "**Crash recovery:** tabs come back after an unexpected shutdown."],
            ["İndirmelerde hız, kalan süre ve **indirme klasörü** seçimi.", "Download speed, time left and a choice of **download folder**."],
            ["**Sekme başına ses düzeyi**, uyku ayarları, **bölünmüş ekran** ve **resim içinde resim**.", "**Per-tab volume**, sleep settings, **split screen** and **picture-in-picture**."],
            ["**Mini araçlar** (JSON, renk, QR, süre, sayaç, URL) ve **Ctrl+K komut paleti**.", "**Mini tools** (JSON, colour, QR, timer, counter, URL) and the **Ctrl+K command palette**."],
        ],
    },
    {
        version: "0.4.0",
        date: "2026-10-21",
        name: ["Dönüştürücü ve gruplar", "Converter and groups"],
        items: [
            ["**Dosya dönüştürücü:** PDF, Word, görseller ve daha fazlası, kenar çubuğundan.", "**File converter:** PDF, Word, images and more, from the sidebar."],
            ["**Sekme grupları**, yeni sekmede **widget'lar** ve araç çubuğunda **güncelleme rozeti**.", "**Tab groups**, **widgets** on the new tab and an **update badge** in the toolbar."],
            ["Yenilikler sayfası, yenilenen ayarlar ve kitaplık tasarımı.", "A what's new page and redesigned settings and library."],
        ],
    },
    {
        version: "0.3.0",
        date: "2026-10-21",
        name: ["Yeni isim: Sorune", "New name: Sorune"],
        items: [
            ["Claxe artık **Sorune**; **İngilizce arayüz** geldi.", "Claxe is now **Sorune**, with an **English interface**."],
            ["**Kurulum dosyası** ve **otomatik güncelleme**.", "**Installer** and **automatic updates**."],
            ["Adres önerileri, varsayılan tarayıcı yapma, gizli sekme, sayfada bul ve sekme menüsü.", "Address suggestions, set as default browser, private tabs, find in page and the tab menu."],
            ["Başka tarayıcılardan yer imi ve geçmiş aktarma; özel hata sayfası; yer imi klasörleri.", "Import bookmarks and history from other browsers; a custom error page; bookmark folders."],
        ],
    },
    {
        version: "0.1 – 0.2",
        date: "2026-10-21",
        name: ["İlk adımlar", "First steps"],
        items: [
            ["Sekmeler, gezinme, klavye kısayolları ve oturumu geri yükleme.", "Tabs, navigation, keyboard shortcuts and session restore."],
            ["**Midnight Mei** tasarımı, yeni sekme sayfası ve **maskot**.", "The **Midnight Mei** design, the new tab page and the **mascot**."],
            ["Temalar, duvar kâğıtları, ayarlar sayfası ve sesler.", "Themes, wallpapers, the settings page and sounds."],
            ["Geçmiş, yer imleri, indirmeler, site izinleri ve **web panelleri**.", "History, bookmarks, downloads, site permissions and **web panels**."],
        ],
    },
];
