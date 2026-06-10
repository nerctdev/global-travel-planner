/* ============================================================
   Global Travel Planner — Application Logic
   Trip planner, budget estimator, timezone overlay,
   packing checklist, trip timeline, i18n (8 locales), RTL
   ============================================================ */

// ======================== I18N ========================

const LOCALES = {
  en: { label: 'English', dir: 'ltr' },
  es: { label: 'Español', dir: 'ltr' },
  fr: { label: 'Français', dir: 'ltr' },
  ar: { label: 'العربية', dir: 'rtl' },
  ja: { label: '日本語', dir: 'ltr' },
  zh: { label: '简体中文', dir: 'ltr' },
  id: { label: 'Bahasa Indonesia', dir: 'ltr' },
  de: { label: 'Deutsch', dir: 'ltr' },
};

const I18N = {
  en: {
    'app.title': 'Global Travel Planner',
    'nav.planner': 'Trip Planner',
    'nav.budget': 'Budget',
    'nav.timezone': 'Time Zones',
    'nav.packing': 'Packing',
    'nav.timeline': 'Timeline',
    'section.planner.title': 'Plan Your Trip',
    'section.planner.desc': 'Add destinations, dates, and notes for your journey around the world.',
    'planner.add': 'Add Destination',
    'planner.city': 'City',
    'planner.country': 'Country',
    'planner.arrival': 'Arrival Date',
    'planner.departure': 'Departure Date',
    'planner.notes': 'Notes (optional)',
    'planner.empty': 'No destinations yet. Start planning your trip!',
    'planner.empty.cta': 'Add your first destination above.',
    'planner.total.trips': 'Total destinations',
    'planner.delete': 'Delete',
    'planner.edit': 'Edit',
    'planner.save': 'Save Trip',
    'budget.title': 'Budget Estimator',
    'budget.desc': 'Estimate daily costs per destination in your preferred currency.',
    'budget.low': 'Low',
    'budget.medium': 'Medium',
    'budget.high': 'High',
    'budget.daily': 'day',
    'budget.total': 'Total Trip',
    'budget.daily.avg': 'Daily Avg',
    'budget.trip.total': 'Trip Total',
    'budget.per.day': 'per day',
    'budget.select.currency': 'Select Currency',
    'budget.no.dest': 'Add destinations to see budget estimates.',
    'budget.est.daily': 'Estimated daily cost',
    'timezone.title': 'Time Zones',
    'timezone.desc': 'Compare current time across your destinations.',
    'timezone.no.dest': 'Add destinations to see timezone comparison.',
    'timezone.same': 'Same time',
    'timezone.ahead': 'ahead',
    'timezone.behind': 'behind',
    'timezone.local': 'Your Local',
    'packing.title': 'Packing Checklist',
    'packing.desc': 'Essential items based on your destination climate.',
    'packing.climate.tropical': 'Tropical',
    'packing.climate.temperate': 'Temperate',
    'packing.climate.cold': 'Cold',
    'packing.climate.arid': 'Arid',
    'packing.items': 'items',
    'packing.checked': 'checked',
    'packing.reset': 'Reset Checklist',
    'timeline.title': 'Trip Timeline',
    'timeline.desc': 'Your journey at a glance.',
    'timeline.no.dest': 'Add destinations to build your timeline.',
    'timeline.day': 'Day',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.loading': 'Loading...',
    'toast.added': '{city} added to your trip!',
    'toast.deleted': 'Destination removed.',
    'toast.saved': 'Trip saved successfully.',
    'toast.theme': 'Switched to {theme} mode.',
    'toast.lang': 'Language changed to {lang}.',
    'theme.light': 'light',
    'theme.dark': 'dark',
    'world.map': 'World Map',
    'tap.to.view': 'Tap to view',
  },
  es: {
    'app.title': 'Planificador de Viajes Global',
    'nav.planner': 'Planificador',
    'nav.budget': 'Presupuesto',
    'nav.timezone': 'Husos',
    'nav.packing': 'Equipaje',
    'nav.timeline': 'Cronología',
    'section.planner.title': 'Planifica tu Viaje',
    'section.planner.desc': 'Añade destinos, fechas y notas para tu viaje alrededor del mundo.',
    'planner.add': 'Añadir Destino',
    'planner.city': 'Ciudad',
    'planner.country': 'País',
    'planner.arrival': 'Fecha de Llegada',
    'planner.departure': 'Fecha de Salida',
    'planner.notes': 'Notas (opcional)',
    'planner.empty': 'Aún no hay destinos. ¡Empieza a planificar!',
    'planner.empty.cta': 'Añade tu primer destino arriba.',
    'planner.total.trips': 'Destinos totales',
    'planner.delete': 'Eliminar',
    'planner.edit': 'Editar',
    'planner.save': 'Guardar Viaje',
    'budget.title': 'Estimador de Presupuesto',
    'budget.desc': 'Estima costos diarios por destino en tu moneda preferida.',
    'budget.low': 'Bajo',
    'budget.medium': 'Medio',
    'budget.high': 'Alto',
    'budget.daily': 'día',
    'budget.total': 'Viaje Total',
    'budget.daily.avg': 'Promedio Diario',
    'budget.trip.total': 'Total del Viaje',
    'budget.per.day': 'por día',
    'budget.select.currency': 'Seleccionar Moneda',
    'budget.no.dest': 'Añade destinos para ver presupuestos.',
    'budget.est.daily': 'Costo diario estimado',
    'timezone.title': 'Zonas Horarias',
    'timezone.desc': 'Compara la hora actual entre tus destinos.',
    'timezone.no.dest': 'Añade destinos para ver husos horarios.',
    'timezone.same': 'Misma hora',
    'timezone.ahead': 'adelante',
    'timezone.behind': 'detrás',
    'timezone.local': 'Tu Local',
    'packing.title': 'Lista de Equipaje',
    'packing.desc': 'Artículos esenciales según el clima de tu destino.',
    'packing.climate.tropical': 'Tropical',
    'packing.climate.temperate': 'Templado',
    'packing.climate.cold': 'Frío',
    'packing.climate.arid': 'Árido',
    'packing.items': 'artículos',
    'packing.checked': 'marcados',
    'packing.reset': 'Reiniciar Lista',
    'timeline.title': 'Cronología del Viaje',
    'timeline.desc': 'Tu viaje de un vistazo.',
    'timeline.no.dest': 'Añade destinos para crear tu cronología.',
    'timeline.day': 'Día',
    'common.save': 'Guardar',
    'common.cancel': 'Cancelar',
    'common.delete': 'Eliminar',
    'common.edit': 'Editar',
    'common.loading': 'Cargando...',
    'toast.added': '¡{city} añadido a tu viaje!',
    'toast.deleted': 'Destino eliminado.',
    'toast.saved': 'Viaje guardado exitosamente.',
    'toast.theme': 'Cambiado a modo {theme}.',
    'toast.lang': 'Idioma cambiado a {lang}.',
    'theme.light': 'claro',
    'theme.dark': 'oscuro',
    'world.map': 'Mapa Mundial',
    'tap.to.view': 'Toca para ver',
  },
  fr: {
    'app.title': 'Planificateur de Voyage Global',
    'nav.planner': 'Planificateur',
    'nav.budget': 'Budget',
    'nav.timezone': 'Fuseaux',
    'nav.packing': 'Bagages',
    'nav.timeline': 'Chronologie',
    'section.planner.title': 'Planifiez votre Voyage',
    'section.planner.desc': 'Ajoutez des destinations, dates et notes pour votre voyage autour du monde.',
    'planner.add': 'Ajouter une Destination',
    'planner.city': 'Ville',
    'planner.country': 'Pays',
    'planner.arrival': "Date d'Arrivée",
    'planner.departure': 'Date de Départ',
    'planner.notes': 'Notes (optionnel)',
    'planner.empty': 'Aucune destination. Commencez à planifier !',
    'planner.empty.cta': 'Ajoutez votre première destination ci-dessus.',
    'planner.total.trips': 'Destinations totales',
    'planner.delete': 'Supprimer',
    'planner.edit': 'Modifier',
    'planner.save': 'Enregistrer',
    'budget.title': 'Estimateur de Budget',
    'budget.desc': 'Estimez les coûts quotidiens par destination dans votre devise.',
    'budget.low': 'Faible',
    'budget.medium': 'Moyen',
    'budget.high': 'Élevé',
    'budget.daily': 'jour',
    'budget.total': 'Total du Voyage',
    'budget.daily.avg': 'Moy. Journalière',
    'budget.trip.total': 'Coût Total',
    'budget.per.day': 'par jour',
    'budget.select.currency': 'Choisir une Devise',
    'budget.no.dest': 'Ajoutez des destinations pour voir les budgets.',
    'budget.est.daily': 'Coût journalier estimé',
    'timezone.title': 'Fuseaux Horaires',
    'timezone.desc': 'Comparez les heures actuelles entre vos destinations.',
    'timezone.no.dest': 'Ajoutez des destinations pour voir les fuseaux.',
    'timezone.same': 'Même heure',
    'timezone.ahead': 'avance',
    'timezone.behind': 'retard',
    'timezone.local': 'Votre Heure',
    'packing.title': 'Liste de Bagages',
    'packing.desc': "Articles essentiels selon le climat de votre destination.",
    'packing.climate.tropical': 'Tropical',
    'packing.climate.temperate': 'Tempéré',
    'packing.climate.cold': 'Froid',
    'packing.climate.arid': 'Aride',
    'packing.items': 'articles',
    'packing.checked': 'cochés',
    'packing.reset': 'Réinitialiser',
    'timeline.title': 'Chronologie du Voyage',
    'timeline.desc': 'Votre voyage en un coup d\'œil.',
    'timeline.no.dest': 'Ajoutez des destinations pour créer votre chronologie.',
    'timeline.day': 'Jour',
    'common.save': 'Enregistrer',
    'common.cancel': 'Annuler',
    'common.delete': 'Supprimer',
    'common.edit': 'Modifier',
    'common.loading': 'Chargement...',
    'toast.added': '{city} ajouté à votre voyage !',
    'toast.deleted': 'Destination supprimée.',
    'toast.saved': 'Voyage enregistré.',
    'toast.theme': 'Mode {theme} activé.',
    'toast.lang': 'Langue changée en {lang}.',
    'theme.light': 'clair',
    'theme.dark': 'sombre',
    'world.map': 'Carte du Monde',
    'tap.to.view': 'Appuyez pour voir',
  },
  ar: {
    'app.title': 'مخطط السفر العالمي',
    'nav.planner': 'مخطط الرحلة',
    'nav.budget': 'الميزانية',
    'nav.timezone': 'المناطق الزمنية',
    'nav.packing': 'الحقيبة',
    'nav.timeline': 'الجدول الزمني',
    'section.planner.title': 'خطط رحلتك',
    'section.planner.desc': 'أضف الوجهات والتواريخ والملاحظات لرحلتك حول العالم.',
    'planner.add': 'إضافة وجهة',
    'planner.city': 'المدينة',
    'planner.country': 'البلد',
    'planner.arrival': 'تاريخ الوصول',
    'planner.departure': 'تاريخ المغادرة',
    'planner.notes': 'ملاحظات (اختياري)',
    'planner.empty': 'لا توجد وجهات بعد. ابدأ في التخطيط لرحلتك!',
    'planner.empty.cta': 'أضف وجهتك الأولى أعلاه.',
    'planner.total.trips': 'إجمالي الوجهات',
    'planner.delete': 'حذف',
    'planner.edit': 'تعديل',
    'planner.save': 'حفظ الرحلة',
    'budget.title': 'تقدير الميزانية',
    'budget.desc': 'قدر التكاليف اليومية لكل وجهة بعملتك المفضلة.',
    'budget.low': 'منخفض',
    'budget.medium': 'متوسط',
    'budget.high': 'مرتفع',
    'budget.daily': 'يوم',
    'budget.total': 'إجمالي الرحلة',
    'budget.daily.avg': 'المتوسط اليومي',
    'budget.trip.total': 'إجمالي الرحلة',
    'budget.per.day': 'في اليوم',
    'budget.select.currency': 'اختر العملة',
    'budget.no.dest': 'أضف وجهات لرؤية تقديرات الميزانية.',
    'budget.est.daily': 'التكلفة اليومية المقدرة',
    'timezone.title': 'المناطق الزمنية',
    'timezone.desc': 'قارن الوقت الحالي عبر وجهاتك.',
    'timezone.no.dest': 'أضف وجهات لرؤية مقارنة المناطق الزمنية.',
    'timezone.same': 'نفس الوقت',
    'timezone.ahead': 'متقدم',
    'timezone.behind': 'متأخر',
    'timezone.local': 'توقيتك المحلي',
    'packing.title': 'قائمة الأمتعة',
    'packing.desc': 'الأساسيات حسب مناخ وجهتك.',
    'packing.climate.tropical': 'استوائي',
    'packing.climate.temperate': 'معتدل',
    'packing.climate.cold': 'بارد',
    'packing.climate.arid': 'جاف',
    'packing.items': 'عناصر',
    'packing.checked': 'محدد',
    'packing.reset': 'إعادة القائمة',
    'timeline.title': 'الجدول الزمني للرحلة',
    'timeline.desc': 'رحلتك في لمحة.',
    'timeline.no.dest': 'أضف وجهات لبناء جدولك الزمني.',
    'timeline.day': 'يوم',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.delete': 'حذف',
    'common.edit': 'تعديل',
    'common.loading': 'جار التحميل...',
    'toast.added': '!{city} تمت إضافة',
    'toast.deleted': 'تم حذف الوجهة.',
    'toast.saved': 'تم حفظ الرحلة بنجاح.',
    'toast.theme': 'تم التبديل إلى الوضع {theme}.',
    'toast.lang': 'تم تغيير اللغة إلى {lang}.',
    'theme.light': 'الفاتح',
    'theme.dark': 'الداكن',
    'world.map': 'خريطة العالم',
    'tap.to.view': 'اضغط للعرض',
  },
  ja: {
    'app.title': 'グローバル旅行プランナー',
    'nav.planner': '旅行計画',
    'nav.budget': '予算',
    'nav.timezone': 'タイムゾーン',
    'nav.packing': '荷物',
    'nav.timeline': 'タイムライン',
    'section.planner.title': '旅行を計画する',
    'section.planner.desc': '世界中の目的地、日付、メモを追加して旅を計画しましょう。',
    'planner.add': '目的地を追加',
    'planner.city': '都市',
    'planner.country': '国',
    'planner.arrival': '到着日',
    'planner.departure': '出発日',
    'planner.notes': 'メモ（任意）',
    'planner.empty': 'まだ目的地がありません。旅行の計画を始めましょう！',
    'planner.empty.cta': '上記に最初の目的地を追加してください。',
    'planner.total.trips': '合計目的地数',
    'planner.delete': '削除',
    'planner.edit': '編集',
    'planner.save': '保存',
    'budget.title': '予算見積もり',
    'budget.desc': '希望の通貨で目的地ごとの1日あたりの費用を見積もります。',
    'budget.low': '低',
    'budget.medium': '中',
    'budget.high': '高',
    'budget.daily': '日',
    'budget.total': '旅行合計',
    'budget.daily.avg': '1日平均',
    'budget.trip.total': '旅行総額',
    'budget.per.day': '/日',
    'budget.select.currency': '通貨を選択',
    'budget.no.dest': '予算を見るには目的地を追加してください。',
    'budget.est.daily': '推定1日あたりの費用',
    'timezone.title': 'タイムゾーン',
    'timezone.desc': '目的地間の現在時刻を比較します。',
    'timezone.no.dest': 'タイムゾーンを表示するには目的地を追加してください。',
    'timezone.same': '同じ時間',
    'timezone.ahead': '進んでいる',
    'timezone.behind': '遅れている',
    'timezone.local': 'あなたの現地時間',
    'packing.title': '荷物チェックリスト',
    'packing.desc': '目的地の気候に基づく必需品リスト。',
    'packing.climate.tropical': '熱帯',
    'packing.climate.temperate': '温帯',
    'packing.climate.cold': '寒冷',
    'packing.climate.arid': '乾燥',
    'packing.items': 'アイテム',
    'packing.checked': 'チェック済み',
    'packing.reset': 'リセット',
    'timeline.title': '旅行タイムライン',
    'timeline.desc': '旅の概要を一目で。',
    'timeline.no.dest': 'タイムラインを作成するには目的地を追加してください。',
    'timeline.day': '日目',
    'common.save': '保存',
    'common.cancel': 'キャンセル',
    'common.delete': '削除',
    'common.edit': '編集',
    'common.loading': '読み込み中...',
    'toast.added': '{city}を旅行に追加しました！',
    'toast.deleted': '目的地を削除しました。',
    'toast.saved': '旅行を保存しました。',
    'toast.theme': '{theme}モードに切り替えました。',
    'toast.lang': '言語を{lang}に変更しました。',
    'theme.light': 'ライト',
    'theme.dark': 'ダーク',
    'world.map': '世界地図',
    'tap.to.view': 'タップして表示',
  },
  zh: {
    'app.title': '全球旅行规划师',
    'nav.planner': '行程规划',
    'nav.budget': '预算',
    'nav.timezone': '时区',
    'nav.packing': '行李',
    'nav.timeline': '时间线',
    'section.planner.title': '规划你的旅程',
    'section.planner.desc': '为你的环球之旅添加目的地、日期和备注。',
    'planner.add': '添加目的地',
    'planner.city': '城市',
    'planner.country': '国家',
    'planner.arrival': '到达日期',
    'planner.departure': '出发日期',
    'planner.notes': '备注（可选）',
    'planner.empty': '还没有目的地，开始规划你的旅程吧！',
    'planner.empty.cta': '在上面添加你的第一个目的地。',
    'planner.total.trips': '总目的地数',
    'planner.delete': '删除',
    'planner.edit': '编辑',
    'planner.save': '保存旅程',
    'budget.title': '预算估算',
    'budget.desc': '以你偏好的货币估算每个目的地的每日费用。',
    'budget.low': '低',
    'budget.medium': '中',
    'budget.high': '高',
    'budget.daily': '天',
    'budget.total': '旅行总计',
    'budget.daily.avg': '日均',
    'budget.trip.total': '旅行总费用',
    'budget.per.day': '/天',
    'budget.select.currency': '选择货币',
    'budget.no.dest': '添加目的地以查看预算估算。',
    'budget.est.daily': '预估每日费用',
    'timezone.title': '时区',
    'timezone.desc': '比较各目的地的当前时间。',
    'timezone.no.dest': '添加目的地以查看时区对比。',
    'timezone.same': '相同时间',
    'timezone.ahead': '快',
    'timezone.behind': '慢',
    'timezone.local': '你的当地时间',
    'packing.title': '行李清单',
    'packing.desc': '根据目的地气候推荐必备物品。',
    'packing.climate.tropical': '热带',
    'packing.climate.temperate': '温带',
    'packing.climate.cold': '寒冷',
    'packing.climate.arid': '干燥',
    'packing.items': '件',
    'packing.checked': '已选',
    'packing.reset': '重置清单',
    'timeline.title': '旅程时间线',
    'timeline.desc': '一览你的旅程。',
    'timeline.no.dest': '添加目的地以构建你的时间线。',
    'timeline.day': '第',
    'common.save': '保存',
    'common.cancel': '取消',
    'common.delete': '删除',
    'common.edit': '编辑',
    'common.loading': '加载中...',
    'toast.added': '{city}已添加到你的旅程！',
    'toast.deleted': '目的地已删除。',
    'toast.saved': '旅程保存成功。',
    'toast.theme': '已切换到{theme}模式。',
    'toast.lang': '语言已更改为{lang}。',
    'theme.light': '浅色',
    'theme.dark': '深色',
    'world.map': '世界地图',
    'tap.to.view': '点击查看',
  },
  id: {
    'app.title': 'Perencana Perjalanan Global',
    'nav.planner': 'Perencana',
    'nav.budget': 'Anggaran',
    'nav.timezone': 'Zona Waktu',
    'nav.packing': 'Packing',
    'nav.timeline': 'Linimasa',
    'section.planner.title': 'Rencanakan Perjalanan Anda',
    'section.planner.desc': 'Tambahkan destinasi, tanggal, dan catatan untuk perjalanan Anda keliling dunia.',
    'planner.add': 'Tambah Destinasi',
    'planner.city': 'Kota',
    'planner.country': 'Negara',
    'planner.arrival': 'Tanggal Kedatangan',
    'planner.departure': 'Tanggal Keberangkatan',
    'planner.notes': 'Catatan (opsional)',
    'planner.empty': 'Belum ada destinasi. Mulai rencanakan perjalanan Anda!',
    'planner.empty.cta': 'Tambahkan destinasi pertama Anda di atas.',
    'planner.total.trips': 'Total destinasi',
    'planner.delete': 'Hapus',
    'planner.edit': 'Edit',
    'planner.save': 'Simpan Perjalanan',
    'budget.title': 'Estimator Anggaran',
    'budget.desc': 'Estimasi biaya harian per destinasi dalam mata uang pilihan Anda.',
    'budget.low': 'Rendah',
    'budget.medium': 'Sedang',
    'budget.high': 'Tinggi',
    'budget.daily': 'hari',
    'budget.total': 'Total Perjalanan',
    'budget.daily.avg': 'Rata-rata Harian',
    'budget.trip.total': 'Total Biaya',
    'budget.per.day': 'per hari',
    'budget.select.currency': 'Pilih Mata Uang',
    'budget.no.dest': 'Tambahkan destinasi untuk melihat estimasi anggaran.',
    'budget.est.daily': 'Perkiraan biaya harian',
    'timezone.title': 'Zona Waktu',
    'timezone.desc': 'Bandingkan waktu saat ini di seluruh destinasi Anda.',
    'timezone.no.dest': 'Tambahkan destinasi untuk melihat perbandingan zona waktu.',
    'timezone.same': 'Waktu sama',
    'timezone.ahead': 'lebih cepat',
    'timezone.behind': 'lebih lambat',
    'timezone.local': 'Waktu Lokal',
    'packing.title': 'Daftar Packing',
    'packing.desc': 'Barang penting berdasarkan iklim destinasi Anda.',
    'packing.climate.tropical': 'Tropis',
    'packing.climate.temperate': 'Sedang',
    'packing.climate.cold': 'Dingin',
    'packing.climate.arid': 'Kering',
    'packing.items': 'item',
    'packing.checked': 'tercentang',
    'packing.reset': 'Reset Daftar',
    'timeline.title': 'Linimasa Perjalanan',
    'timeline.desc': 'Perjalanan Anda sekilas.',
    'timeline.no.dest': 'Tambahkan destinasi untuk membuat linimasa.',
    'timeline.day': 'Hari',
    'common.save': 'Simpan',
    'common.cancel': 'Batal',
    'common.delete': 'Hapus',
    'common.edit': 'Edit',
    'common.loading': 'Memuat...',
    'toast.added': '{city} ditambahkan ke perjalanan!',
    'toast.deleted': 'Destinasi dihapus.',
    'toast.saved': 'Perjalanan berhasil disimpan.',
    'toast.theme': 'Beralih ke mode {theme}.',
    'toast.lang': 'Bahasa diubah ke {lang}.',
    'theme.light': 'terang',
    'theme.dark': 'gelap',
    'world.map': 'Peta Dunia',
    'tap.to.view': 'Ketuk untuk lihat',
  },
  de: {
    'app.title': 'Globaler Reiseplaner',
    'nav.planner': 'Reiseplaner',
    'nav.budget': 'Budget',
    'nav.timezone': 'Zeitzonen',
    'nav.packing': 'Packliste',
    'nav.timeline': 'Zeitstrahl',
    'section.planner.title': 'Reise Planen',
    'section.planner.desc': 'Füge Ziele, Daten und Notizen für deine Weltreise hinzu.',
    'planner.add': 'Ziel Hinzufügen',
    'planner.city': 'Stadt',
    'planner.country': 'Land',
    'planner.arrival': 'Ankunftsdatum',
    'planner.departure': 'Abreisedatum',
    'planner.notes': 'Notizen (optional)',
    'planner.empty': 'Noch keine Ziele. Beginne mit der Planung!',
    'planner.empty.cta': 'Füge dein erstes Ziel oben hinzu.',
    'planner.total.trips': 'Gesamtziele',
    'planner.delete': 'Löschen',
    'planner.edit': 'Bearbeiten',
    'planner.save': 'Reise Speichern',
    'budget.title': 'Budget-Schätzer',
    'budget.desc': 'Schätze die täglichen Kosten pro Ziel in deiner Währung.',
    'budget.low': 'Niedrig',
    'budget.medium': 'Mittel',
    'budget.high': 'Hoch',
    'budget.daily': 'Tag',
    'budget.total': 'Gesamtreise',
    'budget.daily.avg': 'Tagesdurchschnitt',
    'budget.trip.total': 'Reisekosten Gesamt',
    'budget.per.day': 'pro Tag',
    'budget.select.currency': 'Währung Wählen',
    'budget.no.dest': 'Füge Ziele hinzu, um Budgets zu sehen.',
    'budget.est.daily': 'Geschätzte Tageskosten',
    'timezone.title': 'Zeitzonen',
    'timezone.desc': 'Vergleiche die aktuellen Zeiten deiner Ziele.',
    'timezone.no.dest': 'Füge Ziele hinzu, um Zeitzonen zu vergleichen.',
    'timezone.same': 'Gleiche Zeit',
    'timezone.ahead': 'voraus',
    'timezone.behind': 'zurück',
    'timezone.local': 'Deine Ortszeit',
    'packing.title': 'Packliste',
    'packing.desc': 'Wichtige Gegenstände basierend auf dem Klima deines Ziels.',
    'packing.climate.tropical': 'Tropisch',
    'packing.climate.temperate': 'Gemäßigt',
    'packing.climate.cold': 'Kalt',
    'packing.climate.arid': 'Trocken',
    'packing.items': 'Gegenstände',
    'packing.checked': 'erledigt',
    'packing.reset': 'Zurücksetzen',
    'timeline.title': 'Reise-Zeitstrahl',
    'timeline.desc': 'Deine Reise auf einen Blick.',
    'timeline.no.dest': 'Füge Ziele hinzu, um deinen Zeitstrahl zu erstellen.',
    'timeline.day': 'Tag',
    'common.save': 'Speichern',
    'common.cancel': 'Abbrechen',
    'common.delete': 'Löschen',
    'common.edit': 'Bearbeiten',
    'common.loading': 'Laden...',
    'toast.added': '{city} zu deiner Reise hinzugefügt!',
    'toast.deleted': 'Ziel entfernt.',
    'toast.saved': 'Reise gespeichert.',
    'toast.theme': 'Zu {theme}-Modus gewechselt.',
    'toast.lang': 'Sprache geändert zu {lang}.',
    'theme.light': 'hell',
    'theme.dark': 'dunkel',
    'world.map': 'Weltkarte',
    'tap.to.view': 'Tippen zum Anzeigen',
  },
};

