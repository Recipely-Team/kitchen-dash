/**
 * Game text in the Recipely app's 14 languages (shared, copied as-is, by Kitchen Dash and Catch & Cook).
 *
 * - Columns follow `LANGS`; tests/i18n.test.ts checks every row has 14 non-empty cells with the
 *   English placeholders.
 * - The language comes from the Recipely launch message (`locale`), else the browser's language;
 *   anything else is English. `t('key', { n: 3 })` fills `{n}`.
 */
export const LANGS = ['en', 'tr', 'es', 'pt', 'fr', 'de', 'it', 'ru', 'id', 'ar', 'hi', 'zh', 'ja', 'ko'] as const;

export const STRINGS: Readonly<Record<string, readonly string[]>> = {
  play: ['Play', 'Oyna', 'Jugar', 'Jogar', 'Jouer', 'Spielen', 'Gioca', 'Играть', 'Main', 'العب', 'खेलें', '开始', 'プレイ', '플레이'],
  paused: ['Paused', 'Duraklatıldı', 'En pausa', 'Pausado', 'Pause', 'Pause', 'In pausa', 'Пауза', 'Dijeda', 'متوقف مؤقتًا', 'रुका हुआ', '已暂停', '一時停止', '일시 정지'],
  resume: ['Resume', 'Devam et', 'Continuar', 'Continuar', 'Reprendre', 'Weiter', 'Riprendi', 'Продолжить', 'Lanjutkan', 'متابعة', 'जारी रखें', '继续', '再開', '계속'],
  restart: ['Restart', 'Baştan', 'Reiniciar', 'Reiniciar', 'Recommencer', 'Neustart', 'Ricomincia', 'Заново', 'Ulang', 'إعادة', 'फिर शुरू', '重来', 'やり直す', '다시 시작'],
  menu: ['Menu', 'Menü', 'Menú', 'Menu', 'Menu', 'Menü', 'Menu', 'Меню', 'Menu', 'القائمة', 'मेन्यू', '菜单', 'メニュー', '메뉴'],
  again: ['Again', 'Tekrar', 'Otra vez', 'De novo', 'Rejouer', 'Nochmal', 'Ancora', 'Ещё раз', 'Ulangi', 'مرة أخرى', 'फिर से', '再来', 'もう一度', '다시'],
  next: ['Next', 'Sonraki', 'Siguiente', 'Próximo', 'Suivant', 'Weiter', 'Avanti', 'Дальше', 'Berikutnya', 'التالي', 'अगला', '下一关', '次へ', '다음'],
  done: ['Done', 'Bitti', 'Listo', 'Pronto', 'Terminé', 'Fertig', 'Fatto', 'Готово', 'Selesai', 'تم', 'हो गया', '完成', '完了', '완료'],
  score: ['Score {n}', 'Puan {n}', 'Puntos {n}', 'Pontos {n}', 'Score {n}', 'Punkte {n}', 'Punti {n}', 'Очки {n}', 'Skor {n}', 'النقاط {n}', 'स्कोर {n}', '得分 {n}', 'スコア {n}', '점수 {n}'],
  // Kitchen Dash
  'kd.loading': ['Preheating the oven…', 'Fırın ısınıyor…', 'Precalentando el horno…', 'Preaquecendo o forno…', 'Préchauffage du four…', 'Der Ofen heizt vor…', 'Il forno si scalda…', 'Разогреваем духовку…', 'Memanaskan oven…', 'جارٍ تسخين الفرن…', 'ओवन गरम हो रहा है…', '正在预热烤箱…', 'オーブンを予熱中…', '오븐 예열 중…'],
  'kd.tagline': ['A Recipely chef adventure', 'Bir Recipely şef macerası', 'Una aventura de chef Recipely', 'Uma aventura de chef Recipely', 'Une aventure de chef Recipely', 'Ein Recipely-Kochabenteuer', 'Un’avventura da chef Recipely', 'Приключение шефа Recipely', 'Petualangan koki Recipely', 'مغامرة طاهٍ من Recipely', 'एक Recipely शेफ़ का रोमांच', 'Recipely 厨师大冒险', 'Recipely シェフの冒険', 'Recipely 셰프의 모험'],
  'kd.cooked': ['{recipe} cooked!', '{recipe} pişti!', '¡{recipe} lista!', '{recipe} pronta!', '{recipe} réussie !', '{recipe} fertig!', '{recipe} pronta!', '{recipe} готово!', '{recipe} matang!', '{recipe} جاهزة!', '{recipe} तैयार!', '{recipe} 做好了！', '{recipe} 完成！', '{recipe} 완성!'],
  'kd.level.1': ['Morning Pantry', 'Sabah Kileri', 'Despensa matinal', 'Despensa da manhã', 'Garde-manger du matin', 'Morgen-Vorratskammer', 'Dispensa del mattino', 'Утренняя кладовая', 'Dapur Pagi', 'مخزن الصباح', 'सुबह का भंडार', '清晨储藏室', '朝のパントリー', '아침 식료품실'],
  'kd.level.2': ['Sunset Bakery', 'Gün Batımı Fırını', 'Panadería del atardecer', 'Padaria do pôr do sol', 'Boulangerie du couchant', 'Abendrot-Bäckerei', 'Forno al tramonto', 'Пекарня на закате', 'Toko Roti Senja', 'مخبز الغروب', 'सूर्यास्त बेकरी', '日落面包房', '夕焼けベーカリー', '노을 빵집'],
  'kd.level.3': ['Moonlight Diner', 'Ay Işığı Lokantası', 'Diner a la luz de la luna', 'Lanchonete ao luar', 'Diner au clair de lune', 'Mondschein-Diner', 'Diner al chiaro di luna', 'Закусочная при луне', 'Restoran Cahaya Bulan', 'مطعم ضوء القمر', 'चाँदनी डाइनर', '月光餐馆', '月明かりダイナー', '달빛 식당'],
  'kd.recipe.1': ['Margherita', 'Margarita Pizza', 'Margarita', 'Marguerita', 'Margherita', 'Margherita', 'Margherita', 'Маргарита', 'Margherita', 'مارغريتا', 'मार्गेरिटा', '玛格丽特披萨', 'マルゲリータ', '마르게리타'],
  'kd.recipe.2': ['Pancakes', 'Pankek', 'Tortitas', 'Panquecas', 'Pancakes', 'Pfannkuchen', 'Pancake', 'Блинчики', 'Panekuk', 'فطائر', 'पैनकेक', '松饼', 'パンケーキ', '팬케이크'],
  'kd.recipe.3': ['Midnight Omelette', 'Gece Yarısı Omleti', 'Tortilla de medianoche', 'Omelete da meia-noite', 'Omelette de minuit', 'Mitternachts-Omelett', 'Frittata di mezzanotte', 'Полуночный омлет', 'Telur Dadar Tengah Malam', 'عجة منتصف الليل', 'आधी रात का ऑमलेट', '午夜煎蛋卷', '真夜中のオムレツ', '한밤의 오믈렛'],
  // Catch & Cook
  'cc.loading': ['Washing the bowls…', 'Kâseler yıkanıyor…', 'Lavando los cuencos…', 'Lavando as tigelas…', 'On lave les bols…', 'Die Schüsseln werden gespült…', 'Laviamo le ciotole…', 'Моем миски…', 'Mencuci mangkuk…', 'جارٍ غسل الأوعية…', 'कटोरे धुल रहे हैं…', '正在洗碗…', 'ボウルを洗っています…', '그릇 씻는 중…'],
  'cc.tagline': ['Fill the orders. Dodge the grumpy sprouts.', 'Siparişleri doldur. Huysuz filizlerden kaç.', 'Completa los pedidos. Esquiva a los brotes gruñones.', 'Complete os pedidos. Desvie dos brotos rabugentos.', 'Remplissez les commandes. Évitez les choux grognons.', 'Erfülle die Bestellungen. Weich den grummeligen Sprossen aus.', 'Completa gli ordini. Schiva i germogli brontoloni.', 'Собирай заказы. Уворачивайся от ворчливых ростков.', 'Penuhi pesanan. Hindari tunas yang cemberut.', 'أكمل الطلبات وتجنّب البراعم الغاضبة.', 'ऑर्डर पूरे करो। चिड़चिड़े अंकुरों से बचो।', '完成订单，躲开坏脾气的小芽。', '注文をそろえて、不機嫌な芽をよけよう。', '주문을 채우고 심술궂은 새싹을 피하세요.'],
  'cc.steer': ['Steer: tilt the phone, drag, or ← →', 'Yönlendir: telefonu eğ, sürükle ya da ← →', 'Mueve: inclina el móvil, arrastra o ← →', 'Mova: incline o celular, arraste ou ← →', 'Dirigez : inclinez le téléphone, glissez ou ← →', 'Steuern: Handy neigen, ziehen oder ← →', 'Muovi: inclina il telefono, trascina o ← →', 'Управление: наклон телефона, перетаскивание или ← →', 'Kendali: miringkan ponsel, seret, atau ← →', 'التحكم: أمِل الهاتف أو اسحب أو ← →', 'चलाओ: फ़ोन झुकाओ, खींचो या ← →', '操作：倾斜手机、拖动或 ← →', '操作：スマホを傾ける、ドラッグ、または ← →', '조작: 폰 기울이기, 드래그 또는 ← →'],
  'cc.best': ['Best score {n}', 'En iyi puan {n}', 'Mejor puntuación {n}', 'Melhor pontuação {n}', 'Meilleur score {n}', 'Bestwert {n}', 'Record {n}', 'Рекорд {n}', 'Skor terbaik {n}', 'أفضل نتيجة {n}', 'सबसे अच्छा स्कोर {n}', '最高分 {n}', 'ベストスコア {n}', '최고 점수 {n}'],
  'cc.hint': ['Catch what the order needs', 'Siparişin istediğini yakala', 'Atrapa lo que pide el pedido', 'Pegue o que o pedido precisa', 'Attrapez ce que la commande demande', 'Fang, was die Bestellung braucht', 'Prendi ciò che serve all’ordine', 'Лови то, что нужно для заказа', 'Tangkap yang dibutuhkan pesanan', 'التقط ما يحتاجه الطلب', 'वही पकड़ो जो ऑर्डर में चाहिए', '接住订单需要的食材', '注文に必要なものをキャッチ', '주문에 필요한 것을 잡으세요'],
  'cc.tiltOn': ['Tilt: on', 'Eğme: açık', 'Inclinar: sí', 'Inclinar: sim', 'Inclinaison : oui', 'Neigen: an', 'Inclina: sì', 'Наклон: вкл', 'Miring: aktif', 'الإمالة: تشغيل', 'झुकाव: चालू', '倾斜：开', '傾き：オン', '기울이기: 켬'],
  'cc.tiltOff': ['Tilt: off', 'Eğme: kapalı', 'Inclinar: no', 'Inclinar: não', 'Inclinaison : non', 'Neigen: aus', 'Inclina: no', 'Наклон: выкл', 'Miring: mati', 'الإمالة: إيقاف', 'झुकाव: बंद', '倾斜：关', '傾き：オフ', '기울이기: 끔'],
  'cc.tilt': ['tilt', 'eğme', 'inclinar', 'inclinar', 'inclinaison', 'neigen', 'inclina', 'наклон', 'miring', 'إمالة', 'झुकाव', '倾斜', '傾き', '기울이기'],
  'cc.newBest': ['New best!', 'Yeni rekor!', '¡Nuevo récord!', 'Novo recorde!', 'Nouveau record !', 'Neuer Rekord!', 'Nuovo record!', 'Новый рекорд!', 'Rekor baru!', 'رقم قياسي جديد!', 'नया रिकॉर्ड!', '新纪录！', '新記録！', '신기록!'],
  'cc.closed': ['Kitchen closed!', 'Mutfak kapandı!', '¡Cocina cerrada!', 'Cozinha fechada!', 'Cuisine fermée !', 'Küche zu!', 'Cucina chiusa!', 'Кухня закрыта!', 'Dapur tutup!', 'أُغلق المطبخ!', 'रसोई बंद!', '厨房打烊！', 'キッチン閉店！', '주방 마감!'],
  'cc.summary': ['Dishes cooked: {n} · {s}s', 'Pişen yemek: {n} · {s} sn', 'Platos: {n} · {s} s', 'Pratos: {n} · {s} s', 'Plats : {n} · {s} s', 'Gerichte: {n} · {s} s', 'Piatti: {n} · {s} s', 'Блюд: {n} · {s} с', 'Hidangan: {n} · {s} dtk', 'الأطباق: {n} · {s} ث', 'व्यंजन: {n} · {s} से', '完成菜品：{n} · {s} 秒', '料理：{n} · {s} 秒', '요리: {n} · {s}초'],
  'cc.magnet': ['Magnet!', 'Mıknatıs!', '¡Imán!', 'Ímã!', 'Aimant !', 'Magnet!', 'Calamita!', 'Магнит!', 'Magnet!', 'مغناطيس!', 'चुंबक!', '磁铁！', 'マグネット！', '자석!'],
  'cc.slow': ['Slow-mo!', 'Ağır çekim!', '¡Cámara lenta!', 'Câmera lenta!', 'Ralenti !', 'Zeitlupe!', 'Rallentatore!', 'Замедление!', 'Lambat!', 'حركة بطيئة!', 'धीमी गति!', '慢动作！', 'スロー！', '슬로 모션!'],
  'cc.combo': ['combo ×{n}', 'kombo ×{n}', 'combo ×{n}', 'combo ×{n}', 'combo ×{n}', 'Combo ×{n}', 'combo ×{n}', 'комбо ×{n}', 'kombo ×{n}', 'كومبو ×{n}', 'कॉम्बो ×{n}', '连击 ×{n}', 'コンボ ×{n}', '콤보 ×{n}'],
  'cc.heart': ['+1 heart', '+1 kalp', '+1 corazón', '+1 coração', '+1 cœur', '+1 Herz', '+1 cuore', '+1 сердце', '+1 hati', '+1 قلب', '+1 दिल', '+1 爱心', '+1 ハート', '+1 하트'],
  'cc.recipe.caprese': ['Caprese Salad', 'Caprese Salata', 'Ensalada caprese', 'Salada caprese', 'Salade caprese', 'Caprese-Salat', 'Insalata caprese', 'Салат капрезе', 'Salad caprese', 'سلطة كابريزي', 'कैप्रेसे सलाद', '卡布里沙拉', 'カプレーゼ', '카프레제 샐러드'],
  'cc.recipe.omelette': ['Mushroom Omelette', 'Mantarlı Omlet', 'Tortilla de champiñones', 'Omelete de cogumelos', 'Omelette aux champignons', 'Pilz-Omelett', 'Frittata ai funghi', 'Омлет с грибами', 'Telur dadar jamur', 'عجة بالفطر', 'मशरूम ऑमलेट', '蘑菇煎蛋卷', 'きのこオムレツ', '버섯 오믈렛'],
  'cc.recipe.margherita': ['Margherita', 'Margarita Pizza', 'Margarita', 'Marguerita', 'Margherita', 'Margherita', 'Margherita', 'Маргарита', 'Margherita', 'مارغريتا', 'मार्गेरिटा', '玛格丽特披萨', 'マルゲリータ', '마르게리타'],
  'cc.recipe.pancakes': ['Berry Pancakes', 'Meyveli Pankek', 'Tortitas de frutos rojos', 'Panquecas de frutas vermelhas', 'Pancakes aux baies', 'Beeren-Pfannkuchen', 'Pancake ai frutti di bosco', 'Блинчики с ягодами', 'Panekuk beri', 'فطائر بالتوت', 'बेरी पैनकेक', '莓果松饼', 'ベリーパンケーキ', '베리 팬케이크'],
  'cc.recipe.frittata': ['Garden Frittata', 'Sebzeli Frittata', 'Frittata de huerta', 'Fritada da horta', 'Frittata du jardin', 'Garten-Frittata', 'Frittata dell’orto', 'Овощная фриттата', 'Frittata kebun', 'فريتاتا بالخضار', 'गार्डन फ्रिटाटा', '田园蔬菜蛋饼', 'ガーデンフリッタータ', '가든 프리타타'],
};

const pick = (locale: string | undefined): number => {
  const base = (locale ?? '').toLowerCase().split(/[-_]/)[0] ?? '';
  const i = (LANGS as readonly string[]).indexOf(base);
  return i < 0 ? 0 : i;
};

let col = pick(typeof navigator === 'undefined' ? 'en' : navigator.language);

/** Switches the language; true when it changed (the caller restarts the visible scene). */
export const setLocale = (locale: string | undefined): boolean => {
  const next = pick(locale);
  if (next === col) return false;
  col = next;
  if (typeof document !== 'undefined') document.documentElement.lang = LANGS[next] ?? 'en';
  return true;
};

export const t = (key: string, vars?: Readonly<Record<string, string | number>>): string => {
  const row = STRINGS[key];
  const raw = row?.[col] ?? row?.[0] ?? key;
  return vars === undefined ? raw : raw.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
};

const BY_ENGLISH = new Map(Object.values(STRINGS).map((row) => [row[0] ?? '', row] as const));

/** Content named in English in the level/order data (level names, recipes), shown in the current language. */
export const tl = (english: string): string => BY_ENGLISH.get(english)?.[col] ?? english;
