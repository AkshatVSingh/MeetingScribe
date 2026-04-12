export const translations = {
  en: {
    name: "English", nativeName: "English", dir: "ltr",
    t: {
      appName: "MeetingScribe",
      tagline: "AI-powered meeting intelligence",
      nav: { new: "New", library: "Library" },
      setup: {
        title: "New Session", sub: "Configure your meeting, then hit record.",
        titleLabel: "Meeting Title", titlePlaceholder: "e.g. Q3 Planning Sync",
        date: "Date", time: "Time",
        participants: "Participants", participantsPlaceholder: "e.g. Alice, Bob, Carol",
        required: "required", optional: "optional",
        startBtn: "Start Recording",
        hint: "Chrome / Edge required · Microphone permission needed · Press Enter to start",
      },
      live: {
        words: "Words", pace: "Pace", confidence: "Confidence",
        actions: "Actions", decisions: "Decisions", risks: "Risks", questions: "Questions",
        liveTranscript: "Live Transcript", listening: "Listening…",
        paused: "Paused — click Resume to continue",
        pause: "Pause", resume: "Resume", stop: "Stop & Save",
        live: "Live", pausedBadge: "Paused", recording: "Recording",
      },
      library: {
        title: "Session Library", sub: "session", sessions: "sessions",
        of: "of", all: "All", critical: "Critical", high: "High",
        noSessions: "No sessions yet",
        noSessionsSub: "Start a new recording to capture your first meeting.",
        newSession: "New Session", words: "words",
        action: "action", actions: "actions",
        decision: "decision", decisions: "decisions",
        risk: "risk", risks: "risks",
        exportTxt: "TXT", exportJson: "JSON", delete: "Delete",
      },
      detail: {
        backToLibrary: "Back to Library",
        actionItems: "Action Items", decisions: "Decisions",
        risks: "Risks", questions: "Questions",
        fullTranscript: "Full Transcript", noTranscript: "(no transcript recorded)",
        exportTxt: "Export TXT", exportJson: "Export JSON",
        owner: "Owner", deadline: "Deadline", status: "Status",
      },
      search: { placeholder: "Search sessions…", noResults: "No sessions match your search." },
      toast: { saved: "Session saved!", deleted: "Session deleted.", copied: "Copied to clipboard!" },
      errors: {
        titleRequired: "Please enter a meeting title.",
        noSpeech: "Speech recognition not supported — use Chrome or Edge.",
        micDenied: "Microphone access denied — allow mic in browser settings.",
        startFailed: "Failed to start recording.",
      },
      settings: { theme: "Theme", language: "Language", dark: "Dark", light: "Light" },
    }
  },
  es: {
    name: "Spanish", nativeName: "Español", dir: "ltr",
    t: {
      appName: "MeetingScribe",
      tagline: "Inteligencia de reuniones con IA",
      nav: { new: "Nueva", library: "Biblioteca" },
      setup: {
        title: "Nueva Sesión", sub: "Configura tu reunión y presiona grabar.",
        titleLabel: "Título de la reunión", titlePlaceholder: "ej. Planificación Q3",
        date: "Fecha", time: "Hora",
        participants: "Participantes", participantsPlaceholder: "ej. Alicia, Bob, Carol",
        required: "requerido", optional: "opcional",
        startBtn: "Iniciar Grabación",
        hint: "Requiere Chrome/Edge · Se necesita permiso de micrófono · Presiona Enter para iniciar",
      },
      live: {
        words: "Palabras", pace: "Ritmo", confidence: "Confianza",
        actions: "Acciones", decisions: "Decisiones", risks: "Riesgos", questions: "Preguntas",
        liveTranscript: "Transcripción en Vivo", listening: "Escuchando…",
        paused: "En pausa — haz clic en Reanudar para continuar",
        pause: "Pausar", resume: "Reanudar", stop: "Detener y Guardar",
        live: "En vivo", pausedBadge: "En pausa", recording: "Grabando",
      },
      library: {
        title: "Biblioteca de Sesiones", sub: "sesión", sessions: "sesiones",
        of: "de", all: "Todas", critical: "Crítico", high: "Alto",
        noSessions: "Sin sesiones todavía",
        noSessionsSub: "Inicia una nueva grabación para capturar tu primera reunión.",
        newSession: "Nueva Sesión", words: "palabras",
        action: "acción", actions: "acciones",
        decision: "decisión", decisions: "decisiones",
        risk: "riesgo", risks: "riesgos",
        exportTxt: "TXT", exportJson: "JSON", delete: "Eliminar",
      },
      detail: {
        backToLibrary: "Volver a Biblioteca",
        actionItems: "Elementos de Acción", decisions: "Decisiones",
        risks: "Riesgos", questions: "Preguntas",
        fullTranscript: "Transcripción Completa", noTranscript: "(sin transcripción grabada)",
        exportTxt: "Exportar TXT", exportJson: "Exportar JSON",
        owner: "Responsable", deadline: "Plazo", status: "Estado",
      },
      search: { placeholder: "Buscar sesiones…", noResults: "Ninguna sesión coincide con tu búsqueda." },
      toast: { saved: "¡Sesión guardada!", deleted: "Sesión eliminada.", copied: "¡Copiado!" },
      errors: {
        titleRequired: "Por favor ingresa un título para la reunión.",
        noSpeech: "Reconocimiento de voz no compatible — usa Chrome o Edge.",
        micDenied: "Acceso al micrófono denegado.",
        startFailed: "Error al iniciar la grabación.",
      },
      settings: { theme: "Tema", language: "Idioma", dark: "Oscuro", light: "Claro" },
    }
  },
  fr: {
    name: "French", nativeName: "Français", dir: "ltr",
    t: {
      appName: "MeetingScribe",
      tagline: "Intelligence de réunion alimentée par l'IA",
      nav: { new: "Nouveau", library: "Bibliothèque" },
      setup: {
        title: "Nouvelle Session", sub: "Configurez votre réunion, puis appuyez sur enregistrer.",
        titleLabel: "Titre de la réunion", titlePlaceholder: "ex. Planification Q3",
        date: "Date", time: "Heure",
        participants: "Participants", participantsPlaceholder: "ex. Alice, Bob, Carol",
        required: "requis", optional: "optionnel",
        startBtn: "Démarrer l'enregistrement",
        hint: "Chrome/Edge requis · Permission micro nécessaire · Appuyez sur Entrée pour démarrer",
      },
      live: {
        words: "Mots", pace: "Rythme", confidence: "Confiance",
        actions: "Actions", decisions: "Décisions", risks: "Risques", questions: "Questions",
        liveTranscript: "Transcription en Direct", listening: "Écoute…",
        paused: "En pause — cliquez sur Reprendre pour continuer",
        pause: "Pause", resume: "Reprendre", stop: "Arrêter et Sauvegarder",
        live: "En direct", pausedBadge: "En pause", recording: "Enregistrement",
      },
      library: {
        title: "Bibliothèque de Sessions", sub: "session", sessions: "sessions",
        of: "sur", all: "Toutes", critical: "Critique", high: "Élevé",
        noSessions: "Pas encore de sessions",
        noSessionsSub: "Commencez un nouvel enregistrement pour capturer votre première réunion.",
        newSession: "Nouvelle Session", words: "mots",
        action: "action", actions: "actions",
        decision: "décision", decisions: "décisions",
        risk: "risque", risks: "risques",
        exportTxt: "TXT", exportJson: "JSON", delete: "Supprimer",
      },
      detail: {
        backToLibrary: "Retour à la Bibliothèque",
        actionItems: "Points d'Action", decisions: "Décisions",
        risks: "Risques", questions: "Questions",
        fullTranscript: "Transcription Complète", noTranscript: "(aucune transcription enregistrée)",
        exportTxt: "Exporter TXT", exportJson: "Exporter JSON",
        owner: "Responsable", deadline: "Échéance", status: "Statut",
      },
      search: { placeholder: "Rechercher des sessions…", noResults: "Aucune session ne correspond à votre recherche." },
      toast: { saved: "Session sauvegardée!", deleted: "Session supprimée.", copied: "Copié!" },
      errors: {
        titleRequired: "Veuillez entrer un titre de réunion.",
        noSpeech: "Reconnaissance vocale non supportée — utilisez Chrome ou Edge.",
        micDenied: "Accès au microphone refusé.",
        startFailed: "Échec du démarrage de l'enregistrement.",
      },
      settings: { theme: "Thème", language: "Langue", dark: "Sombre", light: "Clair" },
    }
  },
  de: {
    name: "German", nativeName: "Deutsch", dir: "ltr",
    t: {
      appName: "MeetingScribe",
      tagline: "KI-gestützte Meeting-Intelligenz",
      nav: { new: "Neu", library: "Bibliothek" },
      setup: {
        title: "Neue Sitzung", sub: "Meeting konfigurieren und aufnehmen.",
        titleLabel: "Meeting-Titel", titlePlaceholder: "z.B. Q3-Planung",
        date: "Datum", time: "Uhrzeit",
        participants: "Teilnehmer", participantsPlaceholder: "z.B. Anna, Bob, Clara",
        required: "erforderlich", optional: "optional",
        startBtn: "Aufnahme starten",
        hint: "Chrome/Edge erforderlich · Mikrofonzugriff benötigt · Enter zum Starten",
      },
      live: {
        words: "Wörter", pace: "Tempo", confidence: "Konfidenz",
        actions: "Aktionen", decisions: "Entscheidungen", risks: "Risiken", questions: "Fragen",
        liveTranscript: "Live-Transkript", listening: "Hört zu…",
        paused: "Pausiert — klicken Sie auf Fortsetzen",
        pause: "Pause", resume: "Fortsetzen", stop: "Stoppen & Speichern",
        live: "Live", pausedBadge: "Pausiert", recording: "Aufnahme",
      },
      library: {
        title: "Sitzungsbibliothek", sub: "Sitzung", sessions: "Sitzungen",
        of: "von", all: "Alle", critical: "Kritisch", high: "Hoch",
        noSessions: "Noch keine Sitzungen",
        noSessionsSub: "Starten Sie eine neue Aufnahme für Ihr erstes Meeting.",
        newSession: "Neue Sitzung", words: "Wörter",
        action: "Aktion", actions: "Aktionen",
        decision: "Entscheidung", decisions: "Entscheidungen",
        risk: "Risiko", risks: "Risiken",
        exportTxt: "TXT", exportJson: "JSON", delete: "Löschen",
      },
      detail: {
        backToLibrary: "Zurück zur Bibliothek",
        actionItems: "Aktionspunkte", decisions: "Entscheidungen",
        risks: "Risiken", questions: "Fragen",
        fullTranscript: "Vollständiges Transkript", noTranscript: "(kein Transkript aufgezeichnet)",
        exportTxt: "TXT exportieren", exportJson: "JSON exportieren",
        owner: "Verantwortlich", deadline: "Frist", status: "Status",
      },
      search: { placeholder: "Sitzungen suchen…", noResults: "Keine Sitzungen gefunden." },
      toast: { saved: "Sitzung gespeichert!", deleted: "Sitzung gelöscht.", copied: "Kopiert!" },
      errors: {
        titleRequired: "Bitte einen Meeting-Titel eingeben.",
        noSpeech: "Spracherkennung nicht unterstützt — Chrome oder Edge verwenden.",
        micDenied: "Mikrofonzugriff verweigert.",
        startFailed: "Aufnahme konnte nicht gestartet werden.",
      },
      settings: { theme: "Design", language: "Sprache", dark: "Dunkel", light: "Hell" },
    }
  },
  pt: {
    name: "Portuguese", nativeName: "Português", dir: "ltr",
    t: {
      appName: "MeetingScribe", tagline: "Inteligência de reuniões com IA",
      nav: { new: "Nova", library: "Biblioteca" },
      setup: {
        title: "Nova Sessão", sub: "Configure sua reunião e pressione gravar.",
        titleLabel: "Título da reunião", titlePlaceholder: "ex. Planejamento Q3",
        date: "Data", time: "Hora", participants: "Participantes", participantsPlaceholder: "ex. Alice, Bob, Carol",
        required: "obrigatório", optional: "opcional", startBtn: "Iniciar Gravação",
        hint: "Chrome/Edge necessário · Permissão de microfone necessária",
      },
      live: { words: "Palavras", pace: "Ritmo", confidence: "Confiança", actions: "Ações", decisions: "Decisões", risks: "Riscos", questions: "Perguntas", liveTranscript: "Transcrição ao Vivo", listening: "Ouvindo…", paused: "Pausado", pause: "Pausar", resume: "Retomar", stop: "Parar e Salvar", live: "Ao vivo", pausedBadge: "Pausado", recording: "Gravando" },
      library: { title: "Biblioteca de Sessões", sub: "sessão", sessions: "sessões", of: "de", all: "Todas", critical: "Crítico", high: "Alto", noSessions: "Sem sessões ainda", noSessionsSub: "Inicie uma nova gravação.", newSession: "Nova Sessão", words: "palavras", action: "ação", actions: "ações", decision: "decisão", decisions: "decisões", risk: "risco", risks: "riscos", exportTxt: "TXT", exportJson: "JSON", delete: "Excluir" },
      detail: { backToLibrary: "Voltar à Biblioteca", actionItems: "Itens de Ação", decisions: "Decisões", risks: "Riscos", questions: "Perguntas", fullTranscript: "Transcrição Completa", noTranscript: "(sem transcrição)", exportTxt: "Exportar TXT", exportJson: "Exportar JSON", owner: "Responsável", deadline: "Prazo", status: "Status" },
      search: { placeholder: "Pesquisar sessões…", noResults: "Nenhuma sessão encontrada." },
      toast: { saved: "Sessão salva!", deleted: "Sessão excluída.", copied: "Copiado!" },
      errors: { titleRequired: "Digite um título para a reunião.", noSpeech: "Reconhecimento de voz não suportado.", micDenied: "Acesso ao microfone negado.", startFailed: "Falha ao iniciar gravação." },
      settings: { theme: "Tema", language: "Idioma", dark: "Escuro", light: "Claro" },
    }
  },
  hi: {
    name: "Hindi", nativeName: "हिन्दी", dir: "ltr",
    t: {
      appName: "MeetingScribe", tagline: "AI-संचालित मीटिंग इंटेलिजेंस",
      nav: { new: "नया", library: "लाइब्रेरी" },
      setup: { title: "नया सत्र", sub: "अपनी मीटिंग कॉन्फ़िगर करें और रिकॉर्ड करें।", titleLabel: "मीटिंग शीर्षक", titlePlaceholder: "जैसे Q3 योजना", date: "दिनांक", time: "समय", participants: "प्रतिभागी", participantsPlaceholder: "जैसे अलिस, बॉब", required: "आवश्यक", optional: "वैकल्पिक", startBtn: "रिकॉर्डिंग शुरू करें", hint: "Chrome/Edge आवश्यक · माइक्रोफ़ोन अनुमति चाहिए" },
      live: { words: "शब्द", pace: "गति", confidence: "विश्वास", actions: "कार्रवाइयां", decisions: "निर्णय", risks: "जोखिम", questions: "प्रश्न", liveTranscript: "लाइव ट्रांसक्रिप्ट", listening: "सुन रहा है…", paused: "रुका हुआ", pause: "रोकें", resume: "फिर शुरू करें", stop: "रोकें और सहेजें", live: "लाइव", pausedBadge: "रुका हुआ", recording: "रिकॉर्डिंग" },
      library: { title: "सत्र लाइब्रेरी", sub: "सत्र", sessions: "सत्र", of: "में से", all: "सभी", critical: "गंभीर", high: "उच्च", noSessions: "अभी तक कोई सत्र नहीं", noSessionsSub: "अपनी पहली मीटिंग रिकॉर्ड करें।", newSession: "नया सत्र", words: "शब्द", action: "कार्रवाई", actions: "कार्रवाइयां", decision: "निर्णय", decisions: "निर्णय", risk: "जोखिम", risks: "जोखिम", exportTxt: "TXT", exportJson: "JSON", delete: "हटाएं" },
      detail: { backToLibrary: "लाइब्रेरी पर वापस जाएं", actionItems: "कार्य आइटम", decisions: "निर्णय", risks: "जोखिम", questions: "प्रश्न", fullTranscript: "पूर्ण ट्रांसक्रिप्ट", noTranscript: "(कोई ट्रांसक्रिप्ट नहीं)", exportTxt: "TXT निर्यात करें", exportJson: "JSON निर्यात करें", owner: "स्वामी", deadline: "समय सीमा", status: "स्थिति" },
      search: { placeholder: "सत्र खोजें…", noResults: "कोई सत्र नहीं मिला।" },
      toast: { saved: "सत्र सहेजा गया!", deleted: "सत्र हटाया गया।", copied: "कॉपी किया गया!" },
      errors: { titleRequired: "कृपया मीटिंग शीर्षक दर्ज करें।", noSpeech: "वाक् पहचान समर्थित नहीं।", micDenied: "माइक्रोफ़ोन पहुंच अस्वीकृत।", startFailed: "रिकॉर्डिंग शुरू करने में विफल।" },
      settings: { theme: "थीम", language: "भाषा", dark: "गहरा", light: "हल्का" },
    }
  },
  ja: {
    name: "Japanese", nativeName: "日本語", dir: "ltr",
    t: {
      appName: "MeetingScribe", tagline: "AI搭載ミーティングインテリジェンス",
      nav: { new: "新規", library: "ライブラリ" },
      setup: { title: "新しいセッション", sub: "会議を設定して録音を開始してください。", titleLabel: "会議タイトル", titlePlaceholder: "例：Q3計画ミーティング", date: "日付", time: "時間", participants: "参加者", participantsPlaceholder: "例：田中、鈴木、佐藤", required: "必須", optional: "任意", startBtn: "録音開始", hint: "Chrome/Edgeが必要 · マイクへのアクセスが必要" },
      live: { words: "単語", pace: "ペース", confidence: "信頼度", actions: "アクション", decisions: "決定事項", risks: "リスク", questions: "質問", liveTranscript: "ライブ文字起こし", listening: "聴取中…", paused: "一時停止中", pause: "一時停止", resume: "再開", stop: "停止して保存", live: "ライブ", pausedBadge: "一時停止", recording: "録音中" },
      library: { title: "セッションライブラリ", sub: "セッション", sessions: "セッション", of: "/", all: "すべて", critical: "重大", high: "高", noSessions: "セッションなし", noSessionsSub: "最初の会議を録音してください。", newSession: "新しいセッション", words: "単語", action: "アクション", actions: "アクション", decision: "決定", decisions: "決定事項", risk: "リスク", risks: "リスク", exportTxt: "TXT", exportJson: "JSON", delete: "削除" },
      detail: { backToLibrary: "ライブラリに戻る", actionItems: "アクションアイテム", decisions: "決定事項", risks: "リスク", questions: "質問", fullTranscript: "全文字起こし", noTranscript: "（文字起こしなし）", exportTxt: "TXTエクスポート", exportJson: "JSONエクスポート", owner: "担当者", deadline: "期限", status: "ステータス" },
      search: { placeholder: "セッションを検索…", noResults: "該当するセッションが見つかりません。" },
      toast: { saved: "セッションを保存しました！", deleted: "セッションを削除しました。", copied: "コピーしました！" },
      errors: { titleRequired: "会議タイトルを入力してください。", noSpeech: "音声認識はサポートされていません。", micDenied: "マイクへのアクセスが拒否されました。", startFailed: "録音の開始に失敗しました。" },
      settings: { theme: "テーマ", language: "言語", dark: "ダーク", light: "ライト" },
    }
  },
  ko: {
    name: "Korean", nativeName: "한국어", dir: "ltr",
    t: {
      appName: "MeetingScribe", tagline: "AI 기반 회의 인텔리전스",
      nav: { new: "새로 만들기", library: "라이브러리" },
      setup: { title: "새 세션", sub: "회의를 설정하고 녹음을 시작하세요.", titleLabel: "회의 제목", titlePlaceholder: "예: Q3 계획 회의", date: "날짜", time: "시간", participants: "참가자", participantsPlaceholder: "예: 철수, 영희, 민준", required: "필수", optional: "선택", startBtn: "녹음 시작", hint: "Chrome/Edge 필요 · 마이크 권한 필요" },
      live: { words: "단어", pace: "속도", confidence: "신뢰도", actions: "작업", decisions: "결정", risks: "위험", questions: "질문", liveTranscript: "실시간 전사", listening: "듣는 중…", paused: "일시 정지됨", pause: "일시 정지", resume: "재개", stop: "중지 및 저장", live: "라이브", pausedBadge: "일시 정지", recording: "녹음 중" },
      library: { title: "세션 라이브러리", sub: "세션", sessions: "세션", of: "/", all: "전체", critical: "심각", high: "높음", noSessions: "세션 없음", noSessionsSub: "새 녹음을 시작하세요.", newSession: "새 세션", words: "단어", action: "작업", actions: "작업", decision: "결정", decisions: "결정", risk: "위험", risks: "위험", exportTxt: "TXT", exportJson: "JSON", delete: "삭제" },
      detail: { backToLibrary: "라이브러리로 돌아가기", actionItems: "작업 항목", decisions: "결정", risks: "위험", questions: "질문", fullTranscript: "전체 전사", noTranscript: "(전사 없음)", exportTxt: "TXT 내보내기", exportJson: "JSON 내보내기", owner: "담당자", deadline: "마감일", status: "상태" },
      search: { placeholder: "세션 검색…", noResults: "검색 결과가 없습니다." },
      toast: { saved: "세션이 저장되었습니다!", deleted: "세션이 삭제되었습니다.", copied: "복사되었습니다!" },
      errors: { titleRequired: "회의 제목을 입력하세요.", noSpeech: "음성 인식이 지원되지 않습니다.", micDenied: "마이크 액세스가 거부되었습니다.", startFailed: "녹음을 시작할 수 없습니다." },
      settings: { theme: "테마", language: "언어", dark: "다크", light: "라이트" },
    }
  },
  zh: {
    name: "Chinese (Simplified)", nativeName: "中文（简体）", dir: "ltr",
    t: {
      appName: "MeetingScribe", tagline: "AI驱动的会议智能",
      nav: { new: "新建", library: "资料库" },
      setup: { title: "新会话", sub: "配置您的会议，然后开始录制。", titleLabel: "会议标题", titlePlaceholder: "例：Q3规划会议", date: "日期", time: "时间", participants: "参与者", participantsPlaceholder: "例：张三、李四、王五", required: "必填", optional: "选填", startBtn: "开始录制", hint: "需要Chrome/Edge · 需要麦克风权限" },
      live: { words: "词数", pace: "语速", confidence: "置信度", actions: "行动项", decisions: "决策", risks: "风险", questions: "问题", liveTranscript: "实时转录", listening: "正在聆听…", paused: "已暂停", pause: "暂停", resume: "继续", stop: "停止并保存", live: "直播", pausedBadge: "已暂停", recording: "录制中" },
      library: { title: "会话库", sub: "会话", sessions: "会话", of: "/", all: "全部", critical: "严重", high: "高", noSessions: "暂无会话", noSessionsSub: "开始录制您的第一次会议。", newSession: "新会话", words: "词", action: "行动", actions: "行动项", decision: "决策", decisions: "决策", risk: "风险", risks: "风险", exportTxt: "TXT", exportJson: "JSON", delete: "删除" },
      detail: { backToLibrary: "返回资料库", actionItems: "行动项", decisions: "决策", risks: "风险", questions: "问题", fullTranscript: "完整转录", noTranscript: "（无转录记录）", exportTxt: "导出TXT", exportJson: "导出JSON", owner: "负责人", deadline: "截止日期", status: "状态" },
      search: { placeholder: "搜索会话…", noResults: "未找到匹配的会话。" },
      toast: { saved: "会话已保存！", deleted: "会话已删除。", copied: "已复制！" },
      errors: { titleRequired: "请输入会议标题。", noSpeech: "不支持语音识别，请使用Chrome或Edge。", micDenied: "麦克风访问被拒绝。", startFailed: "无法开始录制。" },
      settings: { theme: "主题", language: "语言", dark: "深色", light: "浅色" },
    }
  },
  "zh-TW": {
    name: "Chinese (Traditional)", nativeName: "中文（繁體）", dir: "ltr",
    t: {
      appName: "MeetingScribe", tagline: "AI驅動的會議智慧",
      nav: { new: "新建", library: "資料庫" },
      setup: { title: "新會話", sub: "設定您的會議，然後開始錄製。", titleLabel: "會議標題", titlePlaceholder: "例：Q3規劃會議", date: "日期", time: "時間", participants: "參與者", participantsPlaceholder: "例：張三、李四", required: "必填", optional: "選填", startBtn: "開始錄製", hint: "需要Chrome/Edge · 需要麥克風權限" },
      live: { words: "字數", pace: "語速", confidence: "置信度", actions: "行動項", decisions: "決策", risks: "風險", questions: "問題", liveTranscript: "即時轉錄", listening: "正在聆聽…", paused: "已暫停", pause: "暫停", resume: "繼續", stop: "停止並儲存", live: "直播", pausedBadge: "已暫停", recording: "錄製中" },
      library: { title: "會話庫", sub: "會話", sessions: "會話", of: "/", all: "全部", critical: "嚴重", high: "高", noSessions: "暫無會話", noSessionsSub: "開始錄製您的第一次會議。", newSession: "新會話", words: "字", action: "行動", actions: "行動項", decision: "決策", decisions: "決策", risk: "風險", risks: "風險", exportTxt: "TXT", exportJson: "JSON", delete: "刪除" },
      detail: { backToLibrary: "返回資料庫", actionItems: "行動項", decisions: "決策", risks: "風險", questions: "問題", fullTranscript: "完整轉錄", noTranscript: "（無轉錄記錄）", exportTxt: "匯出TXT", exportJson: "匯出JSON", owner: "負責人", deadline: "截止日期", status: "狀態" },
      search: { placeholder: "搜尋會話…", noResults: "未找到符合的會話。" },
      toast: { saved: "會話已儲存！", deleted: "會話已刪除。", copied: "已複製！" },
      errors: { titleRequired: "請輸入會議標題。", noSpeech: "不支援語音識別。", micDenied: "麥克風存取被拒絕。", startFailed: "無法開始錄製。" },
      settings: { theme: "主題", language: "語言", dark: "深色", light: "淺色" },
    }
  },
  ar: {
    name: "Arabic", nativeName: "العربية", dir: "rtl",
    t: {
      appName: "MeetingScribe", tagline: "ذكاء الاجتماعات المدعوم بالذكاء الاصطناعي",
      nav: { new: "جديد", library: "المكتبة" },
      setup: { title: "جلسة جديدة", sub: "قم بتهيئة اجتماعك ثم ابدأ التسجيل.", titleLabel: "عنوان الاجتماع", titlePlaceholder: "مثال: تخطيط الربع الثالث", date: "التاريخ", time: "الوقت", participants: "المشاركون", participantsPlaceholder: "مثال: أحمد، فاطمة", required: "مطلوب", optional: "اختياري", startBtn: "بدء التسجيل", hint: "يتطلب Chrome/Edge · يلزم إذن الميكروفون" },
      live: { words: "كلمات", pace: "الوتيرة", confidence: "الثقة", actions: "الإجراءات", decisions: "القرارات", risks: "المخاطر", questions: "الأسئلة", liveTranscript: "النص الحي", listening: "جارٍ الاستماع…", paused: "متوقف مؤقتاً", pause: "إيقاف مؤقت", resume: "استئناف", stop: "إيقاف وحفظ", live: "مباشر", pausedBadge: "متوقف", recording: "جارٍ التسجيل" },
      library: { title: "مكتبة الجلسات", sub: "جلسة", sessions: "جلسات", of: "من", all: "الكل", critical: "حرج", high: "عالٍ", noSessions: "لا توجد جلسات بعد", noSessionsSub: "ابدأ تسجيلاً جديداً.", newSession: "جلسة جديدة", words: "كلمة", action: "إجراء", actions: "إجراءات", decision: "قرار", decisions: "قرارات", risk: "خطر", risks: "مخاطر", exportTxt: "TXT", exportJson: "JSON", delete: "حذف" },
      detail: { backToLibrary: "العودة إلى المكتبة", actionItems: "عناصر العمل", decisions: "القرارات", risks: "المخاطر", questions: "الأسئلة", fullTranscript: "النص الكامل", noTranscript: "(لا يوجد نص مسجل)", exportTxt: "تصدير TXT", exportJson: "تصدير JSON", owner: "المسؤول", deadline: "الموعد النهائي", status: "الحالة" },
      search: { placeholder: "البحث في الجلسات…", noResults: "لم يتم العثور على جلسات مطابقة." },
      toast: { saved: "تم حفظ الجلسة!", deleted: "تم حذف الجلسة.", copied: "تم النسخ!" },
      errors: { titleRequired: "الرجاء إدخال عنوان الاجتماع.", noSpeech: "التعرف على الكلام غير مدعوم.", micDenied: "تم رفض الوصول إلى الميكروفون.", startFailed: "فشل بدء التسجيل." },
      settings: { theme: "المظهر", language: "اللغة", dark: "داكن", light: "فاتح" },
    }
  },
  ru: {
    name: "Russian", nativeName: "Русский", dir: "ltr",
    t: {
      appName: "MeetingScribe", tagline: "ИИ-аналитика совещаний",
      nav: { new: "Новый", library: "Библиотека" },
      setup: { title: "Новый сеанс", sub: "Настройте встречу и начните запись.", titleLabel: "Название встречи", titlePlaceholder: "напр. Планирование Q3", date: "Дата", time: "Время", participants: "Участники", participantsPlaceholder: "напр. Анна, Борис, Вера", required: "обязательно", optional: "необязательно", startBtn: "Начать запись", hint: "Требуется Chrome/Edge · Нужен доступ к микрофону" },
      live: { words: "Слова", pace: "Темп", confidence: "Уверенность", actions: "Действия", decisions: "Решения", risks: "Риски", questions: "Вопросы", liveTranscript: "Живая транскрипция", listening: "Слушаю…", paused: "На паузе", pause: "Пауза", resume: "Продолжить", stop: "Стоп и сохранить", live: "В эфире", pausedBadge: "Пауза", recording: "Запись" },
      library: { title: "Библиотека сеансов", sub: "сеанс", sessions: "сеансов", of: "из", all: "Все", critical: "Критический", high: "Высокий", noSessions: "Нет сеансов", noSessionsSub: "Начните новую запись.", newSession: "Новый сеанс", words: "слов", action: "действие", actions: "действия", decision: "решение", decisions: "решения", risk: "риск", risks: "риски", exportTxt: "TXT", exportJson: "JSON", delete: "Удалить" },
      detail: { backToLibrary: "Назад в библиотеку", actionItems: "Пункты действий", decisions: "Решения", risks: "Риски", questions: "Вопросы", fullTranscript: "Полная транскрипция", noTranscript: "(транскрипция отсутствует)", exportTxt: "Экспорт TXT", exportJson: "Экспорт JSON", owner: "Ответственный", deadline: "Срок", status: "Статус" },
      search: { placeholder: "Поиск сеансов…", noResults: "Сеансы не найдены." },
      toast: { saved: "Сеанс сохранён!", deleted: "Сеанс удалён.", copied: "Скопировано!" },
      errors: { titleRequired: "Введите название встречи.", noSpeech: "Распознавание речи не поддерживается.", micDenied: "Доступ к микрофону запрещён.", startFailed: "Не удалось начать запись." },
      settings: { theme: "Тема", language: "Язык", dark: "Тёмная", light: "Светлая" },
    }
  },
  id: { name: "Indonesian", nativeName: "Bahasa Indonesia", dir: "ltr", t: { appName: "MeetingScribe", tagline: "Kecerdasan rapat bertenaga AI", nav: { new: "Baru", library: "Pustaka" }, setup: { title: "Sesi Baru", sub: "Konfigurasikan rapat Anda lalu mulai rekam.", titleLabel: "Judul Rapat", titlePlaceholder: "mis. Perencanaan Q3", date: "Tanggal", time: "Waktu", participants: "Peserta", participantsPlaceholder: "mis. Budi, Sari, Andi", required: "wajib", optional: "opsional", startBtn: "Mulai Rekam", hint: "Memerlukan Chrome/Edge · Izin mikrofon diperlukan" }, live: { words: "Kata", pace: "Kecepatan", confidence: "Keyakinan", actions: "Tindakan", decisions: "Keputusan", risks: "Risiko", questions: "Pertanyaan", liveTranscript: "Transkripsi Langsung", listening: "Mendengarkan…", paused: "Dijeda", pause: "Jeda", resume: "Lanjutkan", stop: "Berhenti & Simpan", live: "Langsung", pausedBadge: "Dijeda", recording: "Merekam" }, library: { title: "Pustaka Sesi", sub: "sesi", sessions: "sesi", of: "dari", all: "Semua", critical: "Kritis", high: "Tinggi", noSessions: "Belum ada sesi", noSessionsSub: "Mulai rekaman baru.", newSession: "Sesi Baru", words: "kata", action: "tindakan", actions: "tindakan", decision: "keputusan", decisions: "keputusan", risk: "risiko", risks: "risiko", exportTxt: "TXT", exportJson: "JSON", delete: "Hapus" }, detail: { backToLibrary: "Kembali ke Pustaka", actionItems: "Item Tindakan", decisions: "Keputusan", risks: "Risiko", questions: "Pertanyaan", fullTranscript: "Transkripsi Lengkap", noTranscript: "(tidak ada transkripsi)", exportTxt: "Ekspor TXT", exportJson: "Ekspor JSON", owner: "Penanggung Jawab", deadline: "Tenggat Waktu", status: "Status" }, search: { placeholder: "Cari sesi…", noResults: "Tidak ada sesi yang cocok." }, toast: { saved: "Sesi tersimpan!", deleted: "Sesi dihapus.", copied: "Disalin!" }, errors: { titleRequired: "Masukkan judul rapat.", noSpeech: "Pengenalan suara tidak didukung.", micDenied: "Akses mikrofon ditolak.", startFailed: "Gagal memulai rekaman." }, settings: { theme: "Tema", language: "Bahasa", dark: "Gelap", light: "Terang" } } },
  tr: { name: "Turkish", nativeName: "Türkçe", dir: "ltr", t: { appName: "MeetingScribe", tagline: "Yapay zeka destekli toplantı zekası", nav: { new: "Yeni", library: "Kütüphane" }, setup: { title: "Yeni Oturum", sub: "Toplantınızı yapılandırın ve kayda başlayın.", titleLabel: "Toplantı Başlığı", titlePlaceholder: "örn. Q3 Planlama", date: "Tarih", time: "Saat", participants: "Katılımcılar", participantsPlaceholder: "örn. Ali, Ayşe, Mehmet", required: "zorunlu", optional: "isteğe bağlı", startBtn: "Kaydı Başlat", hint: "Chrome/Edge gerekli · Mikrofon izni gerekli" }, live: { words: "Kelimeler", pace: "Hız", confidence: "Güven", actions: "Eylemler", decisions: "Kararlar", risks: "Riskler", questions: "Sorular", liveTranscript: "Canlı Transkript", listening: "Dinleniyor…", paused: "Duraklatıldı", pause: "Duraklat", resume: "Devam Et", stop: "Durdur ve Kaydet", live: "Canlı", pausedBadge: "Duraklatıldı", recording: "Kaydediliyor" }, library: { title: "Oturum Kütüphanesi", sub: "oturum", sessions: "oturum", of: "/", all: "Tümü", critical: "Kritik", high: "Yüksek", noSessions: "Henüz oturum yok", noSessionsSub: "İlk toplantınızı kaydedin.", newSession: "Yeni Oturum", words: "kelime", action: "eylem", actions: "eylemler", decision: "karar", decisions: "kararlar", risk: "risk", risks: "riskler", exportTxt: "TXT", exportJson: "JSON", delete: "Sil" }, detail: { backToLibrary: "Kütüphaneye Dön", actionItems: "Eylem Maddeleri", decisions: "Kararlar", risks: "Riskler", questions: "Sorular", fullTranscript: "Tam Transkript", noTranscript: "(transkript yok)", exportTxt: "TXT Dışa Aktar", exportJson: "JSON Dışa Aktar", owner: "Sorumlu", deadline: "Son Tarih", status: "Durum" }, search: { placeholder: "Oturum ara…", noResults: "Eşleşen oturum bulunamadı." }, toast: { saved: "Oturum kaydedildi!", deleted: "Oturum silindi.", copied: "Kopyalandı!" }, errors: { titleRequired: "Lütfen toplantı başlığı girin.", noSpeech: "Konuşma tanıma desteklenmiyor.", micDenied: "Mikrofon erişimi reddedildi.", startFailed: "Kayıt başlatılamadı." }, settings: { theme: "Tema", language: "Dil", dark: "Koyu", light: "Açık" } } },
  it: { name: "Italian", nativeName: "Italiano", dir: "ltr", t: { appName: "MeetingScribe", tagline: "Intelligenza per riunioni basata su IA", nav: { new: "Nuovo", library: "Libreria" }, setup: { title: "Nuova Sessione", sub: "Configura la tua riunione e inizia a registrare.", titleLabel: "Titolo della riunione", titlePlaceholder: "es. Pianificazione Q3", date: "Data", time: "Ora", participants: "Partecipanti", participantsPlaceholder: "es. Marco, Sara, Luca", required: "obbligatorio", optional: "opzionale", startBtn: "Inizia registrazione", hint: "Richiede Chrome/Edge · Permesso microfono necessario" }, live: { words: "Parole", pace: "Ritmo", confidence: "Sicurezza", actions: "Azioni", decisions: "Decisioni", risks: "Rischi", questions: "Domande", liveTranscript: "Trascrizione live", listening: "In ascolto…", paused: "In pausa", pause: "Pausa", resume: "Riprendi", stop: "Ferma e salva", live: "Live", pausedBadge: "In pausa", recording: "Registrazione" }, library: { title: "Libreria sessioni", sub: "sessione", sessions: "sessioni", of: "di", all: "Tutte", critical: "Critico", high: "Alto", noSessions: "Nessuna sessione", noSessionsSub: "Inizia una nuova registrazione.", newSession: "Nuova sessione", words: "parole", action: "azione", actions: "azioni", decision: "decisione", decisions: "decisioni", risk: "rischio", risks: "rischi", exportTxt: "TXT", exportJson: "JSON", delete: "Elimina" }, detail: { backToLibrary: "Torna alla libreria", actionItems: "Punti d'azione", decisions: "Decisioni", risks: "Rischi", questions: "Domande", fullTranscript: "Trascrizione completa", noTranscript: "(nessuna trascrizione)", exportTxt: "Esporta TXT", exportJson: "Esporta JSON", owner: "Responsabile", deadline: "Scadenza", status: "Stato" }, search: { placeholder: "Cerca sessioni…", noResults: "Nessuna sessione trovata." }, toast: { saved: "Sessione salvata!", deleted: "Sessione eliminata.", copied: "Copiato!" }, errors: { titleRequired: "Inserisci un titolo per la riunione.", noSpeech: "Riconoscimento vocale non supportato.", micDenied: "Accesso al microfono negato.", startFailed: "Impossibile avviare la registrazione." }, settings: { theme: "Tema", language: "Lingua", dark: "Scuro", light: "Chiaro" } } },
  nl: { name: "Dutch", nativeName: "Nederlands", dir: "ltr", t: { appName: "MeetingScribe", tagline: "AI-aangedreven vergaderintelligentie", nav: { new: "Nieuw", library: "Bibliotheek" }, setup: { title: "Nieuwe Sessie", sub: "Configureer uw vergadering en begin met opnemen.", titleLabel: "Vergadertitel", titlePlaceholder: "bijv. Q3 Planning", date: "Datum", time: "Tijd", participants: "Deelnemers", participantsPlaceholder: "bijv. Jan, Marie, Piet", required: "verplicht", optional: "optioneel", startBtn: "Opname starten", hint: "Chrome/Edge vereist · Microfoontoestemming nodig" }, live: { words: "Woorden", pace: "Tempo", confidence: "Vertrouwen", actions: "Acties", decisions: "Beslissingen", risks: "Risico's", questions: "Vragen", liveTranscript: "Live Transcriptie", listening: "Luisteren…", paused: "Gepauzeerd", pause: "Pauzeren", resume: "Hervatten", stop: "Stoppen en opslaan", live: "Live", pausedBadge: "Gepauzeerd", recording: "Opname" }, library: { title: "Sessiebibliothheek", sub: "sessie", sessions: "sessies", of: "van", all: "Alle", critical: "Kritiek", high: "Hoog", noSessions: "Nog geen sessies", noSessionsSub: "Start een nieuwe opname.", newSession: "Nieuwe sessie", words: "woorden", action: "actie", actions: "acties", decision: "beslissing", decisions: "beslissingen", risk: "risico", risks: "risico's", exportTxt: "TXT", exportJson: "JSON", delete: "Verwijderen" }, detail: { backToLibrary: "Terug naar bibliotheek", actionItems: "Actiepunten", decisions: "Beslissingen", risks: "Risico's", questions: "Vragen", fullTranscript: "Volledige transcriptie", noTranscript: "(geen transcriptie)", exportTxt: "TXT exporteren", exportJson: "JSON exporteren", owner: "Verantwoordelijke", deadline: "Deadline", status: "Status" }, search: { placeholder: "Sessies zoeken…", noResults: "Geen sessies gevonden." }, toast: { saved: "Sessie opgeslagen!", deleted: "Sessie verwijderd.", copied: "Gekopieerd!" }, errors: { titleRequired: "Voer een vergadertitel in.", noSpeech: "Spraakherkenning niet ondersteund.", micDenied: "Toegang tot microfoon geweigerd.", startFailed: "Opname starten mislukt." }, settings: { theme: "Thema", language: "Taal", dark: "Donker", light: "Licht" } } },
  pl: { name: "Polish", nativeName: "Polski", dir: "ltr", t: { appName: "MeetingScribe", tagline: "Inteligencja spotkań napędzana AI", nav: { new: "Nowy", library: "Biblioteka" }, setup: { title: "Nowa sesja", sub: "Skonfiguruj spotkanie i zacznij nagrywać.", titleLabel: "Tytuł spotkania", titlePlaceholder: "np. Planowanie Q3", date: "Data", time: "Czas", participants: "Uczestnicy", participantsPlaceholder: "np. Anna, Bartek, Celina", required: "wymagane", optional: "opcjonalne", startBtn: "Rozpocznij nagrywanie", hint: "Wymagany Chrome/Edge · Potrzebne zezwolenie na mikrofon" }, live: { words: "Słowa", pace: "Tempo", confidence: "Pewność", actions: "Działania", decisions: "Decyzje", risks: "Ryzyka", questions: "Pytania", liveTranscript: "Transkrypcja na żywo", listening: "Słucham…", paused: "Wstrzymano", pause: "Pauza", resume: "Wznów", stop: "Zatrzymaj i zapisz", live: "Na żywo", pausedBadge: "Wstrzymano", recording: "Nagrywanie" }, library: { title: "Biblioteka sesji", sub: "sesja", sessions: "sesji", of: "z", all: "Wszystkie", critical: "Krytyczny", high: "Wysoki", noSessions: "Brak sesji", noSessionsSub: "Rozpocznij nowe nagranie.", newSession: "Nowa sesja", words: "słów", action: "działanie", actions: "działania", decision: "decyzja", decisions: "decyzje", risk: "ryzyko", risks: "ryzyka", exportTxt: "TXT", exportJson: "JSON", delete: "Usuń" }, detail: { backToLibrary: "Powrót do biblioteki", actionItems: "Zadania", decisions: "Decyzje", risks: "Ryzyka", questions: "Pytania", fullTranscript: "Pełna transkrypcja", noTranscript: "(brak transkrypcji)", exportTxt: "Eksportuj TXT", exportJson: "Eksportuj JSON", owner: "Odpowiedzialny", deadline: "Termin", status: "Status" }, search: { placeholder: "Szukaj sesji…", noResults: "Nie znaleziono sesji." }, toast: { saved: "Sesja zapisana!", deleted: "Sesja usunięta.", copied: "Skopiowano!" }, errors: { titleRequired: "Wprowadź tytuł spotkania.", noSpeech: "Rozpoznawanie mowy nie jest obsługiwane.", micDenied: "Odmówiono dostępu do mikrofonu.", startFailed: "Nie udało się rozpocząć nagrywania." }, settings: { theme: "Motyw", language: "Język", dark: "Ciemny", light: "Jasny" } } },
  th: { name: "Thai", nativeName: "ภาษาไทย", dir: "ltr", t: { appName: "MeetingScribe", tagline: "ระบบอัจฉริยะประชุมด้วย AI", nav: { new: "ใหม่", library: "ห้องสมุด" }, setup: { title: "เซสชันใหม่", sub: "ตั้งค่าการประชุมและเริ่มบันทึก", titleLabel: "ชื่อการประชุม", titlePlaceholder: "เช่น วางแผน Q3", date: "วันที่", time: "เวลา", participants: "ผู้เข้าร่วม", participantsPlaceholder: "เช่น สมชาย, สมหญิง", required: "จำเป็น", optional: "ไม่บังคับ", startBtn: "เริ่มบันทึก", hint: "ต้องใช้ Chrome/Edge · ต้องการสิทธิ์ไมค์" }, live: { words: "คำ", pace: "ความเร็ว", confidence: "ความเชื่อมั่น", actions: "การดำเนินการ", decisions: "การตัดสินใจ", risks: "ความเสี่ยง", questions: "คำถาม", liveTranscript: "การถอดความสด", listening: "กำลังฟัง…", paused: "หยุดชั่วคราว", pause: "หยุดชั่วคราว", resume: "ดำเนินการต่อ", stop: "หยุดและบันทึก", live: "สด", pausedBadge: "หยุดชั่วคราว", recording: "กำลังบันทึก" }, library: { title: "ห้องสมุดเซสชัน", sub: "เซสชัน", sessions: "เซสชัน", of: "/", all: "ทั้งหมด", critical: "วิกฤต", high: "สูง", noSessions: "ยังไม่มีเซสชัน", noSessionsSub: "เริ่มบันทึกใหม่", newSession: "เซสชันใหม่", words: "คำ", action: "การดำเนินการ", actions: "การดำเนินการ", decision: "การตัดสินใจ", decisions: "การตัดสินใจ", risk: "ความเสี่ยง", risks: "ความเสี่ยง", exportTxt: "TXT", exportJson: "JSON", delete: "ลบ" }, detail: { backToLibrary: "กลับห้องสมุด", actionItems: "รายการดำเนินการ", decisions: "การตัดสินใจ", risks: "ความเสี่ยง", questions: "คำถาม", fullTranscript: "การถอดความทั้งหมด", noTranscript: "(ไม่มีการถอดความ)", exportTxt: "ส่งออก TXT", exportJson: "ส่งออก JSON", owner: "ผู้รับผิดชอบ", deadline: "กำหนดเส้นตาย", status: "สถานะ" }, search: { placeholder: "ค้นหาเซสชัน…", noResults: "ไม่พบเซสชันที่ตรงกัน" }, toast: { saved: "บันทึกเซสชันแล้ว!", deleted: "ลบเซสชันแล้ว", copied: "คัดลอกแล้ว!" }, errors: { titleRequired: "กรุณาใส่ชื่อการประชุม", noSpeech: "ไม่รองรับการจดจำเสียง", micDenied: "ถูกปฏิเสธการเข้าถึงไมโครโฟน", startFailed: "เริ่มบันทึกไม่ได้" }, settings: { theme: "ธีม", language: "ภาษา", dark: "มืด", light: "สว่าง" } } },
  vi: { name: "Vietnamese", nativeName: "Tiếng Việt", dir: "ltr", t: { appName: "MeetingScribe", tagline: "Trí thông minh cuộc họp AI", nav: { new: "Mới", library: "Thư viện" }, setup: { title: "Phiên mới", sub: "Cấu hình cuộc họp và bắt đầu ghi.", titleLabel: "Tiêu đề cuộc họp", titlePlaceholder: "ví dụ: Lập kế hoạch Q3", date: "Ngày", time: "Giờ", participants: "Người tham gia", participantsPlaceholder: "ví dụ: An, Bình, Cường", required: "bắt buộc", optional: "tùy chọn", startBtn: "Bắt đầu ghi", hint: "Yêu cầu Chrome/Edge · Cần quyền micro" }, live: { words: "Từ", pace: "Tốc độ", confidence: "Độ tin cậy", actions: "Hành động", decisions: "Quyết định", risks: "Rủi ro", questions: "Câu hỏi", liveTranscript: "Phiên âm trực tiếp", listening: "Đang nghe…", paused: "Đã tạm dừng", pause: "Tạm dừng", resume: "Tiếp tục", stop: "Dừng và lưu", live: "Trực tiếp", pausedBadge: "Tạm dừng", recording: "Đang ghi" }, library: { title: "Thư viện phiên", sub: "phiên", sessions: "phiên", of: "/", all: "Tất cả", critical: "Nghiêm trọng", high: "Cao", noSessions: "Chưa có phiên", noSessionsSub: "Bắt đầu ghi âm mới.", newSession: "Phiên mới", words: "từ", action: "hành động", actions: "hành động", decision: "quyết định", decisions: "quyết định", risk: "rủi ro", risks: "rủi ro", exportTxt: "TXT", exportJson: "JSON", delete: "Xóa" }, detail: { backToLibrary: "Quay lại thư viện", actionItems: "Mục hành động", decisions: "Quyết định", risks: "Rủi ro", questions: "Câu hỏi", fullTranscript: "Phiên âm đầy đủ", noTranscript: "(không có phiên âm)", exportTxt: "Xuất TXT", exportJson: "Xuất JSON", owner: "Người chịu trách nhiệm", deadline: "Hạn chót", status: "Trạng thái" }, search: { placeholder: "Tìm kiếm phiên…", noResults: "Không tìm thấy phiên phù hợp." }, toast: { saved: "Đã lưu phiên!", deleted: "Đã xóa phiên.", copied: "Đã sao chép!" }, errors: { titleRequired: "Vui lòng nhập tiêu đề cuộc họp.", noSpeech: "Nhận dạng giọng nói không được hỗ trợ.", micDenied: "Bị từ chối quyền truy cập micro.", startFailed: "Không thể bắt đầu ghi." }, settings: { theme: "Giao diện", language: "Ngôn ngữ", dark: "Tối", light: "Sáng" } } },
  bn: { name: "Bengali", nativeName: "বাংলা", dir: "ltr", t: { appName: "MeetingScribe", tagline: "AI-চালিত মিটিং ইন্টেলিজেন্স", nav: { new: "নতুন", library: "লাইব্রেরি" }, setup: { title: "নতুন সেশন", sub: "আপনার মিটিং কনফিগার করুন এবং রেকর্ড করুন।", titleLabel: "মিটিং শিরোনাম", titlePlaceholder: "যেমন Q3 পরিকল্পনা", date: "তারিখ", time: "সময়", participants: "অংশগ্রহণকারী", participantsPlaceholder: "যেমন রাহেলা, করিম", required: "প্রয়োজনীয়", optional: "ঐচ্ছিক", startBtn: "রেকর্ডিং শুরু করুন", hint: "Chrome/Edge প্রয়োজন · মাইক্রোফোন অনুমতি প্রয়োজন" }, live: { words: "শব্দ", pace: "গতি", confidence: "আত্মবিশ্বাস", actions: "কার্যক্রম", decisions: "সিদ্ধান্ত", risks: "ঝুঁকি", questions: "প্রশ্ন", liveTranscript: "লাইভ ট্রান্সক্রিপ্ট", listening: "শুনছি…", paused: "বিরতি দেওয়া হয়েছে", pause: "বিরতি", resume: "পুনরায় শুরু", stop: "থামুন এবং সংরক্ষণ করুন", live: "লাইভ", pausedBadge: "বিরতি", recording: "রেকর্ডিং" }, library: { title: "সেশন লাইব্রেরি", sub: "সেশন", sessions: "সেশন", of: "/", all: "সব", critical: "গুরুতর", high: "উচ্চ", noSessions: "এখনো কোন সেশন নেই", noSessionsSub: "একটি নতুন রেকর্ডিং শুরু করুন।", newSession: "নতুন সেশন", words: "শব্দ", action: "কার্যক্রম", actions: "কার্যক্রম", decision: "সিদ্ধান্ত", decisions: "সিদ্ধান্ত", risk: "ঝুঁকি", risks: "ঝুঁকি", exportTxt: "TXT", exportJson: "JSON", delete: "মুছুন" }, detail: { backToLibrary: "লাইব্রেরিতে ফিরুন", actionItems: "কার্য আইটেম", decisions: "সিদ্ধান্ত", risks: "ঝুঁকি", questions: "প্রশ্ন", fullTranscript: "সম্পূর্ণ ট্রান্সক্রিপ্ট", noTranscript: "(কোন ট্রান্সক্রিপ্ট নেই)", exportTxt: "TXT রপ্তানি", exportJson: "JSON রপ্তানি", owner: "মালিক", deadline: "সময়সীমা", status: "অবস্থা" }, search: { placeholder: "সেশন খুঁজুন…", noResults: "কোন সেশন পাওয়া যায়নি।" }, toast: { saved: "সেশন সংরক্ষিত!", deleted: "সেশন মুছে দেওয়া হয়েছে।", copied: "কপি হয়েছে!" }, errors: { titleRequired: "মিটিং শিরোনাম লিখুন।", noSpeech: "স্পিচ রিকগনিশন সমর্থিত নয়।", micDenied: "মাইক্রোফোন অ্যাক্সেস অস্বীকৃত।", startFailed: "রেকর্ডিং শুরু করতে ব্যর্থ।" }, settings: { theme: "থিম", language: "ভাষা", dark: "অন্ধকার", light: "হালকা" } } },
  ur: { name: "Urdu", nativeName: "اردو", dir: "rtl", t: { appName: "MeetingScribe", tagline: "AI سے چلنے والی میٹنگ انٹیلی جنس", nav: { new: "نیا", library: "لائبریری" }, setup: { title: "نئی سیشن", sub: "اپنی میٹنگ ترتیب دیں اور ریکارڈ کریں۔", titleLabel: "میٹنگ کا عنوان", titlePlaceholder: "مثلاً Q3 منصوبہ بندی", date: "تاریخ", time: "وقت", participants: "شرکاء", participantsPlaceholder: "مثلاً احمد، فاطمہ", required: "ضروری", optional: "اختیاری", startBtn: "ریکارڈنگ شروع کریں", hint: "Chrome/Edge ضروری ہے · مائیکروفون کی اجازت درکار ہے" }, live: { words: "الفاظ", pace: "رفتار", confidence: "اعتماد", actions: "اقدامات", decisions: "فیصلے", risks: "خطرات", questions: "سوالات", liveTranscript: "لائیو ٹرانسکرپٹ", listening: "سن رہا ہے…", paused: "روکا گیا", pause: "روکیں", resume: "دوبارہ شروع کریں", stop: "روکیں اور محفوظ کریں", live: "لائیو", pausedBadge: "روکا گیا", recording: "ریکارڈنگ" }, library: { title: "سیشن لائبریری", sub: "سیشن", sessions: "سیشن", of: "/", all: "سب", critical: "نازک", high: "زیادہ", noSessions: "ابھی تک کوئی سیشن نہیں", noSessionsSub: "نئی ریکارڈنگ شروع کریں۔", newSession: "نئی سیشن", words: "الفاظ", action: "اقدام", actions: "اقدامات", decision: "فیصلہ", decisions: "فیصلے", risk: "خطرہ", risks: "خطرات", exportTxt: "TXT", exportJson: "JSON", delete: "حذف کریں" }, detail: { backToLibrary: "لائبریری پر واپس جائیں", actionItems: "عمل کے نکات", decisions: "فیصلے", risks: "خطرات", questions: "سوالات", fullTranscript: "مکمل ٹرانسکرپٹ", noTranscript: "(کوئی ٹرانسکرپٹ نہیں)", exportTxt: "TXT برآمد کریں", exportJson: "JSON برآمد کریں", owner: "ذمہ دار", deadline: "آخری تاریخ", status: "حیثیت" }, search: { placeholder: "سیشن تلاش کریں…", noResults: "کوئی مطابق سیشن نہیں ملا۔" }, toast: { saved: "سیشن محفوظ ہو گیا!", deleted: "سیشن حذف ہو گیا۔", copied: "کاپی ہو گیا!" }, errors: { titleRequired: "براہ کرم میٹنگ کا عنوان درج کریں۔", noSpeech: "آواز کی شناخت تعاون یافتہ نہیں۔", micDenied: "مائیکروفون تک رسائی سے انکار۔", startFailed: "ریکارڈنگ شروع کرنے میں ناکامی۔" }, settings: { theme: "تھیم", language: "زبان", dark: "گہرا", light: "ہلکا" } } },
};

export const LANGUAGE_LIST = Object.entries(translations).map(([code, lang]) => ({
  code, name: lang.name, nativeName: lang.nativeName, dir: lang.dir,
}));

export function detectLanguage() {
  const saved = localStorage.getItem('ms_lang');
  if (saved && translations[saved]) return saved;
  const browser = navigator.language || navigator.userLanguage || 'en';
  const exact = browser.toLowerCase().replace('-', '-');
  if (translations[exact]) return exact;
  const base = browser.split('-')[0];
  if (translations[base]) return base;
  return 'en';
}