// ======================== DATA ========================

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸', rate: 1 },
  { code: 'EUR', symbol: '€', name: 'Euro', flag: '🇪🇺', rate: 0.92 },
  { code: 'GBP', symbol: '£', name: 'British Pound', flag: '🇬🇧', rate: 0.79 },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', flag: '🇯🇵', rate: 149.5 },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', flag: '🇨🇳', rate: 7.24 },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', flag: '🇦🇺', rate: 1.54 },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', flag: '🇨🇦', rate: 1.36 },
  { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc', flag: '🇨🇭', rate: 0.88 },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', flag: '🇮🇳', rate: 83.1 },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real', flag: '🇧🇷', rate: 4.97 },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won', flag: '🇰🇷', rate: 1320 },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', flag: '🇸🇬', rate: 1.34 },
  { code: 'MXN', symbol: 'Mex$', name: 'Mexican Peso', flag: '🇲🇽', rate: 17.15 },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira', flag: '🇹🇷', rate: 30.5 },
  { code: 'NOK', symbol: 'kr', name: 'Norwegian Krone', flag: '🇳🇴', rate: 10.5 },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar', flag: '🇳🇿', rate: 1.63 },
  { code: 'THB', symbol: '฿', name: 'Thai Baht', flag: '🇹🇭', rate: 35.2 },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', flag: '🇦🇪', rate: 3.67 },
  { code: 'SAR', symbol: '﷼', name: 'Saudi Riyal', flag: '🇸🇦', rate: 3.75 },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', flag: '🇿🇦', rate: 18.72 },
];

const DAILY_COSTS = {
  low: { tropical: 40, temperate: 50, cold: 60, arid: 35 },
  medium: { tropical: 80, temperate: 100, cold: 120, arid: 75 },
  high: { tropical: 150, temperate: 180, cold: 220, arid: 130 },
};

// Default climate per destination (user picks)
const CLIMATES = ['tropical', 'temperate', 'cold', 'arid'];

const PACKING_ITEMS = {
  tropical: [
    { id: 'tr1', en: 'Lightweight clothing' },
    { id: 'tr2', en: 'Swimwear' },
    { id: 'tr3', en: 'Sunscreen SPF 50+' },
    { id: 'tr4', en: 'Insect repellent' },
    { id: 'tr5', en: 'Sun hat' },
    { id: 'tr6', en: 'Sunglasses' },
    { id: 'tr7', en: 'Reusable water bottle' },
    { id: 'tr8', en: 'Umbrella / rain jacket' },
    { id: 'tr9', en: 'Breathable footwear' },
    { id: 'tr10', en: 'First aid kit' },
    { id: 'tr11', en: 'Travel adapter' },
    { id: 'tr12', en: 'Quick-dry towel' },
  ],
  temperate: [
    { id: 'te1', en: 'Layered clothing' },
    { id: 'te2', en: 'Comfortable walking shoes' },
    { id: 'te3', en: 'Light jacket' },
    { id: 'te4', en: 'Umbrella' },
    { id: 'te5', en: 'Reusable water bottle' },
    { id: 'te6', en: 'Travel adapter' },
    { id: 'te7', en: 'First aid kit' },
    { id: 'te8', en: 'Daypack' },
    { id: 'te9', en: 'Camera' },
    { id: 'te10', en: 'Scarf / light wrap' },
  ],
  cold: [
    { id: 'co1', en: 'Winter coat / parka' },
    { id: 'co2', en: 'Thermal base layers' },
    { id: 'co3', en: 'Wool hat and gloves' },
    { id: 'co4', en: 'Scarf' },
    { id: 'co5', en: 'Insulated boots' },
    { id: 'co6', en: 'Heavy sweater / fleece' },
    { id: 'co7', en: 'Hand warmers' },
    { id: 'co8', en: 'Moisturizer & lip balm' },
    { id: 'co9', en: 'Travel adapter' },
    { id: 'co10', en: 'Thermal socks' },
    { id: 'co11', en: 'First aid kit' },
    { id: 'co12', en: 'Reusable thermos' },
  ],
  arid: [
    { id: 'ar1', en: 'Light, loose clothing' },
    { id: 'ar2', en: 'Sunscreen SPF 50+' },
    { id: 'ar3', en: 'Sunglasses' },
    { id: 'ar4', en: 'Sun hat / keffiyeh' },
    { id: 'ar5', en: 'Reusable water bottle (large)' },
    { id: 'ar6', en: 'Moisturizer & lip balm' },
    { id: 'ar7', en: 'Scarf / dust mask' },
    { id: 'ar8', en: 'Comfortable closed shoes' },
    { id: 'ar9', en: 'First aid kit' },
    { id: 'ar10', en: 'Travel adapter' },
    { id: 'ar11', en: 'Electrolyte packets' },
    { id: 'ar12', en: 'Portable fan' },
  ],
};

const TIMEZONES = {
  'New York': -5, 'London': 0, 'Paris': 1, 'Tokyo': 9, 'Sydney': 11,
  'Dubai': 4, 'Singapore': 8, 'Hong Kong': 8, 'Bangkok': 7, 'Mumbai': 5.5,
  'Los Angeles': -8, 'Chicago': -6, 'Toronto': -5, 'Berlin': 1, 'Rome': 1,
  'Madrid': 1, 'Amsterdam': 1, 'Istanbul': 3, 'Moscow': 3,
  'Delhi': 5.5, 'Jakarta': 7, 'Seoul': 9, 'Beijing': 8, 'Shanghai': 8,
  'São Paulo': -3, 'Mexico City': -6, 'Cairo': 2, 'Cape Town': 2, 'Nairobi': 3,
  'Casablanca': 1, 'Lagos': 1, 'Reykjavik': 0, 'Auckland': 13, 'Honolulu': -10, 'Nouméa': 11,
  'Anchorage': -9, 'Denver': -7, 'Vancouver': -8, 'Oslo': 1, 'Stockholm': 1,
  'Helsinki': 2, 'Athens': 2, 'Lisbon': 0, 'Dublin': 0, 'Zurich': 1,
  'Vienna': 1, 'Prague': 1, 'Warsaw': 1, 'Budapest': 1, 'Kiev': 2,
  'Tel Aviv': 2, 'Amman': 3, 'Doha': 3, 'Manama': 3, 'Kuwait City': 3,
  'Riyadh': 3, 'Abu Dhabi': 4, 'Muscat': 4, 'Karachi': 5, 'Dhaka': 6,
  'Kuala Lumpur': 8, 'Manila': 8, 'Taipei': 8, 'Ho Chi Minh': 7, 'Hanoi': 7,
  'Yangon': 6.5, 'Phnom Penh': 7, 'Vientiane': 7, 'Ulaanbaatar': 8,
  'Tashkent': 5, 'Almaty': 6, 'Colombo': 5.5, 'Kathmandu': 5.75,
  'Thimphu': 6, 'Male': 5, 'Port Louis': 4, 'Antananarivo': 3,
  'Marrakech': 1, 'Dakar': 0, 'Accra': 0,
  'Buenos Aires': -3, 'Santiago': -4, 'Lima': -5, 'Bogotá': -5,
  'Quito': -5, 'Rio de Janeiro': -3, 'Brasília': -3,
};

// World map position map [x%, y%] for known cities
const CITY_POSITIONS = {
  'New York': [75, 38], 'London': [52, 28], 'Paris': [52, 27],
  'Tokyo': [86, 32], 'Sydney': [86, 68], 'Dubai': [63, 40],
  'Singapore': [83, 48], 'Hong Kong': [83, 37], 'Bangkok': [79, 43],
  'Mumbai': [68, 44], 'Los Angeles': [20, 32], 'Chicago': [23, 36],
  'Toronto': [22, 34], 'Berlin': [54, 27], 'Rome': [54, 31],
  'Madrid': [47, 29], 'Amsterdam': [52, 26], 'Istanbul': [60, 30],
  'Moscow': [63, 22], 'Delhi': [70, 40], 'Jakarta': [81, 56],
  'Seoul': [85, 30], 'Beijing': [83, 30], 'Shanghai': [84, 36],
  'São Paulo': [63, 71], 'Mexico City': [30, 43], 'Cairo': [57, 36],
  'Cape Town': [55, 72], 'Nairobi': [62, 52], 'Casablanca': [43, 32],
  'Lagos': [53, 48], 'Reykjavik': [44, 16], 'Auckland': [88, 72],
  'Honolulu': [10, 42], 'Anchorage': [8, 18], 'Denver': [17, 35],
  'Vancouver': [14, 30], 'Oslo': [54, 23], 'Stockholm': [56, 23],
  'Helsinki': [58, 21], 'Athens': [57, 32], 'Lisbon': [43, 30],
  'Dublin': [45, 25], 'Zurich': [52, 28], 'Vienna': [55, 28],
  'Prague': [54, 26], 'Warsaw': [57, 26], 'Budapest': [56, 28],
  'Kiev': [59, 26], 'Tel Aviv': [58, 34], 'Amman': [59, 35],
  'Doha': [63, 40], 'Kuwait City': [62, 37], 'Riyadh': [62, 39],
  'Abu Dhabi': [63, 39], 'Muscat': [65, 39], 'Karachi': [70, 41],
  'Dhaka': [77, 40], 'Kuala Lumpur': [81, 48], 'Manila': [87, 44],
  'Taipei': [86, 40], 'Ho Chi Minh': [83, 46], 'Hanoi': [81, 41],
  'Ulaanbaatar': [80, 26], 'Tashkent': [68, 31], 'Almaty': [70, 29],
  'Colombo': [73, 48], 'Kathmandu': [73, 38], 'Marrakech': [41, 33],
  'Dakar': [38, 44], 'Accra': [46, 47], 'Buenos Aires': [68, 77],
  'Santiago': [65, 74], 'Lima': [66, 60], 'Bogotá': [58, 51],
  'Rio de Janeiro': [62, 70], 'Brasília': [63, 66],
};

// ======================== STATE ========================

const STORAGE_KEY = 'global-travel-planner';

function defaultState() {
  return {
    destinations: [],
    currency: 'USD',
    climate: 'temperate',
    packed: {},
    theme: 'light',
    lang: 'en',
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      // Merge with defaults to handle new keys
      return { ...defaultState(), ...saved };
    }
  } catch (_) { /* ignore */ }
  return defaultState();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) { /* ignore */ }
}

let state = loadState();

// ======================== DOM REFS ========================

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const mainContent = $('#main-content');
const langSelect = $('#lang-selector');
const themeToggle = $('#theme-toggle');
const toastContainer = $('#toast-container');

// ======================== I18N HELPERS ========================

let currentLang = state.lang || 'en';

function t(key, vars = {}) {
  const lookup = I18N[currentLang]?.[key] ?? I18N.en[key] ?? key;
  return lookup.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
}

function applyLang(lang) {
  currentLang = lang;
  state.lang = lang;
  const locale = LOCALES[lang] || LOCALES.en;

  // Set HTML attributes
  document.documentElement.lang = lang;
  document.documentElement.dir = locale.dir;

  // Re-render all i18n elements
  $$('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  // Re-render the whole app
  renderAll();
  saveState();
}

// ======================== THEME ========================

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const icon = themeToggle?.querySelector('.theme-icon');
  if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  saveState();
}

function toggleTheme() {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  toast(t('toast.theme', { theme: t(`theme.${next}`) }));
}

// ======================== RENDER ENGINE ========================

function renderAll() {
  renderSections();
  renderNavigation();
}

function renderNavigation() {
  // Update active tab
  const activeTab = $('.nav-tab.active');
  if (activeTab) {
    const tabId = activeTab.dataset.tab;
    renderSection(tabId);
  }
}

function renderSections() {
  // Build all sections
  mainContent.innerHTML = `
    ${renderPlannerSection()}
    ${renderBudgetSection()}
    ${renderTimezoneSection()}
    ${renderPackingSection()}
    ${renderTimelineSection()}
  `;

  // Attach event listeners
  attachPlannerEvents();
  attachBudgetEvents();
  attachPackingEvents();
  attachTimelineEvents();

  // Show active section
  const activeTab = $('.nav-tab.active');
  if (activeTab) {
    showSection(activeTab.dataset.tab);
  }
}

function showSection(id) {
  // Update tabs
  $$('.nav-tab').forEach(tab => {
    const isActive = tab.dataset.tab === id;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive);
  });

  // Update sections
  $$('.section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `section-${id}`);
    sec.style.display = sec.id === `section-${id}` ? 'block' : 'none';
  });
}

// ======================== PLANNER ========================

function renderPlannerSection() {
  const dests = state.destinations;
  const pinColors = ['ocean', 'sunset', 'gold', 'teal', 'violet', 'rose'];

  return `
    <section id="section-planner" class="section active">
      <div class="section-header">
        <h2 class="section-title" data-i18n="section.planner.title">${t('section.planner.title')}</h2>
        <p class="section-desc" data-i18n="section.planner.desc">${t('section.planner.desc')}</p>
      </div>

      <!-- World Map -->
      <div class="map-container" id="world-map" data-placeholder="${t('world.map')}">
        <div class="map-grid">
          <div class="map-grid-line"></div>
          <div class="map-grid-line"></div>
          <div class="map-grid-line"></div>
          <div class="map-grid-line"></div>
          <div class="map-meridian"></div>
          <div class="map-meridian"></div>
          <div class="map-meridian"></div>
        </div>
        <canvas id="map-canvas" class="map-canvas" aria-label="${t('world.map')}"></canvas>
      </div>

      <!-- Add Destination Form -->
      <div class="card card-accent">
        <div class="card-header">
          <h3 class="card-title" data-i18n="planner.add">${t('planner.add')}</h3>
        </div>
        <form id="dest-form" class="dest-form" autocomplete="off">
          <div class="form-group">
            <label class="form-label" for="dest-city" data-i18n="planner.city">${t('planner.city')}</label>
            <input type="text" id="dest-city" class="form-input" list="city-suggestions" required placeholder="e.g. Tokyo">
            <datalist id="city-suggestions">
              ${Object.keys(CITY_POSITIONS).slice(0, 30).map(c => `<option value="${c}">`).join('')}
            </datalist>
          </div>
          <div class="form-group">
            <label class="form-label" for="dest-country" data-i18n="planner.country">${t('planner.country')}</label>
            <input type="text" id="dest-country" class="form-input" placeholder="e.g. Japan">
          </div>
          <div class="form-group">
            <label class="form-label" for="dest-arrival" data-i18n="planner.arrival">${t('planner.arrival')}</label>
            <input type="date" id="dest-arrival" class="form-input" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="dest-departure" data-i18n="planner.departure">${t('planner.departure')}</label>
            <input type="date" id="dest-departure" class="form-input" required>
          </div>
          <div class="form-group full-width">
            <label class="form-label" for="dest-notes" data-i18n="planner.notes">${t('planner.notes')}</label>
            <textarea id="dest-notes" class="form-textarea" rows="2"></textarea>
          </div>
          <div class="form-group full-width">
            <button type="submit" class="btn btn-primary" data-i18n="planner.add">${t('planner.add')}</button>
          </div>
        </form>
      </div>

      <!-- Destinations List -->
      <div id="dest-list" class="dest-list"></div>
    </section>
  `;
}

function attachPlannerEvents() {
  // Form submit
  const form = $('#dest-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      addDestination();
    });
  }

  // Render destination list
  renderDestList();

  // Draw map
  drawMap();
}

function renderDestList() {
  const list = $('#dest-list');
  if (!list) return;

  if (state.destinations.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">✈️</span>
        <h3 class="empty-title" data-i18n="planner.empty">${t('planner.empty')}</h3>
        <p class="empty-desc" data-i18n="planner.empty.cta">${t('planner.empty.cta')}</p>
      </div>
    `;
    return;
  }

  list.innerHTML = state.destinations.map((dest, i) => `
    <div class="dest-item slide-up" style="animation-delay: ${i * 0.05}s">
      <span class="dest-icon">📌</span>
      <div class="dest-info">
        <div class="dest-name">${escHtml(dest.city)}${dest.country ? `, ${escHtml(dest.country)}` : ''}</div>
        <div class="dest-details">
          ${dest.arrival} — ${dest.departure}
          ${dest.notes ? `<br>${escHtml(dest.notes)}` : ''}
        </div>
      </div>
      <div class="dest-actions">
        <button class="btn btn-sm btn-secondary" data-edit="${i}" data-i18n="planner.edit">${t('planner.edit')}</button>
        <button class="btn btn-sm btn-danger" data-delete="${i}" data-i18n="planner.delete">${t('planner.delete')}</button>
      </div>
    </div>
  `).join('');

  // Attach delete/edit events
  list.querySelectorAll('[data-delete]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.delete);
      deleteDestination(idx);
    });
  });

  list.querySelectorAll('[data-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.edit);
      editDestination(idx);
    });
  });
}

function addDestination() {
  const city = $('#dest-city').value.trim();
  const country = $('#dest-country').value.trim();
  const arrival = $('#dest-arrival').value;
  const departure = $('#dest-departure').value;
  const notes = $('#dest-notes').value.trim();

  if (!city || !arrival || !departure) {
    toast('Please fill in city, arrival and departure dates.', '⚠️');
    return;
  }

  if (new Date(departure) < new Date(arrival)) {
    toast('Departure date must be after arrival date.', '⚠️');
    return;
  }

  state.destinations.push({
    city: city.charAt(0).toUpperCase() + city.slice(1),
    country,
    arrival,
    departure,
    notes,
    budget: 'medium', // default budget level
    climate: 'temperate', // default climate
    id: Date.now() + Math.random().toString(36).slice(2, 6),
  });

  // Reset form
  $('#dest-form').reset();
  $('#dest-city').value = '';

  renderAll();
  saveState();
  toast(t('toast.added', { city: state.destinations[state.destinations.length - 1].city }));
}

function deleteDestination(idx) {
  const city = state.destinations[idx]?.city;
  state.destinations.splice(idx, 1);
  renderAll();
  saveState();
  toast(t('toast.deleted'));
}

function editDestination(idx) {
  const dest = state.destinations[idx];
  if (!dest) return;

  // Fill the form with existing data
  const cityField = $('#dest-city');
  const countryField = $('#dest-country');
  const arrivalField = $('#dest-arrival');
  const departureField = $('#dest-departure');
  const notesField = $('#dest-notes');

  cityField.value = dest.city;
  countryField.value = dest.country || '';
  arrivalField.value = dest.arrival;
  departureField.value = dest.departure;
  notesField.value = dest.notes || '';

  // Change submit button text temporarily
  const submitBtn = $('#dest-form').querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = t('common.save');

  // Remove old destination after update
  const origSubmit = $('#dest-form').onsubmit;
  $('#dest-form').onsubmit = null;

  const handler = (e) => {
    e.preventDefault();
    const city = cityField.value.trim();
    const country = countryField.value.trim();
    const arrival = arrivalField.value;
    const departure = departureField.value;
    const notes = notesField.value.trim();

    if (!city || !arrival || !departure) {
      toast('Please fill in required fields.', '⚠️');
      return;
    }

    state.destinations[idx] = {
      ...dest,
      city: city.charAt(0).toUpperCase() + city.slice(1),
      country,
      arrival,
      departure,
      notes,
    };

    $('#dest-form').reset();
    submitBtn.textContent = originalText;
    $('#dest-form').removeEventListener('submit', handler);
    renderAll();
    saveState();
    toast(t('toast.saved'));
  };

  $('#dest-form').addEventListener('submit', handler);
}

// ======================== MAP ========================

function getCityPosition(city) {
  // Exact match
  if (CITY_POSITIONS[city]) return CITY_POSITIONS[city];

  // Fuzzy match: try case-insensitive
  const lower = city.toLowerCase();
  const match = Object.entries(CITY_POSITIONS).find(([k]) => k.toLowerCase() === lower);
  if (match) return match[1];

  // Try partial match
  const partial = Object.entries(CITY_POSITIONS).find(([k]) => k.toLowerCase().includes(lower) || lower.includes(k.toLowerCase()));
  if (partial) return partial[1];

  // Random position that's not too clustered
  return [15 + Math.random() * 70, 15 + Math.random() * 55];
}

function getColor(idx) {
  const colors = ['pin-color-0', 'pin-color-1', 'pin-color-2', 'pin-color-3', 'pin-color-4', 'pin-color-5'];
  return colors[idx % colors.length];
}

function drawMap() {
  const canvas = $('#map-canvas');
  if (!canvas) return;

  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const w = rect.width;
  const h = Math.max(300, w * 0.45);

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Background gradient (ocean)
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(74, 155, 212, 0.1)');
  grad.addColorStop(0.5, 'rgba(249, 115, 22, 0.05)');
  grad.addColorStop(1, 'rgba(249, 115, 22, 0.15)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Draw abstract continents (simplified ellipses)
  const continents = [
    // North America
    { x: 0.22, y: 0.32, rx: 0.12, ry: 0.15 },
    // Europe
    { x: 0.52, y: 0.26, rx: 0.08, ry: 0.07 },
    // Africa
    { x: 0.53, y: 0.50, rx: 0.08, ry: 0.16 },
    // Asia
    { x: 0.72, y: 0.32, rx: 0.16, ry: 0.13 },
    // South America
    { x: 0.60, y: 0.65, rx: 0.05, ry: 0.12 },
    // Australia
    { x: 0.86, y: 0.68, rx: 0.05, ry: 0.04 },
  ];

  continents.forEach(c => {
    ctx.beginPath();
    ctx.ellipse(c.x * w, c.y * h, c.rx * w, c.ry * h, 0, 0, Math.PI * 2);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.fillStyle = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(74,155,212,0.08)';
    ctx.fill();
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(74,155,212,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // Draw pins on canvas
  state.destinations.forEach((dest, i) => {
    const [xp, yp] = getCityPosition(dest.city);
    const x = (xp / 100) * w;
    const y = (yp / 100) * h;

    // Pin shadow
    ctx.beginPath();
    ctx.ellipse(x, y + 14, 6, 3, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fill();

    // Pin body
    const pinColors = [
      '#4a9bd4', '#f97316', '#f59e0b', '#14b8a6', '#8b5cf6', '#ef4444'
    ];
    const color = pinColors[i % pinColors.length];

    ctx.beginPath();
    ctx.arc(x, y - 8, 8, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Pin inner dot
    ctx.beginPath();
    ctx.arc(x, y - 8, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fill();

    // Label
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? '#e2e8f0' : '#0f172a';
    ctx.fillText(dest.city, x, y + 30);
  });
}

// ======================== BUDGET ========================

function renderBudgetSection() {
  const dests = state.destinations;
  const currency = CURRENCIES.find(c => c.code === state.currency) || CURRENCIES[0];

  // Calculate costs
  let totalLow = 0, totalMed = 0, totalHigh = 0;
  let totalDays = 0;

  dests.forEach(dest => {
    const days = getDays(dest.arrival, dest.departure);
    totalDays += days;
    const climate = dest.climate || 'temperate';
    totalLow += (DAILY_COSTS.low[climate] || 50) * days;
    totalMed += (DAILY_COSTS.medium[climate] || 100) * days;
    totalHigh += (DAILY_COSTS.high[climate] || 180) * days;
  });

  const fmt = (val) => formatCurrency(val, currency);

  return `
    <section id="section-budget" class="section">
      <div class="section-header">
        <h2 class="section-title" data-i18n="budget.title">${t('budget.title')}</h2>
        <p class="section-desc" data-i18n="budget.desc">${t('budget.desc')}</p>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title" data-i18n="budget.select.currency">${t('budget.select.currency')}</h3>
        </div>
        <div class="form-group">
          <select id="currency-select" class="form-select">
            ${CURRENCIES.map(c => `
              <option value="${c.code}" ${c.code === state.currency ? 'selected' : ''}>
                ${c.flag} ${c.code} — ${c.name} (${c.symbol})
              </option>
            `).join('')}
          </select>
        </div>
      </div>

      ${dests.length === 0 ? `
        <div class="empty-state">
          <span class="empty-icon">💰</span>
          <p class="empty-desc" data-i18n="budget.no.dest">${t('budget.no.dest')}</p>
        </div>
      ` : `
        <div class="budget-summary">
          <div class="budget-stat low">
            <div class="budget-stat-value">${fmt(totalLow)}</div>
            <div class="budget-stat-label" data-i18n="budget.low">${t('budget.low')}</div>
          </div>
          <div class="budget-stat medium">
            <div class="budget-stat-value">${fmt(totalMed)}</div>
            <div class="budget-stat-label" data-i18n="budget.medium">${t('budget.medium')}</div>
          </div>
          <div class="budget-stat high">
            <div class="budget-stat-value">${fmt(totalHigh)}</div>
            <div class="budget-stat-label" data-i18n="budget.high">${t('budget.high')}</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${t('budget.total')}</h3>
            <span class="card-subtitle">${totalDays} ${t('budget.daily')}${totalDays > 1 ? 's' : ''}</span>
          </div>
          ${dests.map((dest, i) => {
            const days = getDays(dest.arrival, dest.departure);
            const climate = dest.climate || 'temperate';
            const low = (DAILY_COSTS.low[climate] || 50) * days;
            const med = (DAILY_COSTS.medium[climate] || 100) * days;
            const high = (DAILY_COSTS.high[climate] || 180) * days;
            const level = dest.budget || 'medium';

            return `
              <div class="currency-row">
                <div class="currency-info">
                  <span class="currency-flag">📍</span>
                  <div>
                    <div class="currency-name">${escHtml(dest.city)}</div>
                    <div class="currency-rate">${days} ${t('budget.daily')}${days > 1 ? 's' : ''} · ${t('budget.est.daily')}: ${fmt(DAILY_COSTS[level][climate] || 100)}/${t('budget.daily')}</div>
                  </div>
                </div>
                <div class="budget-level-group">
                  ${['low', 'medium', 'high'].map(l => `
                    <button class="budget-level-btn ${l === level ? 'active' : ''}" data-level="${l}" data-idx="${i}" data-i18n="budget.${l}">${t(`budget.${l}`)}</button>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title" data-i18n="budget.total">${t('budget.total')}</h3>
          </div>
          <div class="currency-row" style="font-weight:700">
            <span data-i18n="budget.low">${t('budget.low')}</span>
            <span style="color:var(--teal-500);font-size:var(--font-size-lg)">${fmt(totalLow)}</span>
          </div>
          <div class="currency-row" style="font-weight:700">
            <span data-i18n="budget.medium">${t('budget.medium')}</span>
            <span style="color:var(--gold-500);font-size:var(--font-size-lg)">${fmt(totalMed)}</span>
          </div>
          <div class="currency-row" style="font-weight:700">
            <span data-i18n="budget.high">${t('budget.high')}</span>
            <span style="color:var(--rose-500);font-size:var(--font-size-lg)">${fmt(totalHigh)}</span>
          </div>
        </div>
      `}
    </section>
  `;
}

function attachBudgetEvents() {
  // Currency selector
  const sel = $('#currency-select');
  if (sel) {
    sel.addEventListener('change', () => {
      state.currency = sel.value;
      saveState();
      renderBudgetSection();
      attachBudgetEvents();
    });
  }

  // Budget level buttons
  $$('.budget-level-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx);
      const level = btn.dataset.level;
      if (state.destinations[idx]) {
        state.destinations[idx].budget = level;
        saveState();
        renderBudgetSection();
        attachBudgetEvents();
      }
    });
  });
}

// ======================== TIMEZONE ========================

function renderTimezoneSection() {
  const dests = state.destinations;

  if (dests.length === 0) {
    return `
      <section id="section-timezone" class="section">
        <div class="section-header">
          <h2 class="section-title" data-i18n="timezone.title">${t('timezone.title')}</h2>
          <p class="section-desc" data-i18n="timezone.desc">${t('timezone.desc')}</p>
        </div>
        <div class="empty-state">
          <span class="empty-icon">🕐</span>
          <p class="empty-desc" data-i18n="timezone.no.dest">${t('timezone.no.dest')}</p>
        </div>
      </section>
    `;
  }

  const now = new Date();
  const localOffset = now.getTimezoneOffset();

  const cards = dests.map((dest, i) => {
    const tzOffset = getTimezoneOffset(dest.city);
    const diffHours = tzOffset - (-localOffset / 60);
    const destTime = new Date(now.getTime() + (tzOffset + localOffset / 60) * 3600000);
    const diffStr = diffHours === 0
      ? t('timezone.same')
      : `${diffHours > 0 ? '+' : ''}${diffHours}h ${diffHours > 0 ? t('timezone.ahead') : t('timezone.behind')}`;
    const diffClass = diffHours === 0 ? 'same' : diffHours > 0 ? 'ahead' : 'behind';

    return `
      <div class="tz-card scale-in" style="animation-delay: ${i * 0.08}s">
        <div class="tz-city">${escHtml(dest.city)}</div>
        <div class="tz-time">${formatTime(destTime)}</div>
        <div class="tz-date">${formatDateShort(destTime)}</div>
        <span class="tz-diff ${diffClass}">${diffStr}</span>
      </div>
    `;
  }).join('');

  return `
    <section id="section-timezone" class="section">
      <div class="section-header">
        <h2 class="section-title" data-i18n="timezone.title">${t('timezone.title')}</h2>
        <p class="section-desc" data-i18n="timezone.desc">${t('timezone.desc')}</p>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title" data-i18n="timezone.local">${t('timezone.local')}</h3>
        </div>
        <div id="local-clock" class="tz-grid">
          <div class="tz-card" style="border-color: var(--border-focus)">
            <div class="tz-city" style="color:var(--text-primary)">📍 ${t('timezone.local')}</div>
            <div class="tz-time" id="local-time-display">${formatTime(now)}</div>
            <div class="tz-date">${formatDateShort(now)}</div>
          </div>
          ${cards}
        </div>
      </div>
    </section>
  `;
}

// ======================== PACKING ========================

function renderPackingSection() {
  const climate = state.climate || 'temperate';
  const items = PACKING_ITEMS[climate] || PACKING_ITEMS.temperate;
  const checked = state.packed || {};
  const checkedCount = items.filter(i => checked[i.id]).length;

  return `
    <section id="section-packing" class="section">
      <div class="section-header">
        <h2 class="section-title" data-i18n="packing.title">${t('packing.title')}</h2>
        <p class="section-desc" data-i18n="packing.desc">${t('packing.desc')}</p>
      </div>

      <div class="climate-selector">
        ${CLIMATES.map(c => `
          <button class="climate-btn ${c === climate ? 'active' : ''}" data-climate="${c}" data-i18n="packing.climate.${c}">
            ${getClimateIcon(c)} ${t(`packing.climate.${c}`)}
          </button>
        `).join('')}
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${t('packing.title')}</h3>
          <span class="card-subtitle">${checkedCount}/${items.length} ${t('packing.checked')}</span>
        </div>

        <ul class="checklist">
          ${items.map((item, i) => `
            <li class="checklist-item ${checked[item.id] ? 'done' : ''}" style="animation-delay: ${i * 0.03}s">
              <input type="checkbox" class="checklist-checkbox" id="pack-${item.id}" ${checked[item.id] ? 'checked' : ''} data-packing-id="${item.id}">
              <label class="checklist-label" for="pack-${item.id}">
                ${getItemTranslation(item, currentLang)}
              </label>
            </li>
          `).join('')}
        </ul>

        <div style="margin-top: var(--space-md); text-align: center;">
          <button class="btn btn-secondary btn-sm" id="packing-reset" data-i18n="packing.reset">${t('packing.reset')}</button>
        </div>
      </div>
    </section>
  `;
}

function getItemTranslation(item, lang) {
  // For non-English, just use English (keeping it simple — items are universal)
  return item.en;
}

function getClimateIcon(climate) {
  const icons = { tropical: '🌴', temperate: '🌸', cold: '❄️', arid: '🏜️' };
  return icons[climate] || '🌍';
}

function attachPackingEvents() {
  // Climate buttons
  $$('.climate-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.climate = btn.dataset.climate;
      saveState();
      renderPackingSection();
      attachPackingEvents();
    });
  });

  // Checkboxes
  $$('.checklist-checkbox').forEach(cb => {
    cb.addEventListener('change', () => {
      const id = cb.dataset.packingId;
      if (!state.packed) state.packed = {};
      state.packed[id] = cb.checked;
      saveState();
      renderPackingSection();
      attachPackingEvents();
    });
  });

  // Reset button
  const resetBtn = $('#packing-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.packed = {};
      saveState();
      renderPackingSection();
      attachPackingEvents();
      toast('Checklist reset.');
    });
  }
}

// ======================== TIMELINE ========================

function renderTimelineSection() {
  const dests = state.destinations;

  if (dests.length === 0) {
    return `
      <section id="section-timeline" class="section">
        <div class="section-header">
          <h2 class="section-title" data-i18n="timeline.title">${t('timeline.title')}</h2>
          <p class="section-desc" data-i18n="timeline.desc">${t('timeline.desc')}</p>
        </div>
        <div class="empty-state">
          <span class="empty-icon">📅</span>
          <p class="empty-desc" data-i18n="timeline.no.dest">${t('timeline.no.dest')}</p>
        </div>
      </section>
    `;
  }

  const pinColors = ['#4a9bd4', '#f97316', '#f59e0b', '#14b8a6', '#8b5cf6', '#ef4444'];

  // Sort by arrival date
  const sorted = [...dests].sort((a, b) => new Date(a.arrival) - new Date(b.arrival));

  return `
    <section id="section-timeline" class="section">
      <div class="section-header">
        <h2 class="section-title" data-i18n="timeline.title">${t('timeline.title')}</h2>
        <p class="section-desc" data-i18n="timeline.desc">${t('timeline.desc')}</p>
        <p style="margin-top: var(--space-sm); font-size: var(--font-size-sm); color: var(--text-tertiary);">
          ${dests.length} ${t('planner.total.trips')}
        </p>
      </div>

      <div class="timeline">
        ${sorted.map((dest, i) => {
          const days = getDays(dest.arrival, dest.departure);
          const color = pinColors[i % pinColors.length];

          return `
            <div class="timeline-item" style="animation-delay: ${i * 0.1}s">
              <div class="timeline-dot" style="background: ${color}"></div>
              <div class="timeline-card">
                <div class="timeline-card-header">
                  <div>
                    <div class="timeline-city">${escHtml(dest.city)}${dest.country ? `, ${escHtml(dest.country)}` : ''}</div>
                    ${dest.notes ? `<div class="timeline-notes">${escHtml(dest.notes)}</div>` : ''}
                  </div>
                  <span class="timeline-dates">
                    ${formatDateShort(new Date(dest.arrival))} — ${formatDateShort(new Date(dest.departure))}
                    <br><small>${days} ${t('timeline.day')}${days > 1 ? 's' : ''}</small>
                  </span>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function attachTimelineEvents() {
  // No interactive elements in timeline currently
}

// ======================== HELPERS ========================

function getDays(arrival, departure) {
  const a = new Date(arrival);
  const d = new Date(departure);
  const diff = (d - a) / (1000 * 60 * 60 * 24);
  return Math.max(1, Math.round(diff) + 1);
}

function getTimezoneOffset(city) {
  // Look up timezone offset for a city
  const tz = TIMEZONES[city];
  if (tz !== undefined) return tz;

  // Try case-insensitive
  const lower = city.toLowerCase();
  const match = Object.entries(TIMEZONES).find(([k]) => k.toLowerCase() === lower);
  if (match) return match[1];

  // Try partial
  const partial = Object.entries(TIMEZONES).find(([k]) =>
    k.toLowerCase().includes(lower) || lower.includes(k.toLowerCase())
  );
  if (partial) return partial[1];

  // Default to UTC
  return 0;
}

function formatTime(date) {
  return date.toLocaleTimeString(currentLang === 'ar' ? 'ar-SA' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function formatDateShort(date) {
  return date.toLocaleDateString(currentLang === 'ar' ? 'ar-SA' : 'en-US', {
    month: 'short',
    day: 'numeric',
  });
}

function formatCurrency(value, currency) {
  const symbol = currency.symbol || currency.code;
  const rate = currency.rate || 1;
  const converted = value * rate;

  if (converted >= 1000) {
    return `${symbol}${Math.round(converted).toLocaleString()}`;
  }
  return `${symbol}${converted.toFixed(2)}`;
}

function escHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ======================== TOAST ========================

function toast(message, icon = '✅') {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span class="toast-icon">${icon}</span> ${escHtml(message)}`;
  toastContainer.appendChild(el);

  setTimeout(() => {
    el.classList.add('removing');
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

// ======================== NAVIGATION ========================

function setupNavigation() {
  $$('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;
      showSection(id);

      // Re-run any dynamic rendering if needed
      if (id === 'budget') {
        renderBudgetSection();
        attachBudgetEvents();
      } else if (id === 'packing') {
        renderPackingSection();
        attachPackingEvents();
      } else if (id === 'timeline') {
        renderTimelineSection();
        attachTimelineEvents();
      } else if (id === 'timezone') {
        // timezone section rendered inline in renderSections
      }
    });
  });
}

// ======================== CLOCK TICKER ========================

let clockInterval = null;

function startClock() {
  if (clockInterval) clearInterval(clockInterval);

  function tick() {
    const localDisplay = $('#local-time-display');
    if (localDisplay) {
      const now = new Date();
      localDisplay.textContent = formatTime(now);
    }

    // Update all timezone cards
    const activeSection = $('.section.active');
    if (activeSection && activeSection.id === 'section-timezone') {
      // Only re-render if timezone section is visible
      updateClockDisplays();
    }
  }

  clockInterval = setInterval(tick, 1000);
  tick();
}

function updateClockDisplays() {
  const now = new Date();
  const localOffset = now.getTimezoneOffset();

  state.destinations.forEach((dest, i) => {
    const tzOffset = getTimezoneOffset(dest.city);
    const destTime = new Date(now.getTime() + (tzOffset + localOffset / 60) * 3600000);
    const cards = $$('.tz-card');
    // We match by index + 1 (skip local)
    const card = cards[i + 1];
    if (card) {
      const timeEl = card.querySelector('.tz-time');
      const dateEl = card.querySelector('.tz-date');
      if (timeEl) timeEl.textContent = formatTime(destTime);
      if (dateEl) dateEl.textContent = formatDateShort(destTime);
    }
  });
}

// ======================== WINDOW RESIZE ========================

let resizeTimer = null;
function handleResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    drawMap();
  }, 200);
}

// ======================== INIT ========================

function init() {
  // Populate language selector
  langSelect.innerHTML = Object.entries(LOCALES).map(([code, locale]) =>
    `<option value="${code}" ${code === state.lang ? 'selected' : ''}>${locale.label}</option>`
  ).join('');

  // Apply saved theme
  applyTheme(state.theme);

  // Apply saved language
  applyLang(state.lang);

  // Render initial UI
  renderAll();

  // Setup navigation
  setupNavigation();

  // Event listeners
  langSelect.addEventListener('change', () => applyLang(langSelect.value));

  themeToggle.addEventListener('click', toggleTheme);

  window.addEventListener('resize', handleResize);

  // Start live clock
  startClock();

  // Initial map draw after layout
  setTimeout(drawMap, 100);
  // Redraw map on theme change
  const origToggle = toggleTheme;
  toggleTheme = () => {
    origToggle();
    setTimeout(drawMap, 50);
  };
}

// Start the app
document.addEventListener('DOMContentLoaded', init);

// Also run if DOM already loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
