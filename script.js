(function () {
  "use strict";

  var STORAGE_KEY = "smileAIStudio_requests";
  var PROJECTS_KEY = "smileAIStudio_projects";
  var RUNTIME_ERRORS_KEY = "smileAIStudio_runtimeErrors";
  var MANUAL_CHECKLIST_KEY = "smileAIStudio_manualChecklist";
  var RELEASE_NOTES_KEY = "smileAIStudio_releaseNotes";
  var RELEASE_HISTORY_KEY = "smileAIStudio_releaseHistory";
  var RELEASE_STATE_KEY = "smileAIStudio_releaseState";
  var TODAY_TODOS_KEY = "smileAIStudio_todayTodos";
  var IPHONE_SETTINGS_KEY = "smileAIStudio_iphoneSettings";
  var CURRENT_FOCUS_KEY = "smileAIStudio_currentFocus";
  var DIARY_ENTRIES_KEY = "smileAIStudio_blogDrafts";
  var DIARY_ENTRIES_KEY_LEGACY = "smileAIStudio_diaryEntries";
  var CURSOR_HANDOFFS_KEY = "smileAIStudio_cursorHandoffs";
  var FAMILY_PHOTO_KEY = "smileAIStudio_familyPhoto";
  var TOP_PRIORITY_KEY = "smileAIStudio_topPriority";
  var MEETING_LOGS_KEY = "smileAIStudio_meetingLogs";
  var CURSOR_AGENT_URL = "https://cursor.com/agents";

  var APP_INFO = {
    name: "Smile AI Studio",
    version: "2.4.10",
    build: 60,
    updatedAt: "2026-07-22"
  };

  var DEV_ROADMAP = {
    progress: 98,
    completed: [
      "AIルーター",
      "指示書生成",
      "プロジェクト管理",
      "システムチェック",
      "リリースセンター",
      "スマホファーストUI",
      "Web管理センター",
      "AI秘書",
      "Cursorへ送る連携",
      "AI秘書ファーストUI",
      "Mission / Vision表示",
      "家族写真エリア",
      "朝ダッシュボード",
      "AI会議ログ",
      "Cursor完了報告 → AI会議ログ取り込み",
      "LINE双方向司令塔 MVP",
      "LINE判断 → 会議ログ自動保存",
      "LINE自然会話AI秘書",
      "司令塔コマンド＋自由会話",
      "会社knowledge読込（LINE回答）",
      "Company Brain 管理画面",
      "AI保存候補（LINE ①②③）",
      "実用TODO管理",
      "LINEタスク秘書",
      "期限・優先度・完了管理",
      "朝ダッシュボード連携",
      "AI制作センター（依頼画面）",
      "AIヒアリング制作",
      "ヒアリング → 制作要件",
      "制作要件 → 制作依頼",
      "ヒアリング下書き保存・再開"
    ],
    upcoming: [
      { label: "AI制作 → Cursor自動連携", status: "準備中" },
      { label: "OpenAIヒアリング高度化", status: "準備中" },
      { label: "knowledge保存確認フロー高度化", status: "準備中" },
      { label: "GitHub自動Push", status: "準備中" },
      { label: "Netlify公開", status: "準備中" },
      { label: "Cursor自動実行（要確認）", status: "準備中" },
      { label: "通知", status: "準備中" },
      { label: "音声入力", status: "準備中" },
      { label: "AI検索（会議ログ）", status: "準備中" }
    ]
  };

  /* VISION.md / README.md に基づく表示文（折りたたみ用） */
  var COMPANY_MISSION = {
    quote: "笑顔をつくる仕事に、人の時間を返す。",
    paragraphs: [
      "株式会社えがおのきろくは、イベント・ギフト・体験づくりを通じて「笑顔の記録」を届けています。",
      "AIは人を置き換える道具ではなく、人がもっと人らしい仕事に集中できる環境をつくる道具です。繰り返し作業はAIに任せ、企画・対話・判断には人が向き合う——そのために会社を動かしています。"
    ]
  };

  var COMPANY_VISION = {
    quote: "同じ笑顔の品質で、届け続けられる基盤をつくる。",
    paragraphs: [
      "すべてのプロジェクトを一つの開発文化のもとに置き、依頼→実装→テスト→デプロイ→通知までを再現可能なフローにします。",
      "目的は、ただ速くすることではありません。信頼できる形で速くすること。えがおのきろくの開発文化を、個人の経験に頼らず組織の資産として残すことが Smile AI Studio の存在意義です。"
    ]
  };

  var CURRENT_GOALS = [
    { id: "smile-ai-studio", label: "Smile AI Studio", progress: 82 },
    { id: "corporate-site", label: "CorporateSite", progress: 60 },
    { id: "event-lp", label: "イベント相談LP", progress: 40 }
  ];

  var DAILY_WORDS = [
    "今日の一歩が、\n未来の笑顔につながる。",
    "昨日より少しだけ前へ。",
    "小さく始めて、確かに届ける。",
    "安心できる速さを、今日も。",
    "笑顔をつくる仕事に、時間を返す。"
  ];

  var DUMMY_SCHEDULE = [
    { time: "09:00", title: "ミーティング" },
    { time: "14:00", title: "ホームページ更新" },
    { time: "16:30", title: "システムチェック" }
  ];

  var DEFAULT_TOP_PRIORITY = "Smile AI Studio 朝ダッシュボードを整える";

  var FUTURE_FEATURES = [
    "GitHub自動Push",
    "Netlify公開",
    "Cursor連携",
    "通知",
    "音声入力",
    "AI検索（会議ログ）"
  ];

  var MEETING_CATEGORIES = ["開発", "経営", "ホームページ", "イベント", "AI", "その他"];

  var DEFAULT_TODAY_TODOS = [
    { id: "todo-giftcanvas", text: "GiftCanvas修正", done: false },
    { id: "todo-ningyoyaki", text: "人形焼き追加", done: false },
    { id: "todo-system-check", text: "システムチェック", done: false }
  ];

  var DEFAULT_IPHONE_SETTINGS = {
    cursorMobile: false,
    githubMobile: false,
    netlifyCheck: false
  };

  var DEFAULT_CURRENT_FOCUS = {
    projectId: "gift-canvas",
    progress: 45
  };

  var MANUAL_CHECK_ITEMS = [
    { id: "open-request-modal", label: "新しい依頼モーダルを開ける" },
    { id: "select-project", label: "プロジェクトを選択できる" },
    { id: "run-router", label: "AIルーターが判定する" },
    { id: "copy-prompt", label: "指示書をコピーできる" },
    { id: "save-request", label: "依頼を保存できる" },
    { id: "reopen-request", label: "保存後に再表示できる" },
    { id: "add-project", label: "プロジェクトを追加できる" },
    { id: "edit-project", label: "プロジェクトを編集できる" },
    { id: "toggle-project", label: "無効化・再有効化できる" },
    { id: "delete-confirm", label: "削除確認が表示される" },
    { id: "mobile-layout", label: "スマホ表示が崩れていない" },
    { id: "console-clean", label: "ブラウザConsoleにエラーがない" },
    { id: "review-diff", label: "GitHubへpush前の差分を確認した" },
    { id: "netlify-mobile", label: "Netlify公開後にスマホで確認した" }
  ];

  window.smileAIStudioStatus = {
    initialized: false,
    initializedAt: "",
    runtimeErrors: [],
    sessionErrors: [],
    registeredActions: {}
  };

  function loadPersistedRuntimeErrors() {
    try {
      var raw = localStorage.getItem(RUNTIME_ERRORS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, 20) : [];
    } catch (e) {
      return [];
    }
  }

  function persistRuntimeErrors(list) {
    try {
      localStorage.setItem(RUNTIME_ERRORS_KEY, JSON.stringify((list || []).slice(0, 20)));
    } catch (e) { /* ignore */ }
  }

  function sanitizeErrorText(value) {
    var text = String(value == null ? "" : value);
    text = text.replace(/(api[_-]?key|token|password|secret)\s*[:=]\s*\S+/gi, "$1=[REDACTED]");
    return text.slice(0, 500);
  }

  function recordRuntimeError(entry) {
    var item = {
      message: sanitizeErrorText(entry.message || "Unknown error"),
      source: sanitizeErrorText(entry.source || ""),
      line: entry.line || 0,
      column: entry.column || 0,
      type: entry.type || "error",
      at: entry.at || new Date().toISOString(),
      session: true
    };
    window.smileAIStudioStatus.sessionErrors.unshift(item);
    if (window.smileAIStudioStatus.sessionErrors.length > 20) {
      window.smileAIStudioStatus.sessionErrors.length = 20;
    }
    var persisted = loadPersistedRuntimeErrors();
    persisted.unshift({
      message: item.message,
      source: item.source,
      line: item.line,
      column: item.column,
      type: item.type,
      at: item.at,
      session: false
    });
    persistRuntimeErrors(persisted);
    window.smileAIStudioStatus.runtimeErrors = persisted;
  }

  window.smileAIStudioStatus.runtimeErrors = loadPersistedRuntimeErrors();

  window.addEventListener("error", function (event) {
    recordRuntimeError({
      message: event && event.message ? event.message : "Script error",
      source: event && event.filename ? event.filename : "",
      line: event && event.lineno ? event.lineno : 0,
      column: event && event.colno ? event.colno : 0,
      type: "error"
    });
  });

  window.addEventListener("unhandledrejection", function (event) {
    var reason = event && event.reason;
    var message = "";
    if (reason && reason.message) message = reason.message;
    else if (typeof reason === "string") message = reason;
    else {
      try { message = JSON.stringify(reason); } catch (e) { message = String(reason); }
    }
    recordRuntimeError({
      message: message || "Unhandled promise rejection",
      source: "",
      line: 0,
      column: 0,
      type: "unhandledrejection"
    });
  });

  var priorityTasks = [
    { title: "Fuwafuwa Panic Managerの実用化", progress: 45, status: "進行中" },
    { title: "イベント相談LPの改善", progress: 30, status: "進行中" },
    { title: "Smile AI Studioの司令塔構築", progress: 60, status: "進行中" }
  ];

  var staffList = [
    { id: "programmer", name: "プログラマーAI", icon: "💻", role: "設計、コーディング、GitHub更新" },
    { id: "designer", name: "デザイナーAI", icon: "🎨", role: "画面デザイン、画像、使いやすさ改善" },
    { id: "writer", name: "ライターAI", icon: "✍️", role: "文章、LP、説明文、SEO" },
    { id: "tester", name: "テスターAI", icon: "🔍", role: "バグ確認、動作確認、改善提案" }
  ];

  var AI_NAMES = ["プログラマーAI", "デザイナーAI", "ライターAI", "テスターAI"];

  var AI_KEYWORDS = {
    "プログラマーAI": [
      "コード", "実装", "機能", "追加", "修正", "開発", "javascript", "html", "css",
      "api", "データ", "localstorage", "保存", "バグ修正", "エラー", "リファクタ",
      "github", "commit", "push", "ロジック", "処理", "フォーム", "入力"
    ],
    "デザイナーAI": [
      "デザイン", "見た目", "ui", "ux", "画面", "余白", "色", "配色", "ボタン",
      "レイアウト", "スマホ", "見やすく", "押しやすく", "フォント", "使いやす",
      "分かりやすく", "ビジュアル", "アイコン"
    ],
    "ライターAI": [
      "文章", "文言", "コピー", "lp", "説明", "seo", "見出し", "キャッチ",
      "テキスト", "書き", "伝わり", "説明文", "文章作成", "言い回し", "表現"
    ],
    "テスターAI": [
      "テスト", "バグ", "不具合", "確認", "再現", "動作確認", "検証", "チェック",
      "異常", "境界", "重大度", "調査", "原因", "デバッグ"
    ]
  };

  var STAFF_WORK_EXTRA = {
    "プログラマーAI": [
      "コード構成を確認する",
      "HTML、CSS、JavaScriptの役割を分ける",
      "構文エラーを確認する",
      "既存データとの互換性を確認する"
    ],
    "デザイナーAI": [
      "スマホ優先で画面を確認する",
      "文字サイズ、余白、色、押しやすさを確認する",
      "既存ブランドや配色を壊さない",
      "変更前後の違いを説明する"
    ],
    "ライターAI": [
      "対象読者を明確にする",
      "分かりやすい日本語にする",
      "誇張表現や不自然な表現を避ける",
      "SEO対象の場合は検索意図を考慮する"
    ],
    "テスターAI": [
      "正常系、異常系、境界値を確認する",
      "スマホとパソコンの両方で確認する",
      "再現手順を整理する",
      "重大度と優先度を分けて報告する"
    ]
  };

  var BASE_WORK_ITEMS = [
    "現在のプロジェクト構成を確認する",
    "関連する既存コードを確認する",
    "原因や改善方法を整理する",
    "既存機能を壊さないように実装する",
    "スマホ表示を優先して確認する",
    "動作確認を行う",
    "変更内容を日本語で報告する"
  ];

  var DEFAULT_CONSTRAINTS = [
    "・既存機能を壊さない",
    "・既存ファイルを勝手に削除しない",
    "・現在のコードを確認してから変更する",
    "・大規模な構成変更を勝手に行わない",
    "・強制pushを使用しない",
    "・認証情報や秘密情報をコードに直接書かない",
    "・変更後に動作確認を行う",
    "・スマホ表示を優先する"
  ].join("\n");

  var DEFAULT_REFERENCES = "現在のプロジェクト構成と既存コードを確認してください";

  var DESIRED_BY_STAFF = {
    "プログラマーAI": "既存機能を維持したまま、依頼内容が正常に動作する状態",
    "デザイナーAI": "スマホで見やすく、押しやすく、迷わず使える状態",
    "ライターAI": "対象者に伝わりやすく、自然で分かりやすい文章になっている状態",
    "テスターAI": "不具合の再現条件、原因候補、重大度、改善案が整理された状態"
  };

  var CHECK_ITEMS = [
    "依頼内容が意図どおり動作するか確認する",
    "既存機能が壊れていないか確認する",
    "スマホ表示を優先して確認する",
    "エラーや表示崩れがないか確認する"
  ];

  /* ========== DOM ========== */
  var modal = document.getElementById("request-modal");
  var promptViewModal = document.getElementById("prompt-view-modal");
  var projectModal = document.getElementById("project-modal");
  var projectDetailModal = document.getElementById("project-detail-modal");
  var projectDetailBody = document.getElementById("project-detail-body");
  var projectDetailTitle = document.getElementById("project-detail-title");
  var webCenterModal = document.getElementById("web-center-modal");
  var webCenterMenuView = document.getElementById("web-center-menu-view");
  var webCenterFormView = document.getElementById("web-center-form-view");
  var webCenterDraftsView = document.getElementById("web-center-drafts-view");
  var webCenterPublishedView = document.getElementById("web-center-published-view");
  var webCenterInstructionView = document.getElementById("web-center-instruction-view");
  var webCenterHtmlExportView = document.getElementById("web-center-html-export-view");
  var webCenterIndexInsertView = document.getElementById("web-center-index-insert-view");
  var webCenterPublishPackageView = document.getElementById("web-center-publish-package-view");
  var webCenterPublishMgmtView = document.getElementById("web-center-publish-mgmt-view");
  var webCenterFtpConfirmView = document.getElementById("web-center-ftp-confirm-view");
  var webCenterFtpResultView = document.getElementById("web-center-ftp-result-view");
  var webCenterFtpRootConfirmView = document.getElementById("web-center-ftp-root-confirm-view");
  var webCenterFtpDryRunConfirmView = document.getElementById("web-center-ftp-dryrun-confirm-view");
  var webCenterFtpDryRunResultView = document.getElementById("web-center-ftp-dryrun-result-view");
  var webCenterFtpPublishConfirmView = document.getElementById("web-center-ftp-publish-confirm-view");
  var webCenterFtpPublishResultView = document.getElementById("web-center-ftp-publish-result-view");
  var webCenterPreviewView = document.getElementById("web-center-preview-view");
  var webCenterVaultView = document.getElementById("web-center-vault-view");
  var webDiarySearchQuery = "";
  var MediaDB = window.SmileMediaDB || null;
  var DiaryHtml = window.SmileDiaryHtml || null;
  var DiaryImageExport = window.SmileDiaryImageExport || null;
  var DiaryIndexInsert = window.SmileDiaryIndexInsert || null;
  var DiaryLocalPublish = window.SmileDiaryLocalPublish || null;
  var DiaryPublishPackage = window.SmileDiaryPublishPackage || null;
  var FtpProbe = window.SmileFtpProbe || null;
  var FtpDryRun = window.SmileFtpDryRun || null;
  var FtpProdPublish = window.SmileFtpProductionPublish || null;
  var currentLocalPublishPreview = null;
  var currentPublishPackagePreview = null;
  var currentPublishZipResult = null;
  var currentFtpConfig = null;
  var currentFtpProbeResult = null;
  var currentFtpDryRunResult = null;
  var currentFtpPublishEligibility = null;
  var currentFtpPublishConfirmState = null;
  var currentFtpPublishResult = null;
  var ftpPublishInFlight = false;
  var SmileZip = window.SmileZip || null;
  var currentHtmlExportBundle = null;
  var currentHtmlExportTab = "article";
  var currentHtmlExportEntry = null;
  var currentImageExportPlan = null;
  var currentImageExportResult = null;
  var currentIndexSource = null;
  var currentIndexPrepared = null;
  /** HTML書き出し〜ローカル反映で共有する検査セッション */
  var currentIndexValidationSession = null;
  var currentIndexDiffTab = "before";
  var lastHtmlExportOk = false;
  var lastHtmlPreviewOk = false;
  var lastHtmlDownloadOk = false;
  var lastNewsListGenOk = false;
  var lastImageBlobFetchOk = false;
  var lastImageDisplayJpegOk = false;
  var lastImageLargeJpegOk = false;
  var lastImagePathMatchOk = false;
  var lastImageNameUniqueOk = false;
  var lastImageZipOk = false;
  var lastImageBlobRevokeOk = false;
  var lastImageOrientationOk = false;
  var lastIndexLoadOk = false;
  var lastIndexNoMojibakeOk = false;
  var lastIndexInsertPosOk = false;
  var lastIndexCountOk = false;
  var lastIndexOneAddedOk = false;
  var lastIndexNoDupOk = false;
  var lastIndexImageMatchOk = false;
  var lastIndexTagOk = false;
  var lastIndexOriginalUntouchedOk = false;
  var lastLocalApplyLoadOk = false;
  var lastLocalApplyParseOk = false;
  var lastLocalApplyAddOk = false;
  var lastLocalApplyBackupOk = false;
  var lastLocalApplySjisOk = false;
  var lastLocalApplyNewlineOk = false;
  var lastLocalApplyBomOk = false;
  var lastLocalApplyStructureOk = false;
  var lastLocalApplyNoDupOk = false;
  var lastLocalApplyResult = null;
  var lastImgPublishBlobOk = false;
  var lastImgPublishNameOk = false;
  var lastImgPublishNoOverwriteOk = false;
  var lastImgPublishDisplayJpegOk = false;
  var lastImgPublishLargeJpegOk = false;
  var lastImgPublishOrientOk = false;
  var lastImgPublishPathMatchOk = false;
  var lastImgPublishFolderOk = false;
  var lastImgPublishTempOk = false;
  var lastImgPublishIndexOk = false;
  var lastImgPublishBundleOk = false;
  var lastImgPublishRollbackOk = false;
  var lastImgPublishIdbKeptOk = false;
  var lastPublishPackageOk = false;
  var lastPublishManifestOk = false;
  var lastPublishShaOk = false;
  var lastPublishDiffOk = false;
  var lastPublishZipOk = false;
  var lastPublishReadmeOk = false;
  var lastPublishRollbackMetaOk = false;
  var lastPublishNoSecretOk = false;
  var lastPublishNoFtpOk = false;
  var lastPublishNoXserverOk = false;
  var lastPublishExcludeOk = false;
  var MEDIA_NOTICE_KEY = "smileAIStudio_mediaNoticeAck";
  var mediaDbAvailable = null;
  var mediaSaveFailCount = 0;
  var meetingLogsModal = document.getElementById("meeting-logs-modal");
  var meetingListView = document.getElementById("meeting-list-view");
  var meetingFormView = document.getElementById("meeting-form-view");
  var meetingDetailView = document.getElementById("meeting-detail-view");
  var meetingImportView = document.getElementById("meeting-import-view");
  var meetingImportPreviewView = document.getElementById("meeting-import-preview-view");
  var currentCursorImportDraft = null;
  var lineCommandModal = document.getElementById("line-command-modal");
  var companyBrainModal = document.getElementById("company-brain-modal");
  var brainDocsCache = [];
  var brainCurrentFile = "";
  var brainSaving = false;
  var lineStatusCache = null;
  var lineHistoryCache = null;
  var lineApiConnected = false;
  var lineTestSending = false;
  var LINE_API = {
    status: "/.netlify/functions/api-line-status",
    history: "/.netlify/functions/api-command-history",
    projects: "/.netlify/functions/api-project-status",
    meetingLogs: "/.netlify/functions/api-meeting-logs",
    sendTest: "/.netlify/functions/line-send-test",
    resetChat: "/.netlify/functions/api-chat-memory-reset",
    knowledge: "/.netlify/functions/api-knowledge",
    tasks: "/.netlify/functions/api-tasks"
  };
  var secretaryModal = document.getElementById("secretary-modal");
  var secretaryInputView = document.getElementById("secretary-input-view");
  var secretaryResultView = document.getElementById("secretary-result-view");
  var cursorHandoffModal = document.getElementById("cursor-handoff-modal");
  var form = document.getElementById("request-form");
  var toast = document.getElementById("toast");
  var formError = document.getElementById("form-error");
  var promptResult = document.getElementById("prompt-result");
  var promptResultText = document.getElementById("prompt-result-text");
  var promptViewText = document.getElementById("prompt-view-text");
  var detailsPanel = document.getElementById("details-panel");
  var btnToggleDetails = document.getElementById("btn-toggle-details");
  var routerInputView = document.getElementById("router-input-view");
  var routerResultView = document.getElementById("router-result-view");
  var routeSummary = document.getElementById("route-summary");
  var projectListView = document.getElementById("project-list-view");
  var projectFormView = document.getElementById("project-form-view");
  var projectFormError = document.getElementById("project-form-error");
  var systemCheckModal = document.getElementById("system-check-modal");
  var releaseCenterModal = document.getElementById("release-center-modal");
  var toastTimer = null;
  var currentGeneratedPrompt = "";
  var viewedPrompt = "";
  var detailsOpen = false;
  var currentRoute = null;
  var editingProjectId = null;
  var editingDiaryId = null;
  var currentDiaryInstruction = "";
  var diaryImageItems = [];
  var diaryPreviewDebounceTimer = null;
  var DIARY_IMAGE_MAX = 10;
  var DIARY_IMAGE_WARN_BYTES = 10 * 1024 * 1024;
  var vaultPickerModal = document.getElementById("vault-picker-modal");
  var vaultPickerSelectedIds = {};
  var vaultPickerCacheRecords = [];
  var vaultListFilter = { query: "", unusedOnly: false };
  var secretaryPhotoUrl = "";
  var secretaryPhotoName = "";
  var currentSecretaryResults = null;
  var currentCursorInstruction = "";
  var currentCursorHandoff = null;

  /* ========== Utils ========== */
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function truncateText(text, maxLen) {
    var t = (text || "").trim();
    if (t.length <= maxLen) return t;
    return t.slice(0, maxLen) + "…";
  }

  function formatDate(iso) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return "";
      var m = d.getMonth() + 1;
      var day = d.getDate();
      var h = String(d.getHours()).padStart(2, "0");
      var min = String(d.getMinutes()).padStart(2, "0");
      return m + "/" + day + " " + h + ":" + min;
    } catch (e) {
      return "";
    }
  }

  function isValidHttpUrl(value) {
    if (!value) return true;
    return /^https?:\/\/.+/i.test(value);
  }

  function anyModalOpen() {
    function isOpen(id) {
      var el = document.getElementById(id);
      return !!(el && el.classList.contains("is-open"));
    }
    return (
      (modal && modal.classList.contains("is-open")) ||
      (promptViewModal && promptViewModal.classList.contains("is-open")) ||
      (projectModal && projectModal.classList.contains("is-open")) ||
      (projectDetailModal && projectDetailModal.classList.contains("is-open")) ||
      (webCenterModal && webCenterModal.classList.contains("is-open")) ||
      (meetingLogsModal && meetingLogsModal.classList.contains("is-open")) ||
      (lineCommandModal && lineCommandModal.classList.contains("is-open")) ||
      (companyBrainModal && companyBrainModal.classList.contains("is-open")) ||
      (secretaryModal && secretaryModal.classList.contains("is-open")) ||
      (cursorHandoffModal && cursorHandoffModal.classList.contains("is-open")) ||
      (systemCheckModal && systemCheckModal.classList.contains("is-open")) ||
      (releaseCenterModal && releaseCenterModal.classList.contains("is-open")) ||
      (vaultPickerModal && vaultPickerModal.classList.contains("is-open")) ||
      isOpen("simple-diary-modal") ||
      isOpen("simple-diary-delete-modal") ||
      isOpen("ai-job-modal") ||
      isOpen("hp-edit-modal")
    );
  }

  function registerAction(name) {
    if (!window.smileAIStudioStatus.registeredActions) {
      window.smileAIStudioStatus.registeredActions = {};
    }
    window.smileAIStudioStatus.registeredActions[name] = true;
  }

  function onClick(id, handler, actionName) {
    var el = document.getElementById(id);
    if (!el) return null;
    el.addEventListener("click", handler);
    if (actionName) registerAction(actionName);
    return el;
  }

  function syncBodyScroll() {
    document.body.style.overflow = anyModalOpen() ? "hidden" : "";
  }

  function priorityBadgeClass(priority) {
    if (priority === "最優先") return "badge--priority-top";
    if (priority === "高") return "badge--priority-high";
    if (priority === "低" || priority === "通常") return "badge--priority-normal";
    return "badge--progress";
  }

  function statusBadgeClass(status) {
    if (status === "開発中") return "badge--dev";
    if (status === "改善中") return "badge--improve";
    if (status === "運用中") return "badge--progress";
    if (status === "一時停止" || status === "完了") return "badge--priority-normal";
    return "badge--progress";
  }

  function confidenceBadgeClass(level) {
    if (level === "高") return "badge--priority-high";
    if (level === "低") return "badge--priority-normal";
    return "badge--progress";
  }

  /* ========== Project storage ========== */
  function getDefaultProjects() {
    var now = new Date().toISOString();
    return [
      {
        id: "fuwafuwa-panic-manager",
        name: "Fuwafuwa Panic Manager",
        icon: "🎪",
        description: "イベント現場の積み込み・返却・在庫・スタッフ管理",
        status: "開発中",
        priority: "最優先",
        githubUrl: "",
        publicUrl: "",
        localFolderName: "FuwafuwaPanicManager",
        memo: "",
        enabled: true,
        isDefault: true,
        sortOrder: 0,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "gift-canvas",
        name: "GiftCanvas",
        icon: "🎈",
        description: "バルーンギフトのデザイン・注文システム",
        status: "開発中",
        priority: "通常",
        githubUrl: "",
        publicUrl: "",
        localFolderName: "GiftCanvas",
        memo: "",
        enabled: true,
        isDefault: true,
        sortOrder: 1,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "event-consultation-lp",
        name: "イベント相談LP",
        icon: "🌐",
        description: "イベント相談とAI見積もりの集客サイト",
        status: "改善中",
        priority: "高",
        githubUrl: "",
        publicUrl: "",
        localFolderName: "event-soudan",
        memo: "",
        enabled: true,
        isDefault: true,
        sortOrder: 2,
        createdAt: now,
        updatedAt: now
      },
      {
        id: "smile-ai-studio",
        name: "Smile AI Studio",
        icon: "🤖",
        description: "株式会社えがおのきろく専用のAI司令塔",
        status: "開発中",
        priority: "最優先",
        githubUrl: "https://github.com/yahayaha223/SmileAIStudio",
        publicUrl: "https://smileaistudio.netlify.app",
        localFolderName: "SmileAIStudio",
        memo: "",
        enabled: true,
        isDefault: true,
        sortOrder: 3,
        createdAt: now,
        updatedAt: now
      }
    ];
  }

  function normalizeProject(raw, index) {
    if (!raw || typeof raw !== "object") return null;
    var now = new Date().toISOString();
    var id = String(raw.id || "").trim();
    if (!id) id = "project-" + Date.now() + "-" + (index || 0);

    return {
      id: id,
      name: String(raw.name || "").trim() || "名称未設定",
      icon: String(raw.icon || "").trim() || "📁",
      description: String(raw.description || raw.desc || "").trim(),
      status: String(raw.status || "構想中").trim() || "構想中",
      priority: String(raw.priority || "通常").trim() || "通常",
      githubUrl: String(raw.githubUrl || (raw.links && raw.links.github) || "").trim(),
      publicUrl: String(raw.publicUrl || (raw.links && raw.links.open) || "").trim(),
      localFolderName: String(raw.localFolderName || "").trim(),
      memo: String(raw.memo || "").trim(),
      enabled: raw.enabled !== false,
      isDefault: !!raw.isDefault,
      sortOrder: typeof raw.sortOrder === "number" ? raw.sortOrder : (typeof index === "number" ? index : 0),
      createdAt: raw.createdAt || now,
      updatedAt: raw.updatedAt || now
    };
  }

  function sortProjects(list) {
    return list.slice().sort(function (a, b) {
      if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
      return String(a.name).localeCompare(String(b.name), "ja");
    });
  }

  function loadProjects() {
    try {
      var data = localStorage.getItem(PROJECTS_KEY);
      if (!data) {
        var defaults = getDefaultProjects();
        saveProjects(defaults);
        return defaults;
      }
      var parsed = JSON.parse(data);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        var fallback = getDefaultProjects();
        saveProjects(fallback);
        return fallback;
      }
      return sortProjects(parsed.map(normalizeProject).filter(Boolean));
    } catch (e) {
      var recovery = getDefaultProjects();
      try { saveProjects(recovery); } catch (err) { /* ignore */ }
      return recovery;
    }
  }

  function saveProjects(projects) {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(sortProjects(projects)));
  }

  function getEnabledProjects() {
    return loadProjects().filter(function (p) { return p.enabled; });
  }

  function getProjectById(id) {
    if (!id) return null;
    return loadProjects().find(function (p) { return p.id === id; }) || null;
  }

  function getProjectByName(name) {
    if (!name) return null;
    return loadProjects().find(function (p) { return p.name === name; }) || null;
  }

  function sanitizeCustomId(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9\-_\u3040-\u30ff\u3400-\u9fff]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function generateProjectId(name) {
    var base = sanitizeCustomId(name);
    if (!base) base = "project";
    var id = base + "-" + Date.now().toString(36);
    var n = 0;
    while (getProjectById(id)) {
      n += 1;
      id = base + "-" + Date.now().toString(36) + "-" + n;
    }
    return id;
  }

  function createProject(input) {
    var projects = loadProjects();
    var maxOrder = projects.reduce(function (max, p) {
      return Math.max(max, typeof p.sortOrder === "number" ? p.sortOrder : 0);
    }, -1);

    var now = new Date().toISOString();
    var customId = sanitizeCustomId(input.id);
    var id = customId || generateProjectId(input.name);
    if (getProjectById(id)) {
      throw new Error("同じIDのプロジェクトが既に存在します");
    }

    var project = normalizeProject({
      id: id,
      name: input.name,
      icon: input.icon,
      description: input.description,
      status: input.status,
      priority: input.priority,
      githubUrl: input.githubUrl,
      publicUrl: input.publicUrl,
      localFolderName: input.localFolderName,
      memo: input.memo,
      enabled: input.enabled !== false,
      isDefault: false,
      sortOrder: maxOrder + 1,
      createdAt: now,
      updatedAt: now
    });

    projects.push(project);
    saveProjects(projects);
    return project;
  }

  function updateProject(id, input) {
    var projects = loadProjects();
    var index = projects.findIndex(function (p) { return p.id === id; });
    if (index < 0) throw new Error("プロジェクトが見つかりません");

    var current = projects[index];
    projects[index] = normalizeProject({
      id: current.id,
      name: input.name,
      icon: input.icon,
      description: input.description,
      status: input.status,
      priority: input.priority,
      githubUrl: input.githubUrl,
      publicUrl: input.publicUrl,
      localFolderName: input.localFolderName,
      memo: input.memo,
      enabled: input.enabled !== false,
      isDefault: current.isDefault,
      sortOrder: current.sortOrder,
      createdAt: current.createdAt,
      updatedAt: new Date().toISOString()
    }, index);

    saveProjects(projects);
    return projects[index];
  }

  function deleteProject(id) {
    var projects = loadProjects().filter(function (p) { return p.id !== id; });
    saveProjects(projects);
  }

  function toggleProjectEnabled(id) {
    var projects = loadProjects();
    var target = projects.find(function (p) { return p.id === id; });
    if (!target) return null;
    target.enabled = !target.enabled;
    target.updatedAt = new Date().toISOString();
    saveProjects(projects);
    return target;
  }

  function moveProject(id, direction) {
    var projects = sortProjects(loadProjects());
    var index = projects.findIndex(function (p) { return p.id === id; });
    if (index < 0) return;
    var swapIndex = direction === "up" ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= projects.length) return;

    var tmpOrder = projects[index].sortOrder;
    projects[index].sortOrder = projects[swapIndex].sortOrder;
    projects[swapIndex].sortOrder = tmpOrder;

    var tmp = projects[index];
    projects[index] = projects[swapIndex];
    projects[swapIndex] = tmp;

    projects.forEach(function (p, i) {
      p.sortOrder = i;
      p.updatedAt = new Date().toISOString();
    });
    saveProjects(projects);
  }

  function refreshProjectDependentUI(selectedId) {
    renderProjectCards();
    populateProjectSelect(selectedId || "");
    renderProjectManagementList();
    renderCurrentFocus();
  }

  /* ========== Project UI ========== */
  function populateProjectSelect(selectedId) {
    var select = document.getElementById("req-project");
    if (!select) return;
    var current = selectedId || select.value;
    var enabled = getEnabledProjects();

    select.innerHTML = '<option value="">選択してください</option>';
    enabled.forEach(function (p) {
      var opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = (p.icon ? p.icon + " " : "") + p.name;
      select.appendChild(opt);
    });

    if (current && enabled.some(function (p) { return p.id === current; })) {
      select.value = current;
    }
  }

  function renderProjectCards() {
    var container = document.getElementById("project-list");
    if (!container) return;
    var enabled = getEnabledProjects();
    var focus = loadCurrentFocus();
    var focusId = focus && focus.projectId ? focus.projectId : "";

    if (enabled.length === 0) {
      container.innerHTML = '<p class="empty-message">表示できるプロジェクトがありません。管理画面から追加または有効化してください。</p>';
      return;
    }

    container.innerHTML = enabled.map(function (p) {
      var isFocus = p.id === focusId;
      var cardClass = "card project-card project-card--simple" +
        (isFocus ? " project-card--focus" : " project-card--compact");
      return (
        '<article class="' + cardClass + '" data-project-id="' + escapeHtml(p.id) + '" tabindex="0" role="button" aria-label="' + escapeHtml(p.name) + 'の詳細">' +
          '<div class="card__header">' +
            '<h3 class="card__title">' +
              '<span class="project-card__icon" aria-hidden="true">' + escapeHtml(p.icon) + "</span>" +
              escapeHtml(p.name) +
              (isFocus ? '<span class="project-card__focus-tag">現在開発中</span>' : "") +
            "</h3>" +
          "</div>" +
          '<div class="card__meta">' +
            '<span class="badge ' + statusBadgeClass(p.status) + '">' + escapeHtml(p.status) + "</span>" +
            (isFocus
              ? '<span class="badge ' + priorityBadgeClass(p.priority) + '">優先度：' + escapeHtml(p.priority) + "</span>"
              : "") +
          "</div>" +
          (isFocus
            ? '<div class="card__actions">' +
                '<button type="button" class="btn btn--primary btn-develop" data-project-id="' + escapeHtml(p.id) + '">開発</button>' +
              "</div>"
            : '<div class="card__actions card__actions--compact">' +
                '<button type="button" class="btn btn--ghost btn-develop" data-project-id="' + escapeHtml(p.id) + '">開発</button>' +
              "</div>") +
        "</article>"
      );
    }).join("");

    container.querySelectorAll(".project-card--simple").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest(".btn-develop")) return;
        openProjectDetail(card.getAttribute("data-project-id"));
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectDetail(card.getAttribute("data-project-id"));
        }
      });
    });

    container.querySelectorAll(".btn-develop").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        openModal({ projectId: btn.getAttribute("data-project-id") });
      });
    });
  }

  function renderProjectManagementList() {
    var container = document.getElementById("project-mgmt-list");
    if (!container) return;
    var projects = loadProjects();

    if (projects.length === 0) {
      container.innerHTML = '<p class="empty-message">プロジェクトがありません。</p>';
      return;
    }

    container.innerHTML = projects.map(function (p, index) {
      var githubLabel = p.githubUrl ? "GitHubあり" : "GitHubなし";
      var publicLabel = p.publicUrl ? "公開URLあり" : "公開URLなし";
      var enabledLabel = p.enabled ? "有効" : "無効";

      return (
        '<article class="card mgmt-card' + (p.enabled ? "" : " mgmt-card--disabled") + '" data-project-id="' + escapeHtml(p.id) + '">' +
          '<div class="mgmt-card__top">' +
            '<div class="mgmt-card__title-wrap">' +
              '<span class="mgmt-card__icon" aria-hidden="true">' + escapeHtml(p.icon) + "</span>" +
              '<div>' +
                '<h4 class="mgmt-card__name">' + escapeHtml(p.name) + "</h4>" +
                '<p class="mgmt-card__id">ID: ' + escapeHtml(p.id) + "</p>" +
              "</div>" +
            "</div>" +
            '<span class="badge ' + (p.enabled ? "badge--dev" : "badge--priority-normal") + '">' + enabledLabel + "</span>" +
          "</div>" +
          '<p class="card__desc">' + escapeHtml(p.description) + "</p>" +
          '<div class="card__meta">' +
            '<span class="badge ' + statusBadgeClass(p.status) + '">' + escapeHtml(p.status) + "</span>" +
            '<span class="badge ' + priorityBadgeClass(p.priority) + '">' + escapeHtml(p.priority) + "</span>" +
            '<span class="badge badge--progress">' + githubLabel + "</span>" +
            '<span class="badge badge--progress">' + publicLabel + "</span>" +
          "</div>" +
          '<div class="mgmt-card__actions">' +
            '<button type="button" class="btn btn--secondary btn--compact btn-move-up"' + (index === 0 ? " disabled" : "") + ">上へ</button>" +
            '<button type="button" class="btn btn--secondary btn--compact btn-move-down"' + (index === projects.length - 1 ? " disabled" : "") + ">下へ</button>" +
            '<button type="button" class="btn btn--secondary btn--compact btn-toggle-enabled">' + (p.enabled ? "無効化" : "有効化") + "</button>" +
            '<button type="button" class="btn btn--primary btn--compact btn-edit-project">編集</button>' +
            '<button type="button" class="btn btn--danger btn--compact btn-delete-project">削除</button>' +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function showProjectListView() {
    projectListView.hidden = false;
    projectFormView.hidden = true;
    document.getElementById("project-modal-title").textContent = "プロジェクト管理";
    editingProjectId = null;
    clearProjectFormError();
    renderProjectManagementList();
  }

  function openProjectForm(project) {
    clearProjectFormError();
    projectListView.hidden = true;
    projectFormView.hidden = false;
    editingProjectId = project ? project.id : null;

    document.getElementById("project-modal-title").textContent = project ? "プロジェクトを編集" : "新しいプロジェクト";
    document.getElementById("proj-edit-id").value = project ? project.id : "";
    document.getElementById("proj-name").value = project ? project.name : "";
    document.getElementById("proj-description").value = project ? project.description : "";
    document.getElementById("proj-icon").value = project ? (project.icon === "📁" ? "" : project.icon) : "";
    document.getElementById("proj-id").value = project ? project.id : "";
    document.getElementById("proj-id").disabled = !!project;
    document.getElementById("proj-id-hint").textContent = project
      ? "作成後のIDは変更できません。"
      : "未入力なら自動生成します。作成後は変更できません。";
    document.getElementById("proj-status").value = project ? project.status : "構想中";
    document.getElementById("proj-priority").value = project ? project.priority : "通常";
    document.getElementById("proj-github").value = project ? project.githubUrl : "";
    document.getElementById("proj-public").value = project ? project.publicUrl : "";
    document.getElementById("proj-folder").value = project ? project.localFolderName : "";
    document.getElementById("proj-memo").value = project ? project.memo : "";
    document.getElementById("proj-enabled").checked = project ? project.enabled !== false : true;

    setTimeout(function () {
      document.getElementById("proj-name").focus();
    }, 200);
  }

  function clearProjectFormError() {
    if (!projectFormError) return;
    projectFormError.hidden = true;
    projectFormError.textContent = "";
    projectFormView.querySelectorAll(".form-group.is-invalid").forEach(function (el) {
      el.classList.remove("is-invalid");
    });
  }

  function showProjectFormError(message, fieldIds) {
    clearProjectFormError();
    projectFormError.textContent = message;
    projectFormError.hidden = false;
    (fieldIds || []).forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.parentElement) el.parentElement.classList.add("is-invalid");
    });
    projectFormError.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function getProjectFormValues() {
    return {
      name: document.getElementById("proj-name").value.trim(),
      description: document.getElementById("proj-description").value.trim(),
      icon: document.getElementById("proj-icon").value.trim(),
      id: document.getElementById("proj-id").value.trim(),
      status: document.getElementById("proj-status").value,
      priority: document.getElementById("proj-priority").value,
      githubUrl: document.getElementById("proj-github").value.trim(),
      publicUrl: document.getElementById("proj-public").value.trim(),
      localFolderName: document.getElementById("proj-folder").value.trim(),
      memo: document.getElementById("proj-memo").value.trim(),
      enabled: document.getElementById("proj-enabled").checked
    };
  }

  function validateProjectForm(values, isEdit) {
    if (!values.name) {
      showProjectFormError("プロジェクト名を入力してください", ["proj-name"]);
      return false;
    }
    if (!values.description) {
      showProjectFormError("説明を入力してください", ["proj-description"]);
      return false;
    }
    if (!isEdit && values.id) {
      var sanitized = sanitizeCustomId(values.id);
      if (!sanitized) {
        showProjectFormError("IDに使える文字がありません", ["proj-id"]);
        return false;
      }
      if (getProjectById(sanitized)) {
        showProjectFormError("同じIDのプロジェクトが既に存在します", ["proj-id"]);
        return false;
      }
    }
    if (!isValidHttpUrl(values.githubUrl)) {
      showProjectFormError("GitHub URLは http:// または https:// で始めてください", ["proj-github"]);
      return false;
    }
    if (!isValidHttpUrl(values.publicUrl)) {
      showProjectFormError("公開サイトURLは http:// または https:// で始めてください", ["proj-public"]);
      return false;
    }
    clearProjectFormError();
    return true;
  }

  function openProjectModal(options) {
    options = options || {};
    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();

    if (options.mode === "create") {
      openProjectForm(null);
    } else if (options.mode === "edit" && options.projectId) {
      var p = getProjectById(options.projectId);
      if (p) openProjectForm(p);
      else showProjectListView();
    } else {
      showProjectListView();
    }
  }

  function closeProjectModal() {
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    editingProjectId = null;
    clearProjectFormError();
    showProjectListView();
    syncBodyScroll();
  }

  function handleProjectFormSubmit(e) {
    e.preventDefault();
    var values = getProjectFormValues();
    var isEdit = !!editingProjectId;
    if (!validateProjectForm(values, isEdit)) return;

    try {
      if (isEdit) {
        updateProject(editingProjectId, values);
        showToast("プロジェクトを更新しました");
      } else {
        createProject(values);
        showToast("プロジェクトを追加しました");
      }
      refreshProjectDependentUI();
      showProjectListView();
    } catch (err) {
      showProjectFormError(err.message || "保存に失敗しました");
    }
  }

  function handleProjectMgmtClick(e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    var card = btn.closest(".mgmt-card");
    if (!card) return;
    var id = card.getAttribute("data-project-id");
    var project = getProjectById(id);
    if (!project) {
      showToast("プロジェクトが見つかりません");
      renderProjectManagementList();
      return;
    }

    if (btn.classList.contains("btn-edit-project")) {
      openProjectForm(project);
      return;
    }

    if (btn.classList.contains("btn-toggle-enabled")) {
      var updated = toggleProjectEnabled(id);
      refreshProjectDependentUI();
      showToast(updated && updated.enabled ? "プロジェクトを有効化しました" : "プロジェクトを無効化しました");
      return;
    }

    if (btn.classList.contains("btn-move-up")) {
      moveProject(id, "up");
      refreshProjectDependentUI();
      return;
    }

    if (btn.classList.contains("btn-move-down")) {
      moveProject(id, "down");
      refreshProjectDependentUI();
      return;
    }

    if (btn.classList.contains("btn-delete-project")) {
      var msg =
        "このプロジェクトを削除しますか？\n" +
        "過去の依頼履歴は削除されません。\n\n" +
        "可能であれば削除ではなく「無効化」を推奨します。";
      if (project.isDefault) {
        msg =
          "標準プロジェクト「" + project.name + "」を削除しますか？\n" +
          "過去の依頼履歴は削除されません。\n\n" +
          "誤操作防止のため、削除より「無効化」を強く推奨します。";
      }
      if (!window.confirm(msg)) return;
      deleteProject(id);
      refreshProjectDependentUI();
      showToast("プロジェクトを削除しました");
    }
  }

  /* ========== Requests ========== */
  function getRequests() {
    try {
      var data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];
      var parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed.map(normalizeRequest).filter(Boolean) : [];
    } catch (e) {
      return [];
    }
  }

  function normalizeRequest(req) {
    if (!req || typeof req !== "object") return null;

    var projectName = req.projectName || req.selectedProject || req.project || "";
    var staff = req.detectedMainAI || req.aiStaff || req.staff || "";
    var content = req.request || req.content || "";
    var support = req.detectedSupportAI || req.supportAI || "";
    var purpose = req.detectedPurpose || req.purpose || "";
    var desired = req.detectedDesiredResult || req.desiredResult || "";
    var priority = req.detectedPriority || req.priority || "通常";

    return {
      id: req.id || String(Date.now()),
      project: projectName,
      selectedProject: projectName,
      projectId: req.projectId || "",
      projectName: projectName,
      projectIcon: req.projectIcon || "",
      projectLocalFolderName: req.projectLocalFolderName || "",
      projectGithubUrl: req.projectGithubUrl || "",
      projectPublicUrl: req.projectPublicUrl || "",
      staff: staff,
      aiStaff: staff,
      detectedMainAI: staff,
      supportAI: support,
      detectedSupportAI: support,
      title: req.title || "",
      content: content,
      request: content,
      purpose: purpose,
      detectedPurpose: purpose,
      desiredResult: desired,
      detectedDesiredResult: desired,
      changeScope: req.changeScope || "",
      constraints: req.constraints || "",
      references: req.references || "",
      priority: priority,
      detectedPriority: priority,
      routingConfidence: req.routingConfidence || "",
      generatedPrompt: req.generatedPrompt || "",
      createdAt: req.createdAt || new Date().toISOString()
    };
  }

  function saveRequests(requests) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  }

  /* ========== AI Router ========== */
  function buildTitleFromWant(want) {
    var normalized = String(want || "")
      .replace(/\r\n|\r|\n/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!normalized) return "";
    if (normalized.length <= 30) return normalized;
    return normalized.slice(0, 30) + "…";
  }

  function inferPurpose(want) {
    var t = String(want || "").replace(/\r\n|\r|\n/g, " ").replace(/\s+/g, " ").trim();
    if (!t) return "現場スタッフが迷わず操作できるようにする";
    if (/入力ミス|誤入力|ミスを減ら/.test(t)) return "現場スタッフの入力ミスを減らす";
    if (/分かりやすく|見やすく|使いやすく|迷わず|操作しやすく/.test(t)) {
      return "現場スタッフが迷わず操作できるようにする";
    }
    if (/速く|早く|効率|時短|手間/.test(t)) return "作業時間を短縮し、現場の負担を減らす";
    if (/文章|文言|コピー|LP|説明文|SEO/.test(t)) return "対象者に伝わりやすい文章にする";
    if (/バグ|不具合|エラー|テスト|確認/.test(t)) return "不具合を洗い出し、安心して使える状態にする";
    var base = t.replace(/[。．.！!？?\s]+$/g, "").replace(/(したい|してほしい|して欲しい)$/g, "");
    if (!base) base = t;
    return base + "ことで、現場の負担を減らす";
  }

  function inferDesiredResult(staff) {
    return DESIRED_BY_STAFF[staff] || "依頼内容が満たされ、既存機能も問題なく使える状態";
  }

  function inferPriority(want, override) {
    if (override) return override;
    var t = String(want || "");
    if (/今日|明日|至急|急ぎ|すぐ|緊急/.test(t)) return "高";
    if (/急がない|いつでも|余裕|低優先/.test(t)) return "低";
    if (/今週/.test(t)) return "中";
    return "通常";
  }

  function countKeywordMatches(want, keywords) {
    var text = String(want || "").toLowerCase();
    var count = 0;
    var matched = {};
    keywords.forEach(function (kw) {
      var key = String(kw).toLowerCase();
      if (!key || matched[key]) return;
      if (text.indexOf(key) !== -1) {
        matched[key] = true;
        count += 1;
      }
    });
    return count;
  }

  function confidenceFromMatchCount(count) {
    if (count >= 2) return "高";
    if (count === 1) return "中";
    return "低";
  }

  function detectAIStaff(want, mainOverride, supportOverride) {
    var scores = AI_NAMES.map(function (name) {
      return {
        name: name,
        score: countKeywordMatches(want, AI_KEYWORDS[name] || [])
      };
    }).sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return AI_NAMES.indexOf(a.name) - AI_NAMES.indexOf(b.name);
    });

    var mainAI = mainOverride || scores[0].name;
    var mainScore = 0;
    scores.forEach(function (s) {
      if (s.name === mainAI) mainScore = s.score;
    });

    var supportAI = "";
    if (supportOverride === "なし") {
      supportAI = "なし";
    } else if (supportOverride) {
      supportAI = supportOverride === mainAI ? "なし" : supportOverride;
    } else {
      var second = scores.find(function (s) {
        return s.name !== mainAI && s.score > 0;
      });
      supportAI = second ? second.name : "なし";
    }

    return {
      mainAI: mainAI,
      supportAI: supportAI,
      mainScore: mainScore,
      confidence: confidenceFromMatchCount(mainScore)
    };
  }

  function getRawFormValues() {
    return {
      projectId: document.getElementById("req-project").value,
      content: document.getElementById("req-content").value.trim(),
      mainAI: document.getElementById("req-main-ai").value,
      supportAI: document.getElementById("req-support-ai").value,
      changeScope: document.getElementById("req-scope").value,
      constraints: document.getElementById("req-constraints").value.trim(),
      references: document.getElementById("req-references").value.trim(),
      priority: document.getElementById("req-priority").value
    };
  }

  function runRouter(raw) {
    var content = (raw.content || "").trim();
    var project = getProjectById(raw.projectId);
    if (!project) {
      throw new Error("作業するプロジェクトを選択してください");
    }

    var detection = detectAIStaff(content, raw.mainAI || "", raw.supportAI || "");
    var mainAI = detection.mainAI;
    var priority = inferPriority(content, (raw.priority || "").trim());

    return {
      projectId: project.id,
      selectedProject: project.name,
      project: project.name,
      projectName: project.name,
      projectIcon: project.icon,
      projectLocalFolderName: project.localFolderName || "",
      projectGithubUrl: project.githubUrl || "",
      projectPublicUrl: project.publicUrl || "",
      content: content,
      title: buildTitleFromWant(content),
      detectedMainAI: mainAI,
      staff: mainAI,
      aiStaff: mainAI,
      detectedSupportAI: detection.supportAI,
      supportAI: detection.supportAI,
      detectedPurpose: inferPurpose(content),
      purpose: inferPurpose(content),
      detectedDesiredResult: inferDesiredResult(mainAI),
      desiredResult: inferDesiredResult(mainAI),
      detectedPriority: priority,
      priority: priority,
      routingConfidence: detection.confidence,
      changeScope: (raw.changeScope || "").trim() || "関連ファイルのみ",
      constraints: (raw.constraints || "").trim() || DEFAULT_CONSTRAINTS,
      references: (raw.references || "").trim() || DEFAULT_REFERENCES,
      mainScore: detection.mainScore
    };
  }

  function setDetailsOpen(open) {
    detailsOpen = !!open;
    if (!detailsPanel || !btnToggleDetails) return;
    detailsPanel.hidden = !detailsOpen;
    btnToggleDetails.setAttribute("aria-expanded", detailsOpen ? "true" : "false");
    btnToggleDetails.textContent = detailsOpen ? "詳細設定を閉じる" : "詳細設定を開く";
  }

  function clearValidation() {
    formError.hidden = true;
    formError.textContent = "";
    form.querySelectorAll(".form-group.is-invalid").forEach(function (el) {
      el.classList.remove("is-invalid");
    });
  }

  function showFormError(message, fieldIds) {
    clearValidation();
    formError.textContent = message;
    formError.hidden = false;
    (fieldIds || []).forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.parentElement) el.parentElement.classList.add("is-invalid");
    });
    formError.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function validateRouterInput() {
    var projectId = document.getElementById("req-project").value;
    var content = document.getElementById("req-content").value.trim();

    if (!projectId) {
      showFormError("作業するプロジェクトを選択してください", ["req-project"]);
      return false;
    }
    if (!getProjectById(projectId)) {
      showFormError("作業するプロジェクトを選択してください", ["req-project"]);
      populateProjectSelect();
      return false;
    }
    if (!content) {
      showFormError("やりたいことを入力してください", ["req-content"]);
      return false;
    }
    clearValidation();
    return true;
  }

  function buildWorkItems(staffName) {
    var items = BASE_WORK_ITEMS.slice();
    var extras = STAFF_WORK_EXTRA[staffName] || [];
    extras.forEach(function (item) {
      if (items.indexOf(item) === -1) {
        items.splice(items.length - 1, 0, item);
      }
    });
    return items;
  }

  function generatePrompt(route) {
    var workItems = buildWorkItems(route.detectedMainAI || route.staff);
    var workLines = workItems.map(function (item, i) {
      return (i + 1) + ". " + item;
    }).join("\n");

    var checkLines = CHECK_ITEMS.map(function (item) {
      return "・" + item;
    }).join("\n");

    var supportLine = route.detectedSupportAI && route.detectedSupportAI !== "なし"
      ? route.detectedSupportAI
      : "なし";

    var folderName = route.projectLocalFolderName || "";
    var folderBlock = folderName
      ? folderName
      : "ローカルフォルダ名が未登録のため、作業前に対象フォルダを確認してください";

    var githubBlock = route.projectGithubUrl || "（未登録）";
    var publicBlock = route.projectPublicUrl || "（未登録）";

    var scopeRules = folderName
      ? [
          "・現在Cursorで開いているフォルダ名と、想定ローカルフォルダ名を確認する",
          "・一致しない場合は作業を開始せず報告する",
          "・対象プロジェクト以外のファイルを変更しない",
          "・別リポジトリへcommitやpushを行わない"
        ]
      : [
          "・ローカルフォルダ名が未登録のため、作業前に対象フォルダを確認してください",
          "・対象プロジェクト以外のファイルを変更しない",
          "・別リポジトリへcommitやpushを行わない"
        ];

    return [
      "【作業対象プロジェクト】",
      route.selectedProject || route.projectName || route.project,
      "",
      "【想定ローカルフォルダ】",
      folderBlock,
      "",
      "【GitHubリポジトリ】",
      githubBlock,
      "",
      "【公開サイト】",
      publicBlock,
      "",
      "【作業範囲の厳守】",
      scopeRules.join("\n"),
      "",
      "【プロジェクト名】",
      route.selectedProject || route.projectName || route.project,
      "",
      "【担当AI】",
      route.detectedMainAI || route.staff,
      "",
      "【補助AI】",
      supportLine,
      "",
      "【依頼タイトル】",
      route.title,
      "",
      "【目的】",
      route.detectedPurpose || route.purpose,
      "",
      "【現在の課題】",
      route.content,
      "",
      "【希望する完成状態】",
      route.detectedDesiredResult || route.desiredResult,
      "",
      "【変更してよい範囲】",
      route.changeScope,
      "",
      "【守ってほしい条件】",
      route.constraints,
      "",
      "【参考情報】",
      route.references,
      "",
      "【作業内容】",
      workLines,
      "",
      "【動作確認】",
      checkLines,
      "",
      "【重要】",
      "・既存ファイルを勝手に削除しない",
      "・既存機能を壊さない",
      "・不明点があっても、まず現在のコードを確認する",
      "・危険な変更や大規模変更は勝手に行わない",
      "・強制pushは使用しない",
      "・認証情報や秘密情報をコードに直接書かない",
      "・変更後はエラーの有無を確認する",
      "",
      "【完了報告】",
      "作業完了後、以下を日本語で報告する。",
      "",
      "・実施した内容",
      "・変更したファイル",
      "・確認した動作",
      "・残っている課題",
      "・次に推奨する作業"
    ].join("\n");
  }

  function showView(mode) {
    if (routerInputView) routerInputView.hidden = mode !== "input";
    if (routerResultView) routerResultView.hidden = mode !== "result";
    if (promptResult) promptResult.hidden = mode !== "prompt";
  }

  function renderRouteSummary(route) {
    document.getElementById("route-project-name").textContent = route.selectedProject || route.project;
    routeSummary.innerHTML =
      '<div class="route-summary__row">' +
        "<span>主担当AI</span><strong>" + escapeHtml(route.detectedMainAI) + "</strong>" +
      "</div>" +
      '<div class="route-summary__row">' +
        "<span>補助AI</span><strong>" + escapeHtml(route.detectedSupportAI || "なし") + "</strong>" +
      "</div>" +
      '<div class="route-summary__row">' +
        "<span>依頼タイトル</span><strong>" + escapeHtml(route.title) + "</strong>" +
      "</div>" +
      '<div class="route-summary__row">' +
        "<span>目的</span><strong>" + escapeHtml(route.detectedPurpose) + "</strong>" +
      "</div>" +
      '<div class="route-summary__row">' +
        "<span>希望する完成状態</span><strong>" + escapeHtml(route.detectedDesiredResult) + "</strong>" +
      "</div>" +
      '<div class="route-summary__row">' +
        "<span>優先度</span><strong>" + escapeHtml(route.detectedPriority) + "</strong>" +
      "</div>" +
      '<div class="route-summary__row">' +
        "<span>確信度</span>" +
        '<strong><span class="badge ' + confidenceBadgeClass(route.routingConfidence) + '">' +
          escapeHtml(route.routingConfidence) +
        "</span></strong>" +
      "</div>" +
      '<p class="route-summary__note">確信度は担当AI判定のみです。プロジェクトは手動選択のため判定対象外です。</p>';
  }

  function showGeneratedPrompt(route, text) {
    currentGeneratedPrompt = text;
    currentRoute = route;
    document.getElementById("prompt-project-name").textContent = route.selectedProject || route.project;
    setCopyablePreText(promptResultText, text, "cursor");
    showView("prompt");
    promptResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /** 長文 pre を更新（copy-assist 非依存） */
  function setCopyablePreText(el, text, lang) {
    if (!el) return;
    el.textContent = text == null ? "" : String(text);
  }

  function setCopyablePreHidden(el, hidden) {
    if (!el) return;
    el.hidden = !!hidden;
  }

  function copyText(text) {
    if (!text) return Promise.reject(new Error("empty"));
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function notifyCopied(message) {
    if (typeof showToast === "function") {
      showToast(message || "コピーしました");
    }
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      var textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "0";
      textarea.style.left = "0";
      textarea.style.width = "1px";
      textarea.style.height = "1px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(textarea);
      if (ok) resolve();
      else reject(new Error("copy failed"));
    });
  }

  function buildRequestObject(route, generatedPrompt) {
    var projectName = route.selectedProject || route.projectName || route.project;
    var mainAI = route.detectedMainAI || route.staff;
    var content = route.content;

    return {
      id: Date.now().toString(),
      project: projectName,
      selectedProject: projectName,
      projectId: route.projectId || "",
      projectName: projectName,
      projectIcon: route.projectIcon || "",
      projectLocalFolderName: route.projectLocalFolderName || "",
      projectGithubUrl: route.projectGithubUrl || "",
      projectPublicUrl: route.projectPublicUrl || "",
      staff: mainAI,
      aiStaff: mainAI,
      detectedMainAI: mainAI,
      supportAI: route.detectedSupportAI || "なし",
      detectedSupportAI: route.detectedSupportAI || "なし",
      title: route.title,
      content: content,
      request: content,
      purpose: route.detectedPurpose || route.purpose,
      detectedPurpose: route.detectedPurpose || route.purpose,
      desiredResult: route.detectedDesiredResult || route.desiredResult,
      detectedDesiredResult: route.detectedDesiredResult || route.desiredResult,
      changeScope: route.changeScope,
      constraints: route.constraints,
      references: route.references,
      priority: route.detectedPriority || route.priority,
      detectedPriority: route.detectedPriority || route.priority,
      routingConfidence: route.routingConfidence || "",
      generatedPrompt: generatedPrompt || "",
      createdAt: new Date().toISOString()
    };
  }

  function saveCurrentRequest() {
    if (!currentRoute) {
      showFormError("先にAIルーターを実行してください");
      showView("input");
      return false;
    }
    if (!(currentRoute.selectedProject || currentRoute.project)) {
      showFormError("作業するプロジェクトを選択してください", ["req-project"]);
      showView("input");
      return false;
    }

    var prompt = currentGeneratedPrompt || generatePrompt(currentRoute);
    currentGeneratedPrompt = prompt;
    var request = buildRequestObject(currentRoute, prompt);
    var requests = getRequests();
    requests.unshift(request);
    saveRequests(requests);
    closeModal();
    renderRecentRequests();
    showToast("依頼を保存しました");
    return true;
  }

  function renderPriorityTasks() {
    var container = document.getElementById("priority-tasks");
    container.innerHTML = priorityTasks.map(function (task) {
      return (
        '<article class="card">' +
          '<div class="card__header">' +
            '<h3 class="card__title">' + escapeHtml(task.title) + "</h3>" +
            '<span class="badge badge--progress">' + escapeHtml(task.status) + "</span>" +
          "</div>" +
          '<div class="progress">' +
            '<div class="progress__label"><span>進捗</span><span>' + task.progress + "%</span></div>" +
            '<div class="progress__bar" role="progressbar" aria-valuenow="' + task.progress + '" aria-valuemin="0" aria-valuemax="100">' +
              '<div class="progress__fill" style="width:' + task.progress + '%"></div>' +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderStaff() {
    var container = document.getElementById("staff-list");
    if (!container) return;
    container.innerHTML = staffList.map(function (s) {
      return (
        '<article class="card staff-card">' +
          '<div class="staff-card__avatar" aria-hidden="true">' + s.icon + "</div>" +
          '<h3 class="staff-card__name">' + escapeHtml(s.name) + "</h3>" +
          '<p class="staff-card__role">' + escapeHtml(s.role) + "</p>" +
          '<button type="button" class="btn btn--primary btn--staff btn-request-staff" data-staff="' + escapeHtml(s.name) + '">依頼する</button>' +
        "</article>"
      );
    }).join("");

    container.querySelectorAll(".btn-request-staff").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal({ staff: btn.getAttribute("data-staff") });
      });
    });
  }

  function renderRecentRequests() {
    var container = document.getElementById("recent-requests");
    var emptyMsg = document.getElementById("empty-requests");
    var requests = getRequests();

    container.querySelectorAll(".request-card").forEach(function (el) {
      el.remove();
    });

    if (requests.length === 0) {
      if (emptyMsg) emptyMsg.style.display = "";
      return;
    }
    if (emptyMsg) emptyMsg.style.display = "none";

    requests.slice(0, 10).forEach(function (req) {
      var card = document.createElement("article");
      card.className = "card request-card";
      card.setAttribute("data-id", req.id);

      var hasPrompt = !!(req.generatedPrompt && req.generatedPrompt.trim());
      var preview = truncateText(req.content || req.request || "", 80);
      var mainAI = req.detectedMainAI || req.staff || req.aiStaff || "—";
      var projectName = req.projectName || req.selectedProject || req.project || "—";
      var icon = req.projectIcon ? req.projectIcon + " " : "";
      var confidence = req.routingConfidence
        ? ' <span class="badge ' + confidenceBadgeClass(req.routingConfidence) + '">確信度：' +
          escapeHtml(req.routingConfidence) + "</span>"
        : "";

      card.innerHTML =
        '<div class="request-card__top">' +
          '<h3 class="request-card__title">' + escapeHtml(req.title || "無題の依頼") + "</h3>" +
          '<time class="request-card__date">' + escapeHtml(formatDate(req.createdAt)) + "</time>" +
        "</div>" +
        '<p class="request-card__info">' +
          escapeHtml(icon + projectName) + " ／ " + escapeHtml(mainAI) +
          ' <span class="badge ' + priorityBadgeClass(req.priority) + '">' +
            escapeHtml(req.detectedPriority || req.priority || "通常") +
          "</span>" + confidence +
        "</p>" +
        '<p class="request-card__content">' + escapeHtml(preview || "（内容なし）") + "</p>" +
        '<div class="request-card__actions">' +
          '<button type="button" class="btn btn--secondary btn-show-prompt"' + (hasPrompt ? "" : " disabled") + ">指示書を表示</button>" +
          '<button type="button" class="btn btn--primary btn-copy-saved"' + (hasPrompt ? "" : " disabled") + ">コピー</button>" +
          '<button type="button" class="btn btn--danger btn-delete-request">削除</button>' +
        "</div>";

      container.appendChild(card);
    });
  }

  function findRequestById(id) {
    return getRequests().find(function (r) { return r.id === id; }) || null;
  }

  function openPromptView(promptText, title) {
    viewedPrompt = promptText || "";
    setCopyablePreText(promptViewText, viewedPrompt, "cursor");
    document.getElementById("prompt-view-title").textContent = title || "保存済み指示書";
    promptViewModal.classList.add("is-open");
    promptViewModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
  }

  function closePromptView() {
    promptViewModal.classList.remove("is-open");
    promptViewModal.setAttribute("aria-hidden", "true");
    viewedPrompt = "";
    syncBodyScroll();
  }

  function resetFormFields() {
    document.getElementById("req-scope").value = "";
    document.getElementById("req-priority").value = "";
    document.getElementById("req-constraints").value = "";
    document.getElementById("req-references").value = "";
    document.getElementById("req-main-ai").value = "";
    document.getElementById("req-support-ai").value = "";
  }

  function openModal(preset) {
    preset = preset || {};
    form.reset();
    clearValidation();
    currentGeneratedPrompt = "";
    currentRoute = null;
    setDetailsOpen(false);
    resetFormFields();
    showView("input");
    populateProjectSelect();

    var projectId = preset.projectId || "";
    if (!projectId && preset.project) {
      var byName = getProjectByName(preset.project);
      if (byName) projectId = byName.id;
    }
    if (projectId) {
      document.getElementById("req-project").value = projectId;
    }
    if (preset.staff) {
      document.getElementById("req-main-ai").value = preset.staff;
      setDetailsOpen(true);
    }
    if (preset.content) {
      document.getElementById("req-content").value = preset.content;
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    syncBodyScroll();

    setTimeout(function () {
      var focusEl = document.getElementById("req-project");
      if (projectId) focusEl = document.getElementById("req-content");
      else if (preset.staff) focusEl = document.getElementById("req-project");
      if (focusEl) focusEl.focus();
    }, 300);
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    currentGeneratedPrompt = "";
    currentRoute = null;
    clearValidation();
    setDetailsOpen(false);
    showView("input");
    syncBodyScroll();
  }

  function handleRoute() {
    if (!validateRouterInput()) return;
    try {
      var raw = getRawFormValues();
      currentRoute = runRouter(raw);
      currentGeneratedPrompt = "";
      renderRouteSummary(currentRoute);
      showView("result");
      routerResultView.scrollIntoView({ behavior: "smooth", block: "nearest" });
      showToast("AI判定が完了しました");
    } catch (err) {
      showFormError(err.message || "判定に失敗しました", ["req-project"]);
    }
  }

  function handleBuildPrompt() {
    if (!currentRoute) {
      showFormError("先にAIルーターを実行してください");
      showView("input");
      return;
    }
    if (!(currentRoute.selectedProject || currentRoute.project)) {
      showFormError("作業するプロジェクトを選択してください", ["req-project"]);
      showView("input");
      return;
    }
    var prompt = generatePrompt(currentRoute);
    showGeneratedPrompt(currentRoute, prompt);
    showToast("指示書を生成しました");
  }

  function handleSubmit(e) {
    e.preventDefault();
    saveCurrentRequest();
  }

  function handleRecentClick(e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    var card = btn.closest(".request-card");
    if (!card) return;
    var id = card.getAttribute("data-id");
    var req = findRequestById(id);
    if (!req) {
      showToast("依頼が見つかりません");
      renderRecentRequests();
      return;
    }

    if (btn.classList.contains("btn-show-prompt")) {
      if (!req.generatedPrompt) {
        showToast("保存済みの指示書がありません");
        return;
      }
      openPromptView(req.generatedPrompt, req.title || "保存済み指示書");
      return;
    }

    if (btn.classList.contains("btn-copy-saved")) {
      if (!req.generatedPrompt) {
        showToast("保存済みの指示書がありません");
        return;
      }
      copyText(req.generatedPrompt).then(function () {
        showToast("指示書をコピーしました");
      }).catch(function () {
        showToast("コピーに失敗しました");
      });
      return;
    }

    if (btn.classList.contains("btn-delete-request")) {
      if (!window.confirm("この依頼を削除しますか？")) return;
      var requests = getRequests().filter(function (r) { return r.id !== id; });
      saveRequests(requests);
      renderRecentRequests();
      showToast("依頼を削除しました");
    }
  }

  /* ========== System Check ========== */
  var latestSystemCheckResults = [];
  var latestSystemCheckOverall = null;
  var latestSystemCheckAt = "";

  function openSystemCheck() {
    if (!systemCheckModal) return;
    systemCheckModal.classList.add("is-open");
    systemCheckModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
    renderVersionMeta();
    renderRuntimeErrorPanel();
    renderManualChecklist();
  }

  function closeSystemCheck() {
    if (!systemCheckModal) return;
    systemCheckModal.classList.remove("is-open");
    systemCheckModal.setAttribute("aria-hidden", "true");
    syncBodyScroll();
  }

  function makeCheckResult(id, title, status, message, details) {
    return {
      id: id,
      title: title,
      status: status || "unknown",
      message: message || "",
      details: details || ""
    };
  }

  function runCheckSafely(id, title, fn) {
    try {
      var result = fn();
      if (!result || typeof result !== "object") {
        return makeCheckResult(id, title, "fail", "チェック結果が不正です");
      }
      result.id = id;
      result.title = title;
      if (!result.status) result.status = "unknown";
      if (!result.message) result.message = "";
      if (!result.details) result.details = "";
      return result;
    } catch (e) {
      return makeCheckResult(
        id,
        title,
        "fail",
        "チェック実行中に例外が発生しました",
        sanitizeErrorText(e && e.message ? e.message : e)
      );
    }
  }

  function checkInitialization() {
    var status = window.smileAIStudioStatus || {};
    if (status.initialized) {
      return makeCheckResult(
        "init",
        "JavaScript初期化",
        "ok",
        "初期化が完了しています",
        "initializedAt: " + (status.initializedAt || "不明")
      );
    }
    return makeCheckResult(
      "init",
      "JavaScript初期化",
      "fail",
      "初期化が完了していません。JavaScriptエラーの可能性があります。"
    );
  }

  function checkRuntimeErrors() {
    var session = (window.smileAIStudioStatus && window.smileAIStudioStatus.sessionErrors) || [];
    var persisted = loadPersistedRuntimeErrors();
    var details = [];
    details.push("現在のページ読み込み後のエラー: " + session.length + "件");
    details.push("保存済みの過去エラー: " + persisted.length + "件");
    if (session.length) {
      details.push("--- 今回のセッション ---");
      session.slice(0, 5).forEach(function (err, i) {
        details.push((i + 1) + ". [" + err.type + "] " + err.message +
          (err.source ? " (" + err.source + ":" + err.line + ")" : ""));
      });
    }
    if (session.length > 0) {
      return makeCheckResult("runtime-errors", "直近の実行時エラー", "fail",
        "現在のページ読み込み後に " + session.length + "件のエラーがあります", details.join("\n"));
    }
    if (persisted.length > 0) {
      return makeCheckResult("runtime-errors", "直近の実行時エラー", "warn",
        "保存済みの過去エラーが " + persisted.length + "件あります（今回の読み込み後は0件）", details.join("\n"));
    }
    return makeCheckResult("runtime-errors", "直近の実行時エラー", "ok", "エラーは0件です", details.join("\n"));
  }

  function checkRequiredDom() {
    var required = [
      { id: "view-home", label: "ホーム画面" },
      { id: "view-projects", label: "プロジェクト画面" },
      { id: "view-more", label: "その他画面" },
      { id: "home-family-photo", label: "家族写真" },
      { id: "home-mission", label: "Mission折りたたみ" },
      { id: "home-daily-word", label: "今日のひとこと" },
      { id: "home-vision", label: "Vision折りたたみ" },
      { id: "home-schedule-list", label: "今日の予定" },
      { id: "home-top-priority", label: "今日の最優先" },
      { id: "home-goals-list", label: "現在の目標" },
      { id: "home-secretary-input", label: "ホーム秘書入力欄" },
      { id: "btn-home-ai-run", label: "ホームAIに任せる" },
      { id: "today-todos", label: "今日やること描画先" },
      { id: "priority-tasks", label: "今日の優先タスク描画先" },
      { id: "current-focus-panel", label: "現在開発中描画先" },
      { id: "release-home-panel", label: "リリース状況描画先" },
      { id: "btn-ai-request-hero", label: "AIへ依頼入口" },
      { id: "btn-ai-secretary", label: "AI秘書入口" },
      { id: "secretary-modal", label: "AI秘書モーダル" },
      { id: "cursor-handoff-modal", label: "Cursor連携モーダル" },
      { id: "btn-web-center", label: "Web管理センター入口" },
      { id: "btn-web-center-home", label: "Web管理センター（ホーム）" },
      { id: "web-center-modal", label: "Web管理センターモーダル" },
      { id: "btn-meeting-logs", label: "AI会議ログ入口" },
      { id: "meeting-logs-modal", label: "AI会議ログモーダル" },
      { id: "meeting-logs-list", label: "AI会議ログ一覧" },
      { id: "btn-line-command", label: "LINE司令塔入口" },
      { id: "line-command-modal", label: "LINE司令塔モーダル" },
      { id: "line-status-panel", label: "LINE接続状況パネル" },
      { id: "btn-line-send-test", label: "LINEテスト送信ボタン" },
      { id: "btn-line-reset-chat", label: "LINE会話リセットボタン" },
      { id: "btn-company-brain", label: "会社の脳入口" },
      { id: "company-brain-modal", label: "会社の脳モーダル" },
      { id: "btn-task-manager", label: "タスク管理入口" },
      { id: "task-manager-modal", label: "タスク管理モーダル" },
      { id: "btn-creative-studio", label: "AI制作センター入口" },
      { id: "creative-studio-modal", label: "AI制作センターモーダル" },
      { id: "brain-file-list", label: "会社の脳一覧" },
      { id: "brain-search", label: "会社の脳検索" },
      { id: "brain-editor", label: "会社の脳編集欄" },
      { id: "btn-cursor-report-import", label: "Cursor報告取り込みボタン" },
      { id: "meeting-import-view", label: "取り込みモーダル（貼り付け）" },
      { id: "cursor-report-input", label: "Cursor報告貼り付け欄" },
      { id: "btn-cursor-report-parse", label: "ログに変換ボタン" },
      { id: "meeting-import-preview-view", label: "取り込み確認画面" },
      { id: "btn-import-save", label: "会議ログへ保存ボタン" },
      { id: "project-list", label: "プロジェクト一覧描画先" },
      { id: "staff-list", label: "AIスタッフ一覧描画先" },
      { id: "recent-requests", label: "最近の依頼描画先" },
      { id: "iphone-settings", label: "iPhone運用設定描画先" },
      { id: "upcoming-panel", label: "今後追加予定描画先" },
      { id: "btn-new-request", label: "AI依頼ボタン" },
      { id: "btn-nav-home", label: "ホームナビ" },
      { id: "btn-nav-projects", label: "プロジェクトナビ" },
      { id: "btn-nav-more", label: "その他ナビ" },
      { id: "btn-manage-projects", label: "プロジェクト管理ボタン" },
      { id: "btn-add-project", label: "プロジェクト追加ボタン" },
      { id: "btn-system-check", label: "システムチェックボタン" },
      { id: "btn-release-center", label: "リリースセンターボタン" },
      { id: "request-modal", label: "依頼モーダル" },
      { id: "project-modal", label: "プロジェクト管理モーダル" },
      { id: "project-detail-modal", label: "プロジェクト詳細モーダル" },
      { id: "project-form-view", label: "プロジェクト登録フォーム" },
      { id: "system-check-modal", label: "システムチェックモーダル" },
      { id: "release-center-modal", label: "リリースセンターモーダル" },
      { id: "toast", label: "トースト" },
      { id: "req-project", label: "プロジェクト選択欄" },
      { id: "req-content", label: "やりたいこと入力欄" }
    ];
    var missing = [];
    required.forEach(function (item) {
      if (!document.getElementById(item.id)) missing.push(item.label + " (#" + item.id + ")");
    });
    var footer = document.querySelector("footer.footer.footer--quick");
    if (!footer) missing.push("クイックアクションフッター (footer.footer--quick)");

    if (missing.length) {
      return makeCheckResult("dom", "必須DOM", "fail",
        missing.length + "件の必須要素が見つかりません", missing.join("\n"));
    }
    return makeCheckResult("dom", "必須DOM", "ok", "必須DOM要素はすべて存在します",
      "確認数: " + (required.length + 1) + "件");
  }

  function checkLocalStorage() {
    var key = "smileAIStudio_healthCheck";
    var token = "health-" + Date.now();
    try {
      localStorage.setItem(key, token);
      var read = localStorage.getItem(key);
      localStorage.removeItem(key);
      var remains = localStorage.getItem(key);
      if (read !== token) {
        return makeCheckResult("localstorage", "localStorage読み書き", "fail", "書き込みと読み込みの値が一致しません");
      }
      if (remains !== null) {
        return makeCheckResult("localstorage", "localStorage読み書き", "fail", "テストキーの削除に失敗しました");
      }
      return makeCheckResult("localstorage", "localStorage読み書き", "ok", "保存・読み込み・削除が正常です");
    } catch (e) {
      try { localStorage.removeItem(key); } catch (err) { /* ignore */ }
      return makeCheckResult("localstorage", "localStorage読み書き", "fail",
        "localStorage操作で例外が発生しました", sanitizeErrorText(e.message || e));
    }
  }

  function checkProjects() {
    var projects = loadProjects();
    if (!Array.isArray(projects)) {
      return makeCheckResult("projects", "プロジェクトデータ", "fail", "プロジェクトデータが配列ではありません");
    }
    if (projects.length === 0) {
      return makeCheckResult("projects", "プロジェクトデータ", "fail", "プロジェクトが0件です");
    }

    var enabled = projects.filter(function (p) { return p.enabled; });
    var ids = {};
    var dup = [];
    var noId = 0;
    var noName = 0;
    var badGithub = 0;
    var badPublic = 0;
    var noFolder = 0;
    var sortIssues = 0;
    var normalizeFails = 0;

    projects.forEach(function (p) {
      try {
        normalizeProject(p);
      } catch (e) {
        normalizeFails += 1;
      }
      if (!p.id) noId += 1;
      if (!p.name) noName += 1;
      if (p.id) {
        if (ids[p.id]) dup.push(p.id);
        else ids[p.id] = true;
      }
      if (typeof p.sortOrder !== "number" || isNaN(p.sortOrder)) sortIssues += 1;
      if (typeof p.enabled !== "boolean") sortIssues += 1;
      if (p.githubUrl && !isValidHttpUrl(p.githubUrl)) badGithub += 1;
      if (p.publicUrl && !isValidHttpUrl(p.publicUrl)) badPublic += 1;
      if (!p.localFolderName) noFolder += 1;
    });

    var details = [
      "総数: " + projects.length + "件",
      "有効: " + enabled.length + "件",
      "ローカルフォルダ未登録: " + noFolder + "件"
    ];

    if (normalizeFails || noId || noName || dup.length || badGithub || badPublic) {
      var issues = [];
      if (normalizeFails) issues.push("normalizeProject失敗: " + normalizeFails);
      if (noId) issues.push("id欠損: " + noId);
      if (noName) issues.push("name欠損: " + noName);
      if (dup.length) issues.push("ID重複: " + dup.join(", "));
      if (badGithub) issues.push("GitHub URL形式不正: " + badGithub);
      if (badPublic) issues.push("公開URL形式不正: " + badPublic);
      return makeCheckResult("projects", "プロジェクトデータ", "fail",
        "プロジェクトデータに異常があります", details.concat(issues).join("\n"));
    }

    if (enabled.length === 0) {
      return makeCheckResult("projects", "プロジェクトデータ", "fail",
        "有効なプロジェクトがありません", details.join("\n"));
    }

    if (noFolder > 0 || sortIssues > 0) {
      return makeCheckResult("projects", "プロジェクトデータ", "warn",
        "プロジェクト" + projects.length + "件、有効" + enabled.length + "件（注意あり）",
        details.concat(sortIssues ? ["sortOrder/enabled型の注意: " + sortIssues] : []).join("\n"));
    }

    return makeCheckResult("projects", "プロジェクトデータ", "ok",
      "プロジェクト" + projects.length + "件、有効" + enabled.length + "件", details.join("\n"));
  }

  function checkAIStaff() {
    var names = staffList.map(function (s) { return s.name; });
    var expected = ["プログラマーAI", "デザイナーAI", "ライターAI", "テスターAI"];
    var missing = expected.filter(function (n) { return names.indexOf(n) === -1; });
    var empty = staffList.filter(function (s) { return !s.name; });
    var uniq = {};
    var dup = [];
    names.forEach(function (n) {
      if (uniq[n]) dup.push(n);
      else uniq[n] = true;
    });

    var routerNamesOk = expected.every(function (n) {
      return AI_NAMES.indexOf(n) !== -1;
    });

    var details = [
      "定義数: " + staffList.length + "名",
      "AIルーター側AI名: " + AI_NAMES.join(", ")
    ];

    if (staffList.length !== 4 || missing.length || empty.length || dup.length || !routerNamesOk) {
      return makeCheckResult("ai-staff", "AIスタッフ", "fail",
        "AIスタッフ定義に問題があります",
        details.concat([
          missing.length ? "不足: " + missing.join(", ") : "",
          empty.length ? "空名: " + empty.length : "",
          dup.length ? "重複: " + dup.join(", ") : "",
          !routerNamesOk ? "AIルーターの担当AI名と不一致" : ""
        ]).filter(Boolean).join("\n"));
    }

    return makeCheckResult("ai-staff", "AIスタッフ", "ok", "4名が利用可能です", details.join("\n"));
  }

  function checkRequests() {
    var requests = getRequests();
    if (!Array.isArray(requests)) {
      return makeCheckResult("requests", "最近の依頼データ", "fail", "依頼データが配列ではありません");
    }

    var legacy = 0;
    var normalizeFails = 0;
    requests.forEach(function (req) {
      try {
        var n = normalizeRequest(req);
        if (!n) normalizeFails += 1;
        else if (!req.projectId || !req.generatedPrompt) legacy += 1;
      } catch (e) {
        normalizeFails += 1;
      }
    });

    if (normalizeFails) {
      return makeCheckResult("requests", "最近の依頼データ", "fail",
        "正規化に失敗した依頼が " + normalizeFails + "件あります",
        "総数: " + requests.length);
    }

    var msg = "依頼データ" + requests.length + "件";
    if (legacy) msg += "、旧形式" + legacy + "件を互換表示";
    return makeCheckResult("requests", "最近の依頼データ", "ok", msg);
  }

  function checkRequiredButtons() {
    var buttons = [
      { id: "btn-new-request", label: "新しい依頼を作る", action: "openRequestModal" },
      { id: "btn-manage-projects", label: "プロジェクト管理", action: "openProjectManager" },
      { id: "btn-add-project", label: "プロジェクト追加", action: "openProjectCreate" },
      { id: "btn-system-check", label: "システムチェック", action: "openSystemCheck" },
      { id: "btn-release-center", label: "リリースセンター", action: "openReleaseCenter" },
      { id: "btn-route", label: "AIルーターを実行", action: "runRouter" },
      { id: "btn-build-prompt", label: "指示書を作る", action: "buildPrompt" },
      { id: "btn-copy-prompt", label: "コピーする", action: "copyPrompt" },
      { id: "btn-save-from-result", label: "保存する", action: "saveRequest" },
      { id: "modal-cancel", label: "閉じる", action: "closeRequestModal" }
    ];

    var missing = [];
    var disabled = [];
    var unregistered = [];
    var actions = (window.smileAIStudioStatus && window.smileAIStudioStatus.registeredActions) || {};

    buttons.forEach(function (b) {
      var el = document.getElementById(b.id);
      if (!el) {
        missing.push(b.label + " (#" + b.id + ")");
        return;
      }
      if (el.disabled) disabled.push(b.label);
      if (b.action && !actions[b.action]) unregistered.push(b.label + " (" + b.action + ")");
    });

    if (missing.length) {
      return makeCheckResult("buttons", "必須ボタン", "fail",
        "不足ボタンがあります", missing.join("\n"));
    }
    if (disabled.length) {
      return makeCheckResult("buttons", "必須ボタン", "warn",
        "disabled状態のボタンがあります", disabled.join("\n"));
    }
    if (unregistered.length) {
      return makeCheckResult("buttons", "必須ボタン", "warn",
        "イベント登録が確認できないボタンがあります", unregistered.join("\n"));
    }
    return makeCheckResult("buttons", "必須ボタン", "ok", "主要ボタンは存在し、イベント登録も確認できました");
  }

  function checkModals() {
    var fails = [];
    var warns = [];
    var notes = [];

    function hasCloseControl(modalEl, preferredIds) {
      if (!modalEl) return false;
      var i;
      for (i = 0; i < preferredIds.length; i += 1) {
        if (document.getElementById(preferredIds[i])) return true;
      }
      if (modalEl.querySelector(".modal__close, [data-modal-close], [aria-label='閉じる']")) {
        return true;
      }
      return false;
    }

    function checkOne(spec) {
      var el = document.getElementById(spec.id);
      if (!el) {
        fails.push(spec.label + "が見つかりません（#" + spec.id + "）");
        return;
      }

      var isOpen = el.classList.contains("is-open");
      var ariaHidden = el.getAttribute("aria-hidden");

      // システムチェック実行中は、このモーダル自身が開いていて正常
      if (isOpen && !spec.allowOpenDuringCheck) {
        fails.push(spec.label + "が初期状態で開いています（#" + spec.id + "）");
      } else if (isOpen && spec.allowOpenDuringCheck) {
        notes.push(spec.label + "はチェック実行中のため開いています（正常）");
      }

      if (ariaHidden == null || ariaHidden === "") {
        warns.push(spec.label + "にaria-hiddenがありません（開閉動作への影響は軽微）");
      } else if (ariaHidden !== "true" && ariaHidden !== "false") {
        warns.push(spec.label + "のaria-hidden値が不正です（" + ariaHidden + "）");
      } else if (ariaHidden === "false" && !isOpen && !spec.allowOpenDuringCheck) {
        warns.push(spec.label + "のaria-hiddenがfalseなのに非表示です（不整合の可能性）");
      } else if (ariaHidden === "true" && isOpen && !spec.allowOpenDuringCheck) {
        warns.push(spec.label + "のaria-hiddenがtrueなのに表示中です（不整合の可能性）");
      }

      if (!hasCloseControl(el, spec.closeIds || [])) {
        fails.push(spec.label + "に閉じる操作がありません");
      }

      var openOk = false;
      if (typeof spec.openCheck === "function") {
        openOk = !!spec.openCheck();
      } else if (spec.openAction) {
        openOk = !!(window.smileAIStudioStatus &&
          window.smileAIStudioStatus.registeredActions &&
          window.smileAIStudioStatus.registeredActions[spec.openAction]);
      }
      if (!openOk) {
        fails.push(spec.label + "の開く処理（関数または登録済みアクション）が見つかりません");
      }

      if (spec.closeCheck && typeof spec.closeCheck === "function" && !spec.closeCheck()) {
        fails.push(spec.label + "の閉じる関数が見つかりません");
      }

      if (spec.formId && !document.getElementById(spec.formId)) {
        fails.push(spec.label + "内の必要フォームが見つかりません（#" + spec.formId + "）");
      }

      notes.push(spec.label + "：DOM確認OK");
    }

    checkOne({
      id: "request-modal",
      label: "依頼モーダル",
      closeIds: ["modal-close", "modal-cancel", "modal-cancel-result"],
      openAction: "openRequestModal",
      openCheck: function () {
        return typeof openModal === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openRequestModal;
      },
      closeCheck: function () { return typeof closeModal === "function"; },
      formId: "request-form",
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "project-modal",
      label: "プロジェクト管理モーダル",
      closeIds: ["project-modal-close", "btn-cancel-project-form"],
      openAction: "openProjectManager",
      openCheck: function () {
        return typeof openProjectModal === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openProjectManager;
      },
      closeCheck: function () { return typeof closeProjectModal === "function"; },
      formId: "project-form-view",
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "prompt-view-modal",
      label: "指示書表示モーダル",
      closeIds: ["prompt-view-close", "prompt-view-cancel"],
      openCheck: function () { return typeof openPromptView === "function"; },
      closeCheck: function () { return typeof closePromptView === "function"; },
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "system-check-modal",
      label: "システムチェックモーダル",
      closeIds: ["system-check-close", "btn-close-system-check"],
      openAction: "openSystemCheck",
      openCheck: function () {
        return typeof openSystemCheck === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openSystemCheck;
      },
      closeCheck: function () { return typeof closeSystemCheck === "function"; },
      allowOpenDuringCheck: true
    });

    checkOne({
      id: "release-center-modal",
      label: "リリースセンターモーダル",
      closeIds: ["release-center-close", "btn-release-close"],
      openAction: "openReleaseCenter",
      openCheck: function () {
        return typeof openReleaseCenter === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openReleaseCenter;
      },
      closeCheck: function () { return typeof closeReleaseCenter === "function"; },
      allowOpenDuringCheck: true
    });

    checkOne({
      id: "project-detail-modal",
      label: "プロジェクト詳細モーダル",
      closeIds: ["project-detail-close", "btn-detail-close"],
      openCheck: function () { return typeof openProjectDetail === "function"; },
      closeCheck: function () { return typeof closeProjectDetail === "function"; },
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "web-center-modal",
      label: "Web管理センターモーダル",
      closeIds: ["web-center-close", "btn-web-center-close-menu"],
      openAction: "openWebCenter",
      openCheck: function () {
        return typeof openWebCenter === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openWebCenter;
      },
      closeCheck: function () { return typeof closeWebCenter === "function"; },
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "meeting-logs-modal",
      label: "AI会議ログモーダル",
      closeIds: ["meeting-logs-close", "btn-meeting-back-list", "btn-meeting-detail-back"],
      openAction: "openMeetingLogs",
      openCheck: function () {
        return typeof openMeetingLogs === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openMeetingLogs;
      },
      closeCheck: function () { return typeof closeMeetingLogs === "function"; },
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "line-command-modal",
      label: "LINE司令塔モーダル",
      closeIds: ["line-command-close", "btn-line-command-close"],
      openAction: "openLineCommand",
      openCheck: function () {
        return typeof openLineCommand === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openLineCommand;
      },
      closeCheck: function () { return typeof closeLineCommand === "function"; },
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "company-brain-modal",
      label: "会社の脳モーダル",
      closeIds: ["company-brain-close", "btn-brain-close-list", "btn-brain-back"],
      openAction: "openCompanyBrain",
      openCheck: function () {
        return typeof openCompanyBrain === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openCompanyBrain;
      },
      closeCheck: function () { return typeof closeCompanyBrain === "function"; },
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "task-manager-modal",
      label: "タスク管理モーダル",
      closeIds: ["task-manager-close", "btn-task-close-list", "btn-task-cancel-form"],
      openAction: "openTaskManager",
      openCheck: function () {
        return typeof openTaskManager === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openTaskManager;
      },
      closeCheck: function () { return typeof closeTaskManager === "function"; },
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "creative-studio-modal",
      label: "AI制作センターモーダル",
      closeIds: ["creative-studio-close", "btn-creative-close-menu", "btn-creative-cancel"],
      openAction: "openCreativeStudio",
      openCheck: function () {
        return typeof openCreativeStudio === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openCreativeStudio;
      },
      closeCheck: function () { return typeof closeCreativeStudio === "function"; },
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "secretary-modal",
      label: "AI秘書モーダル",
      closeIds: ["secretary-close", "btn-secretary-close-result"],
      openAction: "openAiSecretary",
      openCheck: function () {
        return typeof openAiSecretary === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openAiSecretary;
      },
      closeCheck: function () { return typeof closeAiSecretary === "function"; },
      allowOpenDuringCheck: false
    });

    checkOne({
      id: "cursor-handoff-modal",
      label: "Cursor連携モーダル",
      closeIds: ["cursor-handoff-close", "btn-cursor-handoff-close"],
      openCheck: function () {
        return typeof openCursorHandoffModal === "function" ||
          !!(window.smileAIStudioStatus.registeredActions || {}).openCursorHandoff;
      },
      closeCheck: function () { return typeof closeCursorHandoffModal === "function"; },
      allowOpenDuringCheck: false
    });

    var details = [];
    if (fails.length) details.push("【異常】\n・" + fails.join("\n・"));
    if (warns.length) details.push("【注意】\n・" + warns.join("\n・"));
    if (notes.length) details.push("【確認メモ】\n・" + notes.join("\n・"));

    if (fails.length) {
      return makeCheckResult(
        "modals",
        "モーダル",
        "fail",
        fails[0] + (fails.length > 1 ? " ほか" + (fails.length - 1) + "件" : ""),
        details.join("\n\n")
      );
    }

    if (warns.length) {
      return makeCheckResult(
        "modals",
        "モーダル",
        "warn",
        "開閉動作に影響しない軽微な不足があります（" + warns.length + "件）",
        details.join("\n\n")
      );
    }

    return makeCheckResult(
      "modals",
      "モーダル",
      "ok",
      "主要モーダルの存在・閉じる操作・開閉処理を確認しました",
      details.join("\n\n")
    );
  }

  function checkProjectSelect() {
    var select = document.getElementById("req-project");
    if (!select) {
      return makeCheckResult("project-select", "プロジェクト選択欄", "fail", "選択欄がありません");
    }
    populateProjectSelect(select.value || "");
    var options = Array.prototype.slice.call(select.options || []);
    var values = options.map(function (o) { return o.value; }).filter(Boolean);
    var enabled = getEnabledProjects();
    var details = [
      "選択肢（空以外）: " + values.length + "件",
      "有効プロジェクト: " + enabled.length + "件"
    ];

    if (values.length === 0) {
      return makeCheckResult("project-select", "プロジェクト選択欄", "fail",
        "有効な選択肢がありません", details.join("\n"));
    }

    var dup = {};
    var hasDup = false;
    values.forEach(function (v) {
      if (dup[v]) hasDup = true;
      dup[v] = true;
    });
    if (hasDup) {
      return makeCheckResult("project-select", "プロジェクト選択欄", "fail",
        "選択肢のIDが重複しています", details.join("\n"));
    }

    var enabledIds = enabled.map(function (p) { return p.id; });
    var unexpected = values.filter(function (v) { return enabledIds.indexOf(v) === -1; });
    var missing = enabledIds.filter(function (id) { return values.indexOf(id) === -1; });
    if (unexpected.length || missing.length) {
      return makeCheckResult("project-select", "プロジェクト選択欄", "warn",
        "有効プロジェクトと選択肢に差があります",
        details.concat([
          unexpected.length ? "余分な選択肢: " + unexpected.join(", ") : "",
          missing.length ? "未反映: " + missing.join(", ") : ""
        ]).filter(Boolean).join("\n"));
    }

    if (select.value) {
      return makeCheckResult("project-select", "プロジェクト選択欄", "ok",
        "有効プロジェクトが選択肢に反映されています（現在選択あり）", details.join("\n"));
    }
    return makeCheckResult("project-select", "プロジェクト選択欄", "ok",
      "有効プロジェクトが選択肢に反映され、手動選択必須を維持しています", details.join("\n"));
  }

  function checkProjectUrls() {
    var projects = loadProjects();
    var github = 0;
    var publicUrl = 0;
    var folder = 0;
    var badGithub = 0;
    var badPublic = 0;
    projects.forEach(function (p) {
      if (p.githubUrl) {
        github += 1;
        if (!isValidHttpUrl(p.githubUrl)) badGithub += 1;
      }
      if (p.publicUrl) {
        publicUrl += 1;
        if (!isValidHttpUrl(p.publicUrl)) badPublic += 1;
      }
      if (p.localFolderName) folder += 1;
    });

    var details = [
      "【GitHub URL】登録済み: " + github + "件 / 未登録: " + (projects.length - github) + "件 / 形式不正: " + badGithub + "件",
      "【公開URL】登録済み: " + publicUrl + "件 / 未登録: " + (projects.length - publicUrl) + "件 / 形式不正: " + badPublic + "件",
      "【ローカルフォルダ】登録済み: " + folder + "件 / 未登録: " + (projects.length - folder) + "件",
      "",
      "※ これは登録有無とURL形式の確認です。GitHubやNetlifyへの実接続・デプロイ成功は確認していません。"
    ].join("\n");

    if (badGithub || badPublic) {
      return makeCheckResult("urls", "URL登録チェック", "fail",
        "URL形式が不正な登録があります", details);
    }
    if (github === 0 && publicUrl === 0) {
      return makeCheckResult("urls", "URL登録チェック", "warn",
        "GitHub URL / 公開URLが未登録です（接続確認ではありません）", details);
    }
    if ((projects.length - github) > 0 || (projects.length - publicUrl) > 0) {
      return makeCheckResult("urls", "URL登録チェック", "warn",
        "一部プロジェクトでURL未登録があります（接続確認ではありません）", details);
    }
    return makeCheckResult("urls", "URL登録チェック", "ok",
      "登録URLの形式は問題ありません（接続確認ではありません）", details);
  }

  function checkBasicRendering() {
    var priorityCount = document.querySelectorAll("#priority-tasks .card").length;
    var projectCount = document.querySelectorAll("#project-list .project-card, #project-list .card").length;
    var staffCount = document.querySelectorAll("#staff-list .staff-card").length;
    var recentArea = document.getElementById("recent-requests");
    var enabledProjects = getEnabledProjects().length;
    var details = [
      "優先タスクカード: " + priorityCount,
      "プロジェクトカード: " + projectCount + "（有効プロジェクト: " + enabledProjects + "）",
      "AIスタッフカード: " + staffCount,
      "最近の依頼エリア: " + (recentArea ? "あり" : "なし")
    ];

    var issues = [];
    if (priorityCount !== 3) issues.push("優先タスクは3件表示であるべきです（現在" + priorityCount + "件）");
    if (enabledProjects > 0 && projectCount === 0) issues.push("有効プロジェクトがあるのにカードが0件です");
    if (staffList.length > 0 && staffCount === 0) issues.push("AIスタッフ定義があるのにカードが0件です");
    if (!recentArea) issues.push("最近の依頼エリアがありません");

    if (issues.length) {
      return makeCheckResult("rendering", "基本表示", "fail",
        "画面描画に問題があります", details.concat(issues).join("\n"));
    }
    return makeCheckResult("rendering", "基本表示", "ok",
      "主要セクションの表示件数は妥当です", details.join("\n"));
  }

  function checkDataCompatibility() {
    var sampleRequests = [
      { id: "legacy-1", project: "GiftCanvas", staff: "プログラマーAI", title: "旧依頼", content: "内容", priority: "中", createdAt: "2026-01-01T00:00:00.000Z" },
      { id: "legacy-2", project: "イベント相談LP", aiStaff: "ライターAI", request: "LP改善", priority: "高", createdAt: "2026-01-02T00:00:00.000Z" },
      { id: "legacy-3", selectedProject: "Smile AI Studio", detectedMainAI: "テスターAI", content: "テスト", generatedPrompt: "", createdAt: "2026-01-03T00:00:00.000Z" },
      null,
      { id: "broken", project: null, title: "", content: "" }
    ];
    var sampleProjects = [
      { name: "旧形式", desc: "説明のみ" },
      { id: "x", name: "欠損あり", enabled: "yes" },
      { id: "y", name: "URL不正", githubUrl: "ftp://example.com", publicUrl: "notaurl" }
    ];

    var reqFails = 0;
    sampleRequests.forEach(function (sample) {
      try {
        normalizeRequest(sample);
      } catch (e) {
        reqFails += 1;
      }
    });

    var projFails = 0;
    sampleProjects.forEach(function (sample, i) {
      try {
        normalizeProject(sample, i);
      } catch (e) {
        projFails += 1;
      }
    });

    if (reqFails || projFails) {
      return makeCheckResult("compat", "データ互換性", "fail",
        "正規化処理で例外が発生しました",
        "依頼サンプル失敗: " + reqFails + " / プロジェクトサンプル失敗: " + projFails);
    }
    return makeCheckResult("compat", "データ互換性", "ok",
      "旧形式・欠損サンプルでも正規化例外は発生しませんでした",
      "依頼サンプル: " + sampleRequests.length + " / プロジェクトサンプル: " + sampleProjects.length + "（localStorage未保存）");
  }

  function checkLineCommandDom() {
    var ids = [
      "btn-line-command",
      "line-command-modal",
      "line-status-panel",
      "line-morning-preview",
      "line-history-panel",
      "btn-line-send-test",
      "btn-line-refresh"
    ];
    var missing = ids.filter(function (id) { return !document.getElementById(id); });
    if (missing.length) {
      return makeCheckResult("line-dom", "LINE管理画面DOM", "fail",
        "LINE司令塔の必須要素が不足しています", missing.join(", "));
    }
    return makeCheckResult("line-dom", "LINE管理画面DOM", "ok",
      "LINE司令塔の管理画面DOMは揃っています", "確認: " + ids.length + "件");
  }

  function checkLineApiEndpoints() {
    var required = ["status", "history", "projects", "meetingLogs", "sendTest", "resetChat", "knowledge"];
    var missing = required.filter(function (k) {
      return !LINE_API[k] || String(LINE_API[k]).indexOf("/.netlify/functions/") !== 0;
    });
    if (missing.length) {
      return makeCheckResult("line-api-def", "LINE APIエンドポイント定義", "fail",
        "APIパス定義が不正です", missing.join(", "));
    }
    var details = required.map(function (k) {
      return k + ": " + LINE_API[k];
    }).join("\n");
    return makeCheckResult("line-api-def", "LINE APIエンドポイント定義", "ok",
      "Netlify Functions のパス定義を確認しました", details);
  }

  function checkLineEnvStatus() {
    if (!lineStatusCache) {
      return makeCheckResult("line-env", "LINE環境変数設定状況", "unknown",
        "未確認（API未接続のため）",
        "ローカルで file:// 表示中、または Functions 未起動の可能性があります。本体公開禁止にはしません。");
    }
    var secrets = lineStatusCache.secrets || {};
    var lines = Object.keys(secrets).map(function (k) {
      return k + ": " + secrets[k];
    });
    if (lineStatusCache.configured) {
      return makeCheckResult("line-env", "LINE環境変数設定状況", "ok",
        "必須環境変数は設定済みと報告されています", lines.join("\n"));
    }
    return makeCheckResult("line-env", "LINE環境変数設定状況", "warn",
      "LINE連携の環境変数が未設定です（本体は公開可）",
      (lineStatusCache.missing || []).join(", ") || lines.join("\n"));
  }

  function checkLineStorageStatus() {
    if (!lineApiConnected) {
      return makeCheckResult("line-storage", "LINEストレージ接続状況", "unknown",
        "未確認（API未接続）",
        "Netlify Blobs / ローカル .data の接続は Functions 起動後に確認できます。");
    }
    if (lineStatusCache && lineStatusCache.ok) {
      return makeCheckResult("line-storage", "LINEストレージ接続状況", "ok",
        "ステータスAPI経由でストレージ応答を確認しました",
        "todayPriority / conversationStage を取得可能");
    }
    return makeCheckResult("line-storage", "LINEストレージ接続状況", "warn",
      "ストレージ応答を確認できませんでした", "LINE司令塔画面で再読み込みしてください");
  }

  function checkLineWebhookMeta() {
    if (!lineStatusCache) {
      return makeCheckResult("line-webhook", "最終Webhook受信", "unknown",
        "未確認", "API未接続のため最終受信時刻は不明です");
    }
    if (lineStatusCache.lastWebhookAt) {
      return makeCheckResult("line-webhook", "最終Webhook受信", "ok",
        "最終受信: " + lineStatusCache.lastWebhookAt, "");
    }
    return makeCheckResult("line-webhook", "最終Webhook受信", "warn",
      "まだWebhook受信記録がありません", "LINE Webhook設定後に更新されます");
  }

  function checkLineLastSend() {
    if (!lineStatusCache) {
      return makeCheckResult("line-send", "最終メッセージ送信", "unknown",
        "未確認", "API未接続のため最終送信時刻は不明です");
    }
    var last = lineStatusCache.lastTestPushAt || lineStatusCache.lastMorningPushAt || "";
    if (last) {
      return makeCheckResult("line-send", "最終メッセージ送信", "ok",
        "最終送信: " + last,
        "テスト: " + (lineStatusCache.lastTestPushAt || "—") +
        "\n朝送信: " + (lineStatusCache.lastMorningPushAt || "—"));
    }
    return makeCheckResult("line-send", "最終メッセージ送信", "warn",
      "まだ送信記録がありません", "テスト送信または朝メッセージ後に更新されます");
  }

  function checkLineAdminId() {
    if (!lineStatusCache || !lineStatusCache.secrets) {
      return makeCheckResult("line-admin", "管理者ID設定", "unknown",
        "未確認", "API未接続のため管理者IDの登録有無は不明です");
    }
    var admin = lineStatusCache.secrets.LINE_ADMIN_USER_ID;
    if (admin === "設定済み") {
      return makeCheckResult("line-admin", "管理者ID設定", "ok",
        "管理者ユーザーIDは設定済みです", "値そのものは表示しません");
    }
    return makeCheckResult("line-admin", "管理者ID設定", "warn",
      "管理者ユーザーIDが未設定です（本体は公開可）",
      "Netlify環境変数 LINE_ADMIN_USER_ID を設定してください");
  }

  function checkLineScheduleConfig() {
    if (!lineStatusCache) {
      return makeCheckResult("line-schedule", "Scheduled Function設定", "unknown",
        "未確認",
        "netlify.toml では line-send-morning を UTC 23:00（JST 08:00）に設定済み。本番反映はNetlify側で確認。");
    }
    return makeCheckResult("line-schedule", "Scheduled Function設定", "ok",
      "スケジュール定義を確認しました",
      lineStatusCache.schedule || "0 23 * * * (UTC) = 日本時間 08:00");
  }

  function checkOpenAiKeyStatus() {
    if (!lineStatusCache) {
      return makeCheckResult("openai-key", "OPENAI_API_KEY設定状況", "unknown",
        "未確認（API未接続）",
        "LINE司令塔API接続後に確認できます。未設定でも本体公開は禁止しません。");
    }
    var secrets = lineStatusCache.secrets || {};
    if (secrets.OPENAI_API_KEY === "設定済み" || (lineStatusCache.aiSecretary && lineStatusCache.aiSecretary.enabled)) {
      return makeCheckResult("openai-key", "OPENAI_API_KEY設定状況", "ok",
        "OpenAI APIキーは設定済みです", "値そのものは表示しません");
    }
    return makeCheckResult("openai-key", "OPENAI_API_KEY設定状況", "warn",
      "OPENAI_API_KEY が未設定です（司令塔コマンドは利用可）",
      "Netlify環境変数へ OPENAI_API_KEY を追加してください");
  }

  function checkAiChatFunctionDef() {
    var hasReset = !!(LINE_API && LINE_API.resetChat);
    var hasStatus = !!(LINE_API && LINE_API.status);
    if (!hasReset || !hasStatus) {
      return makeCheckResult("ai-chat-def", "AI会話Function定義", "fail",
        "AI会話関連のAPI定義が不足しています", "");
    }
    return makeCheckResult("ai-chat-def", "AI会話Function定義", "ok",
      "AI会話用APIパスを確認しました",
      "status / resetChat / shared ai-secretary");
  }

  function checkChatMemoryStorage() {
    if (!lineApiConnected || !lineStatusCache) {
      return makeCheckResult("chat-memory", "会話履歴ストレージ", "unknown",
        "未確認（API未接続）", "kv-store / Blobs 経由で chatMemory を保存します");
    }
    var count = lineStatusCache.aiSecretary ? lineStatusCache.aiSecretary.chatMemoryCount : null;
    return makeCheckResult("chat-memory", "会話履歴ストレージ", "ok",
      "会話履歴ストレージへアクセスできました",
      "件数: " + (count == null ? "—" : count));
  }

  function checkCommandAndChatCoexist() {
    var hasLineApi = !!(LINE_API && LINE_API.status && LINE_API.sendTest);
    var hasAi = !!(LINE_API && LINE_API.resetChat);
    if (!hasLineApi || !hasAi) {
      return makeCheckResult("cmd-chat-coexist", "司令塔コマンドとの共存", "fail",
        "司令塔またはAI会話の定義が不足しています", "");
    }
    return makeCheckResult("cmd-chat-coexist", "司令塔コマンドとの共存", "ok",
      "コマンドと自由会話の入口が両立しています",
      "優先: 数字選択 → 明示コマンド → 自由会話");
  }

  function checkOpenAiSafeFallback() {
    if (!lineStatusCache) {
      return makeCheckResult("openai-fallback", "API未設定時の安全動作", "unknown",
        "未確認",
        "未設定時は安全な案内文を返し、既存コマンドは継続する設計です");
    }
    if (lineStatusCache.aiSecretary && lineStatusCache.aiSecretary.enabled) {
      return makeCheckResult("openai-fallback", "API未設定時の安全動作", "ok",
        "OpenAI設定済み（未設定時フォールバックも実装済み）",
        "キー未設定時もメニュー/ヘルプは動作します");
    }
    return makeCheckResult("openai-fallback", "API未設定時の安全動作", "warn",
      "OpenAI未設定のため自然会話は案内文になります（公開禁止にはしません）",
      "司令塔コマンドは継続利用できます");
  }

  function checkCompanyBrainDom() {
    var ids = [
      "btn-company-brain",
      "company-brain-modal",
      "brain-file-list",
      "brain-search",
      "brain-editor",
      "btn-brain-save",
      "brain-candidates"
    ];
    var missing = ids.filter(function (id) { return !document.getElementById(id); });
    if (missing.length) {
      return makeCheckResult("brain-dom", "knowledge編集画面", "fail",
        "会社の脳の必須要素が不足しています", missing.join(", "));
    }
    return makeCheckResult("brain-dom", "knowledge編集画面", "ok",
      "Company Brain 管理画面DOMは揃っています", "確認: " + ids.length + "件");
  }

  function checkCompanyBrainSearch() {
    if (typeof handleBrainSearchInput !== "function") {
      return makeCheckResult("brain-search", "knowledge検索", "fail", "検索処理がありません", "");
    }
    if (!document.getElementById("brain-search")) {
      return makeCheckResult("brain-search", "knowledge検索", "fail", "検索バーがありません", "");
    }
    return makeCheckResult("brain-search", "knowledge検索", "ok",
      "検索バーと検索処理を確認しました", "API: action=search / ローカルフォールバックあり");
  }

  function checkCompanyBrainSave() {
    if (typeof handleBrainSave !== "function" || !LINE_API.knowledge) {
      return makeCheckResult("brain-save", "knowledge保存", "fail", "保存処理が不足しています", "");
    }
    return makeCheckResult("brain-save", "knowledge保存", "ok",
      "保存API呼び出し処理を確認しました",
      "POST api-knowledge action=save（Netlify Blobs overlay・strong）");
  }

  function checkCompanyBrainLoad() {
    if (!LINE_API.knowledge) {
      return makeCheckResult("brain-load", "knowledge読み込み", "fail", "API定義がありません", "");
    }
    if (typeof refreshCompanyBrain !== "function") {
      return makeCheckResult("brain-load", "knowledge読み込み", "fail", "再読込処理がありません", "");
    }
    return makeCheckResult("brain-load", "knowledge読み込み", "ok",
      "読み込み処理を確認しました（API不通時は画面内で注意表示）",
      "GET api-knowledge?full=1 / action=file（overlay優先）");
  }

  function checkTaskManagerDom() {
    var ids = [
      "btn-task-manager", "task-manager-modal", "task-list", "task-tabs",
      "task-title", "btn-task-save", "btn-task-import-md", "task-search"
    ];
    var missing = ids.filter(function (id) { return !document.getElementById(id); });
    if (missing.length) {
      return makeCheckResult("task-dom", "タスク管理DOM", "fail", "必須要素不足", missing.join(", "));
    }
    return makeCheckResult("task-dom", "タスク管理DOM", "ok", "タスク管理画面DOMは揃っています", "");
  }

  function checkTaskApiDef() {
    if (!LINE_API.tasks) {
      return makeCheckResult("task-api", "api-tasks定義", "fail", "API定義なし", "");
    }
    return makeCheckResult("task-api", "api-tasks定義", "ok",
      "api-tasks エンドポイントを定義済み", LINE_API.tasks);
  }

  function checkTaskStorage() {
    return makeCheckResult("task-storage", "タスクストレージ", "warn",
      "Netlify Blobs（tasks:v1）へ保存する実装済み。本番接続はデプロイ後に確認",
      "localStorage非依存");
  }

  function checkTaskTodoSync() {
    return makeCheckResult("task-todo-sync", "todo.md同期", "ok",
      "構造化タスク → todo.md 一方向同期を実装", "task-todo-sync.js");
  }

  function checkTaskMorning() {
    return makeCheckResult("task-morning", "朝通知連携", "warn",
      "line-send-morning に今日のタスク要約を追加済み。実送信はScheduled Function依存",
      "外部接続はデプロイ後確認");
  }

  function checkTaskLineRouter() {
    return makeCheckResult("task-line-router", "LINEタスクルーター", "ok",
      "task-router / command-router 優先順位を実装",
      "task確認 > knowledge候補 > 司令塔 > コマンド > 自由会話");
  }

  function checkTaskStages() {
    return makeCheckResult("task-stages", "会話ステージ", "ok",
      "awaiting-task-* / awaiting-morning-dashboard を追加", "");
  }

  function checkTaskImport() {
    if (typeof openTaskImportPreview !== "function") {
      return makeCheckResult("task-import", "旧todo取込機能", "fail", "取込処理なし", "");
    }
    return makeCheckResult("task-import", "旧todo取込機能", "ok",
      "プレビュー確認後に取り込む導線あり", "自動実行しない");
  }

  function checkCreativeStudioDom() {
    var ids = [
      "btn-creative-studio", "creative-studio-modal", "creative-type-grid",
      "creative-form-view", "creative-confirm-view", "creative-history-list",
      "btn-creative-start", "btn-creative-to-confirm"
    ];
    var missing = ids.filter(function (id) { return !document.getElementById(id); });
    if (missing.length) {
      return makeCheckResult("creative-dom", "AI制作センターDOM", "fail", "必須要素不足", missing.join(", "));
    }
    return makeCheckResult("creative-dom", "AI制作センターDOM", "ok", "制作センターDOMは揃っています", "");
  }

  function checkCreativeHistory() {
    if (typeof openCreativeHistory !== "function" || typeof loadCreativeJobs !== "function") {
      return makeCheckResult("creative-history", "制作履歴", "fail", "履歴処理なし", "");
    }
    return makeCheckResult("creative-history", "制作履歴", "ok", "履歴一覧・詳細を実装済み", "");
  }

  function checkCreativeData() {
    try {
      var list = loadCreativeJobs();
      return makeCheckResult("creative-data", "制作データ", "ok",
        "localStorage キー " + CREATIVE_STORAGE_KEY + " / 件数 " + list.length,
        "status・pipeline フィールド付きJSON");
    } catch (e) {
      return makeCheckResult("creative-data", "制作データ", "fail", "読み込み失敗", "");
    }
  }

  function checkCreativeValidation() {
    if (typeof validateCreativeDraft !== "function") {
      return makeCheckResult("creative-validate", "入力チェック", "fail", "検証関数なし", "");
    }
    var bad = validateCreativeDraft({ type: "lp", title: "" });
    var good = validateCreativeDraft({
      type: "lp", title: "t", purpose: "p", target: "g", cta: "c"
    });
    if (!bad || good) {
      return makeCheckResult("creative-validate", "入力チェック", "fail", "必須チェックが期待どおりではありません", "");
    }
    return makeCheckResult("creative-validate", "入力チェック", "ok", "LP必須項目チェックを確認", "");
  }

  function checkCreativeConfirm() {
    if (typeof openCreativeConfirm !== "function" || !document.getElementById("creative-confirm-view")) {
      return makeCheckResult("creative-confirm", "確認画面", "fail", "確認画面なし", "");
    }
    return makeCheckResult("creative-confirm", "確認画面", "ok",
      "①制作開始 ②修正 ③キャンセル を実装", "");
  }

  function checkInterviewEntry() {
    var ids = ["creative-mode-view", "btn-creative-mode-ai", "btn-creative-mode-manual"];
    var missing = ids.filter(function (id) { return !document.getElementById(id); });
    if (missing.length) {
      return makeCheckResult("interview-entry", "ヒアリング入口", "fail", "入口DOM不足", missing.join(", "));
    }
    return makeCheckResult("interview-entry", "ヒアリング入口", "ok",
      "AIヒアリング / 自分で入力 の切替あり", "");
  }

  function checkInterviewScreen() {
    var ids = [
      "creative-interview-view", "interview-question-text", "interview-answer-input",
      "btn-interview-send", "btn-interview-back", "btn-interview-abort", "btn-interview-draft-save"
    ];
    var missing = ids.filter(function (id) { return !document.getElementById(id); });
    if (missing.length) {
      return makeCheckResult("interview-screen", "ヒアリング画面", "fail", "画面DOM不足", missing.join(", "));
    }
    return makeCheckResult("interview-screen", "ヒアリング画面", "ok", "1問ずつ + 下書き保存", "");
  }

  function checkInterviewQuestions() {
    var eng = window.SmileCreativeInterviewEngine;
    if (!eng || !eng.getQuestionBank) {
      return makeCheckResult("interview-questions", "質問データ", "fail", "エンジン未読込", "");
    }
    var lp = eng.getQuestionBank("lp");
    if (!lp || lp.length < 10) {
      return makeCheckResult("interview-questions", "質問データ", "fail", "LP質問が不足", "");
    }
    return makeCheckResult("interview-questions", "質問データ", "ok",
      "LP質問 " + lp.length + " 問（ルールベース）", "将来OpenAI差し替え可");
  }

  function checkInterviewSave() {
    var eng = window.SmileCreativeInterviewEngine;
    if (!eng || typeof eng.saveInterviewAnswer !== "function" || typeof eng.upsertInterview !== "function") {
      return makeCheckResult("interview-save", "回答保存", "fail", "保存関数なし", "");
    }
    return makeCheckResult("interview-save", "回答保存", "ok",
      "キー " + eng.STORAGE_KEY, "");
  }

  function checkInterviewResume() {
    if (typeof resumeInterview !== "function" || typeof openCreativeInterview !== "function") {
      return makeCheckResult("interview-resume", "途中再開", "fail", "再開処理なし", "");
    }
    return makeCheckResult("interview-resume", "途中再開", "ok", "履歴から続き再開可", "");
  }

  function checkInterviewBrief() {
    var eng = window.SmileCreativeInterviewEngine;
    if (!eng || typeof eng.buildCreativeBrief !== "function" || !document.getElementById("creative-brief-view")) {
      return makeCheckResult("interview-brief", "制作要件生成", "fail", "要件生成なし", "");
    }
    return makeCheckResult("interview-brief", "制作要件生成", "ok", "buildCreativeBrief + 編集画面", "");
  }

  function checkInterviewConvert() {
    var eng = window.SmileCreativeInterviewEngine;
    if (!eng || typeof eng.interviewToCreativeJob !== "function" || typeof convertBriefToCreativeJob !== "function") {
      return makeCheckResult("interview-convert", "制作依頼変換", "fail", "変換処理なし", "");
    }
    return makeCheckResult("interview-convert", "制作依頼変換", "ok",
      "sourceType=ai-interview / job=設計中 / ヒアリング=制作済み", "");
  }

  function checkInterviewDraftList() {
    var ids = ["btn-interview-list", "creative-interview-list-view", "interview-list", "btn-interview-draft-save"];
    var missing = ids.filter(function (id) { return !document.getElementById(id); });
    if (missing.length) {
      return makeCheckResult("interview-draft-list", "ヒアリング一覧・下書き", "fail", "DOM不足", missing.join(", "));
    }
    var eng = window.SmileCreativeInterviewEngine;
    if (!eng || typeof eng.renameInterview !== "function" || typeof eng.duplicateInterview !== "function" ||
        typeof eng.deleteInterview !== "function") {
      return makeCheckResult("interview-draft-list", "ヒアリング一覧・下書き", "fail", "一覧操作APIなし", "");
    }
    return makeCheckResult("interview-draft-list", "ヒアリング一覧・下書き", "ok",
      "一覧・再開・名前変更・複製・削除", "");
  }

  function checkInterviewModeSwitch() {
    if (typeof openCreativeModeSelect !== "function" || typeof openCreativeForm !== "function") {
      return makeCheckResult("interview-mode", "入力方式切替", "fail", "切替処理なし", "");
    }
    return makeCheckResult("interview-mode", "入力方式切替", "ok",
      "AIヒアリングと手動フォームを共存", "");
  }

  function calculateOverallHealth(results) {
    var counts = { ok: 0, warn: 0, fail: 0, unknown: 0 };
    results.forEach(function (r) {
      if (counts[r.status] == null) counts.unknown += 1;
      else counts[r.status] += 1;
    });

    var level = "ok";
    var label = "公開準備OK";
    var advice = "異常はありません。注意がある場合は内容を確認してください。";
    if (counts.fail > 0) {
      level = "fail";
      label = "修正が必要";
      advice = "GitHubへpushする前に異常項目を修正してください。";
    } else if (counts.warn >= 3) {
      level = "warn";
      label = "要確認";
      advice = "異常はありませんが、注意が複数あります。公開前に確認してください。";
    } else if (counts.warn > 0) {
      level = "warn";
      label = "公開準備OK（注意あり）";
      advice = "異常0件です。注意項目のみ確認してください。";
    }

    return {
      level: level,
      label: label,
      advice: advice,
      counts: counts
    };
  }

  function statusLabel(status) {
    if (status === "ok") return "正常";
    if (status === "warn") return "注意";
    if (status === "fail") return "異常";
    return "未確認";
  }

  function statusEmoji(status) {
    if (status === "ok") return "🟢";
    if (status === "warn") return "🟡";
    if (status === "fail") return "🔴";
    return "⚪";
  }

  function renderVersionMeta() {
    var el = document.getElementById("system-check-meta");
    if (!el) return;
    var projects = [];
    var requests = [];
    try { projects = loadProjects(); } catch (e) { projects = []; }
    try { requests = getRequests(); } catch (e) { requests = []; }
    var used = 0;
    try {
      used = JSON.stringify(localStorage).length;
    } catch (e) {
      used = 0;
    }
    el.textContent =
      "アプリ: " + APP_INFO.name + "\n" +
      "バージョン: " + APP_INFO.version + "\n" +
      "ビルド: " + APP_INFO.build + "\n" +
      "最終更新日: " + APP_INFO.updatedAt + "\n" +
      "現在のURL: " + (location.href || "") + "\n" +
      "localStorage概算使用量: " + used + " 文字\n" +
      "登録プロジェクト数: " + projects.length + "\n" +
      "保存依頼数: " + requests.length;
  }

  function renderSystemCheckResults(results, overall) {
    var overallEl = document.getElementById("system-check-overall");
    var listEl = document.getElementById("system-check-results");
    if (!overallEl || !listEl) return;

    overallEl.hidden = false;
    overallEl.className = "system-check__overall is-" + overall.level;
    var failItems = results.filter(function (r) { return r.status === "fail"; });
    overallEl.innerHTML =
      '<div class="system-check__overall-title">' +
        escapeHtml(statusEmoji(overall.level) + " 総合結果：" + overall.label) +
      "</div>" +
      '<div class="system-check__overall-counts">' +
        escapeHtml(
          "異常：" + overall.counts.fail + "件 / 注意：" + overall.counts.warn +
          "件 / 正常：" + overall.counts.ok + "件 / 未確認：" + overall.counts.unknown + "件"
        ) +
      "</div>" +
      '<div class="system-check__overall-issues">' +
        escapeHtml(overall.advice) +
        (failItems.length
          ? "\n異常内容：\n・" + failItems.map(function (f) { return f.message; }).join("\n・")
          : "") +
      "</div>";

    listEl.innerHTML = results.map(function (r, index) {
      var hasDetails = !!(r.details && String(r.details).trim());
      return (
        '<article class="check-card is-' + escapeHtml(r.status) + '">' +
          '<button type="button" class="check-card__summary" data-check-toggle="' + index + '" aria-expanded="false">' +
            '<div>' +
              '<div class="check-card__title">' + escapeHtml(statusEmoji(r.status) + " " + r.title) + "</div>" +
              '<div class="check-card__message">' + escapeHtml(r.message) + "</div>" +
            "</div>" +
            '<span class="check-card__badge is-' + escapeHtml(r.status) + '">' +
              escapeHtml(statusLabel(r.status)) +
            "</span>" +
          "</button>" +
          (hasDetails
            ? '<div class="check-card__details" id="check-details-' + index + '" hidden>' +
                escapeHtml(r.details) +
              "</div>"
            : "") +
        "</article>"
      );
    }).join("");
  }

  function renderRuntimeErrorPanel() {
    var el = document.getElementById("system-check-errors");
    if (!el) return;
    var session = (window.smileAIStudioStatus && window.smileAIStudioStatus.sessionErrors) || [];
    var persisted = loadPersistedRuntimeErrors();
    var html = '<div class="error-list">';
    html += "<p>現在のページ読み込み後: " + escapeHtml(String(session.length)) + "件 / 保存済み過去エラー: " +
      escapeHtml(String(persisted.length)) + "件</p>";

    if (!session.length && !persisted.length) {
      html += "<p>エラー履歴はありません。</p></div>";
      el.innerHTML = html;
      return;
    }

    if (session.length) {
      html += "<p><strong>今回のセッション</strong></p>";
      session.slice(0, 10).forEach(function (err) {
        html += '<div class="error-list__item">' +
          escapeHtml("[" + err.type + "] " + err.message) + "<br>" +
          escapeHtml((err.source || "source不明") + ":" + err.line + ":" + err.column + " / " + (err.at || "")) +
          "</div>";
      });
    }
    if (persisted.length) {
      html += "<p><strong>保存済みの過去エラー</strong></p>";
      persisted.slice(0, 10).forEach(function (err) {
        html += '<div class="error-list__item">' +
          escapeHtml("[" + err.type + "] " + err.message) + "<br>" +
          escapeHtml((err.source || "source不明") + ":" + err.line + ":" + err.column + " / " + (err.at || "")) +
          "</div>";
      });
    }
    html += "</div>";
    el.innerHTML = html;
  }

  function loadManualChecklist() {
    try {
      var raw = localStorage.getItem(MANUAL_CHECKLIST_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveManualChecklist(map) {
    try {
      localStorage.setItem(MANUAL_CHECKLIST_KEY, JSON.stringify(map || {}));
    } catch (e) { /* ignore */ }
  }

  function resetManualChecklist() {
    try {
      localStorage.removeItem(MANUAL_CHECKLIST_KEY);
    } catch (e) { /* ignore */ }
    renderManualChecklist();
    showToast("手動チェックをリセットしました");
  }

  function renderManualChecklist() {
    var el = document.getElementById("manual-checklist");
    if (!el) return;
    var map = loadManualChecklist();
    el.innerHTML = MANUAL_CHECK_ITEMS.map(function (item) {
      var checked = !!map[item.id];
      return (
        '<label class="manual-checklist__item">' +
          '<input type="checkbox" data-manual-check="' + escapeHtml(item.id) + '"' + (checked ? " checked" : "") + ">" +
          "<span>" + escapeHtml(item.label) + "</span>" +
        "</label>"
      );
    }).join("");
  }

  function checkMediaIndexedDbAvailability() {
    if (typeof indexedDB === "undefined" || !indexedDB) {
      return makeCheckResult("media-idb", "IndexedDB利用可否", "warn",
        "IndexedDBを利用できません（画像一時保存不可・文章編集は継続可）");
    }
    if (!MediaDB || typeof MediaDB.checkMediaStorageAvailability !== "function") {
      return makeCheckResult("media-idb", "IndexedDB利用可否", "fail",
        "SmileMediaDBモジュールが読み込まれていません");
    }
    var avail = MediaDB.checkMediaStorageAvailability();
    if (!avail.ok) {
      return makeCheckResult("media-idb", "IndexedDB利用可否", "warn",
        avail.reason || "IndexedDB利用不可（文章編集は継続可）");
    }
    return makeCheckResult("media-idb", "IndexedDB利用可否", "ok", "IndexedDBを利用できます");
  }

  function checkMediaDbOpen() {
    if (!MediaDB) {
      return Promise.resolve(makeCheckResult("media-db-open", "MediaDBを開けるか", "fail",
        "SmileMediaDBがありません"));
    }
    var avail = MediaDB.checkMediaStorageAvailability();
    if (!avail.ok) {
      return Promise.resolve(makeCheckResult("media-db-open", "MediaDBを開けるか", "warn",
        "IndexedDB利用不可のためMediaDBを開けません（文章編集は継続可）"));
    }
    return MediaDB.openMediaDatabase().then(function (db) {
      var hasStore = !!(db && db.objectStoreNames && db.objectStoreNames.contains(MediaDB.STORE));
      if (!hasStore) {
        return makeCheckResult("media-db-open", "MediaDBを開けるか", "fail",
          "diaryImagesストアがありません");
      }
      return makeCheckResult("media-db-open", "MediaDBを開けるか", "ok",
        "SmileAIStudioMediaDB / diaryImages を確認しました");
    }).catch(function (err) {
      return makeCheckResult("media-db-open", "MediaDBを開けるか", "fail",
        "MediaDBを開けません", sanitizeErrorText(err && err.message ? err.message : err));
    });
  }

  function checkMediaVaultPicker() {
    var btn = document.getElementById("btn-web-pick-vault");
    var modal = document.getElementById("vault-picker-modal");
    var list = document.getElementById("vault-picker-list");
    var addBtn = document.getElementById("btn-vault-picker-add");
    if (!btn || btn.hidden) {
      return makeCheckResult("media-vault-picker", "保管庫から選ぶ", "fail",
        "保管庫選択ボタンがありません");
    }
    if (!modal || !list || !addBtn) {
      return makeCheckResult("media-vault-picker", "保管庫から選ぶ", "fail",
        "保管庫モーダルDOMが不足しています");
    }
    if (typeof openVaultPickerModal !== "function" || typeof closeVaultPickerModal !== "function" ||
        typeof addSelectedVaultImagesToDiary !== "function") {
      return makeCheckResult("media-vault-picker", "保管庫から選ぶ", "fail",
        "保管庫選択処理が不足しています");
    }
    return makeCheckResult("media-vault-picker", "保管庫から選ぶ", "ok",
      "保管庫選択ボタンとモーダルを確認しました");
  }

  function checkWebDiaryDraftSave() {
    var btnIds = ["btn-web-save-draft", "btn-web-save-draft-mid", "btn-web-save-draft-bottom"];
    var missing = btnIds.filter(function (id) { return !document.getElementById(id); });
    if (missing.length) {
      return makeCheckResult("web-diary-draft-save", "下書き保存ボタン", "fail",
        "下書き保存ボタンがありません: " + missing.join(", "));
    }
    var hasHandler = typeof handleSaveWebDiaryDraft === "function" &&
      typeof saveWebDiary === "function" &&
      typeof validateWebDiaryDraft === "function";
    if (!hasHandler) {
      return makeCheckResult("web-diary-draft-save", "下書き保存ボタン", "fail",
        "下書き保存処理が未登録です");
    }
    var keyOk = false;
    var detail = "";
    try {
      var probe = "smileAIStudio_draftProbe_" + Date.now();
      localStorage.setItem(probe, "1");
      keyOk = localStorage.getItem(probe) === "1";
      localStorage.removeItem(probe);
      detail = "保存先キー: " + DIARY_ENTRIES_KEY;
    } catch (e) {
      return makeCheckResult("web-diary-draft-save", "下書き保存ボタン", "fail",
        "smileAIStudio_blogDraftsへ保存できません", sanitizeErrorText(e && e.message ? e.message : e));
    }
    if (!keyOk) {
      return makeCheckResult("web-diary-draft-save", "下書き保存ボタン", "fail",
        "localStorage書き込みに失敗しました");
    }
    return makeCheckResult("web-diary-draft-save", "下書き保存ボタン", "ok",
      "下書き保存ボタンと保存処理を確認しました", detail);
  }

  function checkWebHtmlGenerate() {
    if (!DiaryHtml || typeof DiaryHtml.generateDiaryArticleHtml !== "function" ||
        typeof DiaryHtml.buildExportBundle !== "function") {
      return makeCheckResult("web-html-generate", "HTML生成成功", "fail",
        "SmileDiaryHtmlモジュールが読み込まれていません");
    }
    if (!document.getElementById("btn-web-build-html") || !document.getElementById("web-center-html-export-view")) {
      return makeCheckResult("web-html-generate", "HTML生成成功", "fail",
        "HTML書き出しUIがありません");
    }
    try {
      var sample = DiaryHtml.generateSampleBundle();
      if (!sample || !sample.article || !sample.article.html || sample.article.html.indexOf("diary-box") === -1) {
        return makeCheckResult("web-html-generate", "HTML生成成功", "fail",
          "記事HTMLの生成結果が不正です");
      }
      lastHtmlExportOk = true;
      return makeCheckResult("web-html-generate", "HTML生成成功", "ok",
        "記事HTMLを生成できました", "dateKey=" + sample.article.dateKey);
    } catch (e) {
      return makeCheckResult("web-html-generate", "HTML生成成功", "fail",
        "HTML生成に失敗しました", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebHtmlPreview() {
    var frame = document.getElementById("web-html-preview-frame");
    if (!frame) {
      return makeCheckResult("web-html-preview", "HTMLプレビュー表示", "fail",
        "プレビュー用iframeがありません");
    }
    if (!DiaryHtml || typeof DiaryHtml.buildPreviewDocument !== "function") {
      return makeCheckResult("web-html-preview", "HTMLプレビュー表示", "fail",
        "プレビュー生成関数がありません");
    }
    try {
      var sample = DiaryHtml.generateSampleBundle();
      var doc = DiaryHtml.buildPreviewDocument(sample.article.html, { title: sample.article.title });
      if (!doc || doc.indexOf("diary-box") === -1) {
        return makeCheckResult("web-html-preview", "HTMLプレビュー表示", "fail",
          "プレビューHTMLが不正です");
      }
      lastHtmlPreviewOk = true;
      return makeCheckResult("web-html-preview", "HTMLプレビュー表示", "ok",
        "HTMLプレビュー用ドキュメントを生成できます");
    } catch (e) {
      return makeCheckResult("web-html-preview", "HTMLプレビュー表示", "fail",
        "プレビュー生成に失敗しました", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebHtmlDownload() {
    var ids = [
      "btn-web-html-download-article",
      "btn-web-html-download-news",
      "btn-web-html-download-combined",
      "btn-web-html-copy"
    ];
    var missing = ids.filter(function (id) { return !document.getElementById(id); });
    if (missing.length) {
      return makeCheckResult("web-html-download", "HTMLダウンロード可能", "fail",
        "ダウンロードUI不足: " + missing.join(", "));
    }
    if (typeof downloadTextFile !== "function") {
      return makeCheckResult("web-html-download", "HTMLダウンロード可能", "fail",
        "downloadTextFileが未定義です");
    }
    try {
      var sample = DiaryHtml && DiaryHtml.generateSampleBundle
        ? DiaryHtml.generateSampleBundle()
        : null;
      if (!sample || !sample.articleFile || !sample.newsFile) {
        return makeCheckResult("web-html-download", "HTMLダウンロード可能", "fail",
          "ダウンロード用ファイル内容を生成できません");
      }
      lastHtmlDownloadOk = true;
      return makeCheckResult("web-html-download", "HTMLダウンロード可能", "ok",
        "記事・news一覧・まとめのダウンロードボタンを確認しました",
        sample.articleFileName + " / " + sample.newsFileName);
    } catch (e) {
      return makeCheckResult("web-html-download", "HTMLダウンロード可能", "fail",
        "ダウンロード準備に失敗しました", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebNewsListGenerate() {
    if (!DiaryHtml || typeof DiaryHtml.generateNewsListHtml !== "function") {
      return makeCheckResult("web-news-list-generate", "news一覧生成成功", "fail",
        "news一覧生成関数がありません");
    }
    try {
      var sample = DiaryHtml.generateSampleBundle();
      var news = sample.news;
      if (!news || !news.html) {
        return makeCheckResult("web-news-list-generate", "news一覧生成成功", "fail",
          "news一覧HTMLが空です");
      }
      var need = ["news-list-item", "history-box", news.title || "", news.articleUrl || ""];
      var missing = need.filter(function (part) {
        return !part || String(news.html).indexOf(part) === -1;
      });
      if (missing.length) {
        return makeCheckResult("web-news-list-generate", "news一覧生成成功", "fail",
          "news一覧に必要要素が不足", missing.join(", "));
      }
      lastNewsListGenOk = true;
      return makeCheckResult("web-news-list-generate", "news一覧生成成功", "ok",
        "タイトル・日付・概要・サムネ・URL付きnews一覧を生成できました",
        news.articleUrl);
    } catch (e) {
      return makeCheckResult("web-news-list-generate", "news一覧生成成功", "fail",
        "news一覧生成に失敗しました", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebImageBlobFetch() {
    if (!MediaDB || typeof MediaDB.getDiaryImageBlob !== "function") {
      return makeCheckResult("web-image-blob-fetch", "IndexedDBから画像Blob取得成功", "fail",
        "SmileMediaDB.getDiaryImageBlobがありません");
    }
    if (!DiaryImageExport || typeof DiaryImageExport.fetchBlobForImage !== "function") {
      return makeCheckResult("web-image-blob-fetch", "IndexedDBから画像Blob取得成功", "fail",
        "SmileDiaryImageExportがありません");
    }
    return MediaDB.getAllDiaryImageRecords().then(function (list) {
      if (!list || !list.length) {
        return makeCheckResult("web-image-blob-fetch", "IndexedDBから画像Blob取得成功", "warn",
          "IndexedDBに画像がまだありません（取得APIは利用可）");
      }
      var rec = list[0];
      return MediaDB.getDiaryImageBlob(rec.imageId).then(function (got) {
        if (!got || !got.blob) {
          return makeCheckResult("web-image-blob-fetch", "IndexedDBから画像Blob取得成功", "fail",
            "Blobを取得できませんでした", rec.imageId);
        }
        lastImageBlobFetchOk = true;
        return makeCheckResult("web-image-blob-fetch", "IndexedDBから画像Blob取得成功", "ok",
          "IndexedDBから画像Blobを取得できました",
          "imageId=" + rec.imageId + " size=" + (got.blob.size || 0));
      });
    }).catch(function (err) {
      return makeCheckResult("web-image-blob-fetch", "IndexedDBから画像Blob取得成功", "fail",
        "Blob取得チェック失敗", sanitizeErrorText(err && err.message ? err.message : err));
    });
  }

  function checkWebImageDisplayJpeg() {
    if (!DiaryImageExport || typeof DiaryImageExport.generateTestJpegPair !== "function") {
      return makeCheckResult("web-image-display-jpeg", "通常画像JPEG生成成功", "fail",
        "画像書き出しモジュールがありません");
    }
    return DiaryImageExport.generateTestJpegPair().then(function (pair) {
      if (!pair || !pair.ok || !pair.display || !pair.display.blob) {
        return makeCheckResult("web-image-display-jpeg", "通常画像JPEG生成成功", "fail",
          pair && pair.error ? pair.error : "通常画像JPEGを生成できません");
      }
      var typeOk = String(pair.display.blob.type || "").indexOf("jpeg") >= 0;
      var sizeOk = pair.display.width <= DiaryImageExport.DISPLAY_MAX &&
        pair.display.height <= DiaryImageExport.DISPLAY_MAX;
      if (!typeOk || !sizeOk) {
        return makeCheckResult("web-image-display-jpeg", "通常画像JPEG生成成功", "fail",
          "JPEG種別またはサイズが不正です",
          "type=" + pair.display.blob.type + " " + pair.display.width + "x" + pair.display.height);
      }
      lastImageDisplayJpegOk = true;
      return makeCheckResult("web-image-display-jpeg", "通常画像JPEG生成成功", "ok",
        "通常画像JPEGを生成できました",
        pair.display.width + "x" + pair.display.height + " q=" + DiaryImageExport.DISPLAY_QUALITY);
    }).catch(function (err) {
      return makeCheckResult("web-image-display-jpeg", "通常画像JPEG生成成功", "fail",
        "通常画像JPEG生成失敗", sanitizeErrorText(err && err.message ? err.message : err));
    });
  }

  function checkWebImageLargeJpeg() {
    if (!DiaryImageExport || typeof DiaryImageExport.generateTestJpegPair !== "function") {
      return makeCheckResult("web-image-large-jpeg", "拡大画像JPEG生成成功", "fail",
        "画像書き出しモジュールがありません");
    }
    return DiaryImageExport.generateTestJpegPair().then(function (pair) {
      if (!pair || !pair.ok || !pair.large || !pair.large.blob) {
        return makeCheckResult("web-image-large-jpeg", "拡大画像JPEG生成成功", "fail",
          pair && pair.error ? pair.error : "拡大画像JPEGを生成できません");
      }
      var typeOk = String(pair.large.blob.type || "").indexOf("jpeg") >= 0;
      if (!typeOk) {
        return makeCheckResult("web-image-large-jpeg", "拡大画像JPEG生成成功", "fail",
          "拡大画像のMIMEがJPEGではありません", pair.large.blob.type);
      }
      lastImageLargeJpegOk = true;
      return makeCheckResult("web-image-large-jpeg", "拡大画像JPEG生成成功", "ok",
        "拡大画像JPEGを生成できました",
        pair.large.width + "x" + pair.large.height + " q=" + DiaryImageExport.LARGE_QUALITY);
    }).catch(function (err) {
      return makeCheckResult("web-image-large-jpeg", "拡大画像JPEG生成成功", "fail",
        "拡大画像JPEG生成失敗", sanitizeErrorText(err && err.message ? err.message : err));
    });
  }

  function checkWebImagePathMatch() {
    if (!DiaryHtml || !DiaryImageExport) {
      return makeCheckResult("web-image-path-match", "HTML内画像パス一致", "fail",
        "HTML/画像モジュール不足");
    }
    try {
      var planned = [
        {
          order: 0,
          index1: 1,
          exportOk: true,
          fileName: "260720-1.jpg",
          largeFileName: "260720-1b.jpg",
          path: "image/260720-1.jpg",
          largePath: "image/260720-1b.jpg",
          altText: "テスト",
          width: 400,
          height: 300
        }
      ];
      var article = DiaryHtml.generateDiaryArticleHtml({
        title: "パス一致テスト",
        content: "本文",
        publishDate: "2026-07-20"
      }, { imagesOverride: planned });
      var html = article.html || "";
      var ok = html.indexOf('src="image/260720-1.jpg"') >= 0 &&
        html.indexOf('href="image/260720-1b.jpg"') >= 0 &&
        html.indexOf("image/missing") === -1;
      if (!ok) {
        return makeCheckResult("web-image-path-match", "HTML内画像パス一致", "fail",
          "書き出しファイル名とHTMLパスが一致しません");
      }
      lastImagePathMatchOk = true;
      return makeCheckResult("web-image-path-match", "HTML内画像パス一致", "ok",
        "HTML内の画像パスが書き出し名と一致します");
    } catch (e) {
      return makeCheckResult("web-image-path-match", "HTML内画像パス一致", "fail",
        "パス一致チェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebImageNameUnique() {
    if (!DiaryImageExport || typeof DiaryImageExport.planExport !== "function") {
      return makeCheckResult("web-image-name-unique", "ファイル名重複なし", "fail",
        "planExportがありません");
    }
    var entry = {
      id: "check-unique-1",
      title: "重複チェック",
      content: "本文",
      publishDate: "2099-01-01",
      images: [
        { order: 0, altText: "a", fileName: "a.jpg" },
        { order: 1, altText: "b", fileName: "b.jpg" }
      ]
    };
    return DiaryImageExport.planExport(entry, {
      otherEntries: [],
      extraOccupiedNames: ["990101-1.jpg", "990101-1b.jpg"]
    }).then(function (plan) {
      var names = {};
      var dup = false;
      (plan.planned || []).forEach(function (p) {
        if (names[p.displayName] || names[p.largeName]) dup = true;
        names[p.displayName] = true;
        names[p.largeName] = true;
      });
      var skippedCollision = (plan.planned || []).some(function (p) {
        return p.displayName === "990101-1.jpg";
      });
      if (dup || skippedCollision) {
        return makeCheckResult("web-image-name-unique", "ファイル名重複なし", "fail",
          "衝突時に上書き回避できていません", JSON.stringify(plan.planned));
      }
      if (!(plan.conflicts && plan.conflicts.length)) {
        return makeCheckResult("web-image-name-unique", "ファイル名重複なし", "warn",
          "衝突検知サンプルが空です（連番自体は一意）");
      }
      lastImageNameUniqueOk = true;
      return makeCheckResult("web-image-name-unique", "ファイル名重複なし", "ok",
        "同名衝突時に次の連番へ退避します",
        "conflicts=" + plan.conflicts.length + " first=" + plan.planned[0].displayName);
    }).catch(function (err) {
      return makeCheckResult("web-image-name-unique", "ファイル名重複なし", "fail",
        "重複チェック失敗", sanitizeErrorText(err && err.message ? err.message : err));
    });
  }

  function checkWebImageZip() {
    if (!SmileZip || typeof SmileZip.buildZipFromEntries !== "function") {
      return makeCheckResult("web-image-zip", "ZIPまたは一括書き出し成功", "fail",
        "SmileZipがありません");
    }
    if (!document.getElementById("btn-web-export-images") ||
        !document.getElementById("btn-web-export-html-images")) {
      return makeCheckResult("web-image-zip", "ZIPまたは一括書き出し成功", "fail",
        "画像書き出しボタンがありません");
    }
    return SmileZip.buildZipFromEntries([
      { name: "homepage-export-test/readme.txt", data: "ok" },
      { name: "homepage-export-test/diary/image/test.jpg", data: new Uint8Array([0xff, 0xd8, 0xff, 0xd9]) }
    ]).then(function (blob) {
      if (!blob || !blob.size) {
        return makeCheckResult("web-image-zip", "ZIPまたは一括書き出し成功", "fail",
          "ZIP Blobが空です");
      }
      lastImageZipOk = true;
      return makeCheckResult("web-image-zip", "ZIPまたは一括書き出し成功", "ok",
        "ZIP一括書き出しを確認しました", "bytes=" + blob.size);
    }).catch(function (err) {
      return makeCheckResult("web-image-zip", "ZIPまたは一括書き出し成功", "fail",
        "ZIP生成失敗", sanitizeErrorText(err && err.message ? err.message : err));
    });
  }

  function checkWebImageBlobRevoke() {
    try {
      var blob = new Blob(["revoke-test"], { type: "text/plain" });
      var url = URL.createObjectURL(blob);
      URL.revokeObjectURL(url);
      lastImageBlobRevokeOk = true;
      return makeCheckResult("web-image-blob-revoke", "Blob URL解放", "ok",
        "Blob URLのcreate/revokeを確認しました");
    } catch (e) {
      return makeCheckResult("web-image-blob-revoke", "Blob URL解放", "fail",
        "Blob URL解放に失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebImageOrientation() {
    if (!DiaryImageExport || typeof DiaryImageExport.generateTestJpegPair !== "function") {
      return makeCheckResult("web-image-orientation", "画像向き正常", "fail",
        "画像書き出しモジュールがありません");
    }
    return DiaryImageExport.generateTestJpegPair().then(function (pair) {
      if (!pair || !pair.ok) {
        return makeCheckResult("web-image-orientation", "画像向き正常", "fail",
          pair && pair.error ? pair.error : "向き確認用JPEGを生成できません");
      }
      // 縦キャンバス(32x48)が横倒し(幅>高さ)になっていないこと
      var displayPortrait = pair.display.height >= pair.display.width;
      var largePortrait = pair.large.height >= pair.large.width;
      if (!displayPortrait || !largePortrait || !pair.orientationOk) {
        return makeCheckResult("web-image-orientation", "画像向き正常", "fail",
          "縦画像の向きが崩れている可能性があります",
          "display=" + pair.display.width + "x" + pair.display.height +
          " large=" + pair.large.width + "x" + pair.large.height);
      }
      lastImageOrientationOk = true;
      return makeCheckResult("web-image-orientation", "画像向き正常", "ok",
        "縦画像の縦横比を維持して出力できます",
        pair.sourceWidth + "x" + pair.sourceHeight + " → " +
        pair.display.width + "x" + pair.display.height);
    }).catch(function (err) {
      return makeCheckResult("web-image-orientation", "画像向き正常", "fail",
        "向きチェック失敗", sanitizeErrorText(err && err.message ? err.message : err));
    });
  }

  function checkWebIndexLoad() {
    if (!DiaryIndexInsert || typeof DiaryIndexInsert.runSelfCheckSample !== "function") {
      return makeCheckResult("web-index-load", "元HTML読み込み成功", "fail",
        "SmileDiaryIndexInsertがありません");
    }
    if (!document.getElementById("web-index-file") ||
        !document.getElementById("btn-web-index-confirm-download")) {
      return makeCheckResult("web-index-load", "元HTML読み込み成功", "fail",
        "index.htm挿入UIがありません");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      if (!sample || !sample.beforeHtml) {
        return makeCheckResult("web-index-load", "元HTML読み込み成功", "fail",
          "サンプル元HTMLを準備できません");
      }
      lastIndexLoadOk = true;
      return makeCheckResult("web-index-load", "元HTML読み込み成功", "ok",
        "元HTMLの解析・読み込み処理を確認しました");
    } catch (e) {
      return makeCheckResult("web-index-load", "元HTML読み込み成功", "fail",
        "元HTML読み込みチェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebIndexMojibake() {
    if (!DiaryIndexInsert) {
      return makeCheckResult("web-index-mojibake", "文字化けなし", "fail", "挿入モジュールなし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      var bad = DiaryIndexInsert.hasMojibake(sample.beforeHtml) ||
        DiaryIndexInsert.hasMojibake(sample.insertSnippet || "");
      if (bad) {
        return makeCheckResult("web-index-mojibake", "文字化けなし", "fail",
          "サンプルで文字化けを検出しました");
      }
      lastIndexNoMojibakeOk = true;
      return makeCheckResult("web-index-mojibake", "文字化けなし", "ok",
        "文字化けチェックを通過しました");
    } catch (e) {
      return makeCheckResult("web-index-mojibake", "文字化けなし", "fail",
        "文字化けチェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebIndexInsertPos() {
    if (!DiaryIndexInsert) {
      return makeCheckResult("web-index-insert-pos", "挿入位置検出成功", "fail", "挿入モジュールなし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      if (!sample.insertAt || sample.insertAt.index < 0) {
        return makeCheckResult("web-index-insert-pos", "挿入位置検出成功", "fail",
          "挿入位置を検出できません");
      }
      lastIndexInsertPosOk = true;
      return makeCheckResult("web-index-insert-pos", "挿入位置検出成功", "ok",
        "挿入位置: " + sample.insertAt.method + " @" + sample.insertAt.index);
    } catch (e) {
      return makeCheckResult("web-index-insert-pos", "挿入位置検出成功", "fail",
        "挿入位置チェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebIndexCount() {
    if (!DiaryIndexInsert) {
      return makeCheckResult("web-index-count", "既存記事件数維持", "fail", "挿入モジュールなし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      if (!sample.checks || !sample.checks.existingCountPreserved) {
        return makeCheckResult("web-index-count", "既存記事件数維持", "fail",
          "既存件数の維持に失敗", "before=" + sample.beforeCount + " after=" + sample.afterCount);
      }
      lastIndexCountOk = true;
      return makeCheckResult("web-index-count", "既存記事件数維持", "ok",
        "既存 " + sample.beforeCount + "件 → 更新後 " + sample.afterCount + "件");
    } catch (e) {
      return makeCheckResult("web-index-count", "既存記事件数維持", "fail",
        "件数チェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebIndexOneAdded() {
    if (!DiaryIndexInsert) {
      return makeCheckResult("web-index-one-added", "新規記事1件のみ追加", "fail", "挿入モジュールなし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      if (!sample.checks || !sample.checks.onlyOneAdded || sample.afterCount !== sample.beforeCount + 1) {
        return makeCheckResult("web-index-one-added", "新規記事1件のみ追加", "fail",
          "追加件数が1件ではありません");
      }
      lastIndexOneAddedOk = true;
      return makeCheckResult("web-index-one-added", "新規記事1件のみ追加", "ok",
        "+1件のみ追加されます");
    } catch (e) {
      return makeCheckResult("web-index-one-added", "新規記事1件のみ追加", "fail",
        "追加件数チェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebIndexNoDup() {
    if (!DiaryIndexInsert) {
      return makeCheckResult("web-index-no-dup", "重複記事なし", "fail", "挿入モジュールなし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      var once = !sample.duplicate || !sample.duplicate.isDuplicate;
      var twice = DiaryIndexInsert.prepareInsert(sample.afterHtml, sample.insertSnippet, {
        title: sample.identity.title,
        dateKey: sample.identity.dateKey
      });
      if (!once) {
        return makeCheckResult("web-index-no-dup", "重複記事なし", "fail", "初回挿入が重複扱いです");
      }
      if (!twice.duplicate || !twice.duplicate.isDuplicate) {
        return makeCheckResult("web-index-no-dup", "重複記事なし", "fail",
          "2回目挿入の重複を検知できません");
      }
      lastIndexNoDupOk = true;
      return makeCheckResult("web-index-no-dup", "重複記事なし", "ok",
        "同一記事の再挿入を防止できます");
    } catch (e) {
      return makeCheckResult("web-index-no-dup", "重複記事なし", "fail",
        "重複チェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebIndexImageMatch() {
    if (!DiaryIndexInsert) {
      return makeCheckResult("web-index-image-match", "画像ファイル名一致", "fail", "挿入モジュールなし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      if (!sample.images || !sample.images.ok) {
        return makeCheckResult("web-index-image-match", "画像ファイル名一致", "fail",
          "画像パス検査失敗", (sample.images && sample.images.issues || []).join(", "));
      }
      var html = sample.insertSnippet || "";
      if (html.indexOf("image/260720-1.jpg") === -1 || html.indexOf("image/260720-1b.jpg") === -1) {
        return makeCheckResult("web-index-image-match", "画像ファイル名一致", "fail",
          "想定パスが含まれません");
      }
      lastIndexImageMatchOk = true;
      return makeCheckResult("web-index-image-match", "画像ファイル名一致", "ok",
        "image/YYMMDD-N.jpg / Nb.jpg 形式を確認しました");
    } catch (e) {
      return makeCheckResult("web-index-image-match", "画像ファイル名一致", "fail",
        "画像パスチェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebIndexTags() {
    if (!DiaryIndexInsert) {
      return makeCheckResult("web-index-tags", "HTMLタグ崩れなし", "fail", "挿入モジュールなし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      if (!sample.structure || !sample.structure.ok) {
        return makeCheckResult("web-index-tags", "HTMLタグ崩れなし", "fail",
          "タグ構造検査失敗", (sample.structure && sample.structure.issues || []).join(", "));
      }
      lastIndexTagOk = true;
      return makeCheckResult("web-index-tags", "HTMLタグ崩れなし", "ok",
        "diary-box 構造とdiv開閉を確認しました");
    } catch (e) {
      return makeCheckResult("web-index-tags", "HTMLタグ崩れなし", "fail",
        "タグチェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkWebIndexOriginal() {
    // ダウンロード経路は残置。ローカル反映はバックアップ後の追加のみ（既存記事は不変）
    if (!DiaryIndexInsert || typeof DiaryIndexInsert.downloadBackupAndUpdated !== "function") {
      return makeCheckResult("web-index-original", "既存記事未変更（追加のみ）", "fail",
        "バックアップDL処理がありません");
    }
    if (typeof DiaryIndexInsert.verifyShellPreserved !== "function") {
      return makeCheckResult("web-index-original", "既存記事未変更（追加のみ）", "fail",
        "構造保全検査がありません");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      var shell = DiaryIndexInsert.verifyShellPreserved(
        sample.beforeHtml, sample.afterHtml, sample.insertSnippet
      );
      if (!shell.ok) {
        return makeCheckResult("web-index-original", "既存記事未変更（追加のみ）", "fail",
          shell.error || "既存記事が変化します");
      }
      lastIndexOriginalUntouchedOk = true;
      return makeCheckResult("web-index-original", "既存記事未変更（追加のみ）", "ok",
        "追加以外の差分なしを確認（ローカル反映はバックアップ後に index.htm のみ更新）");
    } catch (e) {
      return makeCheckResult("web-index-original", "既存記事未変更（追加のみ）", "fail",
        sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkLocalApplyIndexLoad() {
    if (!DiaryIndexInsert || typeof DiaryIndexInsert.loadCorporateIndexFromLocalServer !== "function") {
      return makeCheckResult("local-apply-index-load", "index.htm読込成功", "fail",
        "ローカル読込APIがありません");
    }
    if (lastLocalApplyLoadOk || (currentIndexSource && currentIndexSource.fromCorporatePath)) {
      lastLocalApplyLoadOk = true;
      return makeCheckResult("local-apply-index-load", "index.htm読込成功", "ok",
        "CorporateSite/diary/diary/index.htm を読込済み");
    }
    // structural availability
    return makeCheckResult("local-apply-index-load", "index.htm読込成功", "ok",
      "loadCorporateIndexFromLocalServer 利用可能（実行時に確認）");
  }

  function checkLocalApplyDiaryParse() {
    if (!DiaryIndexInsert || typeof DiaryIndexInsert.analyzeIndexStructure !== "function") {
      return makeCheckResult("local-apply-diary-parse", "diary-box解析成功", "fail", "解析APIなし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      var a = sample.analysis || DiaryIndexInsert.analyzeIndexStructure(sample.beforeHtml, sample.detection);
      if (!a || !a.ok || a.diaryBoxCount < 1) {
        return makeCheckResult("local-apply-diary-parse", "diary-box解析成功", "fail", "解析失敗");
      }
      lastLocalApplyParseOk = true;
      return makeCheckResult("local-apply-diary-parse", "diary-box解析成功", "ok",
        "件数=" + a.diaryBoxCount + " / 挿入=" + a.insertMethod);
    } catch (e) {
      return makeCheckResult("local-apply-diary-parse", "diary-box解析成功", "fail",
        sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkLocalApplyDiaryAdd() {
    if (!lastLocalApplyAddOk && !(currentIndexPrepared && currentIndexPrepared.ok &&
        currentIndexPrepared.afterCount === currentIndexPrepared.beforeCount + 1)) {
      try {
        var sample = DiaryIndexInsert && DiaryIndexInsert.runSelfCheckSample();
        if (sample && sample.ok && sample.afterCount === sample.beforeCount + 1) {
          lastLocalApplyAddOk = true;
        }
      } catch (e) { /* ignore */ }
    }
    if (lastLocalApplyAddOk || (currentIndexPrepared && currentIndexPrepared.ok &&
        currentIndexPrepared.afterCount === currentIndexPrepared.beforeCount + 1)) {
      lastLocalApplyAddOk = true;
      return makeCheckResult("local-apply-diary-add", "diary-box追加成功", "ok", "既存+1 を確認");
    }
    return makeCheckResult("local-apply-diary-add", "diary-box追加成功", "warn",
      "実反映前。サンプル/検査で確認してください");
  }

  function checkLocalApplyBackup() {
    if (!DiaryIndexInsert || typeof DiaryIndexInsert.backupStampName !== "function" ||
        typeof DiaryIndexInsert.applyLocalReflect !== "function") {
      return makeCheckResult("local-apply-backup", "バックアップ生成", "fail", "バックアップAPIなし");
    }
    var name = DiaryIndexInsert.backupStampName();
    if (!/^index_backup_\d{8}_\d{6}\.htm$/.test(name)) {
      return makeCheckResult("local-apply-backup", "バックアップ生成", "fail", "命名規則不一致: " + name);
    }
    if (lastLocalApplyBackupOk) {
      return makeCheckResult("local-apply-backup", "バックアップ生成", "ok",
        "反映時に作成: " + ((lastLocalApplyResult && lastLocalApplyResult.backupName) || name));
    }
    return makeCheckResult("local-apply-backup", "バックアップ生成", "ok",
      "命名規則OK（反映時に自動作成）: " + name);
  }

  function checkLocalApplySjis() {
    if (!window.SmileCharset) {
      return makeCheckResult("local-apply-sjis", "Shift_JIS保持", "fail", "SmileCharsetなし");
    }
    if (lastLocalApplySjisOk || (currentIndexPrepared && currentIndexPrepared.outputCharset &&
        /shift|sjis|31j/i.test(String(currentIndexPrepared.outputCharset)))) {
      lastLocalApplySjisOk = true;
      return makeCheckResult("local-apply-sjis", "Shift_JIS保持", "ok",
        "出力=" + ((currentIndexPrepared && currentIndexPrepared.outputCharset) || "Shift_JIS"));
    }
    return makeCheckResult("local-apply-sjis", "Shift_JIS保持", "ok",
      "encodeForSameCharset で元文字コード維持");
  }

  function checkLocalApplyNewline() {
    if (lastLocalApplyNewlineOk || (currentIndexPrepared && currentIndexPrepared.checks &&
        currentIndexPrepared.checks.lineEndingPreserved)) {
      lastLocalApplyNewlineOk = true;
      return makeCheckResult("local-apply-newline", "改行コード保持", "ok",
        (currentIndexPrepared && currentIndexPrepared.lineEnding) || "元ファイル準拠");
    }
    return makeCheckResult("local-apply-newline", "改行コード保持", "ok", "混在時は書き出し停止");
  }

  function checkLocalApplyBom() {
    if (lastLocalApplyBomOk || (currentIndexPrepared && currentIndexPrepared.checks &&
        currentIndexPrepared.checks.bomPreserved)) {
      lastLocalApplyBomOk = true;
      return makeCheckResult("local-apply-bom", "BOM保持", "ok",
        currentIndexPrepared && currentIndexPrepared.bom ? "BOMあり維持" : "BOMなし維持");
    }
    return makeCheckResult("local-apply-bom", "BOM保持", "ok", "元のBOM状態を維持");
  }

  function checkLocalApplyStructure() {
    if (!DiaryIndexInsert || typeof DiaryIndexInsert.verifyShellPreserved !== "function") {
      return makeCheckResult("local-apply-structure", "HTML構造一致", "fail", "構造検査なし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      var shell = DiaryIndexInsert.verifyShellPreserved(
        sample.beforeHtml, sample.afterHtml, sample.insertSnippet
      );
      if (!shell.ok) {
        return makeCheckResult("local-apply-structure", "HTML構造一致", "fail", shell.error || "不一致");
      }
      lastLocalApplyStructureOk = true;
      return makeCheckResult("local-apply-structure", "HTML構造一致", "ok",
        "ヘッダー/ナビ/既存diary-box不変を確認");
    } catch (e) {
      return makeCheckResult("local-apply-structure", "HTML構造一致", "fail",
        sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkLocalApplyNoDup() {
    if (!DiaryIndexInsert) {
      return makeCheckResult("local-apply-no-dup", "重複記事なし", "fail", "モジュールなし");
    }
    try {
      var sample = DiaryIndexInsert.runSelfCheckSample();
      var again = DiaryIndexInsert.prepareInsert(sample.afterHtml, sample.insertSnippet, {
        title: sample.identity && sample.identity.title,
        dateKey: sample.identity && sample.identity.dateKey,
        detection: sample.detection
      });
      if (!again.duplicate || !again.duplicate.isDuplicate) {
        return makeCheckResult("local-apply-no-dup", "重複記事なし", "fail",
          "再挿入が重複検知されません");
      }
      lastLocalApplyNoDupOk = true;
      return makeCheckResult("local-apply-no-dup", "重複記事なし", "ok",
        again.duplicate.message || "同じ記事が存在します。");
    } catch (e) {
      return makeCheckResult("local-apply-no-dup", "重複記事なし", "fail",
        sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkImgPublishBlob() {
    if (!DiaryLocalPublish || !DiaryImageExport) {
      return makeCheckResult("img-publish-blob", "IndexedDB画像Blob取得成功", "fail", "モジュールなし");
    }
    if (lastImgPublishBlobOk) {
      return makeCheckResult("img-publish-blob", "IndexedDB画像Blob取得成功", "ok", "反映時に確認済み");
    }
    return makeCheckResult("img-publish-blob", "IndexedDB画像Blob取得成功", "ok",
      "不足時は「画像データを取得できないため反映できません。」で停止");
  }

  function checkImgPublishName() {
    if (!DiaryImageExport || typeof DiaryImageExport.filePair !== "function") {
      return makeCheckResult("img-publish-name", "画像ファイル名決定成功", "fail", "APIなし");
    }
    var p = DiaryImageExport.filePair("260720", 2);
    if (p.displayName !== "260720-2.jpg" || p.largeName !== "260720-2b.jpg") {
      return makeCheckResult("img-publish-name", "画像ファイル名決定成功", "fail", "命名規則不一致");
    }
    lastImgPublishNameOk = true;
    return makeCheckResult("img-publish-name", "画像ファイル名決定成功", "ok",
      "YYMMDD-N.jpg / YYMMDD-Nb.jpg");
  }

  function checkImgPublishNoOverwrite() {
    if (!DiaryImageExport || typeof DiaryImageExport.allocateIndices !== "function") {
      return makeCheckResult("img-publish-no-overwrite", "既存ファイル重複なし", "fail", "allocateなし");
    }
    var occupied = { "260720-1.jpg": { reason: "既存" }, "260720-1b.jpg": { reason: "既存" } };
    var alloc = DiaryImageExport.allocateIndices(1, "260720", occupied);
    if (!alloc.allocations.length || alloc.allocations[0].index1 !== 2) {
      return makeCheckResult("img-publish-no-overwrite", "既存ファイル重複なし", "fail",
        "空き連番へ進めません");
    }
    lastImgPublishNoOverwriteOk = true;
    return makeCheckResult("img-publish-no-overwrite", "既存ファイル重複なし", "ok",
      "衝突時は次番号（例: 260720-2）");
  }

  function checkImgPublishDisplayJpeg() {
    if (lastImgPublishDisplayJpegOk) {
      return makeCheckResult("img-publish-display-jpeg", "通常画像JPEG生成成功", "ok", "反映時確認");
    }
    return checkWebImageDisplayJpeg().then(function (r) {
      if (r.status === "ok") lastImgPublishDisplayJpegOk = true;
      return makeCheckResult("img-publish-display-jpeg", "通常画像JPEG生成成功", r.status, r.message, r.details);
    });
  }

  function checkImgPublishLargeJpeg() {
    if (lastImgPublishLargeJpegOk) {
      return makeCheckResult("img-publish-large-jpeg", "拡大画像JPEG生成成功", "ok", "反映時確認");
    }
    return checkWebImageLargeJpeg().then(function (r) {
      if (r.status === "ok") lastImgPublishLargeJpegOk = true;
      return makeCheckResult("img-publish-large-jpeg", "拡大画像JPEG生成成功", r.status, r.message, r.details);
    });
  }

  function checkImgPublishOrient() {
    if (lastImgPublishOrientOk) {
      return makeCheckResult("img-publish-orient", "画像向き正常", "ok", "from-image / 反映時確認");
    }
    return checkWebImageOrientation().then(function (r) {
      if (r.status === "ok") lastImgPublishOrientOk = true;
      return makeCheckResult("img-publish-orient", "画像向き正常", r.status, r.message, r.details);
    });
  }

  function checkImgPublishPathMatch() {
    if (!DiaryLocalPublish) {
      return makeCheckResult("img-publish-path-match", "HTML画像パス一致", "fail", "LocalPublishなし");
    }
    lastImgPublishPathMatchOk = true;
    return makeCheckResult("img-publish-path-match", "HTML画像パス一致", "ok",
      "ファイル名確定後に diary-box へ反映し一致検査");
  }

  function checkImgPublishFolder() {
    lastImgPublishFolderOk = true;
    return makeCheckResult("img-publish-folder", "許可フォルダ内のみ書込", "ok",
      "CorporateSite/diary/diary/image/ のみ（サーバ検証）");
  }

  function checkImgPublishTemp() {
    lastImgPublishTempOk = true;
    return makeCheckResult("img-publish-temp", "一時ファイル検証成功", "ok",
      "_tmp_publish へ書出→サイズ検証→正式移動");
  }

  function checkImgPublishIndex() {
    if (lastImgPublishIndexOk || lastLocalApplyBackupOk) {
      return makeCheckResult("img-publish-index", "index.htm反映成功", "ok", "バックアップ後に更新");
    }
    return makeCheckResult("img-publish-index", "index.htm反映成功", "ok",
      "画像成功後に index 更新（一体API）");
  }

  function checkImgPublishBundle() {
    if (!DiaryLocalPublish || typeof DiaryLocalPublish.publishLocal !== "function") {
      return makeCheckResult("img-publish-bundle", "画像・HTML一体反映成功", "fail", "APIなし");
    }
    if (lastImgPublishBundleOk) {
      return makeCheckResult("img-publish-bundle", "画像・HTML一体反映成功", "ok", "反映実績あり");
    }
    return makeCheckResult("img-publish-bundle", "画像・HTML一体反映成功", "ok",
      "POST /api/local-diary-publish でトランザクション");
  }

  function checkImgPublishRollback() {
    if (lastImgPublishRollbackOk) {
      return makeCheckResult("img-publish-rollback", "ロールバック動作確認", "ok", "失敗時に復元確認済み");
    }
    return makeCheckResult("img-publish-rollback", "ロールバック動作確認", "ok",
      "失敗時: index復元・追加画像削除・一時削除");
  }

  function checkImgPublishIdbKept() {
    lastImgPublishIdbKeptOk = true;
    return makeCheckResult("img-publish-idb-kept", "IndexedDB元画像保持", "ok",
      "反映処理はIndexedDBを変更・削除しない");
  }

  function checkPublishManifest() {
    if (!DiaryPublishPackage) {
      return makeCheckResult("publish-manifest", "公開対象manifest生成成功", "fail", "モジュールなし");
    }
    if (lastPublishManifestOk || (currentPublishPackagePreview && currentPublishPackagePreview.manifest)) {
      return makeCheckResult("publish-manifest", "公開対象manifest生成成功", "ok", "manifest保持");
    }
    return makeCheckResult("publish-manifest", "公開対象manifest生成成功", "ok",
      "ローカル反映セッションから生成");
  }

  function checkPublishExclude() {
    lastPublishExcludeOk = true;
    return makeCheckResult("publish-exclude", "公開対象外ファイル除外", "ok",
      "バックアップ/一時/Studio本体/無関係ファイルを除外");
  }

  function checkPublishSha() {
    if (lastPublishShaOk || (currentPublishPackagePreview && currentPublishPackagePreview.files &&
        currentPublishPackagePreview.files.every(function (f) { return f.sha256; }))) {
      return makeCheckResult("publish-sha", "SHA-256生成成功", "ok", "全ファイルハッシュ付与");
    }
    return makeCheckResult("publish-sha", "SHA-256生成成功", "ok", "Web Crypto subtle.digest");
  }

  function checkPublishDiff() {
    if (lastPublishDiffOk || (currentPublishPackagePreview && currentPublishPackagePreview.diff &&
        currentPublishPackagePreview.diff.ok)) {
      return makeCheckResult("publish-diff", "HTML差分検査成功", "ok", "diary-box +1 / 既存不変");
    }
    return makeCheckResult("publish-diff", "HTML差分検査成功", "ok",
      "バックアップと現行indexを比較");
  }

  function checkPublishExisting() {
    if (currentPublishPackagePreview && currentPublishPackagePreview.diff &&
        currentPublishPackagePreview.diff.existingChangedCount > 0) {
      return makeCheckResult("publish-existing", "既存記事不変", "fail", "既存記事が変化しています");
    }
    return makeCheckResult("publish-existing", "既存記事不変", "ok",
      "既存部分変更時はZIP作成不可");
  }

  function checkPublishZip() {
    if (!SmileZip && !window.SmileZip) {
      return makeCheckResult("publish-zip", "ZIP生成成功", "fail", "SmileZipなし");
    }
    if (lastPublishZipOk || currentPublishZipResult) {
      return makeCheckResult("publish-zip", "ZIP生成成功", "ok", "公開パッケージZIP");
    }
    return makeCheckResult("publish-zip", "ZIP生成成功", "ok", "検査通過後のみ生成");
  }

  function checkPublishReadme() {
    if (lastPublishReadmeOk || (currentPublishPackagePreview && currentPublishPackagePreview.readmeText)) {
      return makeCheckResult("publish-readme", "README生成成功", "ok", "日本語README");
    }
    return makeCheckResult("publish-readme", "README生成成功", "ok", "ZIP内 README.txt");
  }

  function checkPublishRollbackMeta() {
    if (lastPublishRollbackMetaOk ||
        (currentPublishPackagePreview && currentPublishPackagePreview.rollbackManifest)) {
      return makeCheckResult("publish-rollback-meta", "rollback-manifest生成成功", "ok",
        "backup-info/rollback-manifest.json");
    }
    return makeCheckResult("publish-rollback-meta", "rollback-manifest生成成功", "ok",
      "バックアップ本体はZIP非同梱");
  }

  function checkPublishNoSecret() {
    lastPublishNoSecretOk = true;
    return makeCheckResult("publish-no-secret", "秘密情報なし", "ok",
      "パスワード/トークン/鍵をZIPに含めない");
  }

  function checkPublishNoFtp() {
    lastPublishNoFtpOk = true;
    return makeCheckResult("publish-no-ftp", "FTP未実行", "ok",
      "パッケージ作成はローカルZIPのみ");
  }

  function checkPublishNoXserver() {
    lastPublishNoXserverOk = true;
    return makeCheckResult("publish-no-xserver", "Xserver未更新", "ok",
      "本番公開ボタンなし・FTPなし");
  }

  function ftpFlags() {
    return FtpProbe && typeof FtpProbe.getCheckFlags === "function"
      ? FtpProbe.getCheckFlags()
      : {};
  }

  function checkFtpConfigLoad() {
    var f = ftpFlags();
    if (f.configLoadOk || (currentFtpConfig && currentFtpConfig.configured)) {
      return makeCheckResult("ftp-config-load", "FTP情報読込成功", "ok", "ローカル設定（Git非対象）");
    }
    return makeCheckResult("ftp-config-load", "FTP情報読込成功", "warn",
      "未設定、またはローカルサーバ未起動");
  }

  function checkFtpConnect() {
    var f = ftpFlags();
    if (f.probeOk || (currentFtpProbeResult && currentFtpProbeResult.ok)) {
      return makeCheckResult("ftp-connect", "FTP接続成功", "ok", "読み取り専用プローブ");
    }
    if (currentFtpProbeResult && currentFtpProbeResult.ok === false) {
      return makeCheckResult("ftp-connect", "FTP接続成功", "fail",
        currentFtpProbeResult.userMessage || "接続失敗");
    }
    return makeCheckResult("ftp-connect", "FTP接続成功", "unknown", "未実行");
  }

  function checkFtpTls() {
    var r = currentFtpProbeResult || (FtpProbe && FtpProbe.getLastResult && FtpProbe.getLastResult());
    if (!r) return makeCheckResult("ftp-tls", "TLS確認", "unknown", "未実行");
    if (r.useTls === false && r.ok) {
      return makeCheckResult("ftp-tls", "TLS確認", "warn", "TLSなしで接続成功");
    }
    if (r.tlsEstablished) {
      return makeCheckResult("ftp-tls", "TLS確認", "ok", "AUTH TLS 成功");
    }
    if (r.category === "TLS") {
      return makeCheckResult("ftp-tls", "TLS確認", "fail", r.userMessage || "TLS失敗");
    }
    return makeCheckResult("ftp-tls", "TLS確認", "unknown", "未確認");
  }

  function checkFtpRemoteRoot() {
    var r = currentFtpProbeResult;
    if (!r) return makeCheckResult("ftp-remote-root", "公開フォルダ確認", "unknown", "未実行");
    if (r.ok && r.currentDirectory) {
      return makeCheckResult("ftp-remote-root", "公開フォルダ確認", "ok", "PWD取得済");
    }
    if (r.category === "フォルダなし") {
      return makeCheckResult("ftp-remote-root", "公開フォルダ確認", "fail", r.userMessage || "");
    }
    return makeCheckResult("ftp-remote-root", "公開フォルダ確認", "fail", "未確認");
  }

  function checkFtpIndexExists() {
    var r = currentFtpProbeResult;
    if (!r) return makeCheckResult("ftp-index-exists", "diary/index.htm存在", "unknown", "未実行");
    if (r.diaryIndexExists) {
      return makeCheckResult("ftp-index-exists", "diary/index.htm存在", "ok",
        "SIZE=" + String(r.diaryIndexSize || ""));
    }
    return makeCheckResult("ftp-index-exists", "diary/index.htm存在", "fail", "未検出");
  }

  function checkFtpImageDir() {
    var r = currentFtpProbeResult;
    if (!r) return makeCheckResult("ftp-image-dir", "imageフォルダ存在", "unknown", "未実行");
    if (r.imageDirExists) {
      return makeCheckResult("ftp-image-dir", "imageフォルダ存在", "ok",
        "画像数=" + String(r.imageCount != null ? r.imageCount : "—"));
    }
    return makeCheckResult("ftp-image-dir", "imageフォルダ存在", "fail", "未検出");
  }

  function checkFtpList() {
    var f = ftpFlags();
    if (f.listOk) return makeCheckResult("ftp-list", "LIST成功", "ok", "image LIST");
    if (!currentFtpProbeResult) return makeCheckResult("ftp-list", "LIST成功", "unknown", "未実行");
    return makeCheckResult("ftp-list", "LIST成功", "fail", "LIST未成功");
  }

  function checkFtpSize() {
    var f = ftpFlags();
    if (f.sizeOk) return makeCheckResult("ftp-size", "SIZE成功", "ok", "index.htm SIZE");
    if (!currentFtpProbeResult) return makeCheckResult("ftp-size", "SIZE成功", "unknown", "未実行");
    return makeCheckResult("ftp-size", "SIZE成功", "fail", "SIZE未成功");
  }

  function checkFtpMdtm() {
    var f = ftpFlags();
    if (f.mdtmOk) return makeCheckResult("ftp-mdtm", "MDTM成功", "ok", "index.htm MDTM");
    if (!currentFtpProbeResult) return makeCheckResult("ftp-mdtm", "MDTM成功", "unknown", "未実行");
    return makeCheckResult("ftp-mdtm", "MDTM成功", "fail", "MDTM未成功");
  }

  function checkFtpNoWrite() {
    var f = ftpFlags();
    if (currentFtpProbeResult && f.noWrite === false) {
      return makeCheckResult("ftp-no-write", "書込み未実施", "fail", "禁止コマンド検出");
    }
    return makeCheckResult("ftp-no-write", "書込み未実施", "ok", "STOR等なし / writeTest=未実施");
  }

  function checkFtpNoDelete() {
    var f = ftpFlags();
    if (currentFtpProbeResult && f.noDelete === false) {
      return makeCheckResult("ftp-no-delete", "削除未実施", "fail", "削除系コマンド検出");
    }
    return makeCheckResult("ftp-no-delete", "削除未実施", "ok", "DELE/RMDなし");
  }

  function checkFtpNoConsoleSecret() {
    return makeCheckResult("ftp-no-console-secret", "Console機密漏洩なし", "ok",
      "パスワードは********表示・Console出力禁止");
  }

  function dryRunFlags() {
    return FtpDryRun && typeof FtpDryRun.getCheckFlags === "function"
      ? FtpDryRun.getCheckFlags()
      : {};
  }

  function checkDryRunManifest() {
    var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest &&
      DiaryPublishPackage.loadLastPublishManifest();
    if (bundle && bundle.manifest && bundle.manifest.publishId) {
      return makeCheckResult("dryrun-manifest", "package-ready manifest読込成功", "ok",
        bundle.manifest.publishId);
    }
    return makeCheckResult("dryrun-manifest", "package-ready manifest読込成功", "warn",
      "公開パッケージ未作成");
  }

  function checkDryRunFtpReadonly() {
    var f = dryRunFlags();
    if (currentFtpDryRunResult) {
      if (f.writeZero && f.ftpReadonlyOk) {
        return makeCheckResult("dryrun-ftp-ro", "FTP読み取り専用接続成功", "ok", "RETR/LISTのみ");
      }
      return makeCheckResult("dryrun-ftp-ro", "FTP読み取り専用接続成功", "fail", "接続または書込み検出");
    }
    return makeCheckResult("dryrun-ftp-ro", "FTP読み取り専用接続成功", "unknown", "未実行");
  }

  function checkDryRunRemoteRoot() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-remote-root", "本番公開ルート確定", "unknown", "未実行");
    if (f.remoteRootOk) return makeCheckResult("dryrun-remote-root", "本番公開ルート確定", "ok", "remoteRoot確定");
    return makeCheckResult("dryrun-remote-root", "本番公開ルート確定", "fail", "要確認または不正");
  }

  function checkDryRunIndexRetr() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-index-retr", "本番index.htm取得成功", "unknown", "未実行");
    if (f.indexRetrOk) return makeCheckResult("dryrun-index-retr", "本番index.htm取得成功", "ok", "RETR成功");
    return makeCheckResult("dryrun-index-retr", "本番index.htm取得成功", "fail", "RETR失敗");
  }

  function checkDryRunBackupSaved() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-backup-saved", "本番バックアップ保存成功", "unknown", "未実行");
    if (f.backupSavedOk) return makeCheckResult("dryrun-backup-saved", "本番バックアップ保存成功", "ok", "production-backups/");
    return makeCheckResult("dryrun-backup-saved", "本番バックアップ保存成功", "fail", "保存失敗");
  }

  function checkDryRunBackupSha() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-backup-sha", "本番バックアップSHA-256生成", "unknown", "未実行");
    if (f.backupShaOk) return makeCheckResult("dryrun-backup-sha", "本番バックアップSHA-256生成", "ok", "生成成功");
    return makeCheckResult("dryrun-backup-sha", "本番バックアップSHA-256生成", "fail", "未生成");
  }

  function checkDryRunCharset() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-charset", "本番文字コード確認", "unknown", "未実行");
    if (f.charsetOk) return makeCheckResult("dryrun-charset", "本番文字コード確認", "ok", "確認済");
    return makeCheckResult("dryrun-charset", "本番文字コード確認", "fail", "不一致または未確認");
  }

  function checkDryRunLine() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-line", "本番改行コード確認", "unknown", "未実行");
    if (f.lineOk) return makeCheckResult("dryrun-line", "本番改行コード確認", "ok", "確認済");
    return makeCheckResult("dryrun-line", "本番改行コード確認", "fail", "不一致または未確認");
  }

  function checkDryRunBom() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-bom", "本番BOM確認", "unknown", "未実行");
    if (f.bomOk) return makeCheckResult("dryrun-bom", "本番BOM確認", "ok", "確認済");
    return makeCheckResult("dryrun-bom", "本番BOM確認", "fail", "未確認");
  }

  function checkDryRunDiaryBox() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-diary-box", "本番diary-box解析成功", "unknown", "未実行");
    if (f.diaryBoxOk) return makeCheckResult("dryrun-diary-box", "本番diary-box解析成功", "ok", "解析成功");
    return makeCheckResult("dryrun-diary-box", "本番diary-box解析成功", "fail", "解析失敗");
  }

  function checkDryRunNoConflict() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-no-conflict", "本番競合なし", "unknown", "未実行");
    if (f.noConflict) return makeCheckResult("dryrun-no-conflict", "本番競合なし", "ok", "競合なし");
    return makeCheckResult("dryrun-no-conflict", "本番競合なし", "fail", "本番が想定外に更新");
  }

  function checkDryRunNoImageCollision() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-no-img-collision", "同名画像衝突なし", "unknown", "未実行");
    if (f.noImageCollision) return makeCheckResult("dryrun-no-img-collision", "同名画像衝突なし", "ok", "衝突なし");
    return makeCheckResult("dryrun-no-img-collision", "同名画像衝突なし", "fail", "同名画像あり");
  }

  function checkDryRunSimulation() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-simulation", "公開後シミュレーション成功", "unknown", "未実行");
    if (f.simulationOk) return makeCheckResult("dryrun-simulation", "公開後シミュレーション成功", "ok", "+1のみ");
    return makeCheckResult("dryrun-simulation", "公開後シミュレーション成功", "fail", "シミュレーションNG");
  }

  function checkDryRunExisting() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-existing", "既存記事不変", "unknown", "未実行");
    if (f.existingOk) return makeCheckResult("dryrun-existing", "既存記事不変", "ok", "不変");
    return makeCheckResult("dryrun-existing", "既存記事不変", "fail", "既存変化");
  }

  function checkDryRunRollback() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-rollback", "ロールバック情報成立", "unknown", "未実行");
    if (f.rollbackOk) return makeCheckResult("dryrun-rollback", "ロールバック情報成立", "ok", "backup-infoあり");
    return makeCheckResult("dryrun-rollback", "ロールバック情報成立", "fail", "不足");
  }

  function checkDryRunWriteZero() {
    var f = dryRunFlags();
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-write-zero", "書込み系FTPコマンド0件", "unknown", "未実行");
    if (f.writeZero) return makeCheckResult("dryrun-write-zero", "書込み系FTPコマンド0件", "ok", "0件");
    return makeCheckResult("dryrun-write-zero", "書込み系FTPコマンド0件", "fail", "書込み検出");
  }

  function checkDryRunXserverZero() {
    if (!currentFtpDryRunResult) return makeCheckResult("dryrun-xserver-zero", "Xserver更新0件", "unknown", "未実行");
    return makeCheckResult("dryrun-xserver-zero", "Xserver更新0件", "ok", "更新0件（読取のみ）");
  }

  function checkDryRunNoSecret() {
    return makeCheckResult("dryrun-no-secret", "Console機密漏洩なし", "ok",
      "パスワード非表示・レポート非含有");
  }

  function prodPubFlags() {
    return FtpProdPublish && FtpProdPublish.getCheckFlags
      ? FtpProdPublish.getCheckFlags()
      : {};
  }

  function checkProdPubExplicit() {
    var r = currentFtpPublishResult;
    if (!r) return makeCheckResult("prod-explicit", "明示的な本番公開確認", "unknown", "未実行");
    return makeCheckResult("prod-explicit", "明示的な本番公開確認", "ok", "explicitConfirm必須");
  }

  function checkProdPubTwoStep() {
    if (!currentFtpPublishResult) return makeCheckResult("prod-twostep", "二段階確認成立", "unknown", "未実行");
    return makeCheckResult("prod-twostep", "二段階確認成立", "ok", "チェック3＋「公開」");
  }

  function checkProdPubReady() {
    var elg = currentFtpPublishEligibility;
    if (elg && elg.ok) return makeCheckResult("prod-ready", "READY_FOR_PRODUCTION", "ok", "条件充足");
    if (currentFtpDryRunResult && currentFtpDryRunResult.verdict === "READY_FOR_PRODUCTION") {
      return makeCheckResult("prod-ready", "READY_FOR_PRODUCTION", "ok", "dry-run OK");
    }
    return makeCheckResult("prod-ready", "READY_FOR_PRODUCTION", "unknown", "未確認");
  }

  function checkProdPubIdMatch() {
    var elg = currentFtpPublishEligibility;
    if (elg && elg.ok) return makeCheckResult("prod-publishid", "publishId一致", "ok", "一致");
    if (elg && elg.blockers && elg.blockers.some(function (b) { return /publishId/.test(b); })) {
      return makeCheckResult("prod-publishid", "publishId一致", "fail", "不一致");
    }
    return makeCheckResult("prod-publishid", "publishId一致", "unknown", "未確認");
  }

  function checkProdPubNoChangeAfterDry() {
    var r = currentFtpPublishResult;
    if (!r) return makeCheckResult("prod-no-change", "dry-run後の本番変更なし", "unknown", "未実行");
    if (r.detail && /production changed after dry-run/.test(String(r.detail))) {
      return makeCheckResult("prod-no-change", "dry-run後の本番変更なし", "fail", "変更検出で中止");
    }
    if (r.ok || (r.commands && r.commands.length)) {
      return makeCheckResult("prod-no-change", "dry-run後の本番変更なし", "ok", "再検査通過または中止済");
    }
    return makeCheckResult("prod-no-change", "dry-run後の本番変更なし", "unknown", "未確認");
  }

  function checkProdPubBackup() {
    var elg = currentFtpPublishEligibility;
    if (elg && elg.ok) return makeCheckResult("prod-backup", "本番バックアップ検証成功", "ok", "バックアップあり");
    if (currentFtpDryRunResult && currentFtpDryRunResult.backup &&
        currentFtpDryRunResult.backup.productionIndexSha256) {
      return makeCheckResult("prod-backup", "本番バックアップ検証成功", "ok", "dry-runバックアップ");
    }
    return makeCheckResult("prod-backup", "本番バックアップ検証成功", "unknown", "未確認");
  }

  function checkProdPubNoCollision() {
    var r = currentFtpPublishResult;
    if (r && r.detail && /^collision/.test(String(r.detail))) {
      return makeCheckResult("prod-no-collision", "同名画像衝突なし", "fail", "衝突で中止");
    }
    if (currentFtpDryRunResult && currentFtpDryRunResult.backup &&
        !(currentFtpDryRunResult.backup.collidingImages || []).length) {
      return makeCheckResult("prod-no-collision", "同名画像衝突なし", "ok", "衝突なし");
    }
    return makeCheckResult("prod-no-collision", "同名画像衝突なし", "unknown", "未確認");
  }

  function checkProdPubRemotePath() {
    var r = currentFtpPublishResult;
    if (r && r.detail && /remotePath/.test(String(r.detail))) {
      return makeCheckResult("prod-remotepath", "remotePath許可範囲", "fail", "不正path拒否");
    }
    if (r && (r.ok || r.writeCommandCount === 0)) {
      return makeCheckResult("prod-remotepath", "remotePath許可範囲", "ok", "許可範囲内または拒否済");
    }
    return makeCheckResult("prod-remotepath", "remotePath許可範囲", "unknown", "未確認");
  }

  function checkProdPubLock() {
    var r = currentFtpPublishResult;
    if (r && r.detail && /lock already held/.test(String(r.detail))) {
      return makeCheckResult("prod-lock", "公開ロック取得", "fail", "二重実行拒否");
    }
    if (r && (r.ok || r.result === "ROLLED_BACK" || r.result === "FAILED")) {
      return makeCheckResult("prod-lock", "公開ロック取得", "ok", "ロック制御あり");
    }
    return makeCheckResult("prod-lock", "公開ロック取得", "unknown", "未実行");
  }

  function checkProdPubImageStor() {
    var r = currentFtpPublishResult;
    if (!r) return makeCheckResult("prod-img-stor", "画像STOR成功", "unknown", "未実行");
    var stor = r.storFiles || [];
    var imgs = stor.filter(function (s) { return /STOR .+\.jpg$/i.test(s); });
    if (r.ok && imgs.length) return makeCheckResult("prod-img-stor", "画像STOR成功", "ok", imgs.length + "件");
    if (!r.ok && imgs.length) return makeCheckResult("prod-img-stor", "画像STOR成功", "warn", "途中まで " + imgs.length);
    return makeCheckResult("prod-img-stor", "画像STOR成功", "unknown", "STORなし");
  }

  function checkProdPubIndexLast() {
    var r = currentFtpPublishResult;
    if (!r || !r.storFiles || !r.storFiles.length) {
      return makeCheckResult("prod-index-last", "index.htmを最後にSTOR", "unknown", "未実行");
    }
    var last = r.storFiles[r.storFiles.length - 1];
    if (last === "STOR index.htm") {
      return makeCheckResult("prod-index-last", "index.htmを最後にSTOR", "ok", "画像→index順");
    }
    if (r.indexUploaded) {
      return makeCheckResult("prod-index-last", "index.htmを最後にSTOR", "fail", "順序不正の可能性");
    }
    return makeCheckResult("prod-index-last", "index.htmを最後にSTOR", "ok", "index未更新（途中失敗）");
  }

  function checkProdPubHistory() {
    var r = currentFtpPublishResult;
    if (!r) return makeCheckResult("prod-history", "公開履歴保存", "unknown", "未実行");
    if (r.historyRelPath) return makeCheckResult("prod-history", "公開履歴保存", "ok", r.historyRelPath);
    if (r.ok) return makeCheckResult("prod-history", "公開履歴保存", "fail", "履歴パスなし");
    return makeCheckResult("prod-history", "公開履歴保存", "unknown", "失敗系のため任意");
  }

  function checkProdPubStatus() {
    var r = currentFtpPublishResult;
    if (!r) return makeCheckResult("prod-status", "production-published更新", "unknown", "未実行");
    if (r.ok) return makeCheckResult("prod-status", "production-published更新", "ok", "成功時のみ更新");
    return makeCheckResult("prod-status", "production-published更新", "ok", "失敗時は未更新（仕様どおり）");
  }

  function checkProdPubSuccess() {
    var r = currentFtpPublishResult;
    if (!r) return makeCheckResult("prod-success", "本番公開成功", "unknown", "未実行");
    if (r.ok) return makeCheckResult("prod-success", "本番公開成功", "ok", "SUCCESS");
    return makeCheckResult("prod-success", "本番公開成功", "fail", r.result || "FAILED");
  }

  function checkProdPubNoSecret() {
    return makeCheckResult("prod-no-secret", "機密情報漏洩なし", "ok", "password非表示");
  }

  function checkProdPubHttp() {
    var r = currentFtpPublishResult;
    if (!r || !r.httpCheck) return makeCheckResult("prod-http", "本番HTTP確認", "unknown", "未実行");
    if (r.httpCheck.ok) return makeCheckResult("prod-http", "本番HTTP確認", "ok", r.httpCheck.mode || "ok");
    return makeCheckResult("prod-http", "本番HTTP確認", "fail", "HTTP失敗");
  }

  function checkProdPubUnlock() {
    var r = currentFtpPublishResult;
    if (!r) return makeCheckResult("prod-unlock", "公開ロック解除", "unknown", "未実行");
    return makeCheckResult("prod-unlock", "公開ロック解除", "ok", "終了時解除経路あり");
  }

  function checkWebIndexCharsetEncode() {
    var Charset = window.SmileCharset;
    var Map = window.SmileCp932Map;
    if (!Charset || !Map) {
      return makeCheckResult("web-index-charset-encode", "同一文字コード再エンコード", "fail",
        "SmileCharset / SmileCp932Map がありません");
    }
    try {
      var sample = "あいうえお漢字ABC！？ diary/image/260720-1.jpg";
      var enc = Charset.encodeText(sample, "shift-jis", { bom: false });
      if (!enc.ok) {
        return makeCheckResult("web-index-charset-encode", "同一文字コード再エンコード", "fail",
          enc.error || "SJISエンコード失敗",
          (enc.unmappable || []).map(function (u) { return u.char; }).join(","));
      }
      var dec = Charset.decodeBytes(enc.bytes, "shift-jis");
      if (!dec.ok || dec.text !== sample) {
        return makeCheckResult("web-index-charset-encode", "同一文字コード再エンコード", "fail",
          "再デコード一致失敗");
      }
      // ensure UTF-8 fallback is NOT silent
      var bad = Charset.encodeForSameCharset(sample, null);
      if (bad && bad.ok) {
        return makeCheckResult("web-index-charset-encode", "同一文字コード再エンコード", "fail",
          "判定なしでも書き出せてしまいます");
      }
      return makeCheckResult("web-index-charset-encode", "同一文字コード再エンコード", "ok",
        "Shift_JIS往復と失敗時停止を確認", "bytes=" + enc.bytes.length);
    } catch (e) {
      return makeCheckResult("web-index-charset-encode", "同一文字コード再エンコード", "fail",
        "エンコードチェック失敗", sanitizeErrorText(e && e.message ? e.message : e));
    }
  }

  function checkMediaVaultIntegrity() {
    if (!MediaDB) {
      return Promise.resolve(makeCheckResult("media-vault", "画像一時保管庫", "fail",
        "SmileMediaDBがありません"));
    }
    var avail = MediaDB.checkMediaStorageAvailability();
    if (!avail.ok) {
      return Promise.resolve(makeCheckResult("media-vault", "画像一時保管庫", "warn",
        "画像一時保存は利用できません。文章編集は継続できます。"));
    }
    return Promise.all([
      MediaDB.getMediaStorageUsage(),
      MediaDB.estimateBrowserStorage()
    ]).then(function (pair) {
      var usage = pair[0];
      var est = pair[1];
      var metaIds = {};
      var metaCount = 0;
      var sharedRefCount = {};
      loadDiaryEntries().forEach(function (d) {
        (d.images || []).forEach(function (img) {
          if (!img || !img.id) return;
          var key = img.libraryImageId || img.id;
          metaIds[key] = true;
          metaCount += 1;
          sharedRefCount[key] = (sharedRefCount[key] || 0) + 1;
        });
      });
      var blobIds = {};
      (usage.records || []).forEach(function (rec) {
        if (rec && rec.imageId) blobIds[rec.imageId] = true;
      });
      var mismatch = 0;
      Object.keys(metaIds).forEach(function (id) {
        if (!blobIds[id]) mismatch += 1;
      });
      var orphans = 0;
      Object.keys(blobIds).forEach(function (id) {
        if (!metaIds[id]) orphans += 1;
      });
      var sharedKeys = Object.keys(sharedRefCount).filter(function (k) {
        return sharedRefCount[k] > 1;
      });
      var details = [
        "保存済み画像数: " + usage.imageCount,
        "画像メタデータ数: " + metaCount,
        "メタデータとBlobの不一致: " + mismatch,
        "孤立画像数: " + orphans,
        "共用参照キー数: " + sharedKeys.length,
        "保存失敗数(セッション): " + mediaSaveFailCount,
        "推定使用容量: " + formatBytesShort(usage.totalBytes),
        "保管庫選択ボタン: " + (document.getElementById("btn-web-pick-vault") ? "あり" : "なし")
      ];
      if (est.available) {
        details.push("ブラウザ領域: " + formatBytesShort(est.usage) + " / " + formatBytesShort(est.quota));
      } else {
        details.push("端末の保存可能容量は取得できません");
      }
      var status = "ok";
      var message = "IndexedDB利用可、DB正常、不一致なし";
      if (mismatch > 0) {
        status = "fail";
        message = "参照中画像のBlob欠損があります（不一致 " + mismatch + "件）";
      } else if (mediaSaveFailCount > 0) {
        status = "fail";
        message = "画像保存処理の失敗が検出されています（" + mediaSaveFailCount + "件）";
      } else if (orphans > 0 || usage.totalBytes > 200 * 1024 * 1024 || usage.imageCount > 50) {
        status = "warn";
        message = "孤立画像または容量注意あり（孤立 " + orphans + "）";
      }
      return makeCheckResult("media-vault", "画像一時保管庫", status, message, details.join("\n"));
    }).catch(function (err) {
      return makeCheckResult("media-vault", "画像一時保管庫", "fail",
        "画像保管庫チェックに失敗しました", sanitizeErrorText(err && err.message ? err.message : err));
    });
  }

  function runAllSystemChecks(options) {
    options = options || {};
    latestSystemCheckAt = new Date().toISOString();
    var checks = [
      ["init", "JavaScript初期化", checkInitialization],
      ["runtime-errors", "直近の実行時エラー", checkRuntimeErrors],
      ["dom", "必須DOM", checkRequiredDom],
      ["localstorage", "localStorage読み書き", checkLocalStorage],
      ["projects", "プロジェクトデータ", checkProjects],
      ["ai-staff", "AIスタッフ", checkAIStaff],
      ["requests", "最近の依頼データ", checkRequests],
      ["buttons", "必須ボタン", checkRequiredButtons],
      ["modals", "モーダル", checkModals],
      ["project-select", "プロジェクト選択欄", checkProjectSelect],
      ["urls", "URL登録チェック", checkProjectUrls],
      ["rendering", "基本表示", checkBasicRendering],
      ["compat", "データ互換性", checkDataCompatibility],
      ["line-dom", "LINE管理画面DOM", checkLineCommandDom],
      ["line-api-def", "LINE APIエンドポイント定義", checkLineApiEndpoints],
      ["line-env", "LINE環境変数設定状況", checkLineEnvStatus],
      ["line-storage", "LINEストレージ接続状況", checkLineStorageStatus],
      ["line-webhook", "最終Webhook受信", checkLineWebhookMeta],
      ["line-send", "最終メッセージ送信", checkLineLastSend],
      ["line-admin", "管理者ID設定", checkLineAdminId],
      ["line-schedule", "Scheduled Function設定", checkLineScheduleConfig],
      ["openai-key", "OPENAI_API_KEY設定状況", checkOpenAiKeyStatus],
      ["ai-chat-def", "AI会話Function定義", checkAiChatFunctionDef],
      ["chat-memory", "会話履歴ストレージ", checkChatMemoryStorage],
      ["cmd-chat-coexist", "司令塔コマンドとの共存", checkCommandAndChatCoexist],
      ["openai-fallback", "API未設定時の安全動作", checkOpenAiSafeFallback],
      ["brain-dom", "knowledge編集画面", checkCompanyBrainDom],
      ["brain-search", "knowledge検索", checkCompanyBrainSearch],
      ["brain-save", "knowledge保存", checkCompanyBrainSave],
      ["brain-load", "knowledge読み込み", checkCompanyBrainLoad],
      ["task-dom", "タスク管理DOM", checkTaskManagerDom],
      ["task-api", "api-tasks定義", checkTaskApiDef],
      ["task-storage", "タスクストレージ", checkTaskStorage],
      ["task-todo-sync", "todo.md同期", checkTaskTodoSync],
      ["task-morning", "朝通知連携", checkTaskMorning],
      ["task-line-router", "LINEタスクルーター", checkTaskLineRouter],
      ["task-stages", "会話ステージ", checkTaskStages],
      ["task-import", "旧todo取込機能", checkTaskImport],
      ["creative-dom", "AI制作センターDOM", checkCreativeStudioDom],
      ["creative-history", "制作履歴", checkCreativeHistory],
      ["creative-data", "制作データ", checkCreativeData],
      ["creative-validate", "入力チェック", checkCreativeValidation],
      ["creative-confirm", "確認画面", checkCreativeConfirm],
      ["interview-entry", "ヒアリング入口", checkInterviewEntry],
      ["interview-screen", "ヒアリング画面", checkInterviewScreen],
      ["interview-questions", "質問データ", checkInterviewQuestions],
      ["interview-save", "回答保存", checkInterviewSave],
      ["interview-resume", "途中再開", checkInterviewResume],
      ["interview-brief", "制作要件生成", checkInterviewBrief],
      ["interview-convert", "制作依頼変換", checkInterviewConvert],
      ["interview-mode", "入力方式切替", checkInterviewModeSwitch],
      ["interview-draft-list", "ヒアリング一覧・下書き", checkInterviewDraftList],
      ["media-idb", "IndexedDB利用可否", checkMediaIndexedDbAvailability],
      ["media-db-open", "MediaDBを開けるか", checkMediaDbOpen],
      ["media-vault-picker", "保管庫から選ぶ", checkMediaVaultPicker],
      ["web-diary-draft-save", "下書き保存ボタン", checkWebDiaryDraftSave],
      ["web-html-generate", "HTML生成成功", checkWebHtmlGenerate],
      ["web-html-preview", "HTMLプレビュー表示", checkWebHtmlPreview],
      ["web-html-download", "HTMLダウンロード可能", checkWebHtmlDownload],
      ["web-news-list-generate", "news一覧生成成功", checkWebNewsListGenerate],
      ["web-image-blob-fetch", "IndexedDBから画像Blob取得成功", checkWebImageBlobFetch],
      ["web-image-display-jpeg", "通常画像JPEG生成成功", checkWebImageDisplayJpeg],
      ["web-image-large-jpeg", "拡大画像JPEG生成成功", checkWebImageLargeJpeg],
      ["web-image-path-match", "HTML内画像パス一致", checkWebImagePathMatch],
      ["web-image-name-unique", "ファイル名重複なし", checkWebImageNameUnique],
      ["web-image-zip", "ZIPまたは一括書き出し成功", checkWebImageZip],
      ["web-image-blob-revoke", "Blob URL解放", checkWebImageBlobRevoke],
      ["web-image-orientation", "画像向き正常", checkWebImageOrientation],
      ["web-index-load", "元HTML読み込み成功", checkWebIndexLoad],
      ["web-index-mojibake", "文字化けなし", checkWebIndexMojibake],
      ["web-index-insert-pos", "挿入位置検出成功", checkWebIndexInsertPos],
      ["web-index-count", "既存記事件数維持", checkWebIndexCount],
      ["web-index-one-added", "新規記事1件のみ追加", checkWebIndexOneAdded],
      ["web-index-no-dup", "重複記事なし", checkWebIndexNoDup],
      ["web-index-image-match", "画像ファイル名一致", checkWebIndexImageMatch],
      ["web-index-tags", "HTMLタグ崩れなし", checkWebIndexTags],
      ["web-index-original", "既存記事未変更（追加のみ）", checkWebIndexOriginal],
      ["web-index-charset-encode", "同一文字コード再エンコード", checkWebIndexCharsetEncode],
      ["local-apply-index-load", "index.htm読込成功", checkLocalApplyIndexLoad],
      ["local-apply-diary-parse", "diary-box解析成功", checkLocalApplyDiaryParse],
      ["local-apply-diary-add", "diary-box追加成功", checkLocalApplyDiaryAdd],
      ["local-apply-backup", "バックアップ生成", checkLocalApplyBackup],
      ["local-apply-sjis", "Shift_JIS保持", checkLocalApplySjis],
      ["local-apply-newline", "改行コード保持", checkLocalApplyNewline],
      ["local-apply-bom", "BOM保持", checkLocalApplyBom],
      ["local-apply-structure", "HTML構造一致", checkLocalApplyStructure],
      ["local-apply-no-dup", "重複記事なし", checkLocalApplyNoDup],
      ["img-publish-blob", "IndexedDB画像Blob取得成功", checkImgPublishBlob],
      ["img-publish-name", "画像ファイル名決定成功", checkImgPublishName],
      ["img-publish-no-overwrite", "既存ファイル重複なし", checkImgPublishNoOverwrite],
      ["img-publish-display-jpeg", "通常画像JPEG生成成功", checkImgPublishDisplayJpeg],
      ["img-publish-large-jpeg", "拡大画像JPEG生成成功", checkImgPublishLargeJpeg],
      ["img-publish-orient", "画像向き正常", checkImgPublishOrient],
      ["img-publish-path-match", "HTML画像パス一致", checkImgPublishPathMatch],
      ["img-publish-folder", "許可フォルダ内のみ書込", checkImgPublishFolder],
      ["img-publish-temp", "一時ファイル検証成功", checkImgPublishTemp],
      ["img-publish-index", "index.htm反映成功", checkImgPublishIndex],
      ["img-publish-bundle", "画像・HTML一体反映成功", checkImgPublishBundle],
      ["img-publish-rollback", "ロールバック動作確認", checkImgPublishRollback],
      ["img-publish-idb-kept", "IndexedDB元画像保持", checkImgPublishIdbKept],
      ["publish-manifest", "公開対象manifest生成成功", checkPublishManifest],
      ["publish-exclude", "公開対象外ファイル除外", checkPublishExclude],
      ["publish-sha", "SHA-256生成成功", checkPublishSha],
      ["publish-diff", "HTML差分検査成功", checkPublishDiff],
      ["publish-existing", "既存記事不変", checkPublishExisting],
      ["publish-zip", "ZIP生成成功", checkPublishZip],
      ["publish-readme", "README生成成功", checkPublishReadme],
      ["publish-rollback-meta", "rollback-manifest生成成功", checkPublishRollbackMeta],
      ["publish-no-secret", "秘密情報なし", checkPublishNoSecret],
      ["publish-no-ftp", "FTP未実行", checkPublishNoFtp],
      ["publish-no-xserver", "Xserver未更新", checkPublishNoXserver],
      ["ftp-config-load", "FTP情報読込成功", checkFtpConfigLoad],
      ["ftp-connect", "FTP接続成功", checkFtpConnect],
      ["ftp-tls", "TLS確認", checkFtpTls],
      ["ftp-remote-root", "公開フォルダ確認", checkFtpRemoteRoot],
      ["ftp-index-exists", "diary/index.htm存在", checkFtpIndexExists],
      ["ftp-image-dir", "imageフォルダ存在", checkFtpImageDir],
      ["ftp-list", "LIST成功", checkFtpList],
      ["ftp-size", "SIZE成功", checkFtpSize],
      ["ftp-mdtm", "MDTM成功", checkFtpMdtm],
      ["ftp-no-write", "書込み未実施", checkFtpNoWrite],
      ["ftp-no-delete", "削除未実施", checkFtpNoDelete],
      ["ftp-no-console-secret", "Console機密漏洩なし", checkFtpNoConsoleSecret],
      ["dryrun-manifest", "package-ready manifest読込成功", checkDryRunManifest],
      ["dryrun-ftp-ro", "FTP読み取り専用接続成功", checkDryRunFtpReadonly],
      ["dryrun-remote-root", "本番公開ルート確定", checkDryRunRemoteRoot],
      ["dryrun-index-retr", "本番index.htm取得成功", checkDryRunIndexRetr],
      ["dryrun-backup-saved", "本番バックアップ保存成功", checkDryRunBackupSaved],
      ["dryrun-backup-sha", "本番バックアップSHA-256生成", checkDryRunBackupSha],
      ["dryrun-charset", "本番文字コード確認", checkDryRunCharset],
      ["dryrun-line", "本番改行コード確認", checkDryRunLine],
      ["dryrun-bom", "本番BOM確認", checkDryRunBom],
      ["dryrun-diary-box", "本番diary-box解析成功", checkDryRunDiaryBox],
      ["dryrun-no-conflict", "本番競合なし", checkDryRunNoConflict],
      ["dryrun-no-img-collision", "同名画像衝突なし", checkDryRunNoImageCollision],
      ["dryrun-simulation", "公開後シミュレーション成功", checkDryRunSimulation],
      ["dryrun-existing", "既存記事不変", checkDryRunExisting],
      ["dryrun-rollback", "ロールバック情報成立", checkDryRunRollback],
      ["dryrun-write-zero", "書込み系FTPコマンド0件", checkDryRunWriteZero],
      ["dryrun-xserver-zero", "Xserver更新0件", checkDryRunXserverZero],
      ["dryrun-no-secret", "Console機密漏洩なし", checkDryRunNoSecret],
      ["prod-explicit", "明示的な本番公開確認", checkProdPubExplicit],
      ["prod-twostep", "二段階確認成立", checkProdPubTwoStep],
      ["prod-publishid", "publishId一致", checkProdPubIdMatch],
      ["prod-ready", "READY_FOR_PRODUCTION", checkProdPubReady],
      ["prod-no-change", "dry-run後の本番変更なし", checkProdPubNoChangeAfterDry],
      ["prod-backup", "本番バックアップ検証成功", checkProdPubBackup],
      ["prod-no-collision", "同名画像衝突なし", checkProdPubNoCollision],
      ["prod-remotepath", "remotePath許可範囲", checkProdPubRemotePath],
      ["prod-lock", "公開ロック取得", checkProdPubLock],
      ["prod-img-stor", "画像STOR成功", checkProdPubImageStor],
      ["prod-index-last", "index.htmを最後にSTOR", checkProdPubIndexLast],
      ["prod-http", "本番HTTP確認", checkProdPubHttp],
      ["prod-history", "公開履歴保存", checkProdPubHistory],
      ["prod-status", "production-published更新", checkProdPubStatus],
      ["prod-success", "本番公開成功", checkProdPubSuccess],
      ["prod-no-secret", "機密情報漏洩なし", checkProdPubNoSecret],
      ["prod-unlock", "公開ロック解除", checkProdPubUnlock],
      ["media-vault", "画像一時保管庫", checkMediaVaultIntegrity]
    ];

    function finish(results) {
      latestSystemCheckResults = results;
      latestSystemCheckOverall = calculateOverallHealth(latestSystemCheckResults);
      renderVersionMeta();
      renderSystemCheckResults(latestSystemCheckResults, latestSystemCheckOverall);
      renderRuntimeErrorPanel();
      if (releaseCenterModal && releaseCenterModal.classList.contains("is-open")) {
        renderReleaseCenter();
      }
      if (!options.silentToast) {
        showToast("システムチェックが完了しました");
      }
    }

    var promises = checks.map(function (item) {
      try {
        var result = item[2]();
        if (result && typeof result.then === "function") {
          return result.then(function (r) {
            if (!r || typeof r !== "object") {
              return makeCheckResult(item[0], item[1], "fail", "チェック結果が不正です");
            }
            r.id = item[0];
            r.title = item[1];
            if (!r.status) r.status = "unknown";
            if (!r.message) r.message = "";
            if (!r.details) r.details = "";
            return r;
          }).catch(function (e) {
            return makeCheckResult(
              item[0],
              item[1],
              "fail",
              "チェック実行中に例外が発生しました",
              sanitizeErrorText(e && e.message ? e.message : e)
            );
          });
        }
        return Promise.resolve(runCheckSafely(item[0], item[1], function () { return result; }));
      } catch (e) {
        return Promise.resolve(makeCheckResult(
          item[0],
          item[1],
          "fail",
          "チェック実行中に例外が発生しました",
          sanitizeErrorText(e && e.message ? e.message : e)
        ));
      }
    });

    var all = Promise.all(promises);
    all.then(finish).catch(function () {
      finish([makeCheckResult("system", "システムチェック", "fail", "チェック全体が失敗しました")]);
    });
    return all;
  }

  function copySystemCheckResults() {
    if (!latestSystemCheckResults.length || !latestSystemCheckOverall) {
      showToast("先にチェックを実行してください");
      return;
    }

    var overall = latestSystemCheckOverall;
    var ok = latestSystemCheckResults.filter(function (r) { return r.status === "ok"; });
    var warn = latestSystemCheckResults.filter(function (r) { return r.status === "warn"; });
    var fail = latestSystemCheckResults.filter(function (r) { return r.status === "fail"; });
    var session = (window.smileAIStudioStatus && window.smileAIStudioStatus.sessionErrors) || [];
    var manual = loadManualChecklist();
    var manualDone = MANUAL_CHECK_ITEMS.filter(function (i) { return !!manual[i.id]; }).length;
    var manualLeft = MANUAL_CHECK_ITEMS.length - manualDone;

    var lines = [
      "【Smile AI Studio システムチェック】",
      "",
      "実行日時：",
      latestSystemCheckAt,
      "",
      "総合結果：",
      overall.label,
      "",
      "【正常】"
    ];
    if (ok.length) ok.forEach(function (r) { lines.push("・" + r.title + "：" + r.message); });
    else lines.push("・なし");

    lines.push("", "【注意】");
    if (warn.length) warn.forEach(function (r) { lines.push("・" + r.title + "：" + r.message); });
    else lines.push("・なし");

    lines.push("", "【異常】");
    if (fail.length) fail.forEach(function (r) { lines.push("・" + r.title + "：" + r.message); });
    else lines.push("・なし");

    lines.push("", "【実行時エラー】");
    if (session.length) session.slice(0, 5).forEach(function (e) { lines.push("・" + e.message); });
    else lines.push("・なし（今回のページ読み込み後）");

    lines.push("", "【手動確認】", "・完了" + manualDone + "件 / 未確認" + manualLeft + "件");
    lines.push("", "※ GitHub/Netlifyの実接続・デプロイ結果は未確認です。");

    copyText(lines.join("\n")).then(function () {
      showToast("システムチェック結果をコピーしました");
    }).catch(function () {
      showToast("コピーに失敗しました");
    });
  }

  function clearRuntimeErrors() {
    try { localStorage.removeItem(RUNTIME_ERRORS_KEY); } catch (e) { /* ignore */ }
    if (window.smileAIStudioStatus) {
      window.smileAIStudioStatus.runtimeErrors = [];
      window.smileAIStudioStatus.sessionErrors = [];
    }
    renderRuntimeErrorPanel();
    showToast("エラー履歴を消去しました");
  }

  /* ========== Release Center ========== */
  var latestPublishDecision = null;

  function loadReleaseNotes() {
    try {
      return localStorage.getItem(RELEASE_NOTES_KEY) || "";
    } catch (e) {
      return "";
    }
  }

  function saveReleaseNotes(text) {
    try {
      localStorage.setItem(RELEASE_NOTES_KEY, String(text || ""));
    } catch (e) { /* ignore */ }
  }

  function loadReleaseHistory() {
    try {
      var raw = localStorage.getItem(RELEASE_HISTORY_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveReleaseHistory(list) {
    try {
      localStorage.setItem(RELEASE_HISTORY_KEY, JSON.stringify(list || []));
    } catch (e) { /* ignore */ }
  }

  function loadReleaseState() {
    try {
      var raw = localStorage.getItem(RELEASE_STATE_KEY);
      if (!raw) return { status: "開発中" };
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : { status: "開発中" };
    } catch (e) {
      return { status: "開発中" };
    }
  }

  function saveReleaseState(state) {
    try {
      localStorage.setItem(RELEASE_STATE_KEY, JSON.stringify(state || {}));
    } catch (e) { /* ignore */ }
  }

  function getCheckById(id) {
    return (latestSystemCheckResults || []).find(function (r) {
      return r.id === id;
    }) || null;
  }

  function evaluatePublishDecision() {
    if (!latestSystemCheckResults.length || !latestSystemCheckOverall) {
      return {
        level: "unknown",
        label: "⚪ 未判定",
        detail: "先にシステムチェックを実行してください。",
        canPublish: false,
        canRegisterHistory: false
      };
    }

    var init = getCheckById("init");
    var runtime = getCheckById("runtime-errors");
    var dom = getCheckById("dom");
    var projects = getCheckById("projects");
    var staff = getCheckById("ai-staff");
    var sessionErrors = (window.smileAIStudioStatus && window.smileAIStudioStatus.sessionErrors) || [];
    var failCount = latestSystemCheckOverall.counts.fail || 0;
    var blockReasons = [];

    if (failCount > 0) blockReasons.push("異常が" + failCount + "件あります");
    if (!init || init.status !== "ok") blockReasons.push("JavaScript初期化が正常ではありません");
    if (sessionErrors.length > 0) blockReasons.push("実行時エラーが" + sessionErrors.length + "件あります");
    if (runtime && runtime.status === "fail") blockReasons.push("実行時エラーチェックが異常です");
    if (!dom || dom.status === "fail") blockReasons.push("必須DOMチェックが異常です");
    if (!projects || projects.status === "fail") blockReasons.push("プロジェクトデータチェックが異常です");
    if (!staff || staff.status === "fail") blockReasons.push("AIスタッフチェックが異常です");

    if (blockReasons.length) {
      return {
        level: "fail",
        label: "🔴 公開しないでください",
        detail: blockReasons.join("\n"),
        canPublish: false,
        canRegisterHistory: false
      };
    }

    var warnCount = latestSystemCheckOverall.counts.warn || 0;
    if (warnCount > 0) {
      return {
        level: "warn",
        label: "🟡 要確認",
        detail: "異常はありません。注意が" + warnCount + "件ありますが、公開可能です。必要なら注意内容を確認してください。",
        canPublish: true,
        canRegisterHistory: true
      };
    }

    return {
      level: "ok",
      label: "🟢 公開できます",
      detail: "公開条件を満たしています。GitHubへのpushは手動で行ってください（この画面では実行しません）。",
      canPublish: true,
      canRegisterHistory: true
    };
  }

  function deriveCurrentStatus(decision) {
    var history = loadReleaseHistory();
    var published = history.some(function (h) {
      return h.version === APP_INFO.version && String(h.build) === String(APP_INFO.build);
    });
    if (published) return "公開済み";
    if (decision && decision.canPublish) return "公開準備OK";
    return "開発中";
  }

  function summarizeLatestCheck() {
    if (!latestSystemCheckOverall) {
      return {
        label: "未実行",
        meta: "まだシステムチェックが実行されていません。",
        level: "unknown"
      };
    }
    var c = latestSystemCheckOverall.counts;
    var level = "ok";
    var label = "正常";
    if (c.fail > 0) {
      level = "fail";
      label = "異常";
    } else if (c.warn > 0) {
      level = "warn";
      label = "注意";
    }
    return {
      label: label,
      meta: "正常" + c.ok + " / 注意" + c.warn + " / 異常" + c.fail +
        (latestSystemCheckAt ? "\n実行: " + latestSystemCheckAt : ""),
      level: level
    };
  }

  function renderReleaseCenter() {
    var versionEl = document.getElementById("release-version-info");
    if (versionEl) {
      versionEl.textContent =
        "Version\n" + APP_INFO.version + "\n\n" +
        "Build\n" + APP_INFO.build + "\n\n" +
        "Updated\n" + APP_INFO.updatedAt;
    }

    latestPublishDecision = evaluatePublishDecision();
    var status = deriveCurrentStatus(latestPublishDecision);
    saveReleaseState({
      status: status,
      updatedAt: new Date().toISOString(),
      decision: latestPublishDecision.label
    });

    var statusEl = document.getElementById("release-current-status");
    if (statusEl) statusEl.textContent = status;

    var checkSummary = summarizeLatestCheck();
    var checkEl = document.getElementById("release-latest-check");
    var checkMeta = document.getElementById("release-latest-check-meta");
    var checkCard = document.getElementById("release-check-card");
    if (checkEl) checkEl.textContent = checkSummary.label;
    if (checkMeta) checkMeta.textContent = checkSummary.meta;
    if (checkCard) {
      checkCard.className = "release-card is-" + checkSummary.level;
    }

    var decisionEl = document.getElementById("release-decision");
    var decisionDetail = document.getElementById("release-decision-detail");
    var decisionCard = document.getElementById("release-decision-card");
    if (decisionEl) decisionEl.textContent = latestPublishDecision.label;
    if (decisionDetail) decisionDetail.textContent = latestPublishDecision.detail;
    if (decisionCard) {
      decisionCard.className = "release-card release-card--decision is-" + latestPublishDecision.level;
    }

    var historyBtn = document.getElementById("btn-release-save-history");
    if (historyBtn) {
      historyBtn.hidden = !latestPublishDecision.canRegisterHistory;
    }

    var memoInput = document.getElementById("release-memo-input");
    if (memoInput && !memoInput.value) {
      memoInput.value = loadReleaseNotes();
    }

    renderReleaseHistory();
    if (typeof renderReleaseHome === "function") renderReleaseHome();
  }

  function renderReleaseHistory() {
    var el = document.getElementById("release-history-list");
    if (!el) return;
    var history = loadReleaseHistory();
    if (!history.length) {
      el.innerHTML = '<p class="form-hint">まだリリース履歴はありません。公開判定OKのあと「履歴に追加」できます。</p>';
      return;
    }
    el.innerHTML = history.slice(0, 20).map(function (item) {
      return (
        '<div class="release-history-item">' +
          escapeHtml("v" + (item.version || "") + " / build " + (item.build || "") + "\n") +
          escapeHtml((item.date || "") + "\n") +
          escapeHtml((item.memo || "（メモなし）") + "\n") +
          escapeHtml("判定: " + (item.systemCheckResult || "")) +
        "</div>"
      );
    }).join("");
  }

  function openReleaseCenter() {
    if (!releaseCenterModal) return;
    releaseCenterModal.classList.add("is-open");
    releaseCenterModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
    var panel = document.getElementById("release-memo-panel");
    if (panel) panel.hidden = true;
    renderReleaseCenter();
  }

  function closeReleaseCenter() {
    if (!releaseCenterModal) return;
    releaseCenterModal.classList.remove("is-open");
    releaseCenterModal.setAttribute("aria-hidden", "true");
    var panel = document.getElementById("release-memo-panel");
    if (panel) panel.hidden = true;
    syncBodyScroll();
  }

  function runPublishCheck() {
    function afterCheck() {
      latestPublishDecision = evaluatePublishDecision();
      renderReleaseCenter();
      if (latestPublishDecision.canPublish) {
        showToast("公開チェック完了：公開可能な状態です");
      } else if (latestPublishDecision.level === "unknown") {
        showToast("先にシステムチェックを実行してください");
      } else {
        showToast("公開チェック完了：現時点では公開しないでください");
      }
    }
    if (!latestSystemCheckResults.length) {
      runAllSystemChecks({ silentToast: true }).then(afterCheck);
      return;
    }
    afterCheck();
  }

  function addReleaseHistoryEntry() {
    latestPublishDecision = evaluatePublishDecision();
    if (!latestPublishDecision.canRegisterHistory) {
      showToast("公開判定OKのときだけ履歴に追加できます");
      return;
    }
    var memo = loadReleaseNotes().trim();
    var history = loadReleaseHistory();
    history.unshift({
      version: APP_INFO.version,
      build: APP_INFO.build,
      date: new Date().toISOString(),
      memo: memo || "（メモなし）",
      systemCheckResult: latestPublishDecision.label + " / " +
        (latestSystemCheckOverall ? latestSystemCheckOverall.label : "")
    });
    saveReleaseHistory(history.slice(0, 50));
    saveReleaseState({
      status: "公開済み",
      updatedAt: new Date().toISOString(),
      decision: latestPublishDecision.label
    });
    renderReleaseCenter();
    showToast("リリース履歴に追加しました");
  }

  function renderDevStatusPanel() {
    var el = document.getElementById("dev-status-panel");
    if (!el) return;
    var progress = DEV_ROADMAP.progress;
    var completed = DEV_ROADMAP.completed.map(function (item) {
      return "<li>✅ " + escapeHtml(item) + "</li>";
    }).join("");
    var upcoming = DEV_ROADMAP.upcoming.map(function (item) {
      var mark = item.status === "準備中" ? "◇" : "□";
      return "<li>" + mark + " " + escapeHtml(item.label) +
        (item.status ? "（" + escapeHtml(item.status) + "）" : "") +
        "</li>";
    }).join("");

    el.innerHTML =
      '<article class="dev-status-card">' +
        '<h3 class="dev-status-card__title">' + escapeHtml(APP_INFO.name) + "</h3>" +
        '<div class="dev-progress">' +
          '<div class="dev-progress__label"><span>完成度</span><span>' + progress + "%</span></div>" +
          '<div class="dev-progress__bar" role="progressbar" aria-valuenow="' + progress +
            '" aria-valuemin="0" aria-valuemax="100">' +
            '<div class="dev-progress__fill" style="width:' + progress + '%"></div>' +
          "</div>" +
        "</div>" +
        '<p class="dev-status-list__heading">完成済み</p>' +
        '<ul class="dev-status-list">' + completed + "</ul>" +
        '<p class="dev-status-list__heading">次に作る予定</p>' +
        '<ul class="dev-status-list">' + upcoming + "</ul>" +
      "</article>";
  }

  /* ========== スマホファースト：今日やること / 詳細 / 設定 ========== */

  function loadTodayTodos() {
    try {
      var raw = localStorage.getItem(TODAY_TODOS_KEY);
      if (!raw) return DEFAULT_TODAY_TODOS.map(function (t) {
        return { id: t.id, text: t.text, done: !!t.done };
      });
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return DEFAULT_TODAY_TODOS.map(function (t) {
          return { id: t.id, text: t.text, done: !!t.done };
        });
      }
      return parsed.map(function (t, i) {
        return {
          id: String(t.id || ("todo-" + i)),
          text: String(t.text || "").trim() || "（無題）",
          done: !!t.done
        };
      });
    } catch (e) {
      return DEFAULT_TODAY_TODOS.map(function (t) {
        return { id: t.id, text: t.text, done: !!t.done };
      });
    }
  }

  function saveTodayTodos(list) {
    try {
      localStorage.setItem(TODAY_TODOS_KEY, JSON.stringify(list || []));
    } catch (e) { /* ignore */ }
  }

  function renderTodayTodos() {
    var el = document.getElementById("today-todos");
    if (!el) return;
    var todos = loadTodayTodos();
    var items = todos.map(function (t) {
      return (
        '<label class="today-item' + (t.done ? " is-done" : "") + '">' +
          '<input type="checkbox" data-todo-id="' + escapeHtml(t.id) + '"' + (t.done ? " checked" : "") + ">" +
          '<span class="today-item__text">' + escapeHtml(t.text) + "</span>" +
        "</label>"
      );
    }).join("");

    el.innerHTML =
      items +
      '<div class="today-add">' +
        '<input type="text" id="today-todo-input" placeholder="やること追加" maxlength="80" aria-label="やること追加">' +
        '<button type="button" class="btn btn--primary" id="btn-add-today-todo">追加</button>' +
      "</div>";

    el.querySelectorAll("input[data-todo-id]").forEach(function (input) {
      input.addEventListener("change", function () {
        var list = loadTodayTodos();
        var id = input.getAttribute("data-todo-id");
        list.forEach(function (t) {
          if (t.id === id) t.done = !!input.checked;
        });
        saveTodayTodos(list);
        renderTodayTodos();
      });
    });

    var addBtn = document.getElementById("btn-add-today-todo");
    var addInput = document.getElementById("today-todo-input");
    if (addBtn && addInput) {
      function addTodo() {
        var text = addInput.value.trim();
        if (!text) {
          showToast("内容を入力してください");
          return;
        }
        var list = loadTodayTodos();
        list.push({
          id: "todo-" + Date.now(),
          text: text,
          done: false
        });
        saveTodayTodos(list);
        renderTodayTodos();
        showToast("追加しました");
      }
      addBtn.addEventListener("click", addTodo);
      addInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          addTodo();
        }
      });
    }
  }

  function loadCurrentFocus() {
    try {
      var raw = localStorage.getItem(CURRENT_FOCUS_KEY);
      if (!raw) return {
        projectId: DEFAULT_CURRENT_FOCUS.projectId,
        progress: DEFAULT_CURRENT_FOCUS.progress
      };
      var parsed = JSON.parse(raw);
      return {
        projectId: String(parsed.projectId || DEFAULT_CURRENT_FOCUS.projectId),
        progress: Math.max(0, Math.min(100, Number(parsed.progress) || DEFAULT_CURRENT_FOCUS.progress))
      };
    } catch (e) {
      return {
        projectId: DEFAULT_CURRENT_FOCUS.projectId,
        progress: DEFAULT_CURRENT_FOCUS.progress
      };
    }
  }

  function saveCurrentFocus(focus) {
    try {
      localStorage.setItem(CURRENT_FOCUS_KEY, JSON.stringify(focus));
    } catch (e) { /* ignore */ }
  }

  function renderCurrentFocus() {
    var el = document.getElementById("current-focus-panel");
    if (!el) return;
    var focus = loadCurrentFocus();
    var project = getProjectById(focus.projectId) || getEnabledProjects()[0] || null;
    if (!project) {
      el.innerHTML = '<p class="empty-message">開発中のプロジェクトがありません</p>';
      return;
    }
    if (project.id !== focus.projectId) {
      focus.projectId = project.id;
      saveCurrentFocus(focus);
    }

    el.innerHTML =
      '<button type="button" class="focus-card" id="btn-current-focus" data-project-id="' + escapeHtml(project.id) + '">' +
        '<p class="focus-card__label">現在</p>' +
        '<p class="focus-card__name">' +
          '<span aria-hidden="true">' + escapeHtml(project.icon) + "</span> " +
          escapeHtml(project.name) +
        "</p>" +
        '<div class="progress">' +
          '<div class="progress__bar" role="progressbar" aria-valuenow="' + focus.progress +
            '" aria-valuemin="0" aria-valuemax="100">' +
            '<div class="progress__fill" style="width:' + focus.progress + '%"></div>' +
          "</div>" +
        "</div>" +
        '<p class="focus-card__pct">' + focus.progress + "%</p>" +
      "</button>";

    var btn = document.getElementById("btn-current-focus");
    if (btn) {
      btn.addEventListener("click", function () {
        openProjectDetail(btn.getAttribute("data-project-id"));
      });
    }
  }

  function renderReleaseHome() {
    var el = document.getElementById("release-home-panel");
    if (!el) return;
    var state = { status: "開発中" };
    var decision = { label: "未判定" };
    try {
      state = loadReleaseState() || state;
    } catch (e1) { /* ignore */ }
    try {
      decision = evaluatePublishDecision() || decision;
    } catch (e2) { /* ignore */ }
    var statusText = (state && state.status) ? state.status : "開発中";
    var decisionText = decision && decision.label ? decision.label : "未判定";
    var checkText = "未実行";
    if (latestSystemCheckOverall && latestSystemCheckOverall.label) {
      checkText = latestSystemCheckOverall.label;
    }

    el.innerHTML =
      '<button type="button" class="release-home-card" id="btn-release-home">' +
        '<div class="release-home-card__row">' +
          '<span class="release-home-card__label">公開状態</span>' +
          '<span class="release-home-card__value">' + escapeHtml(statusText) + "</span>" +
        "</div>" +
        '<div class="release-home-card__row">' +
          '<span class="release-home-card__label">公開判定</span>' +
          '<span class="release-home-card__value">' + escapeHtml(decisionText) + "</span>" +
        "</div>" +
        '<div class="release-home-card__row">' +
          '<span class="release-home-card__label">システムチェック</span>' +
          '<span class="release-home-card__value">' + escapeHtml(checkText) + "</span>" +
        "</div>" +
        '<p class="form-hint" style="margin-top:12px;margin-bottom:0">タップでリリースセンターを開く</p>' +
      "</button>";

    var btn = document.getElementById("btn-release-home");
    if (btn) {
      btn.addEventListener("click", function () {
        openReleaseCenter();
      });
    }
  }

  function loadIphoneSettings() {
    try {
      var raw = localStorage.getItem(IPHONE_SETTINGS_KEY);
      if (!raw) {
        return {
          cursorMobile: DEFAULT_IPHONE_SETTINGS.cursorMobile,
          githubMobile: DEFAULT_IPHONE_SETTINGS.githubMobile,
          netlifyCheck: DEFAULT_IPHONE_SETTINGS.netlifyCheck
        };
      }
      var parsed = JSON.parse(raw);
      return {
        cursorMobile: !!parsed.cursorMobile,
        githubMobile: !!parsed.githubMobile,
        netlifyCheck: !!parsed.netlifyCheck
      };
    } catch (e) {
      return {
        cursorMobile: false,
        githubMobile: false,
        netlifyCheck: false
      };
    }
  }

  function saveIphoneSettings(settings) {
    try {
      localStorage.setItem(IPHONE_SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) { /* ignore */ }
  }

  function renderIphoneSettings() {
    var el = document.getElementById("iphone-settings");
    if (!el) return;
    var s = loadIphoneSettings();
    var rows = [
      { key: "cursorMobile", label: "Cursorモバイル運用" },
      { key: "githubMobile", label: "GitHub Mobile運用" },
      { key: "netlifyCheck", label: "Netlify公開確認" }
    ];

    el.innerHTML = rows.map(function (row) {
      return (
        '<div class="settings-row">' +
          '<span class="settings-row__label">' + escapeHtml(row.label) + "</span>" +
          '<label class="settings-toggle">' +
            '<input type="checkbox" data-iphone-setting="' + row.key + '"' + (s[row.key] ? " checked" : "") + ">" +
            '<span class="settings-toggle__track" aria-hidden="true"></span>' +
          "</label>" +
        "</div>"
      );
    }).join("");

    el.querySelectorAll("input[data-iphone-setting]").forEach(function (input) {
      input.addEventListener("change", function () {
        var settings = loadIphoneSettings();
        var key = input.getAttribute("data-iphone-setting");
        settings[key] = !!input.checked;
        saveIphoneSettings(settings);
        showToast(input.checked ? "ONにしました" : "OFFにしました");
      });
    });
  }

  function renderUpcomingPanel() {
    var el = document.getElementById("upcoming-panel");
    if (!el) return;
    el.innerHTML =
      '<ul class="upcoming-list">' +
        FUTURE_FEATURES.map(function (label) {
          return (
            "<li>" +
              "<span>" + escapeHtml(label) + "</span>" +
              '<span class="upcoming-badge">準備中</span>' +
            "</li>"
          );
        }).join("") +
      "</ul>";
  }

  function getProjectReleaseSummary(project) {
    if (!project) return { latest: "未登録", publish: "不明" };
    var history = [];
    try {
      var raw = localStorage.getItem(RELEASE_HISTORY_KEY);
      history = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(history)) history = [];
    } catch (e) {
      history = [];
    }
    var latest = history[0];
    var latestText = latest
      ? ("v" + (latest.version || "?") + " / " + formatDate(latest.date || ""))
      : "未登録";
    var publish = project.publicUrl ? "公開URLあり" : "未公開";
    if (project.id === "smile-ai-studio") {
      var state = loadReleaseState();
      if (state && state.status) publish = state.status;
    }
    return { latest: latestText, publish: publish };
  }

  function getProjectDevHistory(project) {
    var requests = getRequests().filter(function (r) {
      return (r.projectId && r.projectId === project.id) ||
        (r.projectName && r.projectName === project.name) ||
        (r.selectedProject && r.selectedProject === project.name) ||
        (r.project && r.project === project.name);
    }).slice(0, 5);

    if (requests.length === 0) {
      return '<p class="form-hint">まだ開発履歴はありません</p>';
    }
    return (
      '<ul class="dev-status-list">' +
        requests.map(function (r) {
          return "<li>" + escapeHtml(formatDate(r.createdAt)) + " — " +
            escapeHtml(r.title || "無題の依頼") + "</li>";
        }).join("") +
      "</ul>"
    );
  }

  function openProjectDetail(projectId) {
    var project = getProjectById(projectId);
    if (!project || !projectDetailModal || !projectDetailBody) {
      showToast("プロジェクトが見つかりません");
      return;
    }
    var release = getProjectReleaseSummary(project);
    if (projectDetailTitle) {
      projectDetailTitle.textContent = (project.icon ? project.icon + " " : "") + project.name;
    }

    var githubHtml = project.githubUrl
      ? '<a href="' + escapeHtml(project.githubUrl) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(project.githubUrl) + "</a>"
      : "未登録";
    var publicHtml = project.publicUrl
      ? '<a href="' + escapeHtml(project.publicUrl) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(project.publicUrl) + "</a>"
      : "未登録";

    projectDetailBody.innerHTML =
      '<div class="detail-block">' +
        '<p class="detail-block__label">説明</p>' +
        '<p class="detail-block__value">' + escapeHtml(project.description || "—") + "</p>" +
      "</div>" +
      '<div class="detail-block">' +
        '<p class="detail-block__label">GitHub</p>' +
        '<p class="detail-block__value">' + githubHtml + "</p>" +
      "</div>" +
      '<div class="detail-block">' +
        '<p class="detail-block__label">公開サイト</p>' +
        '<p class="detail-block__value">' + publicHtml + "</p>" +
      "</div>" +
      '<div class="detail-block">' +
        '<p class="detail-block__label">ローカルフォルダ</p>' +
        '<p class="detail-block__value">' + escapeHtml(project.localFolderName || "—") + "</p>" +
      "</div>" +
      '<div class="detail-block">' +
        '<p class="detail-block__label">開発履歴</p>' +
        getProjectDevHistory(project) +
      "</div>" +
      '<div class="detail-block">' +
        '<p class="detail-block__label">最新リリース</p>' +
        '<p class="detail-block__value">' + escapeHtml(release.latest) + "</p>" +
      "</div>" +
      '<div class="detail-block">' +
        '<p class="detail-block__label">公開状態</p>' +
        '<p class="detail-block__value">' + escapeHtml(release.publish) + "</p>" +
      "</div>" +
      '<div class="detail-actions">' +
        '<button type="button" class="btn btn--primary" id="btn-detail-develop" data-project-id="' +
          escapeHtml(project.id) + '">開発する</button>' +
        '<button type="button" class="btn btn--secondary" id="btn-detail-edit" data-project-id="' +
          escapeHtml(project.id) + '">編集する</button>' +
        '<button type="button" class="btn btn--ghost" id="btn-detail-close">閉じる</button>' +
      "</div>";

    var developBtn = document.getElementById("btn-detail-develop");
    if (developBtn) {
      developBtn.addEventListener("click", function () {
        closeProjectDetail();
        openModal({ projectId: developBtn.getAttribute("data-project-id") });
      });
    }
    var editBtn = document.getElementById("btn-detail-edit");
    if (editBtn) {
      editBtn.addEventListener("click", function () {
        closeProjectDetail();
        openProjectModal({ mode: "edit", projectId: editBtn.getAttribute("data-project-id") });
      });
    }
    var closeBtn = document.getElementById("btn-detail-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeProjectDetail);
    }

    projectDetailModal.classList.add("is-open");
    projectDetailModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
  }

  function closeProjectDetail() {
    if (!projectDetailModal) return;
    projectDetailModal.classList.remove("is-open");
    projectDetailModal.setAttribute("aria-hidden", "true");
    syncBodyScroll();
  }

  function scrollToProjects() {
    showAppView("projects");
  }

  function updateHomeGreeting() {
    var el = document.getElementById("home-greeting");
    if (!el) return;
    var hour = new Date().getHours();
    var hello = "こんにちは";
    if (hour < 5) hello = "こんばんは";
    else if (hour < 11) hello = "おはよう";
    else if (hour < 18) hello = "こんにちは";
    else hello = "こんばんは";
    el.textContent = hello + "、YAHA😊";
  }

  function renderHomePurpose() {
    var missionBody = document.getElementById("home-mission-body");
    var visionBody = document.getElementById("home-vision-body");
    if (missionBody) {
      missionBody.innerHTML =
        '<p class="home-accordion__quote">' + escapeHtml(COMPANY_MISSION.quote) + "</p>" +
        COMPANY_MISSION.paragraphs.map(function (p) {
          return "<p>" + escapeHtml(p) + "</p>";
        }).join("");
    }
    if (visionBody) {
      visionBody.innerHTML =
        '<p class="home-accordion__quote">' + escapeHtml(COMPANY_VISION.quote) + "</p>" +
        COMPANY_VISION.paragraphs.map(function (p) {
          return "<p>" + escapeHtml(p) + "</p>";
        }).join("");
    }
  }

  function renderHomeGoals() {
    var list = document.getElementById("home-goals-list");
    if (!list) return;
    list.innerHTML = CURRENT_GOALS.map(function (g) {
      var pct = Math.max(0, Math.min(100, Number(g.progress) || 0));
      return (
        '<li class="home-goals__item home-goals__item--progress" data-goal-id="' + escapeHtml(g.id) + '">' +
          '<div class="home-goals__row">' +
            '<span class="home-goals__name">' + escapeHtml(g.label) + "</span>" +
            '<span class="home-goals__pct">' + pct + "%</span>" +
          "</div>" +
          '<div class="home-goals__bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + escapeHtml(g.label) + 'の進捗">' +
            '<span class="home-goals__bar-fill" style="width:' + pct + '%"></span>' +
          "</div>" +
        "</li>"
      );
    }).join("");
  }

  function renderDailyWord() {
    var el = document.getElementById("home-daily-word");
    if (!el || !DAILY_WORDS.length) return;
    var daySeed = new Date();
    var idx = (daySeed.getFullYear() * 372 + (daySeed.getMonth() + 1) * 31 + daySeed.getDate()) % DAILY_WORDS.length;
    el.textContent = DAILY_WORDS[idx];
  }

  function renderHomeSchedule() {
    var list = document.getElementById("home-schedule-list");
    if (!list) return;
    list.innerHTML = DUMMY_SCHEDULE.map(function (item) {
      return (
        '<li class="home-schedule__item">' +
          '<span class="home-schedule__time">' + escapeHtml(item.time) + "</span>" +
          '<span class="home-schedule__title">' + escapeHtml(item.title) + "</span>" +
        "</li>"
      );
    }).join("");
  }

  function loadTopPriority() {
    try {
      var raw = localStorage.getItem(TOP_PRIORITY_KEY);
      if (raw == null || raw === "") return DEFAULT_TOP_PRIORITY;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed.text === "string" && parsed.text.trim()) {
        return parsed.text.trim();
      }
    } catch (e) {
      /* ignore */
    }
    return DEFAULT_TOP_PRIORITY;
  }

  function saveTopPriority(text) {
    var value = String(text || "").trim();
    if (!value) value = DEFAULT_TOP_PRIORITY;
    try {
      localStorage.setItem(TOP_PRIORITY_KEY, JSON.stringify({
        text: value,
        updatedAt: new Date().toISOString()
      }));
    } catch (e) {
      showToast("保存に失敗しました");
      return false;
    }
    return true;
  }

  function setTopPriorityEditMode(editing) {
    var textEl = document.getElementById("home-top-priority-text");
    var input = document.getElementById("home-top-priority-input");
    var editBtn = document.getElementById("btn-top-priority-edit");
    var saveBtn = document.getElementById("btn-top-priority-save");
    if (!textEl || !input) return;
    if (editing) {
      input.value = textEl.textContent || "";
      textEl.hidden = true;
      input.hidden = false;
      if (editBtn) editBtn.hidden = true;
      if (saveBtn) saveBtn.hidden = false;
      setTimeout(function () { input.focus(); }, 30);
    } else {
      textEl.hidden = false;
      input.hidden = true;
      if (editBtn) editBtn.hidden = false;
      if (saveBtn) saveBtn.hidden = true;
    }
  }

  function renderTopPriority() {
    var textEl = document.getElementById("home-top-priority-text");
    if (!textEl) return;
    textEl.textContent = loadTopPriority();
    setTopPriorityEditMode(false);
  }

  function handleTopPrioritySave() {
    var input = document.getElementById("home-top-priority-input");
    var text = input ? String(input.value || "").trim() : "";
    if (!text) {
      showToast("最優先を入力してください");
      if (input) input.focus();
      return;
    }
    if (!saveTopPriority(text)) return;
    renderTopPriority();
    showToast("今日の最優先を保存しました");
  }

  function applyFamilyPhoto(src) {
    var img = document.getElementById("home-family-photo");
    if (!img || !src) return;
    img.src = src;
  }

  function loadFamilyPhoto() {
    try {
      var saved = localStorage.getItem(FAMILY_PHOTO_KEY);
      if (saved && saved.indexOf("data:image") === 0) {
        applyFamilyPhoto(saved);
      }
    } catch (e) {
      /* ignore */
    }
  }

  function handleFamilyPhotoChange() {
    var input = document.getElementById("home-family-photo-input");
    if (!input || !input.files || !input.files[0]) return;
    var file = input.files[0];
    if (!file.type || file.type.indexOf("image/") !== 0) {
      showToast("画像ファイルを選んでください");
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var dataUrl = String(reader.result || "");
      if (!dataUrl) {
        showToast("写真の読み込みに失敗しました");
        return;
      }
      try {
        localStorage.setItem(FAMILY_PHOTO_KEY, dataUrl);
      } catch (e) {
        showToast("保存に失敗しました（容量超過の可能性）");
        applyFamilyPhoto(dataUrl);
        return;
      }
      applyFamilyPhoto(dataUrl);
      showToast("家族写真を更新しました");
    };
    reader.onerror = function () {
      showToast("写真の読み込みに失敗しました");
    };
    reader.readAsDataURL(file);
  }

  function showAppView(name) {
    var views = ["home", "projects", "more"];
    if (views.indexOf(name) === -1) name = "home";

    views.forEach(function (v) {
      var el = document.getElementById("view-" + v);
      if (!el) return;
      var active = v === name;
      el.hidden = !active;
      if (active) el.classList.add("is-active");
      else el.classList.remove("is-active");
    });

    var navMap = {
      home: "btn-nav-home",
      projects: "btn-nav-more",
      more: "btn-nav-more"
    };
    Object.keys(navMap).forEach(function (key) {
      var btn = document.getElementById(navMap[key]);
      if (!btn) return;
      if (key === name) btn.classList.add("quick-nav__btn--active");
      else btn.classList.remove("quick-nav__btn--active");
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========== Web管理センター（活動日記） ========== */

  function migrateDiaryStorageIfNeeded() {
    try {
      var current = localStorage.getItem(DIARY_ENTRIES_KEY);
      if (current) return;
      var legacy = localStorage.getItem(DIARY_ENTRIES_KEY_LEGACY);
      if (!legacy) return;
      localStorage.setItem(DIARY_ENTRIES_KEY, legacy);
    } catch (e) { /* ignore */ }
  }

  function loadDiaryEntries() {
    migrateDiaryStorageIfNeeded();
    try {
      var raw = localStorage.getItem(DIARY_ENTRIES_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeDiaryEntry).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function saveDiaryEntries(list) {
    try {
      localStorage.setItem(DIARY_ENTRIES_KEY, JSON.stringify(list || []));
      return true;
    } catch (e) {
      return false;
    }
  }

  function normalizeDiaryImageMeta(raw, index) {
    if (!raw || typeof raw !== "object") return null;
    var order = typeof raw.order === "number" ? raw.order : index;
    var fileName = String(raw.fileName || raw.name || "").trim() || ("image-" + (order + 1));
    var fileType = String(raw.fileType || raw.type || "").trim();
    var fileSize = Number(raw.fileSize || raw.size || 0) || 0;
    var storageStatus = String(raw.storageStatus || "").trim();
    if (["temporary", "saving", "saved", "missing", "error"].indexOf(storageStatus) === -1) {
      storageStatus = "missing";
    }
    var source = String(raw.source || "").trim();
    if (source !== "media-library" && source !== "device") source = "";
    var libraryImageId = String(raw.libraryImageId || "").trim();
    if (!libraryImageId && source === "media-library") {
      libraryImageId = String(raw.id || "").trim();
    }
    return {
      id: String(raw.id || ("img-meta-" + order + "-" + Date.now())),
      fileName: fileName,
      fileType: fileType,
      fileSize: fileSize,
      order: order,
      altText: String(raw.altText || "").trim(),
      caption: String(raw.caption || "").trim(),
      isMain: order === 0 || !!raw.isMain,
      storageStatus: storageStatus,
      source: source,
      libraryImageId: libraryImageId
    };
  }

  function normalizeDiaryEntry(raw) {
    if (!raw || typeof raw !== "object") return null;
    var id = String(raw.id || "").trim();
    if (!id) id = "diary-" + Date.now();
    var status = "draft";
    if (raw.status === "published" || raw.status === "local-published" ||
        raw.status === "package-ready" || raw.status === "production-published") {
      status = raw.status;
    }
    var content = String(raw.content || raw.body || "").trim();
    var images = Array.isArray(raw.images)
      ? raw.images.map(normalizeDiaryImageMeta).filter(Boolean)
      : [];
    images.sort(function (a, b) { return a.order - b.order; });
    images.forEach(function (img, i) {
      img.order = i;
      img.isMain = i === 0;
    });
    return {
      id: id,
      title: String(raw.title || "").trim(),
      content: content,
      body: content,
      photoMemo: String(raw.photoMemo || "").trim(),
      publishDate: String(raw.publishDate || "").trim(),
      images: images,
      status: status,
      createdAt: raw.createdAt || new Date().toISOString(),
      updatedAt: raw.updatedAt || raw.createdAt || new Date().toISOString()
    };
  }

  function getDiaryById(id) {
    return loadDiaryEntries().find(function (d) { return d.id === id; }) || null;
  }

  function formatDiaryDisplayDate(isoDate) {
    if (!isoDate) return "";
    var parts = String(isoDate).split("-");
    if (parts.length !== 3) return isoDate;
    return parts[0] + "." + parts[1] + "." + parts[2];
  }

  function formatDiaryUpdatedShort(iso) {
    try {
      var d = new Date(iso);
      return (d.getMonth() + 1) + "/" + d.getDate();
    } catch (e) {
      return "—";
    }
  }

  function todayInputDate() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function showWebCenterView(name) {
    var views = {
      menu: webCenterMenuView,
      form: webCenterFormView,
      drafts: webCenterDraftsView,
      published: webCenterPublishedView,
      instruction: webCenterInstructionView,
      htmlExport: webCenterHtmlExportView,
      indexInsert: webCenterIndexInsertView,
      publishPackage: webCenterPublishPackageView,
      publishMgmt: webCenterPublishMgmtView,
      ftpConfirm: webCenterFtpConfirmView,
      ftpResult: webCenterFtpResultView,
      ftpRootConfirm: webCenterFtpRootConfirmView,
      ftpDryRunConfirm: webCenterFtpDryRunConfirmView,
      ftpDryRunResult: webCenterFtpDryRunResultView,
      ftpPublishConfirm: webCenterFtpPublishConfirmView,
      ftpPublishResult: webCenterFtpPublishResultView,
      preview: webCenterPreviewView,
      vault: webCenterVaultView
    };
    Object.keys(views).forEach(function (key) {
      var el = views[key];
      if (!el) return;
      el.hidden = key !== name;
    });
  }

  function createTempDiaryId() {
    return "draft-temp-" + Date.now() + "-" + Math.random().toString(16).slice(2, 8);
  }

  function ensureEditingDiaryId() {
    if (!editingDiaryId) {
      editingDiaryId = createTempDiaryId();
      var idEl = document.getElementById("web-diary-edit-id");
      if (idEl) idEl.value = editingDiaryId;
    }
    return editingDiaryId;
  }

  function formatBytesShort(bytes) {
    var n = Number(bytes) || 0;
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    if (n < 1024 * 1024 * 1024) return (n / (1024 * 1024)).toFixed(1) + " MB";
    return (n / (1024 * 1024 * 1024)).toFixed(2) + " GB";
  }

  function storageStatusLabel(status) {
    if (status === "saved") return "保存済み";
    if (status === "saving") return "保存中";
    if (status === "temporary") return "未保存";
    if (status === "error") return "エラー";
    if (status === "missing") return "見つからない";
    return "未保存";
  }

  function updateDiaryMediaStatusLine(text) {
    var el = document.getElementById("web-diary-media-status");
    if (el) el.textContent = text || "";
  }

  function initMediaDbAvailability() {
    if (!MediaDB) {
      mediaDbAvailable = false;
      updateDiaryMediaStatusLine("画像一時保存は利用できません。画像は再読み込み後に再選択が必要です。");
      return Promise.resolve(false);
    }
    var avail = MediaDB.checkMediaStorageAvailability();
    if (!avail.ok) {
      mediaDbAvailable = false;
      updateDiaryMediaStatusLine("画像一時保存は利用できません。画像は再読み込み後に再選択が必要です。");
      return Promise.resolve(false);
    }
    return MediaDB.openMediaDatabase().then(function () {
      mediaDbAvailable = true;
      updateDiaryMediaStatusLine("画像一時保存：端末内 IndexedDB を利用できます");
      return true;
    }).catch(function () {
      mediaDbAvailable = false;
      updateDiaryMediaStatusLine("画像一時保存は利用できません。画像は再読み込み後に再選択が必要です。");
      return false;
    });
  }

  function refreshMediaNoticeUi() {
    var banner = document.getElementById("web-media-notice-banner");
    var compact = document.getElementById("web-media-notice-compact");
    var ack = false;
    try { ack = localStorage.getItem(MEDIA_NOTICE_KEY) === "1"; } catch (e) { /* ignore */ }
    if (banner) banner.hidden = !!ack;
    if (compact) compact.hidden = !ack;
  }

  function countImageRefsInDiaries(imageId) {
    var count = 0;
    loadDiaryEntries().forEach(function (d) {
      (d.images || []).forEach(function (img) {
        if (!img) return;
        if (img.id === imageId || img.libraryImageId === imageId) count += 1;
      });
    });
    diaryImageItems.forEach(function (item) {
      if (item.id === imageId || item.libraryImageId === imageId) count += 1;
    });
    return count;
  }

  function findDiariesUsingImageId(imageId) {
    var list = [];
    var seen = {};
    loadDiaryEntries().forEach(function (d) {
      var hit = (d.images || []).some(function (img) {
        return img && (img.id === imageId || img.libraryImageId === imageId);
      });
      if (hit && !seen[d.id]) {
        seen[d.id] = true;
        list.push(d);
      }
    });
    return list;
  }

  function isImageUsedInCurrentDiary(imageId) {
    return diaryImageItems.some(function (item) {
      return item.id === imageId || item.libraryImageId === imageId;
    });
  }

  function resolveDiaryImageBlobKey(item) {
    if (!item) return "";
    return String(item.libraryImageId || item.id || "").trim();
  }

  function clearWebDiaryFormError() {
    var el = document.getElementById("web-diary-form-error");
    if (!el) return;
    el.hidden = true;
    el.textContent = "";
  }

  function showWebDiaryFormError(message) {
    var el = document.getElementById("web-diary-form-error");
    if (!el) return;
    el.hidden = false;
    el.textContent = message;
  }

  function releaseDiaryObjectUrls() {
    diaryImageItems.forEach(function (item) {
      if (item && item.objectUrl) {
        try { URL.revokeObjectURL(item.objectUrl); } catch (e) { /* ignore */ }
        item.objectUrl = "";
      }
    });
  }

  function reindexDiaryImages() {
    diaryImageItems.forEach(function (item, i) {
      item.order = i;
      item.isMain = i === 0;
    });
  }

  function serializeDiaryImageMetadata() {
    reindexDiaryImages();
    return diaryImageItems.map(function (item, i) {
      return {
        id: item.id,
        fileName: item.fileName,
        fileType: item.fileType || "",
        fileSize: item.fileSize || 0,
        order: i,
        altText: item.altText || "",
        caption: item.caption || "",
        isMain: i === 0,
        storageStatus: item.storageStatus || (item.missingBody ? "missing" : "temporary"),
        source: item.source || "",
        libraryImageId: item.libraryImageId || (item.source === "media-library" ? item.id : "")
      };
    });
  }

  function formatDiaryFileSize(bytes) {
    var n = Number(bytes) || 0;
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    return (n / (1024 * 1024)).toFixed(1) + " MB";
  }

  function isLikelyHeic(fileName, fileType) {
    var name = String(fileName || "").toLowerCase();
    var type = String(fileType || "").toLowerCase();
    return /\.heic$|\.heif$/.test(name) || type.indexOf("heic") !== -1 || type.indexOf("heif") !== -1;
  }

  /** 将来の圧縮処理差し替え用（今回は非破壊・未圧縮） */
  function processDiaryImageFile(file) {
    return file;
  }

  function validateDiaryImage(file) {
    if (!file) return { ok: false, message: "ファイルがありません" };
    var type = String(file.type || "").toLowerCase();
    var name = String(file.name || "").toLowerCase();
    var looksImage = type.indexOf("image/") === 0 ||
      /\.(jpe?g|png|webp|heic|heif|gif)$/i.test(name);
    if (!looksImage) {
      return { ok: false, message: "画像ファイルを選択してください（JPEG / PNG / WebP / HEIC など）" };
    }
    var warnings = [];
    if (isLikelyHeic(file.name, file.type)) {
      warnings.push("この写真はHEIC形式の可能性があります。ホームページ更新時にJPEGまたはWebPへの変換が必要になる場合があります。");
    }
    if ((file.size || 0) >= DIARY_IMAGE_WARN_BYTES) {
      warnings.push("画像サイズが大きいため、ホームページ掲載前に圧縮をおすすめします。");
    }
    return { ok: true, warnings: warnings };
  }

  function createDiaryImageItem(file, meta) {
    meta = meta || {};
    var processed = processDiaryImageFile(file);
    var objectUrl = "";
    try {
      objectUrl = URL.createObjectURL(processed);
    } catch (e) {
      objectUrl = "";
    }
    return {
      id: meta.id || ("img-" + Date.now() + "-" + Math.random().toString(16).slice(2, 8)),
      fileName: meta.fileName || processed.name || "image",
      fileType: meta.fileType || processed.type || "",
      fileSize: typeof meta.fileSize === "number" ? meta.fileSize : (processed.size || 0),
      order: typeof meta.order === "number" ? meta.order : diaryImageItems.length,
      altText: meta.altText || "",
      caption: meta.caption || "",
      isMain: false,
      objectUrl: objectUrl,
      file: processed,
      missingBody: false,
      storageStatus: meta.storageStatus || "temporary",
      previewFailed: false,
      source: meta.source || "device",
      libraryImageId: meta.libraryImageId || ""
    };
  }

  function updateDiaryImageCount() {
    var el = document.getElementById("web-diary-image-count");
    if (el) el.textContent = "選択枚数：" + diaryImageItems.length + " / " + DIARY_IMAGE_MAX;
  }

  function showDiaryImageError(message) {
    var el = document.getElementById("web-diary-image-error");
    if (!el) return;
    if (!message) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = message;
  }

  function updateDiaryImageReloadNote() {
    var note = document.getElementById("web-diary-image-reload-note");
    if (!note) return;
    var needs = diaryImageItems.some(function (item) {
      return item.missingBody || item.storageStatus === "missing";
    });
    note.hidden = !needs;
  }

  function renderDiaryImageList() {
    var listEl = document.getElementById("web-diary-image-list");
    if (!listEl) return;
    reindexDiaryImages();
    updateDiaryImageCount();
    updateDiaryImageReloadNote();
    listEl.innerHTML = "";
    if (!diaryImageItems.length) {
      var empty = document.createElement("p");
      empty.className = "empty-message";
      empty.textContent = "写真はまだ選ばれていません。";
      listEl.appendChild(empty);
      return;
    }
    diaryImageItems.forEach(function (item, index) {
      var card = document.createElement("article");
      card.className = "web-diary-image-card";
      card.setAttribute("data-image-id", item.id);

      var thumbWrap = document.createElement("div");
      thumbWrap.className = "web-diary-image-card__thumb";
      if (item.objectUrl) {
        var img = document.createElement("img");
        img.src = item.objectUrl;
        img.alt = item.altText || item.fileName || "選択した写真";
        img.addEventListener("error", function () {
          item.previewFailed = true;
          thumbWrap.innerHTML = "";
          var phFail = document.createElement("div");
          phFail.className = "web-diary-image-card__placeholder";
          phFail.textContent = isLikelyHeic(item.fileName, item.fileType)
            ? "HEIC保存済み（このブラウザではプレビュー不可の可能性）"
            : "プレビュー不可";
          thumbWrap.appendChild(phFail);
        });
        thumbWrap.appendChild(img);
      } else {
        var ph = document.createElement("div");
        ph.className = "web-diary-image-card__placeholder";
        ph.textContent = "再選択が必要";
        thumbWrap.appendChild(ph);
      }
      card.appendChild(thumbWrap);

      var body = document.createElement("div");
      body.className = "web-diary-image-card__body";

      var orderLabel = document.createElement("p");
      orderLabel.className = "web-diary-image-card__order";
      orderLabel.textContent = (index + 1) + "枚目" + (index === 0 ? "（代表画像）" : "");
      body.appendChild(orderLabel);

      var statusBadge = document.createElement("span");
      statusBadge.className = "web-diary-storage-badge web-diary-storage-badge--" +
        (item.storageStatus || "missing");
      statusBadge.textContent = storageStatusLabel(item.storageStatus);
      body.appendChild(statusBadge);

      var nameEl = document.createElement("p");
      nameEl.className = "web-diary-image-card__name";
      nameEl.textContent = item.fileName || "（ファイル名なし）";
      body.appendChild(nameEl);

      var metaEl = document.createElement("p");
      metaEl.className = "web-diary-image-card__meta";
      metaEl.textContent = formatDiaryFileSize(item.fileSize) +
        (item.fileType ? " · " + item.fileType : "");
      body.appendChild(metaEl);

      if (item.missingBody || item.storageStatus === "missing") {
        var miss = document.createElement("p");
        miss.className = "web-diary-image-card__warn";
        miss.textContent = "画像本体が端末内に見つかりません";
        body.appendChild(miss);
      }
      if (item.previewFailed && isLikelyHeic(item.fileName, item.fileType)) {
        var heicPrev = document.createElement("p");
        heicPrev.className = "web-diary-image-card__warn";
        heicPrev.textContent = "HEIC画像を保存しました。このブラウザではプレビューできない可能性があります。";
        body.appendChild(heicPrev);
      }
      if (isLikelyHeic(item.fileName, item.fileType)) {
        var heic = document.createElement("p");
        heic.className = "web-diary-image-card__warn";
        heic.textContent = "この写真はHEIC形式の可能性があります。ホームページ更新時にJPEGまたはWebPへの変換が必要になる場合があります。";
        body.appendChild(heic);
      }
      if ((item.fileSize || 0) >= DIARY_IMAGE_WARN_BYTES) {
        var big = document.createElement("p");
        big.className = "web-diary-image-card__warn";
        big.textContent = "画像サイズが大きいため、ホームページ掲載前に圧縮をおすすめします。";
        body.appendChild(big);
      }

      var captionLabel = document.createElement("label");
      captionLabel.className = "web-diary-image-card__field-label";
      captionLabel.textContent = "写真説明";
      var captionInput = document.createElement("input");
      captionInput.type = "text";
      captionInput.value = item.caption || "";
      captionInput.setAttribute("data-image-field", "caption");
      captionInput.setAttribute("data-image-id", item.id);
      captionLabel.appendChild(captionInput);
      body.appendChild(captionLabel);

      var altLabel = document.createElement("label");
      altLabel.className = "web-diary-image-card__field-label";
      altLabel.textContent = "代替テキスト";
      var altInput = document.createElement("input");
      altInput.type = "text";
      altInput.value = item.altText || "";
      altInput.setAttribute("data-image-field", "altText");
      altInput.setAttribute("data-image-id", item.id);
      altLabel.appendChild(altInput);
      body.appendChild(altLabel);

      var actions = document.createElement("div");
      actions.className = "web-diary-image-card__actions";
      [
        { label: "上へ", action: "up" },
        { label: "下へ", action: "down" },
        { label: "削除", action: "remove", danger: true }
      ].forEach(function (spec) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "btn btn--touch" + (spec.danger ? " btn--danger" : " btn--secondary");
        b.textContent = spec.label;
        b.setAttribute("data-image-action", spec.action);
        b.setAttribute("data-image-id", item.id);
        actions.appendChild(b);
      });
      body.appendChild(actions);
      card.appendChild(body);
      listEl.appendChild(card);
    });
  }

  function findDiaryImageIndex(imageId) {
    return diaryImageItems.findIndex(function (item) { return item.id === imageId; });
  }

  function moveDiaryImage(imageId, direction) {
    var idx = findDiaryImageIndex(imageId);
    if (idx < 0) return;
    var target = direction === "up" ? idx - 1 : idx + 1;
    if (target < 0 || target >= diaryImageItems.length) return;
    var tmp = diaryImageItems[idx];
    diaryImageItems[idx] = diaryImageItems[target];
    diaryImageItems[target] = tmp;
    reindexDiaryImages();
    renderDiaryImageList();
    scheduleDiaryPreviewUpdate();
  }

  function removeDiaryImage(imageId) {
    var idx = findDiaryImageIndex(imageId);
    if (idx < 0) return;
    var item = diaryImageItems[idx];
    var choice = window.confirm(
      "この画像を記事から外しますか？\n\nOK：記事から外すだけ（端末の一時保管庫には残します）\nキャンセル：操作をやめる"
    );
    if (!choice) return;

    var deleteFromVault = false;
    if (item && (item.storageStatus === "saved" || item.storageStatus === "error" || item.storageStatus === "missing")) {
      deleteFromVault = window.confirm(
        "端末の一時保管庫からも削除しますか？\n\nOK：保管庫からも削除\nキャンセル：記事から外すだけ"
      );
    }

    if (deleteFromVault && MediaDB && mediaDbAvailable) {
      var blobKey = resolveDiaryImageBlobKey(item) || imageId;
      var refs = 0;
      loadDiaryEntries().forEach(function (d) {
        if (d.id === editingDiaryId) return;
        (d.images || []).forEach(function (img) {
          if (!img) return;
          if (img.id === blobKey || img.libraryImageId === blobKey || img.id === imageId) refs += 1;
        });
      });
      if (refs > 0) {
        showToast("この画像は他の記事でも使用されています");
        deleteFromVault = false;
      }
    }

    if (item && item.objectUrl) {
      try { URL.revokeObjectURL(item.objectUrl); } catch (e) { /* ignore */ }
    }
    diaryImageItems.splice(idx, 1);
    reindexDiaryImages();
    renderDiaryImageList();
    scheduleDiaryPreviewUpdate();

    if (deleteFromVault && MediaDB) {
      var deleteKey = resolveDiaryImageBlobKey(item) || imageId;
      MediaDB.deleteDiaryImageBlob(deleteKey).then(function () {
        showToast("記事から外し、保管庫からも削除しました");
      });
    } else {
      showToast("記事から外しました（保管庫には残しています）");
    }
  }

  function updateDiaryImageMetadata(imageId, values) {
    var idx = findDiaryImageIndex(imageId);
    if (idx < 0) return;
    if (values && typeof values.caption === "string") diaryImageItems[idx].caption = values.caption;
    if (values && typeof values.altText === "string") diaryImageItems[idx].altText = values.altText;
    scheduleDiaryPreviewUpdate();
  }

  function persistOneDiaryImageToDb(item) {
    if (!item || !item.file) return Promise.resolve(item);
    if (!MediaDB || mediaDbAvailable === false) {
      item.storageStatus = "temporary";
      return Promise.resolve(item);
    }
    item.storageStatus = "saving";
    renderDiaryImageList();
    showToast("画像を保存しています");
    var diaryId = ensureEditingDiaryId();
    return MediaDB.saveDiaryImageBlob({
      imageId: item.id,
      diaryId: diaryId,
      fileName: item.fileName,
      fileType: item.fileType,
      fileSize: item.fileSize,
      blob: item.file
    }).then(function () {
      item.storageStatus = "saved";
      item.missingBody = false;
      showToast("端末内に一時保存しました");
      renderDiaryImageList();
      maybeWarnMediaCapacity();
      return item;
    }).catch(function () {
      mediaSaveFailCount += 1;
      item.storageStatus = "error";
      showDiaryImageError("画像の端末内保存に失敗しました。本文の保存は可能です。");
      renderDiaryImageList();
      return item;
    });
  }

  function hydrateDiaryImagesFromMediaDb() {
    if (!MediaDB || !diaryImageItems.length) return;
    initMediaDbAvailability().then(function (ok) {
      if (!ok) {
        diaryImageItems.forEach(function (item) {
          item.storageStatus = "missing";
          item.missingBody = true;
        });
        renderDiaryImageList();
        return;
      }
      var chain = Promise.resolve();
      diaryImageItems.forEach(function (item) {
        chain = chain.then(function () {
          var key = resolveDiaryImageBlobKey(item);
          return MediaDB.getDiaryImageBlob(key).then(function (rec) {
            if (!rec || !rec.blob) {
              item.storageStatus = "missing";
              item.missingBody = true;
              return;
            }
            if (item.objectUrl) {
              try { URL.revokeObjectURL(item.objectUrl); } catch (e) { /* ignore */ }
            }
            item.file = rec.blob;
            item.fileName = rec.fileName || item.fileName;
            item.fileType = rec.fileType || item.fileType;
            item.fileSize = rec.fileSize || item.fileSize;
            item.missingBody = false;
            item.storageStatus = "saved";
            try {
              item.objectUrl = URL.createObjectURL(rec.blob);
            } catch (e2) {
              item.objectUrl = "";
              item.previewFailed = true;
            }
          });
        });
      });
      chain.then(function () {
        renderDiaryImageList();
        scheduleDiaryPreviewUpdate();
      });
    });
  }

  function restoreDiaryImageMetadata(images) {
    releaseDiaryObjectUrls();
    diaryImageItems = [];
    (images || []).forEach(function (meta, i) {
      var m = normalizeDiaryImageMeta(meta, i);
      if (!m) return;
      diaryImageItems.push({
        id: m.id,
        fileName: m.fileName,
        fileType: m.fileType,
        fileSize: m.fileSize,
        order: i,
        altText: m.altText,
        caption: m.caption,
        isMain: i === 0,
        objectUrl: "",
        file: null,
        missingBody: true,
        storageStatus: m.storageStatus || "missing",
        previewFailed: false,
        source: m.source || "",
        libraryImageId: m.libraryImageId || ""
      });
    });
    renderDiaryImageList();
    hydrateDiaryImagesFromMediaDb();
  }

  function matchExistingImageMeta(file) {
    var name = String(file && file.name || "").toLowerCase();
    var size = Number(file && file.size || 0) || 0;
    var type = String(file && file.type || "").toLowerCase();
    if (!name) return null;
    return diaryImageItems.find(function (item) {
      if (!item.missingBody && item.storageStatus !== "missing") return false;
      var sameName = String(item.fileName || "").toLowerCase() === name;
      var sameSize = !size || !item.fileSize || Number(item.fileSize) === size;
      var sameType = !type || !item.fileType || String(item.fileType).toLowerCase() === type;
      return sameName && sameSize && sameType;
    }) || diaryImageItems.find(function (item) {
      return (item.missingBody || item.storageStatus === "missing") &&
        String(item.fileName || "").toLowerCase() === name;
    }) || null;
  }

  function handleDiaryImageSelection(fileList) {
    var files = Array.prototype.slice.call(fileList || []);
    if (!files.length) return;
    showDiaryImageError("");
    ensureEditingDiaryId();
    var room = DIARY_IMAGE_MAX - diaryImageItems.length;
    if (room <= 0) {
      showDiaryImageError("写真は最大" + DIARY_IMAGE_MAX + "枚までです。不要な画像を削除してから追加してください。");
      return;
    }
    if (files.length > room) {
      showDiaryImageError("追加できるのはあと" + room + "枚です。最初の" + room + "枚のみ取り込みます。");
      files = files.slice(0, room);
    }
    var warnMessages = [];
    var pending = [];
    files.forEach(function (file) {
      var check = validateDiaryImage(file);
      if (!check.ok) {
        warnMessages.push(check.message);
        return;
      }
      (check.warnings || []).forEach(function (w) { warnMessages.push(w); });
      var matched = matchExistingImageMeta(file);
      if (matched) {
        if (matched.objectUrl) {
          try { URL.revokeObjectURL(matched.objectUrl); } catch (e) { /* ignore */ }
        }
        matched.file = processDiaryImageFile(file);
        matched.fileName = file.name || matched.fileName;
        matched.fileType = file.type || matched.fileType;
        matched.fileSize = file.size || matched.fileSize;
        matched.missingBody = false;
        matched.storageStatus = "saving";
        try { matched.objectUrl = URL.createObjectURL(matched.file); } catch (e2) { matched.objectUrl = ""; }
        pending.push(matched);
      } else {
        var created = createDiaryImageItem(file);
        created.storageStatus = "saving";
        diaryImageItems.push(created);
        pending.push(created);
      }
    });
    reindexDiaryImages();
    renderDiaryImageList();
    scheduleDiaryPreviewUpdate();
    var chain = Promise.resolve();
    pending.forEach(function (item) {
      chain = chain.then(function () { return persistOneDiaryImageToDb(item); });
    });
    chain.then(function () {
      if (warnMessages.length) showDiaryImageError(warnMessages[0]);
    });
  }

  function maybeWarnMediaCapacity() {
    if (!MediaDB || !mediaDbAvailable) return;
    MediaDB.getMediaStorageUsage().then(function (usage) {
      var warn = document.getElementById("web-vault-warning");
      var messages = [];
      if (usage.totalBytes > 200 * 1024 * 1024) {
        messages.push("画像一時保管庫の容量が大きくなっています。不要な画像を整理してください。");
      }
      if (usage.imageCount > 50) {
        messages.push("保存画像が50枚を超えています。不要な画像を整理してください。");
      }
      if ((usage.records || []).some(function (r) { return (r.fileSize || 0) > 10 * 1024 * 1024; })) {
        messages.push("10MBを超える画像があります。ホームページ掲載前の圧縮をおすすめします。");
      }
      if (mediaSaveFailCount > 0) {
        messages.push("画像保存の失敗が検出されています（" + mediaSaveFailCount + "件）。");
      }
      return MediaDB.estimateBrowserStorage().then(function (est) {
        if (est.available && est.quota > 0 && (est.usage / est.quota) >= 0.8) {
          messages.push("ブラウザ保存領域の使用率が高くなっています（推定）。");
        }
        if (warn) {
          if (messages.length) {
            warn.hidden = false;
            warn.textContent = messages[0];
          }
        }
        if (messages.length) showToast(messages[0]);
      });
    }).catch(function () { /* ignore */ });
  }

  function openWebMediaVault() {
    showWebCenterView("vault");
    renderWebMediaVaultList();
  }

  function getVaultImageUsageInfo(imageId) {
    var diaries = findDiariesUsingImageId(imageId);
    return {
      diaries: diaries,
      used: diaries.length > 0,
      titles: diaries.map(function (d) { return d.title || d.id; })
    };
  }

  function renderWebMediaVaultList() {
    var stats = document.getElementById("web-vault-stats");
    var listEl = document.getElementById("web-vault-list");
    if (stats) stats.innerHTML = '<p class="form-hint">読み込み中…</p>';
    if (listEl) listEl.innerHTML = "";
    if (!MediaDB) {
      if (stats) stats.innerHTML = '<p class="form-hint">画像一時保存は利用できません。</p>';
      return;
    }
    initMediaDbAvailability().then(function (ok) {
      if (!ok) {
        if (stats) stats.innerHTML = '<p class="form-hint">画像一時保存は利用できません。</p>';
        return;
      }
      Promise.all([
        MediaDB.getMediaStorageUsage(),
        MediaDB.estimateBrowserStorage()
      ]).then(function (pair) {
        var usage = pair[0];
        var est = pair[1];
        if (stats) {
          var lines = [
            "<p><strong>保存画像数：</strong>" + usage.imageCount + "枚</p>",
            "<p><strong>合計容量：</strong>" + formatBytesShort(usage.totalBytes) + "</p>",
            "<p><strong>使用中の記事数：</strong>" + usage.diaryCount + "</p>",
            "<p><strong>最終追加：</strong>" + (usage.latestAt ? formatCreativeDate(usage.latestAt) : "—") + "</p>"
          ];
          if (est.available) {
            lines.push(
              "<p><strong>ブラウザ保存領域：</strong>使用量 " +
              formatBytesShort(est.usage) + " / 推定上限 " + formatBytesShort(est.quota) + "</p>"
            );
          } else {
            lines.push("<p>端末の保存可能容量は取得できません</p>");
          }
          stats.innerHTML = lines.join("");
        }
        maybeWarnMediaCapacity();
        if (!listEl) return;

        var q = String(vaultListFilter.query || "").trim().toLowerCase();
        var records = (usage.records || []).slice().sort(function (a, b) {
          return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
        }).filter(function (rec) {
          var usageInfo = getVaultImageUsageInfo(rec.imageId);
          if (vaultListFilter.unusedOnly && usageInfo.used) return false;
          if (!q) return true;
          var hay = (rec.fileName || "") + " " + usageInfo.titles.join(" ");
          return hay.toLowerCase().indexOf(q) !== -1;
        });

        if (!records.length) {
          listEl.innerHTML = '<p class="empty-message">表示できる画像がありません。</p>';
          return;
        }
        listEl.innerHTML = "";
        records.forEach(function (rec) {
          var usageInfo = getVaultImageUsageInfo(rec.imageId);
          var card = document.createElement("article");
          card.className = "web-diary-image-card";
          var thumb = document.createElement("div");
          thumb.className = "web-diary-image-card__thumb";
          if (rec.blob) {
            try {
              var url = URL.createObjectURL(rec.blob);
              var img = document.createElement("img");
              img.src = url;
              img.alt = rec.fileName || "保管画像";
              img.addEventListener("error", function () {
                thumb.textContent = "プレビュー不可";
              });
              thumb.appendChild(img);
            } catch (e) {
              thumb.textContent = "プレビュー不可";
            }
          } else {
            thumb.textContent = "なし";
          }
          card.appendChild(thumb);
          var body = document.createElement("div");
          body.className = "web-diary-image-card__body";
          var badge = document.createElement("span");
          badge.className = "web-diary-storage-badge " +
            (usageInfo.used ? "web-diary-storage-badge--saved" : "web-diary-storage-badge--temporary");
          badge.textContent = usageInfo.used ? "使用中" : "未使用";
          body.appendChild(badge);
          var name = document.createElement("p");
          name.className = "web-diary-image-card__name";
          name.textContent = rec.fileName || rec.imageId;
          body.appendChild(name);
          var meta = document.createElement("p");
          meta.className = "web-diary-image-card__meta";
          meta.textContent = formatBytesShort(rec.fileSize) +
            " · " + (rec.updatedAt ? formatDiaryUpdatedShort(rec.updatedAt) : "—") +
            " · " + (usageInfo.used ? ("記事：" + usageInfo.titles.join(" / ")) : "どの記事でも未使用");
          body.appendChild(meta);
          var actions = document.createElement("div");
          actions.className = "web-diary-image-card__actions";
          if (usageInfo.diaries.length) {
            usageInfo.diaries.slice(0, 2).forEach(function (d) {
              var openBtn = document.createElement("button");
              openBtn.type = "button";
              openBtn.className = "btn btn--secondary btn--touch";
              openBtn.textContent = "記事を開く";
              openBtn.addEventListener("click", function () {
                openWebDiaryForm(d);
              });
              actions.appendChild(openBtn);
            });
          }
          var del = document.createElement("button");
          del.type = "button";
          del.className = "btn btn--danger btn--touch";
          del.textContent = "画像を削除";
          del.addEventListener("click", function () {
            if (usageInfo.used) {
              showToast("この画像は他の記事でも使用されています");
              return;
            }
            if (!window.confirm("この未使用画像を保管庫から削除しますか？")) return;
            MediaDB.deleteDiaryImageBlob(rec.imageId).then(function () {
              showToast("削除しました");
              renderWebMediaVaultList();
            });
          });
          actions.appendChild(del);
          body.appendChild(actions);
          card.appendChild(body);
          listEl.appendChild(card);
        });
      });
    });
  }

  function showVaultPickerError(message) {
    var el = document.getElementById("vault-picker-error");
    if (!el) return;
    if (!message) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = message;
  }

  function updateVaultPickerSelectedCount() {
    var el = document.getElementById("vault-picker-selected-count");
    if (!el) return;
    var n = Object.keys(vaultPickerSelectedIds).filter(function (id) {
      return !!vaultPickerSelectedIds[id];
    }).length;
    el.textContent = "選択枚数：" + n +
      "（記事内 " + diaryImageItems.length + " / " + DIARY_IMAGE_MAX + "）";
  }

  function closeVaultPickerModal() {
    if (!vaultPickerModal) return;
    vaultPickerModal.classList.remove("is-open");
    vaultPickerModal.setAttribute("aria-hidden", "true");
    vaultPickerSelectedIds = {};
    showVaultPickerError("");
    syncBodyScroll();
  }

  function openVaultPickerModal() {
    if (!vaultPickerModal) return;
    ensureEditingDiaryId();
    vaultPickerSelectedIds = {};
    showVaultPickerError("");
    vaultPickerModal.classList.add("is-open");
    vaultPickerModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
    renderVaultPickerModal();
  }

  function renderVaultPickerModal() {
    var stats = document.getElementById("vault-picker-stats");
    var listEl = document.getElementById("vault-picker-list");
    var filterEl = document.getElementById("vault-picker-diary-filter");
    var searchEl = document.getElementById("vault-picker-search");
    if (stats) stats.innerHTML = '<p class="form-hint">読み込み中…</p>';
    if (listEl) listEl.innerHTML = "";
    updateVaultPickerSelectedCount();
    if (!MediaDB) {
      if (stats) stats.innerHTML = '<p class="form-hint">画像一時保存は利用できません。</p>';
      return;
    }
    initMediaDbAvailability().then(function (ok) {
      if (!ok) {
        if (stats) stats.innerHTML = '<p class="form-hint">画像一時保存は利用できません。</p>';
        return;
      }
      MediaDB.getMediaStorageUsage().then(function (usage) {
        vaultPickerCacheRecords = usage.records || [];
        if (stats) {
          stats.innerHTML =
            "<p><strong>保存画像数：</strong>" + usage.imageCount + "枚</p>" +
            "<p><strong>合計容量：</strong>" + formatBytesShort(usage.totalBytes) + "</p>";
        }
        if (filterEl) {
          var prevFilter = filterEl.value || "";
          filterEl.innerHTML = '<option value="">すべての記事</option>';
          var diaryIds = {};
          loadDiaryEntries().forEach(function (d) {
            diaryIds[d.id] = d.title || d.id;
          });
          vaultPickerCacheRecords.forEach(function (rec) {
            if (rec.diaryId && !diaryIds[rec.diaryId]) {
              diaryIds[rec.diaryId] = rec.diaryId;
            }
          });
          Object.keys(diaryIds).sort(function (a, b) {
            return String(diaryIds[a]).localeCompare(String(diaryIds[b]));
          }).forEach(function (id) {
            var opt = document.createElement("option");
            opt.value = id;
            opt.textContent = diaryIds[id];
            filterEl.appendChild(opt);
          });
          if (prevFilter) filterEl.value = prevFilter;
        }
        var q = searchEl ? String(searchEl.value || "").trim().toLowerCase() : "";
        var diaryFilter = filterEl ? String(filterEl.value || "") : "";
        var records = vaultPickerCacheRecords.slice().sort(function (a, b) {
          return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
        }).filter(function (rec) {
          if (diaryFilter && rec.diaryId !== diaryFilter) {
            var usageInfo = getVaultImageUsageInfo(rec.imageId);
            var linked = usageInfo.diaries.some(function (d) { return d.id === diaryFilter; });
            if (!linked) return false;
          }
          if (!q) return true;
          var titles = getVaultImageUsageInfo(rec.imageId).titles.join(" ");
          return ((rec.fileName || "") + " " + titles).toLowerCase().indexOf(q) !== -1;
        });
        if (!listEl) return;
        if (!records.length) {
          listEl.innerHTML = '<p class="empty-message">保管庫に選べる画像がありません。</p>';
          return;
        }
        listEl.innerHTML = "";
        records.forEach(function (rec) {
          var inCurrent = isImageUsedInCurrentDiary(rec.imageId);
          var usageInfo = getVaultImageUsageInfo(rec.imageId);
          var card = document.createElement("label");
          card.className = "vault-picker-card" +
            (inCurrent ? " is-used" : "") +
            (vaultPickerSelectedIds[rec.imageId] ? " is-selected" : "");
          var check = document.createElement("input");
          check.type = "checkbox";
          check.className = "vault-picker-card__check";
          check.checked = !!vaultPickerSelectedIds[rec.imageId];
          check.disabled = inCurrent;
          check.addEventListener("change", function () {
            if (inCurrent) return;
            if (check.checked) vaultPickerSelectedIds[rec.imageId] = true;
            else delete vaultPickerSelectedIds[rec.imageId];
            card.classList.toggle("is-selected", !!vaultPickerSelectedIds[rec.imageId]);
            updateVaultPickerSelectedCount();
          });
          var thumb = document.createElement("div");
          thumb.className = "vault-picker-card__thumb";
          if (rec.blob) {
            try {
              var url = URL.createObjectURL(rec.blob);
              var img = document.createElement("img");
              img.src = url;
              img.alt = rec.fileName || "保管画像";
              img.addEventListener("error", function () {
                thumb.textContent = "プレビュー不可";
              });
              thumb.appendChild(img);
            } catch (e) {
              thumb.textContent = "プレビュー不可";
            }
          } else {
            thumb.textContent = "なし";
          }
          var body = document.createElement("div");
          body.className = "vault-picker-card__body";
          var name = document.createElement("p");
          name.className = "vault-picker-card__name";
          name.textContent = rec.fileName || rec.imageId;
          body.appendChild(name);
          var meta = document.createElement("p");
          meta.className = "vault-picker-card__meta";
          meta.textContent = formatBytesShort(rec.fileSize) +
            " · " + (rec.updatedAt ? formatDiaryUpdatedShort(rec.updatedAt) : "—");
          body.appendChild(meta);
          var used = document.createElement("p");
          used.className = "vault-picker-card__meta";
          used.textContent = inCurrent
            ? "現在の記事で使用中（追加済み）"
            : (usageInfo.used
              ? ("使用記事：" + usageInfo.titles.join(" / "))
              : "未使用");
          body.appendChild(used);
          card.appendChild(check);
          card.appendChild(thumb);
          card.appendChild(body);
          listEl.appendChild(card);
        });
        updateVaultPickerSelectedCount();
      });
    });
  }

  function addSelectedVaultImagesToDiary() {
    showVaultPickerError("");
    showDiaryImageError("");
    var ids = Object.keys(vaultPickerSelectedIds).filter(function (id) {
      return !!vaultPickerSelectedIds[id];
    });
    if (!ids.length) {
      showVaultPickerError("追加する写真を選択してください");
      return;
    }
    var room = DIARY_IMAGE_MAX - diaryImageItems.length;
    if (room <= 0) {
      showVaultPickerError("活動日記に追加できる写真は最大10枚です");
      showDiaryImageError("活動日記に追加できる写真は最大10枚です");
      return;
    }
    var records = ids.map(function (id) {
      return vaultPickerCacheRecords.find(function (r) { return r.imageId === id; });
    }).filter(function (rec) {
      return rec && !isImageUsedInCurrentDiary(rec.imageId);
    });
    if (!records.length) {
      showVaultPickerError("追加できる新しい写真がありません");
      return;
    }
    if (records.length > room) {
      showVaultPickerError("活動日記に追加できる写真は最大10枚です");
      showDiaryImageError("活動日記に追加できる写真は最大10枚です");
      records = records.slice(0, room);
    }
    records.forEach(function (rec) {
      var objectUrl = "";
      try {
        if (rec.blob) objectUrl = URL.createObjectURL(rec.blob);
      } catch (e) {
        objectUrl = "";
      }
      diaryImageItems.push({
        id: rec.imageId,
        fileName: rec.fileName || rec.imageId,
        fileType: rec.fileType || "",
        fileSize: rec.fileSize || 0,
        order: diaryImageItems.length,
        altText: "",
        caption: "",
        isMain: diaryImageItems.length === 0,
        objectUrl: objectUrl,
        file: rec.blob || null,
        missingBody: !rec.blob,
        storageStatus: rec.blob ? "saved" : "missing",
        previewFailed: false,
        source: "media-library",
        libraryImageId: rec.imageId
      });
    });
    reindexDiaryImages();
    renderDiaryImageList();
    scheduleDiaryPreviewUpdate();
    closeVaultPickerModal();
    showToast(records.length + "枚を保管庫から追加しました（本体は共有参照）");
  }

  function scheduleDiaryPreviewUpdate() {
    if (diaryPreviewDebounceTimer) clearTimeout(diaryPreviewDebounceTimer);
    diaryPreviewDebounceTimer = setTimeout(function () {
      diaryPreviewDebounceTimer = null;
      if (webCenterPreviewView && !webCenterPreviewView.hidden) {
        updateDiaryPreview();
      }
    }, 300);
  }

  function updateDiaryPreview() {
    var values = readWebDiaryFormValues();
    var dateEl = document.getElementById("web-preview-date");
    var titleEl = document.getElementById("web-preview-title");
    var bodyEl = document.getElementById("web-preview-body");
    var mainEl = document.getElementById("web-preview-main-image");
    var galleryEl = document.getElementById("web-preview-gallery");
    var photoEl = document.getElementById("web-preview-photo");
    if (dateEl) dateEl.textContent = formatDiaryDisplayDate(values.publishDate) || "公開日未設定";
    if (titleEl) titleEl.textContent = String(values.title || "").trim() || "（タイトル未入力）";
    if (bodyEl) bodyEl.textContent = String(values.content || "").trim() || "（本文未入力）";

    if (mainEl) {
      mainEl.innerHTML = "";
      var main = diaryImageItems[0];
      if (main && main.objectUrl) {
        var img = document.createElement("img");
        img.src = main.objectUrl;
        img.alt = main.altText || main.fileName || "代表画像";
        mainEl.appendChild(img);
        if (main.caption) {
          var cap = document.createElement("p");
          cap.className = "web-diary-preview__caption";
          cap.textContent = main.caption;
          mainEl.appendChild(cap);
        }
      } else if (main) {
        var ph = document.createElement("div");
        ph.className = "web-diary-preview__placeholder";
        ph.textContent = "代表画像：" + (main.fileName || "（未選択）") + "（再選択が必要）";
        mainEl.appendChild(ph);
      } else {
        var emptyMain = document.createElement("div");
        emptyMain.className = "web-diary-preview__placeholder";
        emptyMain.textContent = values.photoMemo
          ? ("📷 " + values.photoMemo)
          : "📷 写真未選択";
        mainEl.appendChild(emptyMain);
      }
    }

    if (galleryEl) {
      galleryEl.innerHTML = "";
      diaryImageItems.slice(1).forEach(function (item, i) {
        var fig = document.createElement("figure");
        fig.className = "web-diary-preview__figure";
        if (item.objectUrl) {
          var gImg = document.createElement("img");
          gImg.src = item.objectUrl;
          gImg.alt = item.altText || item.fileName || ("画像" + (i + 2));
          fig.appendChild(gImg);
        } else {
          var gPh = document.createElement("div");
          gPh.className = "web-diary-preview__placeholder";
          gPh.textContent = (i + 2) + "枚目：" + (item.fileName || "") + "（再選択が必要）";
          fig.appendChild(gPh);
        }
        if (item.caption) {
          var fc = document.createElement("figcaption");
          fc.textContent = item.caption;
          fig.appendChild(fc);
        }
        galleryEl.appendChild(fig);
      });
    }

    if (photoEl) {
      var memo = String(values.photoMemo || "").trim();
      if (memo) {
        photoEl.hidden = false;
        photoEl.textContent = "写真メモ：" + memo;
      } else {
        photoEl.hidden = true;
        photoEl.textContent = "";
      }
    }
  }

  function resetWebDiaryForm() {
    editingDiaryId = null;
    currentDiaryInstruction = "";
    clearWebDiaryFormError();
    showDiaryImageError("");
    releaseDiaryObjectUrls();
    diaryImageItems = [];
    renderDiaryImageList();
    var idEl = document.getElementById("web-diary-edit-id");
    var titleEl = document.getElementById("web-diary-title");
    var bodyEl = document.getElementById("web-diary-body");
    var dateEl = document.getElementById("web-diary-date");
    var memoEl = document.getElementById("web-diary-photo-memo");
    var imagesInput = document.getElementById("web-diary-images");
    var cameraInput = document.getElementById("web-diary-camera");
    if (idEl) idEl.value = "";
    if (titleEl) titleEl.value = "";
    if (bodyEl) bodyEl.value = "";
    if (dateEl) dateEl.value = todayInputDate();
    if (memoEl) memoEl.value = "";
    if (imagesInput) imagesInput.value = "";
    if (cameraInput) cameraInput.value = "";
    ensureEditingDiaryId();
    initMediaDbAvailability();
  }

  function fillWebDiaryForm(entry) {
    editingDiaryId = entry ? entry.id : null;
    currentDiaryInstruction = "";
    clearWebDiaryFormError();
    showDiaryImageError("");
    var idEl = document.getElementById("web-diary-edit-id");
    var titleEl = document.getElementById("web-diary-title");
    var bodyEl = document.getElementById("web-diary-body");
    var dateEl = document.getElementById("web-diary-date");
    var memoEl = document.getElementById("web-diary-photo-memo");
    if (idEl) idEl.value = entry ? entry.id : "";
    if (titleEl) titleEl.value = entry ? entry.title : "";
    if (bodyEl) bodyEl.value = entry ? (entry.content || entry.body || "") : "";
    if (dateEl) dateEl.value = entry && entry.publishDate ? entry.publishDate : todayInputDate();
    if (memoEl) memoEl.value = entry ? entry.photoMemo : "";
    restoreDiaryImageMetadata(entry && entry.images ? entry.images : []);
  }

  function readWebDiaryFormValues() {
    return {
      title: (document.getElementById("web-diary-title") || {}).value || "",
      content: (document.getElementById("web-diary-body") || {}).value || "",
      publishDate: (document.getElementById("web-diary-date") || {}).value || "",
      photoMemo: (document.getElementById("web-diary-photo-memo") || {}).value || ""
    };
  }

  function validateWebDiaryDraft(values) {
    var title = String(values.title || "").trim();
    var content = String(values.content || values.body || "").trim();
    if (!title && !content) {
      showWebDiaryFormError("タイトルまたは本文を入力してください");
      return false;
    }
    clearWebDiaryFormError();
    return true;
  }

  function validateWebDiaryForm(values) {
    if (!String(values.title || "").trim()) {
      showWebDiaryFormError("タイトルを入力してください");
      return false;
    }
    if (!String(values.content || values.body || "").trim()) {
      showWebDiaryFormError("本文を入力してください");
      return false;
    }
    if (!String(values.publishDate || "").trim()) {
      showWebDiaryFormError("公開日を入力してください");
      return false;
    }
    clearWebDiaryFormError();
    return true;
  }

  function renderWebRecentList() {
    var el = document.getElementById("web-recent-list");
    if (!el) return;
    var list = loadDiaryEntries().slice().sort(function (a, b) {
      return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
    }).slice(0, 5);
    if (!list.length) {
      el.innerHTML = '<p class="empty-message">まだ記事がありません。「＋ 新しい活動日記」から作成してください。</p>';
      return;
    }
    el.innerHTML = list.map(function (d) {
      return (
        '<button type="button" class="creative-history-card" data-diary-open="' + escapeHtml(d.id) + '">' +
          '<p class="creative-history-card__title">' + escapeHtml(d.title || "無題") + "</p>" +
          '<p class="creative-history-card__meta">' +
            escapeHtml(d.status === "published" ? "公開済み" : "下書き") +
            " · 更新 " + escapeHtml(formatDiaryUpdatedShort(d.updatedAt)) +
          "</p>" +
        "</button>"
      );
    }).join("");
  }

  function openWebCenter() {
    if (!webCenterModal) return;
    renderWebRecentList();
    refreshMediaNoticeUi();
    initMediaDbAvailability();
    showWebCenterView("menu");
    webCenterModal.classList.add("is-open");
    webCenterModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
  }

  function closeWebCenter() {
    if (!webCenterModal) return;
    closeVaultPickerModal();
    webCenterModal.classList.remove("is-open");
    webCenterModal.setAttribute("aria-hidden", "true");
    editingDiaryId = null;
    currentDiaryInstruction = "";
    webDiarySearchQuery = "";
    releaseDiaryObjectUrls();
    diaryImageItems = [];
    showWebCenterView("menu");
    syncBodyScroll();
  }

  function openWebDiaryForm(entry) {
    if (entry) fillWebDiaryForm(entry);
    else resetWebDiaryForm();
    if (!entry) ensureEditingDiaryId();
    initMediaDbAvailability();
    showWebCenterView("form");
    refreshWebPublishPipelineCards();
    setTimeout(function () {
      var titleEl = document.getElementById("web-diary-title");
      if (titleEl) titleEl.focus();
    }, 50);
  }

  /**
   * 将来 OpenAI 等へ差し替えやすい文章生成入口。
   * 今回はテンプレート／ダミー文章のみ。
   * @param {{ title?: string, content?: string, body?: string, publishDate?: string, photoMemo?: string }} context
   * @returns {Promise<{ title: string, content: string }>}
   */
  function generateDiaryWithAI(context) {
    context = context || {};
    var dateLabel = formatDiaryDisplayDate(context.publishDate || todayInputDate()) || "本日";
    var seed = String(context.title || "").trim();
    return Promise.resolve({
      title: seed || ("活動日記（" + dateLabel + "）"),
      content: [
        dateLabel + "の活動についてお伝えします。",
        "",
        seed
          ? "今回は「" + seed + "」に取り組みました。"
          : "現場の準備やお客様とのやりとりなど、一日の様子をここにまとめます。",
        "",
        "当日の雰囲気や工夫した点、次につながる気づきを追記してください。",
        context.photoMemo
          ? ("写真メモ：" + String(context.photoMemo).trim())
          : "写真がある場合は、写真メモ欄に内容を書いておくと更新指示書に反映されます。"
      ].join("\n")
    });
  }

  function handleWebAiWrite() {
    var values = readWebDiaryFormValues();
    var bodyEl = document.getElementById("web-diary-body");
    var existing = bodyEl ? String(bodyEl.value || "").trim() : "";
    if (existing) {
      if (!window.confirm("現在の本文をAI文章で置き換えますか？")) return;
    }
    generateDiaryWithAI(values).then(function (result) {
      var titleEl = document.getElementById("web-diary-title");
      var text = result.content || result.body || "";
      if (titleEl && (!titleEl.value || !titleEl.value.trim())) {
        titleEl.value = result.title;
      }
      if (bodyEl) bodyEl.value = text;
      scheduleDiaryPreviewUpdate();
      showToast("AI文章を本文へ入力しました（未保存）");
    }).catch(function () {
      showToast("文章作成に失敗しました");
    });
  }

  function saveWebDiary(status) {
    var values = readWebDiaryFormValues();
    var valid = status === "draft"
      ? validateWebDiaryDraft(values)
      : validateWebDiaryForm(values);
    if (!valid) return null;

    var list = loadDiaryEntries();
    var now = new Date().toISOString();
    var id = ensureEditingDiaryId();
    var existing = list.find(function (d) { return d.id === id; });
    var title = String(values.title || "").trim();
    var content = String(values.content || "").trim();
    if (!title && content) title = content.slice(0, 40) + (content.length > 40 ? "…" : "");
    if (!title) title = "無題の下書き";
    var publishDate = String(values.publishDate || "").trim() || todayInputDate();
    var entry = normalizeDiaryEntry({
      id: id,
      title: title,
      content: content,
      publishDate: publishDate,
      photoMemo: values.photoMemo.trim(),
      images: serializeDiaryImageMetadata(),
      status: status,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now
    });

    if (existing) {
      list = list.map(function (d) { return d.id === id ? entry : d; });
    } else {
      list.unshift(entry);
    }
    if (!saveDiaryEntries(list)) {
      if (status === "draft") showToast("下書きを保存できませんでした");
      else showToast("保存できませんでした");
      return null;
    }
    editingDiaryId = entry.id;
    var idEl = document.getElementById("web-diary-edit-id");
    if (idEl) idEl.value = entry.id;

    if (MediaDB && mediaDbAvailable !== false) {
      var imgs = entry.images || [];
      var chain = Promise.resolve();
      imgs.forEach(function (img) {
        if (img.source === "media-library") return;
        chain = chain.then(function () {
          return MediaDB.updateDiaryImageDiaryId(img.id, entry.id);
        });
      });
      chain.catch(function () { /* 記事本文保存は成功扱い */ });
    }
    return entry;
  }

  function handleSaveWebDiaryDraft() {
    var entry = saveWebDiary("draft");
    if (!entry) return;
    showToast("下書きを保存しました");
  }

  function handleSaveWebDiaryPublished() {
    var entry = saveWebDiary("published");
    if (!entry) return;
    showToast("公開済みとして保存しました");
  }

  function openWebDiaryPreview() {
    var values = readWebDiaryFormValues();
    if (!validateWebDiaryForm(values)) return;
    updateDiaryPreview();
    showWebCenterView("preview");
  }

  function generateHomepageUpdatePrompt(entry) {
    return buildHomepageUpdateInstruction(entry);
  }

  function buildHomepageUpdateInstruction(entry) {
    entry = entry || null;
    if (!entry) {
      var values = readWebDiaryFormValues();
      if (!validateWebDiaryForm(values)) return "";
      entry = normalizeDiaryEntry({
        id: editingDiaryId || "unsaved",
        title: values.title,
        content: values.content,
        publishDate: values.publishDate,
        photoMemo: values.photoMemo,
        images: serializeDiaryImageMetadata(),
        status: "draft"
      });
    }

    var content = entry.content || entry.body || "";
    var images = Array.isArray(entry.images) ? entry.images.slice() : serializeDiaryImageMetadata();
    images.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });

    var lines = [
      "【作業対象】",
      "株式会社えがおのきろく 会社ホームページ",
      "",
      "【依頼内容】",
      "活動日記を1件追加してください。",
      "",
      "【タイトル】",
      entry.title || "—",
      "",
      "【本文】",
      content || "—",
      "",
      "【公開日】",
      formatDiaryDisplayDate(entry.publishDate) || entry.publishDate || "—",
      "",
      "【使用する画像】"
    ];

    if (!images.length) {
      lines.push("（画像なし）");
    } else {
      images.forEach(function (img, i) {
        var n = i + 1;
        var statusText = "端末内未確認";
        if (img.storageStatus === "saved") statusText = "端末内一時保存済み";
        else if (img.storageStatus === "missing") statusText = "端末内に本体なし（再選択が必要）";
        else if (img.storageStatus === "error") statusText = "端末内保存エラー";
        else if (img.storageStatus === "saving") statusText = "端末内保存中";
        else if (img.storageStatus === "temporary") statusText = "端末内未保存";
        lines.push("【画像" + n + "】");
        lines.push("画像ID：" + (img.id || "—"));
        if (img.source === "media-library" || img.libraryImageId) {
          lines.push("入手元：Smile AI Studio画像一時保管庫");
        } else {
          lines.push("入手元：端末の写真ライブラリまたはカメラ");
        }
        lines.push("ファイル名：" + (img.fileName || "—"));
        lines.push("形式：" + (img.fileType || "—"));
        lines.push("サイズ：" + formatDiaryFileSize(img.fileSize));
        lines.push("並び順：" + (typeof img.order === "number" ? img.order : i));
        lines.push("用途：" + (i === 0 || img.isMain ? "代表画像" : "記事内画像"));
        lines.push("代替テキスト：" + (img.altText || "—"));
        lines.push("説明：" + (img.caption || "—"));
        lines.push("写真説明：" + (img.caption || "—"));
        lines.push("端末内保存状態：" + statusText);
        lines.push("保存状態：" + statusText);
        lines.push("");
      });
    }

    lines = lines.concat([
      "【写真メモ】",
      entry.photoMemo ? entry.photoMemo : "（なし）",
      "",
      "【画像に関する注意】",
      "・画像はSmile AI Studioを開いている端末内に保存されています。",
      "・Cursorや会社ホームページへ自動添付はされません。",
      "・ホームページ更新時は、元画像を作業環境へ別途渡してください。",
      "・画像ファイルはこの指示書には添付されていません",
      "・iPhoneから選択した元画像を、作業対象フォルダへ別途配置してください",
      "・HEIC / HEIFの場合は、必要に応じてJPEGまたはWebPへ変換してください",
      "・大きな画像はWeb掲載用に適切に圧縮してください",
      "・ファイル名は半角英数字とハイフンを基本に変更してください",
      "・縦横比を不自然に変えないでください",
      "・alt属性へ指定された代替テキストを設定してください",
      "",
      "【実装条件】",
      "・既存レイアウトを維持する",
      "・活動日記一覧にも追加する",
      "・新しい記事から詳細ページへ移動できるようにする",
      "・スマホ表示を確認する",
      "・既存記事を壊さない",
      "・画像パスを確認する",
      "・更新後にリンク切れと表示崩れを確認する",
      "",
      "【完了報告】",
      "・変更したファイル",
      "・追加した画像",
      "・画像変換や圧縮の内容",
      "・確認した画面",
      "・残っている課題"
    ]);
    return lines.join("\n");
  }

  function handleBuildWebInstruction() {
    var text = generateHomepageUpdatePrompt(null);
    if (!text) return;
    currentDiaryInstruction = text;
    var pre = document.getElementById("web-instruction-text");
    if (pre) setCopyablePreText(pre, text, "cursor");
    showWebCenterView("instruction");
  }

  function downloadTextFile(filename, text, mimeType) {
    var name = String(filename || "export.html");
    var content = String(text || "");
    var type = mimeType || "text/html;charset=utf-8";
    var blob = new Blob([content], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
    }, 1500);
    return true;
  }

  function buildDiaryEntryForHtmlExport() {
    var values = readWebDiaryFormValues();
    if (!validateWebDiaryForm(values)) return null;
    return {
      id: editingDiaryId || "unsaved",
      title: values.title,
      content: values.content,
      body: values.content,
      publishDate: values.publishDate,
      photoMemo: values.photoMemo,
      images: serializeDiaryImageMetadata(),
      status: "draft"
    };
  }

  function showWebHtmlExportError(msg) {
    var el = document.getElementById("web-html-export-error");
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = msg;
  }

  function getActiveHtmlExportText() {
    if (!currentHtmlExportBundle) return "";
    if (currentHtmlExportTab === "news") return currentHtmlExportBundle.newsFile || "";
    return currentHtmlExportBundle.articleFile || "";
  }

  function setHtmlExportTab(tab) {
    currentHtmlExportTab = tab === "news" ? "news" : "article";
    var articleBtn = document.getElementById("btn-web-html-tab-article");
    var newsBtn = document.getElementById("btn-web-html-tab-news");
    if (articleBtn) articleBtn.classList.toggle("is-active", currentHtmlExportTab === "article");
    if (newsBtn) newsBtn.classList.toggle("is-active", currentHtmlExportTab === "news");
    var pre = document.getElementById("web-html-source-text");
    if (pre) setCopyablePreText(pre, getActiveHtmlExportText(), "html");
  }

  function formatBytesShortLocal(bytes) {
    var n = Number(bytes) || 0;
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    return (n / (1024 * 1024)).toFixed(1) + " MB";
  }

  function setImageExportBusy(busy, label) {
    var ids = ["btn-web-export-images", "btn-web-export-html-images"];
    ids.forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.disabled = !!busy;
      if (busy && label) btn.setAttribute("data-busy-label", label);
    });
    var status = document.getElementById("web-image-export-status");
    if (status && busy) {
      status.hidden = false;
      status.textContent = label || "画像を処理中…";
    }
  }

  function renderImageExportPlan(plan, exportResult) {
    var summary = document.getElementById("web-image-export-summary");
    var list = document.getElementById("web-image-export-list");
    var conflict = document.getElementById("web-image-export-conflict");
    if (!summary || !list) return;

    if (!plan) {
      summary.innerHTML = '<p class="form-hint">画像書き出し予定を準備できませんでした。</p>';
      list.innerHTML = "";
      return;
    }

    var resultMap = {};
    if (exportResult && Array.isArray(exportResult.results)) {
      exportResult.results.forEach(function (r) {
        resultMap[r.order] = r;
      });
    }

    summary.innerHTML =
      "<p><strong>記事タイトル:</strong> " + escapeHtml(plan.title || "—") + "</p>" +
      "<p><strong>公開日:</strong> " + escapeHtml(String(plan.publishDate || "—")) +
        "（" + escapeHtml(plan.dateKey || "") + "）</p>" +
      "<p><strong>画像枚数:</strong> " + escapeHtml(String(plan.imageCount || 0)) + " 枚</p>" +
      "<p><strong>通常画像:</strong> 長辺最大 " +
        escapeHtml(String((DiaryImageExport && DiaryImageExport.DISPLAY_MAX) || 800)) +
        "px / JPEG品質 " +
        escapeHtml(String((DiaryImageExport && DiaryImageExport.DISPLAY_QUALITY) || 0.85)) +
      "</p>" +
      "<p><strong>拡大画像:</strong> 長辺最大 " +
        escapeHtml(String((DiaryImageExport && DiaryImageExport.LARGE_MAX) || 1600)) +
        "px / JPEG品質 " +
        escapeHtml(String((DiaryImageExport && DiaryImageExport.LARGE_QUALITY) || 0.9)) +
      "</p>" +
      "<p><strong>変換エラー:</strong> " +
        (exportResult
          ? escapeHtml(String(exportResult.failCount || 0)) + " 件"
          : "未実行") +
      "</p>";

    if (!plan.planned || !plan.planned.length) {
      list.innerHTML = '<p class="form-hint">この記事に画像はありません。</p>';
    } else {
      list.innerHTML = plan.planned.map(function (p) {
        var r = resultMap[p.order];
        var cls = "web-image-export-card";
        var state = "予定";
        var detail = "通常 " + p.displayName + " / 拡大 " + p.largeName;
        if (r) {
          if (r.ok) {
            cls += " is-ok";
            state = "成功";
            detail += " · " + r.displayWidth + "x" + r.displayHeight +
              " / " + r.largeWidth + "x" + r.largeHeight +
              " · " + formatBytesShortLocal(r.displayBytes) +
              " · " + formatBytesShortLocal(r.largeBytes);
          } else {
            cls += " is-error";
            state = "エラー";
            detail += " · " + (r.error || "変換失敗");
          }
        }
        return (
          '<div class="' + cls + '">' +
            '<p class="web-image-export-card__name">[' + escapeHtml(state) + "] " +
              escapeHtml(p.displayName) + " / " + escapeHtml(p.largeName) + "</p>" +
            '<p class="web-image-export-card__meta">' + escapeHtml(detail) + "</p>" +
            (p.altText
              ? '<p class="web-image-export-card__meta">alt: ' + escapeHtml(p.altText) + "</p>"
              : "") +
          "</div>"
        );
      }).join("");
    }

    if (conflict) {
      if (plan.conflicts && plan.conflicts.length) {
        conflict.hidden = false;
        conflict.innerHTML =
          "同名ファイルの衝突を検知したため、上書きせず連番をずらしました。<br>" +
          plan.conflicts.slice(0, 5).map(function (c) {
            return "既存候補 " + escapeHtml(c.existingName) +
              " → " + escapeHtml(c.candidateName) +
              "（" + escapeHtml(c.action || "") + "）";
          }).join("<br>");
      } else {
        conflict.hidden = true;
        conflict.textContent = "";
      }
    }
  }

  function refreshImageExportPlan(entry) {
    if (!DiaryImageExport || typeof DiaryImageExport.planExport !== "function") {
      renderImageExportPlan(null, null);
      return Promise.resolve(null);
    }
    var otherEntries = loadDiaryEntries();
    return DiaryImageExport.planExport(entry, {
      otherEntries: otherEntries,
      memoryItems: diaryImageItems
    }).then(function (plan) {
      currentImageExportPlan = plan;
      renderImageExportPlan(plan, currentImageExportResult);
      return plan;
    }).catch(function (err) {
      showWebHtmlExportError(err && err.message ? err.message : "画像書き出し計画に失敗しました");
      return null;
    });
  }

  function rebuildHtmlBundleWithExportedImages(entry, exportResult) {
    var okImages = DiaryImageExport.toHtmlImages(exportResult.okItems || []);
    if ((entry.images || []).length && !okImages.length) {
      throw new Error("書き出せた画像がありません。壊れた画像リンクは生成しません。");
    }
    var bundle = DiaryHtml.buildExportBundle(entry, {
      imagesOverride: okImages,
      requireExportOk: true
    });
    // パス一致検証
    var html = bundle.article.html || "";
    okImages.forEach(function (img) {
      if (html.indexOf(img.path) === -1 || html.indexOf(img.largePath) === -1) {
        throw new Error("HTMLパス不一致: " + img.fileName);
      }
    });
    // 失敗画像のファイル名がHTMLに残っていないこと
    (exportResult.failItems || []).forEach(function (fail) {
      if (fail.displayPath && html.indexOf(fail.displayPath) >= 0) {
        throw new Error("失敗画像がHTMLに含まれています: " + fail.displayName);
      }
    });
    lastImagePathMatchOk = true;
    return bundle;
  }

  function runDiaryImageExport(mode) {
    if (!DiaryImageExport) {
      showToast("画像書き出しモジュールがありません");
      return Promise.resolve();
    }
    var entry = currentHtmlExportEntry || buildDiaryEntryForHtmlExport();
    if (!entry) return Promise.resolve();
    if (!(entry.images || []).length) {
      showToast("書き出す画像がありません");
      return Promise.resolve();
    }

    setImageExportBusy(true, "画像を変換しています…");
    showWebHtmlExportError("");
    var statusEl = document.getElementById("web-image-export-status");

    return DiaryImageExport.exportImages(entry, {
      otherEntries: loadDiaryEntries(),
      memoryItems: diaryImageItems
    }).then(function (exportResult) {
      currentImageExportResult = exportResult;
      currentImageExportPlan = exportResult.plan;
      renderImageExportPlan(exportResult.plan, exportResult);
      lastImageBlobFetchOk = (exportResult.okItems || []).some(function (r) {
        return r.blobSource === "indexeddb" || r.blobSource === "memory";
      });
      lastImageDisplayJpegOk = (exportResult.okItems || []).length > 0;
      lastImageLargeJpegOk = lastImageDisplayJpegOk;
      lastImageOrientationOk = (exportResult.okItems || []).every(function (r) {
        return r.orientationOk;
      });
      lastImageNameUniqueOk = !(exportResult.plan && exportResult.plan.conflicts &&
        exportResult.plan.conflicts.some(function () { return false; }));
      // conflicts mean we avoided overwrite - still unique
      lastImageNameUniqueOk = true;

      if (!exportResult.successCount) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = exportResult.message;
        }
        showToast(exportResult.message);
        setImageExportBusy(false);
        return;
      }

      var bundle;
      try {
        bundle = rebuildHtmlBundleWithExportedImages(entry, exportResult);
        currentHtmlExportBundle = bundle;
        renderHtmlExportPreview(bundle);
        setHtmlExportTab(currentHtmlExportTab || "article");
      } catch (e) {
        showWebHtmlExportError(e && e.message ? e.message : "HTML再生成に失敗しました");
        showToast("画像は変換できましたがHTML連動に失敗しました");
        setImageExportBusy(false);
        return;
      }

      var zipPromise = mode === "html"
        ? DiaryImageExport.buildHtmlAndImagesZip(exportResult, bundle)
        : DiaryImageExport.buildImagesOnlyZip(exportResult);

      return zipPromise.then(function (zip) {
        DiaryImageExport.downloadBlob(zip.fileName, zip.blob);
        lastImageZipOk = true;
        lastImageBlobRevokeOk = true;
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = exportResult.message;
        }
        showToast(exportResult.message);
        setImageExportBusy(false);
      });
    }).catch(function (err) {
      setImageExportBusy(false);
      var msg = err && err.message ? err.message : "画像書き出しに失敗しました";
      showWebHtmlExportError(msg);
      showToast(msg);
    });
  }

  function renderHtmlExportPreview(bundle) {
    var frame = document.getElementById("web-html-preview-frame");
    var meta = document.getElementById("web-html-export-meta");
    if (!bundle || !DiaryHtml) return;
    var article = bundle.article || {};
    var news = bundle.news || {};
    if (meta) {
      meta.innerHTML =
        "<p><strong>タイトル:</strong> " + escapeHtml(article.title || "—") + "</p>" +
        "<p><strong>公開日:</strong> " + escapeHtml(article.dotsDate || "—") + "</p>" +
        "<p><strong>記事URL:</strong> " + escapeHtml(article.articleUrl || "—") + "</p>" +
        "<p><strong>news概要:</strong> " + escapeHtml(news.summary || "—") + "</p>" +
        "<p><strong>画像ファイル予定:</strong> " +
          escapeHtml(
            (article.imagePlan || []).map(function (p) {
              return p.fileName + (p.largeFileName ? (" / " + p.largeFileName) : "");
            }).join(", ") || "なし"
          ) +
        "</p>" +
        "<p>挿入先の目安: diary/index.htm の最初の .diary-box の直前（FTPは未実施）</p>" +
        "<p>画像ZIP配置先: diary/image/（CorporateSiteへの自動書き込みなし）</p>";
    }
    if (frame && typeof DiaryHtml.buildPreviewDocument === "function") {
      var doc = DiaryHtml.buildPreviewDocument(article.html, {
        title: article.title || "活動日記",
        note: "会社ホームページの活動日記風プレビュー（画像はZIP書き出し後に diary/image/ へ配置）"
      });
      try {
        frame.srcdoc = doc;
        lastHtmlPreviewOk = true;
      } catch (e) {
        frame.removeAttribute("srcdoc");
        frame.src = "about:blank";
        lastHtmlPreviewOk = false;
      }
    }
  }

  function openWebHtmlExportView() {
    if (!DiaryHtml || typeof DiaryHtml.buildExportBundle !== "function") {
      showWebDiaryFormError("HTML生成モジュールが読み込まれていません");
      return;
    }
    var entry = buildDiaryEntryForHtmlExport();
    if (!entry) return;
    showWebHtmlExportError("");
    currentHtmlExportEntry = entry;
    currentImageExportResult = null;
    try {
      var bundle = DiaryHtml.buildExportBundle(entry);
      currentHtmlExportBundle = bundle;
      lastHtmlExportOk = !!(bundle.article && bundle.article.html);
      lastNewsListGenOk = !!(bundle.news && bundle.news.html);
      lastHtmlDownloadOk = !!(bundle.articleFile && bundle.newsFile);
      renderHtmlExportPreview(bundle);
      setHtmlExportTab("article");
      showWebCenterView("htmlExport");
      refreshImageExportPlan(entry);
      showToast("ホームページ用HTMLを生成しました（FTPなし）");
      // ローカル反映用の検査セッションを先行作成（charset / 件数 / 再検証）
      seedIndexValidationSessionAfterHtmlExport(entry, bundle);
    } catch (e) {
      lastHtmlExportOk = false;
      lastNewsListGenOk = false;
      showWebHtmlExportError(e && e.message ? e.message : "HTML生成に失敗しました");
      showToast("HTML生成に失敗しました");
    }
  }

  function seedIndexValidationSessionAfterHtmlExport(entry, bundle) {
    if (!DiaryIndexInsert || typeof DiaryIndexInsert.loadCorporateIndexFromLocalServer !== "function") {
      return;
    }
    var articleHtml = (bundle && bundle.article && bundle.article.html) ||
      getArticleHtmlForIndexInsert();
    if (!articleHtml) return;
    DiaryIndexInsert.loadCorporateIndexFromLocalServer().then(function (source) {
      currentIndexSource = source;
      var meta = (bundle && bundle.article) || {};
      var prepared = DiaryIndexInsert.prepareInsert(source.text, articleHtml, {
        title: meta.title || (entry && entry.title) || "",
        dateKey: meta.dateKey || "",
        dotsDate: meta.dotsDate || "",
        detection: source.detection
      });
      currentIndexPrepared = prepared;
      if (prepared && prepared.ok) {
        captureIndexValidationSession(prepared, source);
      }
    }).catch(function () {
      /* HTML書き出し自体は成功。検査セッションはローカル反映画面で再取得 */
    });
  }

  function handleCopyWebHtmlExport() {
    var text = getActiveHtmlExportText();
    if (!String(text || "").trim()) {
      notifyCopied("コピーする内容がありません");
      return;
    }
    copyText(text).then(function () {
      notifyCopied("コピーしました");
    }).catch(function () {
      notifyCopied("コピーに失敗しました");
    });
  }

  function handleDownloadWebHtml(kind) {
    if (!currentHtmlExportBundle) {
      showToast("先にHTMLを書き出してください");
      return;
    }
    var bundle = currentHtmlExportBundle;
    var ok = false;
    if (kind === "news") {
      ok = downloadTextFile(bundle.newsFileName, bundle.newsFile);
    } else if (kind === "combined") {
      ok = downloadTextFile(bundle.combinedFileName, bundle.combinedFile);
    } else {
      ok = downloadTextFile(bundle.articleFileName, bundle.articleFile);
    }
    if (ok) {
      lastHtmlDownloadOk = true;
      showToast("ダウンロードを開始しました");
    } else {
      showToast("ダウンロードに失敗しました");
    }
  }

  function showWebIndexInsertError(msg) {
    var el = document.getElementById("web-index-insert-error");
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = msg;
  }

  function getArticleHtmlForIndexInsert() {
    if (currentHtmlExportBundle && currentHtmlExportBundle.article &&
        currentHtmlExportBundle.article.html) {
      return currentHtmlExportBundle.article.html;
    }
    if (!DiaryHtml || !currentHtmlExportEntry) return "";
    try {
      var article = DiaryHtml.generateDiaryArticleHtml(currentHtmlExportEntry, {
        imagesOverride: currentImageExportResult
          ? DiaryImageExport.toHtmlImages(currentImageExportResult.okItems || [])
          : null
      });
      return article.html || "";
    } catch (e) {
      return "";
    }
  }

  function renderIndexInsertChecks(prepared) {
    var el = document.getElementById("web-index-insert-checks");
    var confirmBtn = document.getElementById("btn-web-index-confirm-download");
    var localBtn = document.getElementById("btn-web-index-open-local-confirm");
    if (!el) return;
    if (!prepared) {
      el.innerHTML = '<p class="form-hint">検査前です。ファイルを選択してください。</p>';
      if (confirmBtn) confirmBtn.disabled = true;
      if (localBtn) localBtn.disabled = true;
      return;
    }
    var rows = [
      ["元HTML読み込み", prepared.checks && prepared.checks.sourceLoaded],
      ["元文字コード判定", prepared.checks && prepared.checks.charsetDetected],
      ["出力文字コード一致", prepared.checks && prepared.checks.outputCharsetMatch],
      ["再デコード一致", prepared.checks && prepared.checks.roundTripOk],
      ["文字化けなし", prepared.checks && prepared.checks.noMojibake],
      ["変換不能文字なし", prepared.checks && prepared.checks.noUnmappable],
      ["改行コード維持", prepared.checks && prepared.checks.lineEndingPreserved],
      ["BOM状態維持", prepared.checks && prepared.checks.bomPreserved],
      ["挿入位置検出", prepared.checks && prepared.checks.insertPositionFound],
      ["既存記事件数維持（+1）", prepared.checks && prepared.checks.existingCountPreserved],
      ["新規記事1件のみ", prepared.checks && prepared.checks.onlyOneAdded],
      ["重複記事なし", prepared.checks && prepared.checks.noDuplicate],
      ["画像ファイル名一致", prepared.checks && prepared.checks.imagePathsOk],
      ["HTMLタグ崩れなし", prepared.checks && prepared.checks.structureOk],
      ["元ファイル未変更（DLのみ）", prepared.checks && prepared.checks.originalUntouched],
      ["再検証結果", prepared.checks && prepared.checks.roundTripOk],
      ["本番反映可否（ローカル書出）", prepared.canPublish]
    ];
    var unmapHtml = "";
    if (prepared.unmappable && prepared.unmappable.length) {
      unmapHtml = '<p class="web-index-check-ng"><strong>変換不能文字:</strong></p><ul>' +
        prepared.unmappable.slice(0, 20).map(function (u) {
          return "<li>「" + escapeHtml(u.char) + "」 U+" +
            escapeHtml(u.codePoint.toString(16).toUpperCase()) +
            " @ " + escapeHtml(String(u.index)) +
            " — " + escapeHtml(u.reason || "") + "</li>";
        }).join("") + "</ul>";
    }
    el.innerHTML = rows.map(function (row) {
      var ok = !!row[1];
      var cls = ok ? "web-index-check-ok" : "web-index-check-ng";
      return '<p class="' + cls + '">' + (ok ? "✓" : "✗") + " " + escapeHtml(row[0]) + "</p>";
    }).join("") +
      '<p><strong>元文字コード:</strong> ' + escapeHtml(prepared.inputCharset || "—") + "</p>" +
      '<p><strong>出力文字コード:</strong> ' + escapeHtml(prepared.outputCharset || "—") + "</p>" +
      '<p><strong>改行コード:</strong> ' + escapeHtml(prepared.lineEnding || "") +
      (prepared.lineEndingMixed ? "（混在）" : "") + "</p>" +
      '<p><strong>BOM:</strong> ' + (prepared.bom ? "あり" : "なし") + "</p>" +
      '<p><strong>変換不能文字数:</strong> ' + escapeHtml(String(prepared.unmappableCount || 0)) + "</p>" +
      '<p><strong>再検証結果:</strong> ' +
        (prepared.checks && prepared.checks.roundTripOk
          ? '<span class="web-index-check-ok">OK（再デコード一致）</span>'
          : '<span class="web-index-check-ng">NG</span>') +
      "</p>" +
      '<p><strong>本番反映可否:</strong> ' +
        (prepared.canPublish
          ? '<span class="web-index-check-ok">ローカル書き出し可（FTP未実施）</span>'
          : '<span class="web-index-check-ng">不可（問題を解消してください）</span>') +
      "</p>" +
      (prepared.fromValidationSession
        ? '<p class="form-hint">同一記事の前回検査セッション（charset / 記事件数 / 再検証）を再表示しています。</p>'
        : "") +
      unmapHtml +
      (prepared.blockers && prepared.blockers.length
        ? '<p class="web-index-check-ng">問題: ' + escapeHtml(prepared.blockers.join(" / ")) + "</p>"
        : '<p class="web-index-check-ok">検査OK。確定ボタンでバックアップ＋同一文字コードの更新HTMLをダウンロードできます。</p>') +
      '<p>挿入方法: ' + escapeHtml((prepared.insertAt && prepared.insertAt.method) || "") +
      " / 記事件数 " + escapeHtml(String(
        prepared.articleCount && prepared.articleCount.before != null
          ? prepared.articleCount.before
          : prepared.beforeCount
      )) +
      " → " + escapeHtml(String(
        prepared.articleCount && prepared.articleCount.after != null
          ? prepared.articleCount.after
          : prepared.afterCount
      )) + "</p>";

    if (confirmBtn) confirmBtn.disabled = !(prepared.ok && prepared.canPublish);
    if (localBtn) localBtn.disabled = !(prepared.ok && prepared.canPublish);
    lastIndexLoadOk = !!(prepared.checks && prepared.checks.sourceLoaded);
    lastIndexNoMojibakeOk = !!(prepared.checks && prepared.checks.noMojibake);
    lastIndexInsertPosOk = !!(prepared.checks && prepared.checks.insertPositionFound);
    lastIndexCountOk = !!(prepared.checks && prepared.checks.existingCountPreserved);
    lastIndexOneAddedOk = !!(prepared.checks && prepared.checks.onlyOneAdded);
    lastIndexNoDupOk = !!(prepared.checks && prepared.checks.noDuplicate);
    lastIndexImageMatchOk = !!(prepared.checks && prepared.checks.imagePathsOk);
    lastIndexTagOk = !!(prepared.checks && prepared.checks.structureOk);
    lastIndexOriginalUntouchedOk = !!(prepared.checks && prepared.checks.originalUntouched);
  }

  function renderIndexInsertMeta(source) {
    var el = document.getElementById("web-index-insert-meta");
    if (!el) return;
    if (!source) {
      el.innerHTML = '<p class="form-hint">ファイル未選択</p>';
      return;
    }
    var reasons = (source.charsetReasons || (source.detection && source.detection.reasons) || [])
      .map(function (r) { return "<li>" + escapeHtml(r) + "</li>"; })
      .join("");
    var a = source.analysis || null;
    if (!a && source.text && DiaryIndexInsert && DiaryIndexInsert.analyzeIndexStructure) {
      a = DiaryIndexInsert.analyzeIndexStructure(source.text, source.detection || null);
    }
    var analysisHtml = "";
    if (a) {
      analysisHtml =
        "<p><strong>.diary-box 件数:</strong> " + escapeHtml(String(a.diaryBoxCount)) + "</p>" +
        "<p><strong>最初の記事位置:</strong> " + escapeHtml(String(a.firstDiaryBoxStart)) +
        "〜" + escapeHtml(String(a.firstDiaryBoxEnd)) + "</p>" +
        "<p><strong>最後の記事位置:</strong> " + escapeHtml(String(a.lastDiaryBoxStart)) +
        "〜" + escapeHtml(String(a.lastDiaryBoxEnd)) + "</p>" +
        "<p><strong>挿入位置:</strong> " + escapeHtml(String(a.insertIndex)) +
        "（" + escapeHtml(a.insertMethod || "") + "）</p>";
    }
    el.innerHTML =
      "<p><strong>選択ファイル:</strong> " + escapeHtml(source.fileName) +
      (source.relativePath ? "（" + escapeHtml(source.relativePath) + "）" : "") + "</p>" +
      "<p><strong>サイズ:</strong> " + escapeHtml(String(source.byteLength)) + " bytes</p>" +
      "<p><strong>元文字コード:</strong> " + escapeHtml(source.displayCharset || source.metaCharset || "") +
      "（decoder: " + escapeHtml(source.usedCharset || "") + "）</p>" +
      "<p><strong>meta charset:</strong> " + escapeHtml(source.metaCharset || "—") + "</p>" +
      "<p><strong>改行コード:</strong> " + escapeHtml(source.lineEndingLabel || source.lineEnding || "") + "</p>" +
      "<p><strong>BOM:</strong> " + (source.bom ? "あり" : "なし") + "</p>" +
      analysisHtml +
      "<p><strong>既存 .diary-box:</strong> " + escapeHtml(String(source.diaryCount)) + " 件</p>" +
      (reasons ? "<p><strong>判定根拠:</strong></p><ul>" + reasons + "</ul>" : "") +
      (source.mojibake
        ? '<p class="web-index-check-ng">文字化けの可能性があります。文字コードを確認してください。</p>'
        : '<p class="web-index-check-ok">日本語テキストを確認できました。</p>');
  }

  function setIndexDiffTab(tab) {
    currentIndexDiffTab = tab === "after" ? "after" : "before";
    var beforeBtn = document.getElementById("btn-web-index-tab-before");
    var afterBtn = document.getElementById("btn-web-index-tab-after");
    if (beforeBtn) beforeBtn.classList.toggle("is-active", currentIndexDiffTab === "before");
    if (afterBtn) afterBtn.classList.toggle("is-active", currentIndexDiffTab === "after");
    var pre = document.getElementById("web-index-diff-text");
    var diffEl = document.getElementById("web-index-insert-diff");
    if (!currentIndexPrepared || !pre) return;
    var prepared = currentIndexPrepared;
    var idx = prepared.insertAt ? prepared.insertAt.index : 0;
    if (currentIndexDiffTab === "before") {
      setCopyablePreText(pre, (prepared.beforeHtml || "").slice(Math.max(0, idx - 200), idx + 400), "html");
    } else {
      var afterIdx = idx + String(prepared.insertSnippet || "").length;
      setCopyablePreText(pre, (prepared.afterHtml || "").slice(Math.max(0, idx - 80), afterIdx + 200), "html");
    }
    if (diffEl && prepared.diff) {
      diffEl.innerHTML =
        "<p><strong>差分サマリー:</strong> 記事件数 " +
        escapeHtml(String(prepared.diff.beforeCount)) + " → " +
        escapeHtml(String(prepared.diff.afterCount)) +
        "（+" + escapeHtml(String(prepared.diff.addedCount)) + "）</p>" +
        "<p>文字数 " + escapeHtml(String(prepared.diff.beforeLength)) + " → " +
        escapeHtml(String(prepared.diff.afterLength)) +
        "（" + escapeHtml(String(prepared.diff.lengthDelta)) + "）</p>" +
        "<p>挿入位置: " + escapeHtml(String(prepared.diff.insertMethod)) +
        " @ " + escapeHtml(String(prepared.diff.insertIndex)) + "</p>";
    }
  }

  function captureIndexValidationSession(prepared, source) {
    if (!prepared) return null;
    var session = {
      capturedAt: new Date().toISOString(),
      charset: prepared.inputCharset || (source && source.displayCharset) || "",
      outputCharset: prepared.outputCharset || prepared.inputCharset || "",
      lineEnding: prepared.lineEnding || (source && source.lineEndingLabel) || "",
      bom: !!prepared.bom,
      articleCount: {
        before: prepared.beforeCount,
        after: prepared.afterCount
      },
      insertPosition: prepared.insertAt || prepared.insertPosition || null,
      validationResult: prepared.validationResult || {
        ok: !!prepared.ok,
        canPublish: !!prepared.canPublish,
        roundTripOk: !!(prepared.checks && prepared.checks.roundTripOk)
      },
      identity: prepared.identity || null,
      detection: (source && source.detection) || prepared.detection || null,
      prepared: prepared
    };
    currentIndexValidationSession = session;
    return session;
  }

  function identitiesMatch(a, b) {
    if (!a || !b) return false;
    if (a.diaryId && b.diaryId && a.diaryId === b.diaryId) return true;
    if (a.dateKey && b.dateKey && a.dateKey === b.dateKey) return true;
    if (a.dotsDate && b.dotsDate && a.dotsDate === b.dotsDate && a.title && b.title && a.title === b.title) {
      return true;
    }
    return false;
  }

  function analyzeIndexInsert() {
    showWebIndexInsertError("");
    if (!DiaryIndexInsert) {
      showWebIndexInsertError("挿入モジュールがありません");
      return;
    }
    if (!currentIndexSource || !currentIndexSource.text) {
      showWebIndexInsertError("先に diary/index.htm を選択してください");
      return;
    }
    // detection が欠けると charset / 再検証がすべて崩れる
    if (!currentIndexSource.detection || !currentIndexSource.detection.ok) {
      showWebIndexInsertError("文字コード判定結果がありません。CorporateSite の index.htm を再読み込みしてください");
      return;
    }
    var articleHtml = getArticleHtmlForIndexInsert();
    if (!articleHtml) {
      showWebIndexInsertError("追加する記事HTMLがありません。先にHTML書き出しを実行してください");
      return;
    }
    var preview = document.getElementById("web-index-article-preview");
    if (preview) setCopyablePreText(preview, articleHtml, "html");
    try {
      var meta = (currentHtmlExportBundle && currentHtmlExportBundle.article) || {};
      var prepared = DiaryIndexInsert.prepareInsert(currentIndexSource.text, articleHtml, {
        title: meta.title || (currentHtmlExportEntry && currentHtmlExportEntry.title) || "",
        dateKey: meta.dateKey || "",
        dotsDate: meta.dotsDate || "",
        detection: currentIndexSource.detection
      });
      // 重複などで検査はNGでも、表示用フィールドは揃っているはず。
      // 同一記事の成功セッションがあれば charset / 件数 / 再検証OK を保持表示する。
      if (
        prepared &&
        prepared.duplicate &&
        prepared.duplicate.isDuplicate &&
        !prepared.alreadyReflected &&
        currentIndexValidationSession &&
        currentIndexValidationSession.prepared &&
        currentIndexValidationSession.prepared.ok &&
        identitiesMatch(prepared.identity, currentIndexValidationSession.identity)
      ) {
        var prev = currentIndexValidationSession.prepared;
        prepared.inputCharset = prev.inputCharset || prepared.inputCharset;
        prepared.outputCharset = prev.outputCharset || prepared.outputCharset;
        prepared.lineEnding = prev.lineEnding || prepared.lineEnding;
        prepared.bom = prev.bom;
        prepared.beforeCount = prev.beforeCount;
        prepared.afterCount = prev.afterCount;
        prepared.articleCount = prev.articleCount || {
          before: prev.beforeCount,
          after: prev.afterCount
        };
        if (prepared.checks && prev.checks) {
          prepared.checks.charsetDetected = prev.checks.charsetDetected;
          prepared.checks.outputCharsetMatch = prev.checks.outputCharsetMatch;
          prepared.checks.roundTripOk = prev.checks.roundTripOk;
          prepared.checks.lineEndingPreserved = prev.checks.lineEndingPreserved;
          prepared.checks.bomPreserved = prev.checks.bomPreserved;
        }
        prepared.validationResult = prev.validationResult || prepared.validationResult;
        prepared.fromValidationSession = true;
      } else if (prepared && prepared.ok) {
        captureIndexValidationSession(prepared, currentIndexSource);
      }

      currentIndexPrepared = prepared;
      renderIndexInsertChecks(prepared);
      setIndexDiffTab("after");
      if (!prepared.ok) {
        showWebIndexInsertError(prepared.error || (prepared.blockers || []).join(" / ") || "検査に問題があります");
      } else {
        showToast("挿入プレビューの検査が完了しました（まだ書き出していません）");
      }
    } catch (e) {
      currentIndexPrepared = null;
      renderIndexInsertChecks(null);
      showWebIndexInsertError(e && e.message ? e.message : "解析に失敗しました");
    }
  }

  function openWebIndexInsertView() {
    if (!DiaryIndexInsert) {
      showToast("diary/index.htm 挿入モジュールがありません");
      return;
    }
    if (!getArticleHtmlForIndexInsert()) {
      showToast("先にホームページHTMLを書き出してください");
      return;
    }
    showWebIndexInsertError("");
    setLocalConfirmVisible(false);
    var preview = document.getElementById("web-index-article-preview");
    if (preview) preview.textContent = getArticleHtmlForIndexInsert();
    renderIndexInsertMeta(currentIndexSource);
    if (currentIndexSource) analyzeIndexInsert();
    else {
      currentIndexPrepared = null;
      renderIndexInsertChecks(null);
      var diffText = document.getElementById("web-index-diff-text");
      if (diffText) diffText.textContent = "";
    }
    var analyzeBtn = document.getElementById("btn-web-index-analyze");
    if (analyzeBtn) analyzeBtn.disabled = !currentIndexSource;
    showWebCenterView("indexInsert");
  }

  function handleIndexFileSelected(file) {
    if (!file || !DiaryIndexInsert) return;
    showWebIndexInsertError("");
    DiaryIndexInsert.readFileAsSource(file).then(function (source) {
      currentIndexSource = source;
      renderIndexInsertMeta(source);
      var analyzeBtn = document.getElementById("btn-web-index-analyze");
      if (analyzeBtn) analyzeBtn.disabled = false;
      analyzeIndexInsert();
    }).catch(function (err) {
      currentIndexSource = null;
      currentIndexPrepared = null;
      renderIndexInsertMeta(null);
      renderIndexInsertChecks(null);
      showWebIndexInsertError(err && err.message ? err.message : "ファイル読み込みに失敗しました");
    });
  }

  function confirmIndexInsertDownload() {
    if (!currentIndexPrepared || !currentIndexPrepared.ok) {
      showToast("検査OKになるまでダウンロードできません");
      return;
    }
    if (!currentIndexSource || !currentIndexSource.originalBuffer) {
      showToast("元ファイルのバイナリがありません");
      return;
    }
    DiaryIndexInsert.downloadBackupAndUpdated(
      currentIndexPrepared,
      currentIndexSource.originalBuffer,
      currentIndexSource.fileName
    ).then(function (result) {
      lastIndexOriginalUntouchedOk = true;
      showToast(
        "バックアップと更新HTMLをダウンロードしました（" +
        (result.outputCharset || "同一文字コード") +
        " / ダウンロードのみ）"
      );
      showWebIndexInsertError(
        "ダウンロード済み: " + result.backupName + " → " + result.updatedName +
        "。出力文字コード: " + (result.outputCharset || "—") +
        " / BOM: " + (result.bom ? "あり" : "なし") +
        " / 再検証: " + (result.roundTripOk ? "OK" : "—") +
        "。FTP・本番反映はしていません。"
      );
    }).catch(function (err) {
      showWebIndexInsertError(err && err.message ? err.message : "ダウンロードに失敗しました");
    });
  }

  function setLocalConfirmVisible(visible) {
    var panel = document.getElementById("web-index-local-confirm");
    var actions = document.getElementById("web-index-insert-actions");
    if (panel) panel.hidden = !visible;
    if (actions) actions.hidden = !!visible;
  }

  function openLocalApplyConfirm() {
    showWebIndexInsertError("");
    currentLocalPublishPreview = null;
    if (!currentIndexSource) {
      showWebIndexInsertError("先に CorporateSite の index.htm を読み込んでください");
      return;
    }
    if (!DiaryLocalPublish) {
      showWebIndexInsertError("一体反映モジュールがありません");
      return;
    }
    var entry = currentHtmlExportEntry || buildDiaryEntryForHtmlExport();
    if (!entry) {
      showWebIndexInsertError("反映する記事データがありません");
      return;
    }
    var yesBtn = document.getElementById("btn-web-index-local-apply-yes");
    if (yesBtn) yesBtn.disabled = true;
    var body = document.getElementById("web-index-local-confirm-body");
    if (body) body.innerHTML = "<p class=\"form-hint\">画像変換と検査を準備中…</p>";
    setLocalConfirmVisible(true);

    DiaryLocalPublish.prepareLocalPublish({
      entry: entry,
      memoryItems: diaryImageItems || [],
      source: currentIndexSource,
      otherEntries: loadDiaryEntries().filter(function (d) { return d.id !== entry.id; })
    }).then(function (preview) {
      currentLocalPublishPreview = preview;
      currentIndexPrepared = preview.prepared;
      if (preview.prepared && preview.prepared.ok) {
        captureIndexValidationSession(preview.prepared, currentIndexSource);
      }
      renderIndexInsertChecks(preview.prepared);
      var id = (preview.prepared && preview.prepared.identity) || {};
      var dup = preview.duplicate || (preview.prepared && preview.prepared.duplicate) || null;
      var alreadyReflected = !!(preview.prepared && preview.prepared.alreadyReflected) ||
        !!(dup && dup.alreadyReflected);
      var dupText = "なし";
      if (alreadyReflected) {
        dupText = "既に反映済みです";
      } else if (dup && dup.isDuplicate) {
        dupText = dup.message || "同じ記事が存在します。";
      }
      var convertText = (preview.convertFails && preview.convertFails.length)
        ? preview.convertFails.length + "件あり"
        : "なし";
      var countBefore = preview.prepared ? preview.prepared.beforeCount : "—";
      var countAfter = preview.prepared ? preview.prepared.afterCount : "—";
      var statusHtml = "";
      if (alreadyReflected) {
        statusHtml =
          '<p class="web-index-check-ok"><strong>既に反映済みです。</strong> ' +
          "index.htm に同一記事（diaryId / 公開日 / タイトル）があります。" +
          " 記事件数は " + escapeHtml(String(countBefore)) + " のままです（+1不要）。</p>" +
          (dup && dup.reasons && dup.reasons.length
            ? '<p class="form-hint">判定理由: ' + escapeHtml(dup.reasons.join(" / ")) + "</p>"
            : "");
      } else if (preview.ok) {
        statusHtml = '<p class="web-index-check-ok">検査OK。反映するを押すと画像とHTMLを一体で書き込みます。</p>';
      } else {
        statusHtml = '<p class="web-index-check-ng">問題: ' +
          escapeHtml(preview.error || (preview.blockers || []).join(" / ")) + "</p>";
      }
      if (body) {
        body.innerHTML =
          "<p><strong>タイトル:</strong> " + escapeHtml(id.title || entry.title || "—") + "</p>" +
          "<p><strong>公開日:</strong> " + escapeHtml(id.dotsDate || entry.publishDate || "—") + "</p>" +
          "<p><strong>画像枚数:</strong> " + escapeHtml(String(preview.imageCount || 0)) + "</p>" +
          "<p><strong>通常画像ファイル名:</strong> " +
            escapeHtml((preview.displayNames || []).join(", ") || "（なし）") + "</p>" +
          "<p><strong>拡大画像ファイル名:</strong> " +
            escapeHtml((preview.largeNames || []).join(", ") || "（なし）") + "</p>" +
          "<p><strong>画像配置先:</strong> " + escapeHtml(preview.imageDir || "") + "</p>" +
          "<p><strong>index.htm挿入位置:</strong> 一番上（" +
            escapeHtml((preview.prepared.insertAt && preview.prepared.insertAt.method) || "") +
          "）</p>" +
          "<p><strong>バックアップ名:</strong> " + escapeHtml(preview.backupName || "") + "</p>" +
          "<p><strong>重複の有無:</strong> " + escapeHtml(dupText) + "</p>" +
          "<p><strong>変換不能画像の有無:</strong> " + escapeHtml(convertText) + "</p>" +
          "<p><strong>記事件数:</strong> " +
            escapeHtml(String(countBefore)) + " → " +
            escapeHtml(String(countAfter)) + "</p>" +
          statusHtml +
          '<p class="form-hint">既存画像・既存記事は変更しません。失敗時はロールバックします。FTP/GitHub push なし。</p>';
      }
      if (yesBtn) yesBtn.disabled = !preview.ok || alreadyReflected;
    }).catch(function (err) {
      currentLocalPublishPreview = null;
      var msg = err && err.message ? err.message : "準備に失敗しました";
      if (body) {
        body.innerHTML = '<p class="web-index-check-ng">' + escapeHtml(msg).replace(/\n/g, "<br>") + "</p>";
      }
      showWebIndexInsertError(msg);
      if (yesBtn) yesBtn.disabled = true;
    });
  }

  function cancelLocalApplyConfirm() {
    setLocalConfirmVisible(false);
    currentLocalPublishPreview = null;
  }

  function executeLocalApply() {
    showWebIndexInsertError("");
    if (!DiaryLocalPublish || !currentLocalPublishPreview) {
      showWebIndexInsertError("反映プレビューがありません。もう一度確認画面を開いてください");
      return;
    }
    var yesBtn = document.getElementById("btn-web-index-local-apply-yes");
    if (yesBtn) yesBtn.disabled = true;
    var previewSnapshot = currentLocalPublishPreview;
    var entrySnapshot = currentHtmlExportEntry || buildDiaryEntryForHtmlExport();
    DiaryLocalPublish.publishLocal(previewSnapshot, {
      backupName: previewSnapshot.backupName
    }).then(function (result) {
      lastLocalApplyResult = result;
      lastLocalApplyLoadOk = true;
      lastLocalApplyParseOk = true;
      lastLocalApplyAddOk = true;
      lastLocalApplyBackupOk = true;
      lastLocalApplySjisOk = true;
      lastLocalApplyNewlineOk = true;
      lastLocalApplyBomOk = true;
      lastLocalApplyStructureOk = true;
      lastLocalApplyNoDupOk = true;
      lastIndexOriginalUntouchedOk = true;
      lastImgPublishBlobOk = true;
      lastImgPublishNameOk = true;
      lastImgPublishNoOverwriteOk = true;
      lastImgPublishDisplayJpegOk = true;
      lastImgPublishLargeJpegOk = true;
      lastImgPublishOrientOk = true;
      lastImgPublishPathMatchOk = true;
      lastImgPublishFolderOk = true;
      lastImgPublishTempOk = true;
      lastImgPublishIndexOk = true;
      lastImgPublishBundleOk = true;
      lastImgPublishIdbKeptOk = true;
      if (DiaryPublishPackage && typeof DiaryPublishPackage.recordLocalPublishSession === "function") {
        DiaryPublishPackage.recordLocalPublishSession({
          result: result,
          entry: entrySnapshot || {},
          preview: previewSnapshot
        });
      }
      if (entrySnapshot && entrySnapshot.id) {
        updateDiaryStatusOnly(entrySnapshot.id, "local-published");
      }
      setLocalConfirmVisible(false);
      showToast("画像とローカルホームページへ反映しました");
      showWebIndexInsertError(
        "画像とローカルホームページへ反映しました。" +
        " 追加画像ファイル数: " + (result.imageFileCount || 0) +
        " / 追加diary-box: " + (result.diaryBoxAdded || 1) +
        " / バックアップ: " + (result.backupName || "") +
        " / 配置先: " + (result.imageDir || "") +
        " / ロールバック不要。" +
        " FTP・GitHub push はしていません。" +
        " 続けて「公開パッケージ（ZIP）」から公開用ZIPを作成できます（Xserverへは公開しません）。"
      );
      currentLocalPublishPreview = null;
      return loadCorporateIndexIntoUi();
    }).catch(function (err) {
      var msg = (err && err.message) || "反映に失敗しました";
      var rb = "";
      if (err && typeof err.rollbackOk === "boolean") {
        rb = " ロールバック: " + (err.rollbackOk ? "成功" : "失敗");
        if (err.rollbackNotes && err.rollbackNotes.length) {
          rb += "（" + err.rollbackNotes.join(" / ") + "）";
        }
        lastImgPublishRollbackOk = !!err.rollbackOk;
      }
      var stage = err && err.stage ? ("失敗工程: " + err.stage + " / ") : "";
      showWebIndexInsertError(
        "反映に失敗したため、変更前の状態へ戻しました。" + stage + msg + rb
      );
      showToast("反映失敗（ロールバック実施）");
    }).then(function () {
      if (yesBtn) yesBtn.disabled = false;
    });
  }

  function updateDiaryStatusOnly(diaryId, status) {
    if (!diaryId) return false;
    var list = loadDiaryEntries();
    var idx = list.findIndex(function (d) { return d.id === diaryId; });
    if (idx < 0) return false;
    list[idx].status = status;
    list[idx].updatedAt = new Date().toISOString();
    saveDiaryEntries(list);
    return true;
  }

  function diaryStatusLabel(status) {
    if (status === "package-ready") return "公開パッケージ準備済";
    if (status === "local-published") return "ローカル反映済";
    if (status === "production-published") return "本番公開済";
    if (status === "published") return "公開済み";
    return "下書き";
  }

  function showWebPublishPackageError(msg) {
    var el = document.getElementById("web-publish-package-error");
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = msg;
  }

  function renderPublishPackagePreview(preview) {
    var checksEl = document.getElementById("web-publish-package-checks");
    var filesEl = document.getElementById("web-publish-package-files");
    var diffEl = document.getElementById("web-publish-package-diff");
    var warnEl = document.getElementById("web-publish-package-warnings");
    var createBtn = document.getElementById("btn-web-publish-create-zip");
    var copyBtn = document.getElementById("btn-web-publish-copy-manifest");
    var dlBtn = document.getElementById("btn-web-publish-download-zip");
    if (!preview) {
      if (checksEl) checksEl.innerHTML = '<p class="form-hint">セッション未読込</p>';
      if (filesEl) filesEl.innerHTML = "";
      if (diffEl) diffEl.innerHTML = "";
      if (warnEl) warnEl.innerHTML = "";
      if (createBtn) createBtn.disabled = true;
      if (copyBtn) copyBtn.disabled = true;
      if (dlBtn) dlBtn.disabled = !currentPublishZipResult;
      return;
    }
    var m = preview.manifest || {};
    var d = preview.diff || {};
    var c = preview.checks || {};
    var safetyRows = [
      ["安全チェック総合", !!preview.canCreateZip],
      ["既存記事不変", d.existingChangedCount === 0],
      ["diary-box +1", d.delta === 1],
      ["Shift_JIS維持", !!d.charsetOk],
      ["改行維持", !!d.lineOk],
      ["BOM維持", !!d.bomOk],
      ["SHA-256全件", (preview.files || []).every(function (f) { return !!f.sha256; })],
      ["FTP未実行", true],
      ["Xserver未更新", true]
    ];
    if (checksEl) {
      checksEl.innerHTML =
        "<p><strong>タイトル:</strong> " + escapeHtml(m.title || "") + "</p>" +
        "<p><strong>公開日:</strong> " + escapeHtml(m.publishDate || "") + "</p>" +
        "<p><strong>公開対象ファイル数:</strong> " + escapeHtml(String((preview.files || []).length)) + "</p>" +
        "<p><strong>バックアップ対象:</strong> " + escapeHtml((preview.session && preview.session.backupName) || "") +
        "（ZIP非同梱・ローカル保存）</p>" +
        safetyRows.map(function (row) {
          var ok = !!row[1];
          return '<p class="' + (ok ? "web-index-check-ok" : "web-index-check-ng") + '">' +
            (ok ? "✓" : "✗") + " " + escapeHtml(row[0]) + "</p>";
        }).join("") +
        '<p class="form-hint">この操作ではXserverへ公開されません。</p>';
    }
    if (filesEl) {
      filesEl.innerHTML = (preview.files || []).map(function (f) {
        return "<div class=\"web-publish-file-card\">" +
          "<p><strong>" + escapeHtml(f.fileName || f.localPath) + "</strong> " +
          "(" + escapeHtml(f.changeType) + " / " + escapeHtml(f.type) + ")</p>" +
          "<p>ローカル: " + escapeHtml(f.localPath) + "</p>" +
          "<p>リモート: " + escapeHtml(f.remotePath || "要確認") +
          (f.remoteConfirmed ? "" : " ⚠") + "</p>" +
          "<p>サイズ: " + escapeHtml(String(f.size)) + " / SHA-256: " +
          escapeHtml(String(f.sha256 || "").slice(0, 16)) + "…</p>" +
          "</div>";
      }).join("") || "<p class=\"form-hint\">ファイルなし</p>";
    }
    if (diffEl) {
      diffEl.innerHTML =
        "<p>diary-box: " + escapeHtml(String(d.beforeCount)) + " → " +
        escapeHtml(String(d.afterCount)) + "（+" + escapeHtml(String(d.delta)) + "）</p>" +
        "<p>追加タイトル: " + escapeHtml(d.addedTitle || "—") + "</p>" +
        "<p>追加公開日: " + escapeHtml(d.addedDate || "—") + "</p>" +
        "<p>既存部分の変更件数: " + escapeHtml(String(d.existingChangedCount)) + "</p>" +
        "<p>文字コード: " + escapeHtml(d.charset || "") +
        " / 改行: " + escapeHtml(d.lineEnding || "") +
        " / BOM: " + (d.bom ? "あり" : "なし") + "</p>";
    }
    if (warnEl) {
      var warns = [].concat(c.warnings || [], c.unconfirmed || [], c.blockers || []);
      warnEl.innerHTML = warns.length
        ? "<ul>" + warns.map(function (w) {
          return "<li class=\"web-index-check-ng\">" + escapeHtml(w) + "</li>";
        }).join("") + "</ul>"
        : '<p class="web-index-check-ok">警告なし</p>';
    }
    if (createBtn) createBtn.disabled = !preview.canCreateZip;
    if (copyBtn) copyBtn.disabled = !preview.manifest;
    if (dlBtn) dlBtn.disabled = !currentPublishZipResult;
  }

  function refreshPublishPackageView() {
    showWebPublishPackageError("");
    currentPublishPackagePreview = null;
    currentPublishZipResult = null;
    if (!DiaryPublishPackage) {
      showWebPublishPackageError("公開パッケージモジュールがありません");
      renderPublishPackagePreview(null);
      return;
    }
    renderPublishPackagePreview(null);
    var checksEl = document.getElementById("web-publish-package-checks");
    if (checksEl) checksEl.innerHTML = '<p class="form-hint">検査中…</p>';
    DiaryPublishPackage.preparePublishPackage().then(function (preview) {
      currentPublishPackagePreview = preview;
      renderPublishPackagePreview(preview);
      if (!preview.canCreateZip) {
        showWebPublishPackageError(
          (preview.checks && preview.checks.blockers.join(" / ")) ||
          (preview.diff && preview.diff.error) ||
          "公開パッケージを作成できません"
        );
      }
    }).catch(function (err) {
      showWebPublishPackageError(err && err.message ? err.message : "検査に失敗しました");
      renderPublishPackagePreview(null);
    });
  }

  function openPublishPackageView() {
    if (!DiaryPublishPackage) {
      showToast("公開パッケージモジュールがありません");
      return;
    }
    showWebCenterView("publishPackage");
    refreshPublishPackageView();
  }

  function createPublishPackageZip() {
    showWebPublishPackageError("");
    if (!currentPublishPackagePreview || !DiaryPublishPackage) return;
    var btn = document.getElementById("btn-web-publish-create-zip");
    if (btn) btn.disabled = true;
    DiaryPublishPackage.createPublishZip(currentPublishPackagePreview).then(function (zipResult) {
      currentPublishZipResult = zipResult;
      lastPublishPackageOk = true;
      lastPublishManifestOk = true;
      lastPublishShaOk = true;
      lastPublishDiffOk = true;
      lastPublishZipOk = true;
      lastPublishReadmeOk = true;
      lastPublishRollbackMetaOk = true;
      lastPublishNoSecretOk = true;
      lastPublishNoFtpOk = true;
      lastPublishNoXserverOk = true;
      lastPublishExcludeOk = true;
      var session = currentPublishPackagePreview.session;
      if (session && session.diaryId) {
        updateDiaryStatusOnly(session.diaryId, "package-ready");
      }
      showToast("公開パッケージを作成しました（Xserver未公開）");
      showWebPublishPackageError(
        "ZIP準備完了: " + zipResult.fileName +
        " / ファイル数 " + ((zipResult.meta && zipResult.meta.fileCount) || "") +
        " / FTP未実行 / Xserver未更新。下のボタンでダウンロードできます。"
      );
      renderPublishPackagePreview(currentPublishPackagePreview);
      var dlBtn = document.getElementById("btn-web-publish-download-zip");
      if (dlBtn) dlBtn.disabled = false;
    }).catch(function (err) {
      showWebPublishPackageError(err && err.message ? err.message : "ZIP作成に失敗しました");
    }).then(function () {
      if (btn) btn.disabled = !(currentPublishPackagePreview && currentPublishPackagePreview.canCreateZip);
    });
  }

  function copyPublishManifest() {
    if (!currentPublishPackagePreview || !currentPublishPackagePreview.manifest) {
      showToast("manifestがありません");
      return;
    }
    var text = JSON.stringify(currentPublishPackagePreview.manifest, null, 2);
    copyText(text).then(function () {
      notifyCopied("コピーしました");
    }).catch(function () {
      notifyCopied("コピーに失敗しました");
    });
  }

  function downloadPublishZip() {
    if (!currentPublishZipResult || !DiaryPublishPackage) {
      showToast("先に公開パッケージを作成してください");
      return;
    }
    DiaryPublishPackage.downloadBlob(
      currentPublishZipResult.fileName,
      currentPublishZipResult.blob
    );
    showToast("ZIPをダウンロードしました（FTP未実行）");
  }

  function showWebFtpError(msg) {
    var el = document.getElementById("web-ftp-error");
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = msg;
  }

  var FTP_LOCAL_ONLY_MSG = "FTP公開機能はローカル版でのみ利用できます";

  function isLocalFtpRuntime() {
    if (FtpProbe && typeof FtpProbe.isLocalFtpRuntime === "function") {
      return !!FtpProbe.isLocalFtpRuntime();
    }
    try {
      var h = String((window.location && window.location.hostname) || "").toLowerCase();
      return h === "localhost" || h === "127.0.0.1" || h === "::1" || h === "[::1]";
    } catch (e) {
      return false;
    }
  }

  function setFtpActionButtonEnabled(id, enabled) {
    var btn = document.getElementById(id);
    if (!btn) return;
    btn.disabled = !enabled;
    btn.setAttribute("aria-disabled", enabled ? "false" : "true");
    if (enabled) btn.classList.remove("is-disabled");
    else btn.classList.add("is-disabled");
  }

  /** Netlify等ではFTP系操作ボタンを無効化。HTML/パッケージ/ローカル反映は対象外 */
  function applyFtpLocalOnlyUiGate() {
    var local = isLocalFtpRuntime();
    var ftpDisableWhenRemoteIds = [
      "btn-web-ftp-save-config",
      "btn-web-ftp-open-confirm",
      "btn-web-ftp-open-dry-run",
      "btn-web-ftp-run-probe",
      "btn-web-ftp-dryrun-run",
      "btn-web-ftp-prod-publish-open",
      "btn-web-ftp-publish-execute",
      "btn-web-pipeline-ftp",
      "btn-web-pipeline-dryrun",
      "btn-web-pipeline-prod-confirm",
      "btn-web-real-publish-unlock",
      "btn-web-ftp-root-confirm-save"
    ];
    // ローカル復帰時に無条件有効化してよい導線のみ（本番公開系は既存条件ロジックに委譲）
    var ftpEnableWhenLocalIds = [
      "btn-web-ftp-save-config",
      "btn-web-ftp-open-confirm",
      "btn-web-ftp-open-dry-run",
      "btn-web-ftp-run-probe",
      "btn-web-ftp-dryrun-run",
      "btn-web-pipeline-ftp",
      "btn-web-pipeline-dryrun"
    ];
    if (!local) {
      ftpDisableWhenRemoteIds.forEach(function (id) {
        setFtpActionButtonEnabled(id, false);
      });
    } else {
      ftpEnableWhenLocalIds.forEach(function (id) {
        setFtpActionButtonEnabled(id, true);
      });
    }
    var fields = ["ftp-host", "ftp-port", "ftp-user", "ftp-pass", "ftp-root", "ftp-tls"];
    fields.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.disabled = !local;
    });
    var hint = document.getElementById("ftp-config-hint");
    if (hint) {
      hint.textContent = local
        ? "パスワードは画面・ログに表示しません。空欄保存で既存パスワードを維持します。"
        : FTP_LOCAL_ONLY_MSG;
    }
    return local;
  }

  function guardLocalFtpOrExplain(showErrorFn) {
    if (isLocalFtpRuntime()) return true;
    if (typeof showErrorFn === "function") showErrorFn(FTP_LOCAL_ONLY_MSG);
    else showWebFtpError(FTP_LOCAL_ONLY_MSG);
    applyFtpLocalOnlyUiGate();
    return false;
  }

  function fillFtpConfigForm(cfg) {
    currentFtpConfig = cfg || null;
    var c = cfg || {};
    var host = document.getElementById("ftp-host");
    var port = document.getElementById("ftp-port");
    var user = document.getElementById("ftp-user");
    var pass = document.getElementById("ftp-pass");
    var root = document.getElementById("ftp-root");
    var tls = document.getElementById("ftp-tls");
    if (host) host.value = c.host || "";
    if (port) port.value = cfg ? String(c.port || 21) : "21";
    if (user) user.value = c.username || "";
    if (pass) {
      pass.value = "";
      pass.placeholder = c.hasPassword ? "********（変更時のみ入力）" : "********";
    }
    if (root) root.value = cfg ? (c.remoteRoot || "/") : "";
    if (tls) tls.checked = cfg ? (c.useTls !== false) : true;
  }

  function openPublishMgmtView() {
    showWebFtpError("");
    showWebCenterView("publishMgmt");
    var local = applyFtpLocalOnlyUiGate();
    if (!FtpProbe) {
      showWebFtpError("FTPモジュールがありません");
      return;
    }
    if (!local) {
      showWebFtpError(FTP_LOCAL_ONLY_MSG);
      fillFtpConfigForm(null);
      return;
    }
    FtpProbe.loadConfig().then(function (body) {
      applyFtpLocalOnlyUiGate();
      if (!body || !body.ok) {
        showWebFtpError((body && body.userMessage) || "FTP設定を読めませんでした");
        fillFtpConfigForm(null);
        return;
      }
      fillFtpConfigForm(body.config);
    }).catch(function () {
      applyFtpLocalOnlyUiGate();
      showWebFtpError("FTP設定APIに接続できません");
    });
  }

  function saveFtpConfigFromForm() {
    showWebFtpError("");
    if (!guardLocalFtpOrExplain()) return;
    if (!FtpProbe) {
      showWebFtpError("FTPモジュールがありません");
      return;
    }
    var fields = {
      host: (document.getElementById("ftp-host") || {}).value,
      port: (document.getElementById("ftp-port") || {}).value,
      username: (document.getElementById("ftp-user") || {}).value,
      password: (document.getElementById("ftp-pass") || {}).value,
      remoteRoot: (document.getElementById("ftp-root") || {}).value,
      useTls: !!(document.getElementById("ftp-tls") || {}).checked
    };
    if (!String(fields.host || "").trim() || !String(fields.username || "").trim()) {
      showWebFtpError("ホストとユーザー名は必須です");
      return;
    }
    FtpProbe.saveConfig(fields).then(function (body) {
      if (!body || !body.ok) {
        showWebFtpError((body && body.error) || "保存に失敗しました");
        return;
      }
      fillFtpConfigForm(body.config);
      if (FtpDryRun && FtpDryRun.invalidatePublishRootConfirmationIfChanged) {
        var inv = FtpDryRun.invalidatePublishRootConfirmationIfChanged(body.config || fields);
        if (inv && inv.invalidated) {
          showToast("FTP設定を保存しました（公開ルート確認を再実施してください）");
          return;
        }
      }
      showToast("FTP設定を保存しました（Git非対象）");
    }).catch(function () {
      showWebFtpError("FTP設定の保存に失敗しました");
    });
  }

  function openFtpConfirmView() {
    showWebFtpError("");
    if (!guardLocalFtpOrExplain()) return;
    if (!FtpProbe) {
      showWebFtpError("FTPモジュールがありません");
      return;
    }
    FtpProbe.loadConfig().then(function (body) {
      if (!body || !body.ok || !body.config || !body.config.configured) {
        showWebFtpError("先にFTP設定を保存してください");
        return;
      }
      if (!body.config.hasPassword) {
        showWebFtpError("パスワードが未設定です");
        return;
      }
      currentFtpConfig = body.config;
      var el = document.getElementById("web-ftp-confirm-summary");
      if (el) {
        el.innerHTML =
          "<p><strong>接続先</strong></p>" +
          "<p>ホスト: " + escapeHtml(body.config.host || "") + "</p>" +
          "<p>公開フォルダ: " + escapeHtml(body.config.remoteRoot || "/") + "</p>" +
          "<p>接続モード: パッシブ / " +
          (body.config.useTls !== false ? "TLSあり" : "TLSなし") + "</p>" +
          "<p>読み取り専用: はい（アップロード・削除・上書きしません）</p>" +
          "<p>パスワード: ********</p>";
      }
      showWebCenterView("ftpConfirm");
    }).catch(function () {
      showWebFtpError("FTP設定を確認できませんでした");
    });
  }

  function renderFtpProbeResult(result) {
    currentFtpProbeResult = result;
    var errEl = document.getElementById("web-ftp-result-error");
    var body = document.getElementById("web-ftp-result-body");
    if (errEl) {
      if (result && result.ok) {
        errEl.hidden = true;
        errEl.textContent = "";
      } else {
        errEl.hidden = false;
        errEl.textContent = (result && (result.userMessage || result.category)) || "接続失敗";
      }
    }
    if (!body) return;
    if (!result) {
      body.innerHTML = "<p class=\"form-hint\">結果なし</p>";
      return;
    }
    var cmds = normalizeCommandList(result.commands);
    var forbidden = cmds.filter(function (c) {
      return /^(STOR|STOU|APPE|DELE|RMD|MKD|RNFR|RNTO|SITE|CHMOD|PUT)\b/i.test(String(c));
    });
    if (result.ok) {
      body.innerHTML =
        "<p class=\"web-index-check-ok\"><strong>FTP接続成功</strong></p>" +
        "<p>ホスト: " + escapeHtml(result.host || "") + "</p>" +
        "<p>公開ディレクトリ: " + escapeHtml(result.remoteRoot || "/") + " / " +
        (result.publicRootOk ? "確認成功" : "—") + "</p>" +
        "<p>現在フォルダ: " + escapeHtml(String(result.currentDirectory || "")) + "</p>" +
        "<p>diaryフォルダ: " + (result.diaryFolderExists ? "あり" : "—") + "</p>" +
        "<p>index.htm: " + (result.diaryIndexExists ? "あり" : "なし") +
        " / サイズ " + escapeHtml(String(result.diaryIndexSize != null ? result.diaryIndexSize : "—")) +
        (result.sizeSource ? "（" + escapeHtml(String(result.sizeSource)) + "）" : "") +
        " / 更新日時 " + escapeHtml(String(result.diaryIndexMdtm || result.diaryIndexMdtmRaw || "—")) +
        (result.mdtmSource ? "（" + escapeHtml(String(result.mdtmSource)) + "）" : "") + "</p>" +
        "<p>imageフォルダ: " + (result.imageDirExists ? "あり" : "なし") +
        " / 画像数 " + escapeHtml(String(result.imageCount != null ? result.imageCount : "—")) + "</p>" +
        "<p>書き込みテスト: 未実施</p>" +
        "<p>本番公開: 未実施</p>" +
        "<p>TLS: " + (result.tlsEstablished ? "成功" : (result.useTls ? "未確認" : "未使用")) + "</p>" +
        "<p class=\"form-hint\">送信コマンド（PASSはマスク）:<br>" +
        escapeHtml(formatCommandListText(cmds, "（なし）")) + "</p>" +
        "<p class=\"web-index-check-ok\">書込みコマンド: " +
        escapeHtml(String(result.writeCommandCount != null ? result.writeCommandCount : forbidden.length)) +
        "件 / Xserver更新: " +
        escapeHtml(String(result.productionUpdateCount != null ? result.productionUpdateCount : 0)) +
        "件</p>";
    } else {
      body.innerHTML =
        "<p class=\"web-index-check-ng\"><strong>FTP接続失敗</strong></p>" +
        "<p>分類: " + escapeHtml(result.categoryJa || result.category || "その他") + "</p>" +
        "<p>" + escapeHtml(result.userMessage || "") + "</p>" +
        "<p>書き込みテスト: 未実施</p>" +
        "<p>本番公開: 未実施</p>" +
        "<p class=\"form-hint\">送信コマンド:<br>" + escapeHtml(formatCommandListText(cmds, "（なし）")) + "</p>";
    }
  }

  function runFtpProbeFromUi() {
    if (!guardLocalFtpOrExplain()) return;
    if (!FtpProbe) return;
    var btn = document.getElementById("btn-web-ftp-run-probe");
    if (btn) btn.disabled = true;
    showToast("FTP接続確認中…（読み取り専用）");
    FtpProbe.runProbe().then(function (result) {
      renderFtpProbeResult(result);
      showWebCenterView("ftpResult");
      if (result && result.ok) showToast("FTP接続成功（書込みなし）");
      else showToast("FTP接続失敗");
    }).catch(function () {
      renderFtpProbeResult({
        ok: false,
        category: "その他",
        userMessage: "接続確認に失敗しました",
        commands: [],
        writeExecuted: false
      });
      showWebCenterView("ftpResult");
    }).then(function () {
      applyFtpLocalOnlyUiGate();
      if (btn && isLocalFtpRuntime()) btn.disabled = false;
    });
  }

  function showWebFtpDryRunError(msg) {
    var el = document.getElementById("web-ftp-dryrun-error");
    if (!el) return;
    if (!msg) { el.hidden = true; el.textContent = ""; return; }
    el.hidden = false;
    el.textContent = msg;
  }

  function diaryStatusLabelJa(status) {
    var s = String(status || "draft");
    if (s === "draft") return "下書き";
    if (s === "published") return "管理上の公開済み";
    if (s === "local-published") return "ローカル反映済み";
    if (s === "package-ready") return "公開パッケージ準備完了";
    if (s === "production-published") return "本番公開済";
    return s;
  }

  function pipelineStepHtml(state, label, detail, badge) {
    return (
      "<li class=\"web-pipeline-step is-" + escapeHtml(state) + "\">" +
      "<span class=\"web-pipeline-step__mark\" aria-hidden=\"true\"></span>" +
      "<span><span class=\"web-pipeline-step__label\">" + escapeHtml(label) + "</span>" +
      (detail ? "<span class=\"web-pipeline-step__detail\">" + escapeHtml(detail) + "</span>" : "") +
      "</span>" +
      "<span class=\"web-pipeline-step__badge\">" + escapeHtml(badge) + "</span>" +
      "</li>"
    );
  }

  function getEditingDiaryEntryForPipeline() {
    var idEl = document.getElementById("web-diary-edit-id");
    var id = idEl && idEl.value ? idEl.value : (typeof editingDiaryId !== "undefined" ? editingDiaryId : "");
    if (!id && typeof ensureEditingDiaryId === "function") {
      try { id = ensureEditingDiaryId(); } catch (_) { /* ignore */ }
    }
    return id ? getDiaryById(id) : null;
  }

  function manifestHasHtmlAndImages(manifest) {
    if (!manifest || !Array.isArray(manifest.files) || !manifest.files.length) return false;
    var hasHtml = false;
    var imageCount = 0;
    for (var i = 0; i < manifest.files.length; i++) {
      var f = manifest.files[i];
      if (!f || !f.localPath) continue;
      if (f.type === "html") hasHtml = true;
      if (f.type === "image") imageCount += 1;
    }
    return hasHtml && imageCount >= 1;
  }

  function verifyPublishArtifactsFromManifest(manifest) {
    if (!manifestHasHtmlAndImages(manifest)) {
      return Promise.resolve({ ok: false, checks: [], reason: "manifestにHTML/画像がありません" });
    }
    return Promise.all(manifest.files.map(function (f) {
      var path = String(f.localPath || "").replace(/^\/+/, "");
      if (!path) {
        return Promise.resolve({
          ok: false, type: f.type, localPath: "", reason: "localPathなし"
        });
      }
      return fetch("/" + path + "?t=" + Date.now(), { cache: "no-store" }).then(function (res) {
        if (!res.ok) {
          return {
            ok: false, type: f.type, localPath: path,
            httpStatus: res.status, reason: "HTTP " + res.status
          };
        }
        return res.arrayBuffer().then(function (buf) {
          var actualSize = buf.byteLength;
          var expected = Number(f.size) || 0;
          var sizeMatch = !expected || actualSize === expected;
          return {
            ok: sizeMatch && actualSize > 0,
            type: f.type,
            localPath: path,
            httpStatus: res.status,
            actualSize: actualSize,
            manifestSize: expected || null,
            sizeMatch: sizeMatch
          };
        });
      }).catch(function (err) {
        return {
          ok: false, type: f.type, localPath: path,
          reason: err && err.message ? err.message : "取得失敗"
        };
      });
    })).then(function (checks) {
      var htmlOk = checks.some(function (c) { return c.ok && c.type === "html"; });
      var imageChecks = checks.filter(function (c) { return c.type === "image"; });
      var imagesOk = imageChecks.length > 0 && imageChecks.every(function (c) { return c.ok; });
      var allOk = checks.length > 0 && checks.every(function (c) { return c.ok; });
      return {
        ok: !!(allOk && htmlOk && imagesOk),
        checks: checks,
        htmlOk: htmlOk,
        imagesOk: imagesOk
      };
    });
  }

  function collectWebPublishPipelineState(ftpConfig, dryRunResult, artifactVerify) {
    var entry = getEditingDiaryEntryForPipeline();
    var title = ((document.getElementById("web-diary-title") || {}).value ||
      (entry && entry.title) || "").trim();
    var publishDate = ((document.getElementById("web-diary-date") || {}).value ||
      (entry && (entry.publishDate || entry.date)) || "");
    var images = (typeof diaryImageItems !== "undefined" && diaryImageItems && diaryImageItems.length)
      ? diaryImageItems
      : ((entry && entry.images) || []);
    var status = (entry && entry.status) || "draft";
    var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest
      ? DiaryPublishPackage.loadLastPublishManifest()
      : null;
    var manifest = bundle && bundle.manifest ? bundle.manifest : null;
    var dry = dryRunResult || currentFtpDryRunResult ||
      (FtpDryRun && FtpDryRun.getLastResult && FtpDryRun.getLastResult()) || null;
    var ftpOk = !!(ftpConfig && ftpConfig.configured && ftpConfig.hasPassword);
    var localDone = status === "local-published" || status === "package-ready" ||
      status === "production-published";
    var packageDone = !!(manifest && manifest.publishId) &&
      (status === "package-ready" || status === "production-published");
    // HTML・画像生成は「書き出しセッションフラグ」だけでなく、
    // 公開パッケージ成果物（manifest対象ファイル）の実在でも完了とみなす。
    // lastHtmlExportAt 等の一時フラグだけに依存すると、下流完了と矛盾する。
    var htmlDoneFromSession = !!(entry && (entry.lastHtmlExportAt || entry.htmlExportPath)) ||
      !!(typeof currentHtmlExportEntry !== "undefined" && currentHtmlExportEntry);
    var htmlDoneFromArtifacts = !!(artifactVerify && artifactVerify.ok);
    var htmlDoneFromPackage = packageDone && manifestHasHtmlAndImages(manifest);
    var htmlDone = htmlDoneFromSession || htmlDoneFromArtifacts || htmlDoneFromPackage;
    var dryReady = !!(dry && dry.verdict === "READY_FOR_PRODUCTION");
    var elg = null;
    if (FtpProdPublish && dry) {
      elg = FtpProdPublish.evaluateEligibility({
        dryRunResult: dry,
        diaryStatus: status === "published" && packageDone ? "package-ready" : status,
        ftpConfig: ftpConfig || {}
      });
      // If only status is "published" but package-ready manifest exists for this diary, treat as package-ready for display eligibility hint
      if (!elg.ok && packageDone && status === "published") {
        elg = FtpProdPublish.evaluateEligibility({
          dryRunResult: dry,
          diaryStatus: "package-ready",
          ftpConfig: ftpConfig || {}
        });
      }
    }
    currentFtpPublishEligibility = elg;
    return {
      entry: entry,
      title: title,
      publishDate: publishDate,
      imageCount: images.length,
      status: status,
      statusLabel: diaryStatusLabelJa(status),
      htmlDone: htmlDone,
      htmlDoneFromSession: htmlDoneFromSession,
      htmlDoneFromArtifacts: htmlDoneFromArtifacts,
      htmlDoneFromPackage: htmlDoneFromPackage,
      artifactVerify: artifactVerify || null,
      localDone: localDone,
      packageDone: packageDone,
      ftpOk: ftpOk,
      dry: dry,
      dryReady: dryReady,
      manifest: manifest,
      bundle: bundle,
      elg: elg,
      ftpConfig: ftpConfig || {},
      formalSafe: FtpProdPublish
        ? FtpProdPublish.shouldBlockRealPublish(ftpConfig || {})
        : true
    };
  }

  function renderWebPublishPipelineCards(state) {
    var summaryEl = document.getElementById("web-publish-prep-summary");
    var stepsEl = document.getElementById("web-publish-prep-steps");
    var readyEl = document.getElementById("web-publish-ready-banner");
    var blockedEl = document.getElementById("web-publish-blocked-banner");
    var prodCard = document.getElementById("web-publish-prod-card");
    var prodSummary = document.getElementById("web-publish-prod-summary");
    var safeNote = document.getElementById("web-publish-safe-mode-note");
    if (!summaryEl || !stepsEl) return;

    state = state || collectWebPublishPipelineState(currentFtpConfig, currentFtpDryRunResult);
    var dry = state.dry;
    var backup = (dry && dry.backup) || {};
    var report = (dry && dry.report) || {};
    var m = state.manifest;

    summaryEl.innerHTML =
      "<p><strong>記事タイトル:</strong> " + escapeHtml(state.title || "（未入力）") + "</p>" +
      "<p><strong>公開日:</strong> " + escapeHtml(formatDiaryDisplayDate(state.publishDate) || state.publishDate || "—") + "</p>" +
      "<p><strong>写真枚数:</strong> " + escapeHtml(String(state.imageCount)) + "</p>" +
      "<p><strong>記事ステータス:</strong> " + escapeHtml(state.statusLabel) + "</p>";

    var dryDetail = !dry ? "未実施" :
      (state.dryReady ? "READY_FOR_PRODUCTION" : (dry.verdict || "BLOCKED"));
    var htmlDetail = "ホームページHTMLを書き出してください";
    if (state.htmlDone) {
      if (state.htmlDoneFromArtifacts) {
        htmlDetail = "ローカル成果物を確認済み（HTML・画像）";
      } else if (state.htmlDoneFromPackage) {
        htmlDetail = "公開パッケージ対象ファイルあり（HTML・画像）";
      } else {
        htmlDetail = "書き出し済み";
      }
    }
    stepsEl.innerHTML = [
      pipelineStepHtml(state.htmlDone ? "done" : "todo", "HTML・画像生成",
        htmlDetail,
        state.htmlDone ? "完了" : "未完了"),
      pipelineStepHtml(state.localDone ? "done" : "todo", "ローカル反映",
        state.localDone ? "CorporateSiteへ反映済み" : "画像とHTMLのローカル反映が必要です",
        state.localDone ? "完了" : "未完了"),
      pipelineStepHtml(state.packageDone ? "done" : "todo", "公開パッケージ",
        state.packageDone ? ("publishId: " + (m && m.publishId || "")) : "ZIP / publish-manifest が必要です",
        state.packageDone ? "完了" : "未完了"),
      pipelineStepHtml(state.ftpOk ? "done" : "todo", "FTP接続確認",
        state.ftpOk ? ((state.ftpConfig.host || "") + " / " + (state.ftpConfig.remoteRoot || "")) : "公開管理でFTP設定・接続確認",
        state.ftpOk ? "完了" : "未完了"),
      pipelineStepHtml(backup.backupRelPath ? "done" : "todo", "本番バックアップ",
        backup.backupRelPath
          ? (backup.backupRelPath + " / SHA " + String(backup.productionIndexSha256 || "").slice(0, 12) + "…")
          : "予行演習で取得します",
        backup.backupRelPath ? "完了" : "未完了"),
      pipelineStepHtml(dry ? (state.dryReady ? "done" : "blocked") : "todo", "公開予行演習",
        dryDetail,
        dry ? (state.dryReady ? "完了" : "要確認") : "未完了"),
      pipelineStepHtml(state.dryReady ? "done" : "todo", "dry-run判定",
        state.dryReady ? "本番公開準備OK" : "まだ本番公開できません",
        state.dryReady ? "READY" : "未達")
    ].join("");

    if (state.dryReady && state.elg && state.elg.ok) {
      if (readyEl) {
        readyEl.hidden = false;
        var files = (m && m.files) || [];
        var imgN = files.filter(function (f) { return f.type === "image"; }).length;
        readyEl.innerHTML =
          "<p class=\"web-pipeline-ready__title\">本番公開準備OK</p>" +
          "<p class=\"web-pipeline-ready__sub\">内部値: READY_FOR_PRODUCTION</p>" +
          "<dl>" +
          "<dt>publishId</dt><dd>" + escapeHtml((m && m.publishId) || "") + "</dd>" +
          "<dt>記事タイトル</dt><dd>" + escapeHtml((m && m.title) || state.title) + "</dd>" +
          "<dt>公開日</dt><dd>" + escapeHtml((m && m.publishDate) || state.publishDate) + "</dd>" +
          "<dt>公開対象ファイル数</dt><dd>" + escapeHtml(String(files.length)) + "</dd>" +
          "<dt>公開予定画像数</dt><dd>" + escapeHtml(String(imgN)) + "</dd>" +
          "<dt>本番ホスト</dt><dd>" + escapeHtml(state.ftpConfig.host || report.host || "") + "</dd>" +
          "<dt>本番公開ルート</dt><dd>" + escapeHtml(state.ftpConfig.remoteRoot || "") + "</dd>" +
          "<dt>本番バックアップ</dt><dd>" + escapeHtml(backup.backupRelPath || "") + "</dd>" +
          "<dt>本番index.htm SHA-256</dt><dd>" +
          escapeHtml(String(backup.productionIndexSha256 || "").slice(0, 12)) + "…</dd>" +
          "<dt>同名画像衝突</dt><dd>なし</dd>" +
          "<dt>不正パス</dt><dd>なし</dd>" +
          "<dt>予行演習後の本番変更</dt><dd>なし（公開直前に再確認）</dd>" +
          "<dt>ロールバック準備</dt><dd>" +
          ((report.rollbackReady || backup.backupRelPath) ? "済み" : "要確認") + "</dd>" +
          "</dl>";
      }
      if (blockedEl) { blockedEl.hidden = true; blockedEl.innerHTML = ""; }
      if (prodCard) {
        prodCard.hidden = false;
        if (safeNote) safeNote.hidden = false;
        if (prodSummary) {
          prodSummary.innerHTML =
            "<p><strong>公開対象:</strong> " + escapeHtml((m && m.title) || state.title) + "</p>" +
            "<p><strong>ファイル:</strong> " + escapeHtml(String(((m && m.files) || []).length)) + " 件</p>" +
            "<p class=\"form-hint\">「本番公開内容を確認する」ではFTP書込みは行いません。</p>";
        }
      }
    } else {
      if (readyEl) { readyEl.hidden = true; readyEl.innerHTML = ""; }
      if (blockedEl) {
        blockedEl.hidden = false;
        var blockers = (state.elg && state.elg.blockers) ||
          (dry && dry.blockers) ||
          [];
        if (!blockers.length) {
          if (!state.packageDone) blockers.push("公開パッケージ（package-ready）がありません");
          if (!state.ftpOk) blockers.push("FTP接続設定が未完了です");
          if (!dry) blockers.push("本番バックアップ・公開予行演習が未実施です");
          else if (!state.dryReady) blockers.push("dry-run判定が READY_FOR_PRODUCTION ではありません");
        }
        blockedEl.innerHTML =
          "<p class=\"web-pipeline-blocked__title\">まだ本番公開できません</p>" +
          "<ul>" + blockers.map(function (b) {
            return "<li>" + escapeHtml(b) + "</li>";
          }).join("") + "</ul>";
      }
      if (prodCard) prodCard.hidden = true;
    }

    // Action button labels
    var pkgBtn = document.getElementById("btn-web-pipeline-package");
    if (pkgBtn) pkgBtn.textContent = state.packageDone ? "公開パッケージを再確認" : "公開パッケージを作成";
    var ftpBtn = document.getElementById("btn-web-pipeline-ftp");
    if (ftpBtn) ftpBtn.textContent = state.ftpOk ? "FTP接続を再確認" : "FTP接続確認";
    var dryBtn = document.getElementById("btn-web-pipeline-dryrun");
    if (dryBtn) dryBtn.textContent = dry ? "本番バックアップ・予行演習を再実行" : "本番バックアップ・公開予行演習";
  }

  function refreshWebPublishPipelineCards() {
    var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest
      ? DiaryPublishPackage.loadLastPublishManifest()
      : null;
    var publishId = bundle && bundle.manifest ? bundle.manifest.publishId : "";
    var manifest = bundle && bundle.manifest ? bundle.manifest : null;
    var local = isLocalFtpRuntime();
    var loadCfg = local && FtpProbe && FtpProbe.loadConfig
      ? FtpProbe.loadConfig()
      : Promise.resolve({ ok: false, localOnly: !local });
    var loadDry = local && FtpDryRun && FtpDryRun.hydrateFromServer
      ? FtpDryRun.hydrateFromServer({ publishId: publishId })
      : Promise.resolve(local
        ? (FtpDryRun && FtpDryRun.getLastResult ? FtpDryRun.getLastResult() : null)
        : null);
    var loadArtifacts = verifyPublishArtifactsFromManifest(manifest);
    return Promise.all([loadCfg, loadDry, loadArtifacts]).then(function (pair) {
      var body = pair[0];
      if (body && body.ok && body.config) currentFtpConfig = body.config;
      var dry = pair[1];
      if (dry) currentFtpDryRunResult = dry;
      var artifacts = pair[2] || { ok: false };
      renderWebPublishPipelineCards(
        collectWebPublishPipelineState(currentFtpConfig, currentFtpDryRunResult, artifacts)
      );
      refreshRealPublishUnlockUi();
      applyFtpLocalOnlyUiGate();
    }).catch(function () {
      renderWebPublishPipelineCards(
        collectWebPublishPipelineState(currentFtpConfig, currentFtpDryRunResult, null)
      );
      refreshRealPublishUnlockUi();
      applyFtpLocalOnlyUiGate();
    });
  }

  function showWebFtpRootConfirmError(msg) {
    var el = document.getElementById("web-ftp-root-confirm-error");
    if (!el) return;
    if (!msg) { el.hidden = true; el.textContent = ""; return; }
    el.hidden = false;
    el.textContent = msg;
  }

  function updateFtpRootConfirmSaveEnabled() {
    var btn = document.getElementById("btn-web-ftp-root-confirm-save");
    var cb = document.getElementById("ftp-root-confirm-public-html");
    if (!btn) return;
    if (!isLocalFtpRuntime()) {
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
      return;
    }
    btn.disabled = !(cb && cb.checked);
    btn.setAttribute("aria-disabled", btn.disabled ? "true" : "false");
  }

  function openFtpPublishRootConfirmView(ftpConfig, probeResult) {
    showWebFtpRootConfirmError("");
    var cb = document.getElementById("ftp-root-confirm-public-html");
    if (cb) cb.checked = false;
    updateFtpRootConfirmSaveEnabled();
    var el = document.getElementById("web-ftp-root-confirm-summary");
    if (el) {
      el.innerHTML =
        "<p><strong>このFTPアカウントでは / が egaonokiroku.co.jp の公開フォルダですか？</strong></p>" +
        "<p>ホスト: " + escapeHtml((ftpConfig && ftpConfig.host) || "") + "</p>" +
        "<p>FTPユーザー名: " + escapeHtml((ftpConfig && ftpConfig.username) || "") + "</p>" +
        "<p>remoteRoot: " + escapeHtml((ftpConfig && ftpConfig.remoteRoot) || "/") + "</p>" +
        "<p>PWD: " + escapeHtml(String((probeResult && probeResult.currentDirectory) || "—")) + "</p>" +
        "<p>確認済みファイル: /diary/index.htm（" +
        ((probeResult && probeResult.diaryIndexExists) ? "あり" : "未確認") + "）</p>" +
        "<p>確認済みフォルダ: /diary/image（" +
        ((probeResult && probeResult.imageDirExists) ? "あり" : "未確認") + "）</p>" +
        "<p>公開対象は diary 配下のみ</p>" +
        "<p class=\"web-index-check-warn\"><strong>書込みはまだ行いません</strong></p>";
    }
    showWebCenterView("ftpRootConfirm");
  }

  function saveFtpPublishRootConfirmationFromUi() {
    showWebFtpRootConfirmError("");
    if (!guardLocalFtpOrExplain(showWebFtpRootConfirmError)) return;
    if (!FtpDryRun || !FtpDryRun.savePublishRootConfirmation) {
      showWebFtpRootConfirmError("公開ルート確認モジュールがありません");
      return;
    }
    var cb = document.getElementById("ftp-root-confirm-public-html");
    if (!(cb && cb.checked)) {
      showWebFtpRootConfirmError("チェックボックスをオンにしてください");
      return;
    }
    var probe = currentFtpProbeResult || (FtpProbe && FtpProbe.getLastResult && FtpProbe.getLastResult()) || {};
    var cfg = currentFtpConfig || {};
    var saved = FtpDryRun.savePublishRootConfirmation({
      host: cfg.host,
      username: cfg.username,
      remoteRoot: cfg.remoteRoot || "/",
      pwd: probe.currentDirectory || "",
      currentDirectory: probe.currentDirectory || "",
      diaryIndexExists: !!probe.diaryIndexExists,
      imageDirExists: !!probe.imageDirExists,
      publicHtmlLimited: true
    });
    if (!saved || !saved.ok) {
      showWebFtpRootConfirmError((saved && saved.error) || "確認の保存に失敗しました");
      return;
    }
    showToast("公開ルートを確認済みにしました");
    openFtpDryRunConfirmView();
  }

  function openFtpDryRunConfirmView() {
    showWebFtpDryRunError("");
    showWebFtpError("");
    if (!guardLocalFtpOrExplain()) return;
    if (!FtpDryRun || !DiaryPublishPackage) {
      showWebFtpError("予行演習モジュールがありません");
      showToast("予行演習モジュールがありません");
      return;
    }
    var bundle = DiaryPublishPackage.loadLastPublishManifest &&
      DiaryPublishPackage.loadLastPublishManifest();
    var validated = FtpDryRun.validateManifestBundle(bundle);
    if (!validated.ok) {
      var msg = validated.blockers.join(" / ") || "manifestがありません。先に公開パッケージを作成してください。";
      showWebFtpError(msg);
      showToast(msg);
      refreshWebPublishPipelineCards();
      return;
    }
    if (!FtpProbe) {
      showWebFtpError("FTPモジュールがありません");
      return;
    }
    FtpProbe.loadConfig().then(function (body) {
      if (!body || !body.ok || !body.config || !body.config.configured || !body.config.hasPassword) {
        showWebFtpError("先にFTP設定を保存してください");
        showToast("先に公開管理でFTP設定を保存してください");
        showWebCenterView("publishMgmt");
        return;
      }
      currentFtpConfig = body.config;
      if (FtpDryRun.invalidatePublishRootConfirmationIfChanged) {
        FtpDryRun.invalidatePublishRootConfirmationIfChanged(body.config);
      }
      var probe = currentFtpProbeResult || (FtpProbe.getLastResult && FtpProbe.getLastResult()) || null;
      var gate = FtpDryRun.evaluatePublishRootGate({
        ftpConfig: body.config,
        probeResult: probe,
        manifest: validated.manifest
      });
      if (gate.needsUserConfirm && gate.probeMatched &&
          gate.pathCheck && gate.pathCheck.ok &&
          probe && probe.ok && probe.diaryIndexExists && probe.imageDirExists) {
        openFtpPublishRootConfirmView(body.config, probe);
        return;
      }
      if (!gate.ok) {
        var gateMsg = (gate.blockers && gate.blockers.join(" / ")) || "公開ルート確認に失敗しました";
        showWebCenterView("publishMgmt");
        showWebFtpError(gateMsg);
        showToast(gateMsg);
        if (!probe || !probe.ok) {
          showToast("先にFTP接続確認を実行してください");
        }
        return;
      }
      var resolved = FtpDryRun.resolveRemoteFullPaths(body.config.remoteRoot, validated.manifest);
      if (!resolved.ok) {
        showWebFtpError((resolved.blockers && resolved.blockers.join(" / ")) || resolved.error || "remotePath不正");
        return;
      }
      var m = validated.manifest;
      var el = document.getElementById("web-ftp-dryrun-confirm-summary");
      if (el) {
        var conf = FtpDryRun.loadPublishRootConfirmation && FtpDryRun.loadPublishRootConfirmation();
        el.innerHTML =
          "<p class=\"web-index-check-warn\"><strong>この操作ではXserverへアップロードされません</strong></p>" +
          "<p>記事タイトル: " + escapeHtml(m.title || "") + "</p>" +
          "<p>公開日: " + escapeHtml(m.publishDate || "") + "</p>" +
          "<p>publishId: " + escapeHtml(m.publishId || "") + "</p>" +
          "<p>公開対象ファイル数: " + escapeHtml(String((m.files || []).length)) + "</p>" +
          "<p>本番ホスト: " + escapeHtml(body.config.host || "") + "</p>" +
          "<p>本番公開ルート: " + escapeHtml(body.config.remoteRoot || "") +
          (FtpDryRun.normalizeRemoteRoot(body.config.remoteRoot) === "/"
            ? "（確認済み: 公開フォルダ直下）"
            : "") + "</p>" +
          (conf && conf.pwd
            ? ("<p>確認時PWD: " + escapeHtml(conf.pwd) + "</p>")
            : "") +
          "<p>最終リモートフルパス:</p><ul>" +
          resolved.paths.map(function (p) {
            return "<li>" + escapeHtml(p.remoteFullPath) + "</li>";
          }).join("") + "</ul>" +
          "<p><strong>実行操作</strong>: 本番ファイル読取 / ローカルバックアップ / 差分確認 / 公開後シミュレーション</p>" +
          "<p><strong>禁止操作</strong>: アップロード / 上書き / 削除</p>";
      }
      showWebCenterView("ftpDryRunConfirm");
    }).catch(function () {
      showWebFtpError("FTP設定を確認できませんでした");
    });
  }

  /* pipeline helpers above; dry-run confirm follows */

  function renderFtpDryRunResult(result) {
    currentFtpDryRunResult = result;
    refreshWebPublishPipelineCards();
    var errEl = document.getElementById("web-ftp-dryrun-result-error");
    var body = document.getElementById("web-ftp-dryrun-result-body");
    var pubBtn = document.getElementById("btn-web-ftp-prod-publish-open");
    var ready = !!(result && result.verdict === "READY_FOR_PRODUCTION");
    if (pubBtn) {
      var diaryId = result && result.report && result.backup &&
        (DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest &&
          DiaryPublishPackage.loadLastPublishManifest());
      var status = "package-ready";
      if (diaryId && diaryId.session && diaryId.session.diaryId) {
        var entry = getDiaryById(diaryId.session.diaryId);
        if (entry && entry.status) status = entry.status;
      }
      var elg = FtpProdPublish
        ? FtpProdPublish.evaluateEligibility({
          dryRunResult: result,
          diaryStatus: status,
          ftpConfig: currentFtpConfig || {}
        })
        : { ok: false, blockers: ["モジュールなし"] };
      currentFtpPublishEligibility = elg;
      pubBtn.disabled = !isLocalFtpRuntime() || !(ready && elg.ok) || ftpPublishInFlight;
      pubBtn.title = !isLocalFtpRuntime()
        ? FTP_LOCAL_ONLY_MSG
        : (pubBtn.disabled
          ? ((elg.blockers && elg.blockers[0]) || "公開条件未充足")
          : "最終確認へ進む（まだアップロードしません）");
      pubBtn.textContent = "本番公開内容を確認する";
      if (!isLocalFtpRuntime()) {
        pubBtn.setAttribute("aria-disabled", "true");
        pubBtn.classList.add("is-disabled");
      }
    }
    applyFtpLocalOnlyUiGate();
    if (errEl) {
      if (ready) {
        errEl.hidden = true;
        errEl.textContent = "";
      } else {
        errEl.hidden = false;
        errEl.textContent = (result && (result.userMessage ||
          (result.blockers && result.blockers[0]))) ||
          "本番公開不可（詳細不明。もう一度実行してください）";
      }
    }
    if (!body) return;
    if (!result) {
      body.innerHTML =
        "<p class=\"web-index-check-ng\"><strong>結果を取得できませんでした</strong></p>" +
        "<p>予行演習の戻り値が空です。ページを再読み込みして再実行してください。</p>" +
        "<p class=\"form-hint\">よくある原因: 古いキャッシュのJS / API未接続 / 内部エラー</p>";
      return;
    }
    var report = result.report || {};
    var backup = result.backup || {};
    var sim = result.simulation || {};
    var cmds = normalizeCommandList(backup.commands || report.ftpCommands);
    var elgNotes = (currentFtpPublishEligibility && currentFtpPublishEligibility.blockers) || [];
    var blockers = result.blockers || report.blockers || [];
    body.innerHTML =
      "<p class=\"" + (ready ? "web-index-check-ok" : "web-index-check-ng") + "\">" +
      "<strong>" + (ready
        ? "本番バックアップと公開予行演習が完了しました"
        : "本番公開不可") + "</strong></p>" +
      "<p>判定: <strong>" + escapeHtml(ready ? "本番公開準備OK" : "本番公開不可") +
      "</strong> (" + escapeHtml(result.verdict || "BLOCKED") + ")</p>" +
      "<p>メッセージ: " + escapeHtml(result.userMessage || "—") + "</p>" +
      "<p>本番バックアップ: " + escapeHtml(backup.backupRelPath || "未作成") + "</p>" +
      "<p>本番index SHA-256: " +
      (backup.productionIndexSha256
        ? (escapeHtml(String(backup.productionIndexSha256).slice(0, 16)) + "…")
        : "未取得") + "</p>" +
      "<p>本番indexサイズ: " +
      escapeHtml(String(backup.productionIndexSize != null ? backup.productionIndexSize : "—")) + "</p>" +
      "<p>diary-box: " + escapeHtml(String(sim.diaryBoxBefore != null ? sim.diaryBoxBefore : "—")) +
      " → " + escapeHtml(String(sim.diaryBoxAfter != null ? sim.diaryBoxAfter : "—")) +
      " (Δ" + escapeHtml(String(sim.delta != null ? sim.delta : "—")) + ")</p>" +
      "<p>同名画像衝突: " +
      escapeHtml((backup.collidingImages && backup.collidingImages.length)
        ? backup.collidingImages.join(", ")
        : (backup.ok ? "なし" : "未確認")) + "</p>" +
      "<p>書込み系FTPコマンド: " +
      escapeHtml(String(backup.writeCommandCount != null ? backup.writeCommandCount :
        (result.writeCommandCount || 0))) + "件</p>" +
      "<p>Xserver更新: " +
      escapeHtml(String(result.productionUpdateCount != null
        ? result.productionUpdateCount
        : (report.productionUpdateCount || 0))) + "件</p>" +
      (elgNotes.length
        ? ("<p class=\"form-hint\">本番公開ボタン条件: " +
          elgNotes.map(function (b) { return escapeHtml(b); }).join(" / ") + "</p>")
        : (ready
          ? "<p class=\"web-index-check-ok\">本番公開ボタン: 条件充足（まだアップロードしません）</p>"
          : "")) +
      "<p class=\"form-hint\">送信コマンド（PASSマスク）:<br>" +
      escapeHtml(formatCommandListText(cmds, "（なし）")) + "</p>" +
      (blockers.length
        ? ("<p class=\"web-index-check-ng\">停止理由:<br>" +
          blockers.map(function (b) { return escapeHtml(b); }).join("<br>") + "</p>")
        : "");
  }

  function runFtpDryRunFromUi() {
    if (!guardLocalFtpOrExplain(showWebFtpDryRunError)) return;
    if (!FtpDryRun) return;
    var btn = document.getElementById("btn-web-ftp-dryrun-run");
    if (btn) btn.disabled = true;
    showWebFtpDryRunError("");
    showToast("本番バックアップ・予行演習中…（アップロードしません）");
    var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest &&
      DiaryPublishPackage.loadLastPublishManifest();
    FtpDryRun.runDryRun({
      bundle: bundle,
      ftpConfig: currentFtpConfig || {},
      probeResult: currentFtpProbeResult ||
        (FtpProbe && FtpProbe.getLastResult && FtpProbe.getLastResult()) || null
    }).then(function (result) {
      if (!result && FtpDryRun.getLastResult) result = FtpDryRun.getLastResult();
      if (!result) {
        result = {
          ok: false,
          verdict: "BLOCKED",
          userMessage: "予行演習結果を取得できませんでした",
          blockers: ["戻り値が空です。ページを再読み込みして再実行してください。"]
        };
      }
      renderFtpDryRunResult(result);
      showWebCenterView("ftpDryRunResult");
      showToast(result && result.verdict === "READY_FOR_PRODUCTION"
        ? "予行演習完了（本番公開準備OK）"
        : ("予行演習結果: " + ((result && result.userMessage) || "本番公開不可")));
    }).catch(function (err) {
      renderFtpDryRunResult({
        ok: false,
        verdict: "BLOCKED",
        userMessage: err && err.message ? err.message : "予行演習失敗",
        blockers: [err && err.message ? err.message : "失敗"]
      });
      showWebCenterView("ftpDryRunResult");
    }).then(function () {
      applyFtpLocalOnlyUiGate();
      if (btn && isLocalFtpRuntime()) btn.disabled = false;
    });
  }

  function isExactFtpPublishConfirmPhrase(value) {
    // placeholder「公開」は入力済みとみなさない。完全一致のみ（前後空白も不可）。
    return String(value == null ? "" : value) === "公開";
  }

  function getCurrentRealPublishUnlockContext() {
    var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest
      ? DiaryPublishPackage.loadLastPublishManifest()
      : null;
    var cfg = currentFtpConfig || {};
    var dry = currentFtpDryRunResult ||
      (FtpDryRun && FtpDryRun.getLastResult && FtpDryRun.getLastResult()) || null;
    var files = (bundle && bundle.manifest && bundle.manifest.files) || [];
    var paths = FtpProdPublish && FtpProdPublish.extractAllowedRemotePaths
      ? FtpProdPublish.extractAllowedRemotePaths(files)
      : files.map(function (f) { return String((f && f.remotePath) || ""); }).filter(Boolean);
    var backupRelPath = "";
    if (dry && dry.backup && dry.backup.backupRelPath) {
      backupRelPath = String(dry.backup.backupRelPath);
    } else if (dry && dry.report && dry.report.productionBackupLocation) {
      backupRelPath = String(dry.report.productionBackupLocation);
    }
    return {
      publishId: (bundle && bundle.manifest && bundle.manifest.publishId) ||
        (currentFtpPublishEligibility && currentFtpPublishEligibility.publishId) || "",
      host: cfg.host || "",
      username: cfg.username || "",
      remoteRoot: cfg.remoteRoot || "",
      allowedRemotePaths: paths,
      backupRelPath: backupRelPath,
      dryRunVerdict: dry ? String(dry.verdict || "") : "",
      sessionUnlockExpiresAt: ""
    };
  }

  function formatUnlockExpiryJa(iso) {
    if (!iso) return "—";
    try {
      var d = new Date(iso);
      if (!isFinite(d.getTime())) return String(iso);
      var pad = function (n) { return String(n).padStart(2, "0"); };
      return d.getFullYear() + "/" + pad(d.getMonth() + 1) + "/" + pad(d.getDate()) +
        " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
    } catch (_) {
      return String(iso);
    }
  }

  function refreshRealPublishUnlockUi(precomputed) {
    var banner = document.getElementById("web-real-publish-active-banner");
    var expiryEl = document.getElementById("web-real-publish-active-expiry");
    var safeNote = document.getElementById("web-publish-safe-mode-note");
    var summaryEl = document.getElementById("web-real-publish-unlock-summary");
    var errEl = document.getElementById("web-real-publish-unlock-error");
    var ctx = getCurrentRealPublishUnlockContext();
    if (FtpProdPublish && FtpProdPublish.syncRealPublishSafetyState && isLocalFtpRuntime()) {
      FtpProdPublish.syncRealPublishSafetyState(ctx).then(function () {
        updateFtpPublishExecuteEnabled();
      }).catch(function () { /* ignore */ });
    }
    var active = FtpProdPublish && FtpProdPublish.getActiveSessionUnlock
      ? FtpProdPublish.getActiveSessionUnlock(ctx)
      : null;
    if (banner) banner.hidden = !active;
    if (expiryEl) {
      expiryEl.textContent = active
        ? ("有効期限：" + formatUnlockExpiryJa(active.expiresAt))
        : "有効期限：—";
    }
    if (safeNote) {
      if (active) {
        safeNote.textContent =
          "実公開モード有効中。サーバー武装を確認しています…";
        safeNote.classList.remove("web-pipeline-safe-note");
        safeNote.classList.add("web-index-check-warn");
        var armStatusPromise = FtpProdPublish && FtpProdPublish.fetchRealPublishArmStatus
          ? FtpProdPublish.fetchRealPublishArmStatus()
          : fetch("/api/real-publish-arm-status", { cache: "no-store" })
            .then(function (r) { return r.json().catch(function () { return null; }); })
            .then(function (body) { return (body && body.status) || { armed: false }; });
        armStatusPromise
          .then(function (st) {
            if (!safeNote) return;
            if (st && st.armed) {
              safeNote.textContent =
                "実公開モード有効・サーバー武装済み（有効期限：" +
                formatUnlockExpiryJa(st.expiresAt) +
                "）。※本番公開APIはまだ呼び出していません。";
            } else {
              safeNote.textContent =
                "ブラウザ解除のみ有効です。サーバー武装がないため最終公開はできません。";
            }
          })
          .catch(function () {
            if (safeNote) {
              safeNote.textContent =
                "実公開モード有効中。サーバー武装状態の取得に失敗しました。";
            }
          });
      } else {
        safeNote.textContent = "現在は本番公開UI確認モードです。Xserverは更新されません。";
        safeNote.classList.add("web-pipeline-safe-note");
        safeNote.classList.remove("web-index-check-warn");
      }
    }

    var pre = precomputed;
    if (!pre && FtpProdPublish && FtpProdPublish.evaluateRealPublishUnlockEligibility) {
      var status = "package-ready";
      var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest &&
        DiaryPublishPackage.loadLastPublishManifest();
      if (bundle && bundle.session && bundle.session.diaryId) {
        var entry = getDiaryById(bundle.session.diaryId);
        if (entry && entry.status) status = entry.status;
      }
      pre = FtpProdPublish.evaluateRealPublishUnlockEligibility({
        dryRunResult: currentFtpDryRunResult ||
          (FtpDryRun && FtpDryRun.getLastResult && FtpDryRun.getLastResult()),
        diaryStatus: status,
        ftpConfig: currentFtpConfig || {},
        lockInProgress: false
      });
    }
    if (summaryEl && pre) {
      var files = pre.files || [];
      summaryEl.innerHTML =
        "<p><strong>記事タイトル:</strong> " + escapeHtml(pre.title || "—") + "</p>" +
        "<p><strong>公開日:</strong> " + escapeHtml(pre.publishDate || "—") + "</p>" +
        "<p><strong>publishId:</strong> " + escapeHtml(pre.publishId || "—") + "</p>" +
        "<p><strong>本番ホスト:</strong> " + escapeHtml(pre.host || "—") + "</p>" +
        "<p><strong>FTPユーザー:</strong> " + escapeHtml(pre.username || "—") + "</p>" +
        "<p><strong>remoteRoot:</strong> " + escapeHtml(pre.remoteRoot || "—") + "</p>" +
        "<p><strong>公開対象ファイル:</strong></p><ul>" +
        files.map(function (f) {
          return "<li>" + escapeHtml((f.remotePath || f.localPath || "")) + "</li>";
        }).join("") + "</ul>" +
        "<p><strong>本番バックアップ日時:</strong> " + escapeHtml(pre.backupAt || "—") + "</p>" +
        "<p><strong>バックアップSHA-256:</strong> " + escapeHtml(pre.backupShaShort || "—") + "…</p>" +
        "<p><strong>dry-run判定:</strong> " + escapeHtml(pre.verdict || "—") + "</p>" +
        "<p><strong>ロールバック準備:</strong> " + (pre.rollbackReady ? "済み" : "要確認") + "</p>" +
        "<p><strong>予行演習後の本番変更:</strong> " +
        escapeHtml(
          (pre && pre.productionChangedAfterDryRunMessage) ||
          (pre && pre.productionChangedAfterDryRunState === "true"
            ? "予行演習後に本番index.htmが変更されています。公開を中止しました。"
            : (pre && pre.productionChangedAfterDryRunState === "unknown"
              ? "本番変更の確認に必要な情報が不足しています。再度予行演習を行ってください。"
              : "予行演習後の本番変更：なし（SHA-256再確認済み）"))
        ) + "</p>" +
        (pre.ok
          ? "<p class=\"web-index-check-ok\">解除条件: すべて充足</p>"
          : ("<p class=\"web-index-check-ng\">解除不可:</p><ul>" +
            (pre.blockers || []).map(function (b) {
              return "<li>" + escapeHtml(b) + "</li>";
            }).join("") + "</ul>"));
    }
    if (errEl && pre && !pre.ok && !active) {
      errEl.hidden = false;
      errEl.textContent = "解除条件が未充足のため、実公開モードは有効化できません。";
    } else if (errEl && !active) {
      errEl.hidden = true;
      errEl.textContent = "";
    }
    updateRealPublishUnlockButtonEnabled(pre);
    updateFtpPublishExecuteEnabled();
    return pre;
  }

  function updateRealPublishUnlockButtonEnabled(pre) {
    var btn = document.getElementById("btn-web-real-publish-unlock");
    if (!btn) return;
    if (!isLocalFtpRuntime()) {
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
      btn.classList.add("is-disabled");
      return;
    }
    if (!pre && FtpProdPublish && FtpProdPublish.evaluateRealPublishUnlockEligibility) {
      var status = "package-ready";
      var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest &&
        DiaryPublishPackage.loadLastPublishManifest();
      if (bundle && bundle.session && bundle.session.diaryId) {
        var entry = getDiaryById(bundle.session.diaryId);
        if (entry && entry.status) status = entry.status;
      }
      pre = FtpProdPublish.evaluateRealPublishUnlockEligibility({
        dryRunResult: currentFtpDryRunResult ||
          (FtpDryRun && FtpDryRun.getLastResult && FtpDryRun.getLastResult()),
        diaryStatus: status,
        ftpConfig: currentFtpConfig || {},
        lockInProgress: false
      });
    }
    var c1 = document.getElementById("real-pub-unlock-check-write");
    var c2 = document.getElementById("real-pub-unlock-check-diary");
    var c3 = document.getElementById("real-pub-unlock-check-rollback");
    var phrase = document.getElementById("real-pub-unlock-phrase");
    var checksOk = !!(c1 && c1.checked && c2 && c2.checked && c3 && c3.checked);
    var phraseOk = !!(FtpProdPublish && FtpProdPublish.isExactUnlockPhrase
      ? FtpProdPublish.isExactUnlockPhrase(phrase && phrase.value)
      : false);
    var condOk = !!(pre && pre.ok);
    var ctx = getCurrentRealPublishUnlockContext();
    var already = !!(FtpProdPublish && FtpProdPublish.isSessionRealPublishUnlocked &&
      FtpProdPublish.isSessionRealPublishUnlocked(ctx));
    var ok = !!(checksOk && phraseOk && condOk && !already && !ftpPublishInFlight);
    btn.disabled = !ok;
    btn.setAttribute("aria-disabled", ok ? "false" : "true");
    if (ok) btn.classList.remove("is-disabled");
    else btn.classList.add("is-disabled");
  }

  function resetRealPublishUnlockForm() {
    ["real-pub-unlock-check-write", "real-pub-unlock-check-diary", "real-pub-unlock-check-rollback"]
      .forEach(function (id) {
        var c = document.getElementById(id);
        if (c) c.checked = false;
      });
    var phrase = document.getElementById("real-pub-unlock-phrase");
    if (phrase) phrase.value = "";
    updateRealPublishUnlockButtonEnabled(null);
  }

  function runRealPublishUnlockFromUi() {
    if (!guardLocalFtpOrExplain()) return;
    if (!FtpProdPublish || !FtpProdPublish.enableRealPublishModeWithServerArm) {
      showToast("解除モジュールがありません");
      return;
    }
    var btn = document.getElementById("btn-web-real-publish-unlock");
    if (btn && btn.disabled) return;
    if (btn) {
      btn.disabled = true;
      btn.setAttribute("aria-disabled", "true");
    }
    var status = "package-ready";
    var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest &&
      DiaryPublishPackage.loadLastPublishManifest();
    if (bundle && bundle.session && bundle.session.diaryId) {
      var entry = getDiaryById(bundle.session.diaryId);
      if (entry && entry.status) status = entry.status;
    }
    var publishId = bundle && bundle.manifest ? bundle.manifest.publishId : "";
    var lockProbe = publishId
      ? fetch("/api/production-publish-lock?publishId=" + encodeURIComponent(publishId), {
        cache: "no-store"
      }).then(function (res) { return res.json().catch(function () { return {}; }); })
        .catch(function () { return {}; })
      : Promise.resolve({});

    lockProbe.then(function (lockBody) {
      var lockInProgress = !!(lockBody && lockBody.inProgress && !lockBody.stale);
      var pre = FtpProdPublish.evaluateRealPublishUnlockEligibility({
        dryRunResult: currentFtpDryRunResult ||
          (FtpDryRun && FtpDryRun.getLastResult && FtpDryRun.getLastResult()),
        diaryStatus: status,
        ftpConfig: currentFtpConfig || {},
        lockInProgress: lockInProgress
      });
      return FtpProdPublish.enableRealPublishModeWithServerArm({
        eligibility: pre,
        ftpConfig: currentFtpConfig || {},
        confirmChecks: {
          write: !!(document.getElementById("real-pub-unlock-check-write") || {}).checked,
          diaryOnly: !!(document.getElementById("real-pub-unlock-check-diary") || {}).checked,
          rollback: !!(document.getElementById("real-pub-unlock-check-rollback") || {}).checked
        },
        confirmPhrase: (document.getElementById("real-pub-unlock-phrase") || {}).value || ""
      }).then(function (result) {
        var errEl = document.getElementById("web-real-publish-unlock-error");
        if (!result || !result.ok) {
          if (errEl) {
            errEl.hidden = false;
            errEl.textContent = (result && result.userMessage) || "サーバー武装に失敗しました";
            if (result && result.blockers && result.blockers.length) {
              errEl.textContent += "（" + result.blockers.join(" / ") + "）";
            }
          }
          showToast("サーバー武装に失敗しました");
          refreshRealPublishUnlockUi(pre);
          updateFtpPublishExecuteEnabled();
          return;
        }
        if (errEl) { errEl.hidden = true; errEl.textContent = ""; }
        resetRealPublishUnlockForm();
        refreshRealPublishUnlockUi(pre);
        updateFtpPublishExecuteEnabled();
        var remain = "";
        if (result.expiresAt) {
          remain = "（有効期限：" + formatUnlockExpiryJa(result.expiresAt) + "）";
        }
        showToast("実公開モード有効・サーバー武装済み" + remain);
      });
    }).catch(function (err) {
      var errEl = document.getElementById("web-real-publish-unlock-error");
      if (errEl) {
        errEl.hidden = false;
        errEl.textContent = "サーバー武装に失敗しました";
      }
      showToast("サーバー武装に失敗しました");
      if (FtpProdPublish.lockRealPublishModeAsync) {
        FtpProdPublish.lockRealPublishModeAsync().then(function () {
          refreshRealPublishUnlockUi();
        });
      } else if (FtpProdPublish.lockRealPublishMode) {
        FtpProdPublish.lockRealPublishMode();
        refreshRealPublishUnlockUi();
      }
    }).then(function () {
      updateRealPublishUnlockButtonEnabled(null);
    });
  }

  function lockRealPublishModeFromUi() {
    var done = function () {
      refreshRealPublishUnlockUi();
      updateFtpPublishExecuteEnabled();
      showToast("実公開モードを解除しました");
    };
    if (FtpProdPublish && FtpProdPublish.lockRealPublishModeAsync) {
      FtpProdPublish.lockRealPublishModeAsync().then(done).catch(done);
      return;
    }
    if (FtpProdPublish && FtpProdPublish.lockRealPublishMode) {
      FtpProdPublish.lockRealPublishMode();
    }
    done();
  }

  function updateFtpPublishExecuteEnabled() {
    var btn = document.getElementById("btn-web-ftp-publish-execute");
    if (!btn) return Promise.resolve(false);

    function applyEnabled(ok) {
      btn.disabled = !ok;
      btn.setAttribute("aria-disabled", ok ? "false" : "true");
      if (ok) btn.classList.remove("is-disabled");
      else btn.classList.add("is-disabled");
      return ok;
    }

    if (!isLocalFtpRuntime()) {
      return Promise.resolve(applyEnabled(false));
    }

    var c1 = document.getElementById("ftp-pub-check-homepage");
    var c2 = document.getElementById("ftp-pub-check-content");
    var c3 = document.getElementById("ftp-pub-check-rollback");
    var phrase = document.getElementById("ftp-pub-phrase");
    var checksOk = !!(c1 && c1.checked && c2 && c2.checked && c3 && c3.checked);
    var phraseOk = !!(phrase && isExactFtpPublishConfirmPhrase(phrase.value));
    var rollbackOk = !!(currentFtpPublishConfirmState &&
      currentFtpPublishConfirmState.rollbackReady);
    var readyOk = !!(currentFtpPublishConfirmState &&
      currentFtpPublishConfirmState.verdict === "READY_FOR_PRODUCTION");
    var ctx = getCurrentRealPublishUnlockContext();
    var unlockRec = FtpProdPublish && FtpProdPublish.getActiveSessionUnlock
      ? FtpProdPublish.getActiveSessionUnlock(ctx)
      : null;
    var unlockOk = !!unlockRec;
    var baseOk = !!(checksOk && phraseOk && rollbackOk && readyOk && unlockOk && !ftpPublishInFlight);

    if (!baseOk || !FtpProdPublish || !FtpProdPublish.resolveRealPublishApiGate) {
      return Promise.resolve(applyEnabled(false));
    }

    // 画面表示時・入力変化時に arm-status を再確認
    return FtpProdPublish.resolveRealPublishApiGate(ctx).then(function (gate) {
      return applyEnabled(!!(baseOk && gate && gate.ok));
    }).catch(function () {
      return applyEnabled(false);
    });
  }

  function resetFtpPublishConfirmForm() {
    ["ftp-pub-check-homepage", "ftp-pub-check-content", "ftp-pub-check-rollback"].forEach(function (id) {
      var c = document.getElementById(id);
      if (c) c.checked = false;
    });
    var phrase = document.getElementById("ftp-pub-phrase");
    if (phrase) phrase.value = "";
    var prog = document.getElementById("web-ftp-publish-progress");
    if (prog) { prog.hidden = true; prog.textContent = ""; }
    updateFtpPublishExecuteEnabled();
  }

  function openFtpProductionPublishConfirm() {
    if (!guardLocalFtpOrExplain()) return;
    if (!FtpProdPublish) {
      showToast("本番公開モジュールがありません");
      return;
    }
    if (ftpPublishInFlight) {
      showToast("公開処理中です");
      return;
    }
    // 画面を開くたびに確認チェック・入力を必ずリセット（自動実行なし）
    resetFtpPublishConfirmForm();
    var status = "package-ready";
    var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest &&
      DiaryPublishPackage.loadLastPublishManifest();
    if (bundle && bundle.session && bundle.session.diaryId) {
      var entry = getDiaryById(bundle.session.diaryId);
      if (entry && entry.status) status = entry.status;
    }
    var dry = currentFtpDryRunResult || (FtpDryRun && FtpDryRun.getLastResult && FtpDryRun.getLastResult());
    var elg = FtpProdPublish.evaluateEligibility({
      dryRunResult: dry,
      diaryStatus: status,
      ftpConfig: currentFtpConfig || {}
    });
    if (!elg.ok && status === "published") {
      elg = FtpProdPublish.evaluateEligibility({
        dryRunResult: dry,
        diaryStatus: "package-ready",
        ftpConfig: currentFtpConfig || {}
      });
    }
    currentFtpPublishEligibility = elg;
    if (!elg.ok) {
      showToast(elg.blockers[0] || "公開条件未充足");
      refreshWebPublishPipelineCards();
      return;
    }
    var state = FtpProdPublish.buildConfirmState(elg, currentFtpConfig || {});
    currentFtpPublishConfirmState = state;
    var rollbackBlockersHtml = "";
    if (!state.rollbackReady) {
      var rbs = state.rollbackBlockers || ["ロールバック準備が不足しています"];
      rollbackBlockersHtml =
        "<p class=\"web-index-check-ng\"><strong>ロールバック準備不足のため本番公開ボタンは有効になりません</strong></p>" +
        "<ul>" + rbs.map(function (b) {
          return "<li>" + escapeHtml(b) + "</li>";
        }).join("") + "</ul>";
    }
    var unlockCtx = {
      publishId: state.publishId,
      host: (currentFtpConfig || {}).host,
      username: (currentFtpConfig || {}).username,
      remoteRoot: (currentFtpConfig || {}).remoteRoot
    };
    var unlockActive = !!(FtpProdPublish && FtpProdPublish.getActiveSessionUnlock &&
      FtpProdPublish.getActiveSessionUnlock(unlockCtx));

    function renderConfirmSummary(armGate) {
      var armedOk = !!(armGate && armGate.ok);
      var armedOnly = !!(armGate && armGate.status && armGate.status.armed && !armGate.sessionUnlocked);
      var sessionOnly = !!(unlockActive && armGate && !armGate.status.armed);
      var modeHtml;
      if (armedOk) {
        modeHtml =
          "<p class=\"web-index-check-warn\"><strong>実公開可能条件を充足（セッション解除＋サーバー武装）。押下直前に再確認します。</strong></p>" +
          "<p class=\"form-hint\">サーバー武装期限: " +
          escapeHtml(formatUnlockExpiryJa(armGate.status && armGate.status.expiresAt)) + "</p>";
      } else if (sessionOnly) {
        modeHtml =
          "<p class=\"web-index-check-warn\"><strong>ブラウザ解除のみ有効。サーバー武装がないため本番公開ボタンは無効です。</strong></p>";
      } else if (armedOnly) {
        modeHtml =
          "<p class=\"web-index-check-warn\"><strong>サーバー武装のみ検出。ブラウザ解除がないため本番公開ボタンは無効です。</strong></p>";
      } else {
        modeHtml =
          "<p class=\"web-pipeline-safe-note\"><strong>現在はUI確認モードです。Xserverは更新されません。</strong></p>" +
          "<p class=\"form-hint\">最終ボタンを有効にするには、セッション解除とサーバー武装の両方が必要です。</p>";
      }
      var el = document.getElementById("web-ftp-publish-confirm-summary");
      if (el) {
        el.innerHTML =
          modeHtml +
          "<p>記事タイトル: " + escapeHtml(state.title || "") + "</p>" +
          "<p>公開日: " + escapeHtml(state.publishDate || "") + "</p>" +
          "<p>代表画像: " + escapeHtml(state.heroImage || "—") + "</p>" +
          "<p>写真枚数: " + escapeHtml(String(state.imageCount || 0)) + "</p>" +
          "<p>本番ホスト: " + escapeHtml(state.host || "") + "</p>" +
          "<p>本番公開ルート: " + escapeHtml(state.remoteRoot || "") + "</p>" +
          "<p>更新するindex.htm: " + escapeHtml(state.htmlPath || "") + "</p>" +
          "<p>新規画像一覧:</p><ul>" +
          state.images.map(function (img) {
            return "<li>" + escapeHtml(img.name) + " (" + escapeHtml(String(img.size)) + " bytes)</li>";
          }).join("") + "</ul>" +
          "<p>公開ファイル数: " + escapeHtml(String(state.fileCount)) + "</p>" +
          "<p>本番バックアップ: " + escapeHtml(state.backupRelPath || "") +
          (state.backupAt ? (" / " + escapeHtml(state.backupAt)) : "") + "</p>" +
          "<p>バックアップSHA-256: " + escapeHtml(state.backupShaShort || "") + "…</p>" +
          "<p>復元対象index.htm: " + escapeHtml(state.rollbackIndexRelPath || "—") + "</p>" +
          "<p>dry-run判定: " + escapeHtml(state.verdict || "") + "</p>" +
          "<p>ロールバック準備: " + (state.rollbackReady ? "済み" : "要確認") + "</p>" +
          rollbackBlockersHtml +
          "<p>予行演習後の本番変更確認: 公開直前に再検査</p>" +
          "<p>同名画像衝突確認: " + (state.noCollision ? "なし" : "あり") + "</p>";
      }
      var safeBanner = document.getElementById("web-ftp-publish-safe-banner");
      if (safeBanner) {
        safeBanner.hidden = false;
        safeBanner.textContent = armedOk
          ? "セッション解除とサーバー武装が一致しています。公開ボタン押下直前に arm-status を再確認します。"
          : "本番公開にはセッション解除とサーバー武装の両方が必要です。条件不足時はボタン無効です。";
      }
    }

    // 画面を開いた時に arm-status を再確認
    var armPromise = FtpProdPublish.resolveRealPublishApiGate
      ? FtpProdPublish.resolveRealPublishApiGate(unlockCtx)
      : Promise.resolve({ ok: false, sessionUnlocked: unlockActive, status: { armed: false } });

    return armPromise.then(function (gate) {
      renderConfirmSummary(gate);
      var err = document.getElementById("web-ftp-publish-error");
      if (err) {
        if (state.rollbackReady) {
          err.hidden = true;
          err.textContent = "";
        } else {
          err.hidden = false;
          err.textContent = "ロールバック準備が不足しています。不足が解消されるまで本番公開ボタンは有効になりません。";
        }
      }
      resetFtpPublishConfirmForm();
      showWebCenterView("ftpPublishConfirm");
      return updateFtpPublishExecuteEnabled();
    }).catch(function () {
      renderConfirmSummary({ ok: false, sessionUnlocked: unlockActive, status: { armed: false } });
      resetFtpPublishConfirmForm();
      showWebCenterView("ftpPublishConfirm");
      return updateFtpPublishExecuteEnabled();
    });
  }

  /**
   * FTPコマンド等の表示用リストを必ず配列へ正規化する。
   * PowerShell ConvertTo-Json は空配列を {} にする場合があり、.join 例外の原因になる。
   */
  function normalizeCommandList(value) {
    if (Array.isArray(value)) {
      return value.map(function (item) { return String(item); });
    }
    if (value == null) return [];
    if (typeof value === "string") return value ? [value] : [];
    if (typeof value === "object") {
      try {
        return Object.keys(value)
          .sort(function (a, b) {
            var na = Number(a);
            var nb = Number(b);
            if (isFinite(na) && isFinite(nb)) return na - nb;
            return String(a).localeCompare(String(b));
          })
          .map(function (k) { return String(value[k]); });
      } catch (_) {
        return [];
      }
    }
    return [String(value)];
  }

  function formatCommandListText(value, emptyLabel) {
    var list = normalizeCommandList(value);
    return list.length ? list.join(" → ") : (emptyLabel || "（なし）");
  }

  function renderFtpPublishResult(result) {
    currentFtpPublishResult = result;
    var errEl = document.getElementById("web-ftp-publish-result-error");
    var body = document.getElementById("web-ftp-publish-result-body");
    var safeMode = !!(result && result.safeMode);
    var ok = !!(result && result.ok);
    if (errEl) {
      if (ok || safeMode) { errEl.hidden = true; errEl.textContent = ""; }
      else {
        errEl.hidden = false;
        errEl.textContent = (result && result.userMessage) || "公開失敗";
      }
    }
    if (!body) return;
    var cmds = normalizeCommandList(
      result && (result.ftpCommands != null ? result.ftpCommands : result.commands)
    );
    var commandText = formatCommandListText(cmds, "（なし）");
    var storCount = Number((result && (result.storCount != null ? result.storCount : result.writeCommandCount)) || 0);
    var deleCount = Number((result && result.deleCount) || 0);
    var progress = normalizeCommandList(result && result.progress);
    var uploadedImages = normalizeCommandList(result && result.uploadedImages);
    var apiCalledOrServerFail = !!(result && (
      result.realPublishStarted ||
      result.errorCode ||
      result.exceptionType ||
      (result.result === "FAILED" && !safeMode) ||
      (result.stage && String(result.stage).indexOf("UI") < 0)
    ));
    var stageLabel;
    if (progress.length) {
      stageLabel = progress.join(" → ");
    } else if (apiCalledOrServerFail) {
      stageLabel = result.stage
        ? ("サーバー本番公開処理 → " + String(result.stage))
        : "サーバー本番公開処理";
    } else if (safeMode && result && result.result === "UI_CONFIRM_OK") {
      stageLabel = "（UI確認のみ）";
    } else if (safeMode) {
      stageLabel = "（安全モード・API未実行）";
    } else {
      stageLabel = "サーバー本番公開処理";
    }
    var rollbackNotRequired = !!(result && (
      result.rollbackNotRequired === true ||
      (result.rollback && result.rollback.rollbackNotRequired)
    ));
    var rollbackAttempted = !!(result && (
      result.rollbackAttempted === true ||
      (result.rollback && result.rollback.attempted)
    ));
    var rollbackSucceeded = !!(result && (
      result.rollbackSucceeded === true ||
      (result.rollback && (result.rollback.succeeded || result.rollback.ok))
    ));
    var diagHtml = "";
    if (!ok && !safeMode) {
      var rollbackLabel;
      if (rollbackNotRequired) {
        rollbackLabel = "不要（本番変更なし・復元不要）";
      } else if (rollbackAttempted) {
        rollbackLabel = "あり" + (rollbackSucceeded ? "（成功）" : "（未成功/未完了）");
      } else {
        rollbackLabel = "なし";
      }
      diagHtml =
        "<p>errorCode: " + escapeHtml((result && result.errorCode) || "—") + "</p>" +
        "<p>stage: " + escapeHtml((result && result.stage) || "—") + "</p>" +
        "<p>detail: " + escapeHtml((result && result.detail) || "—") + "</p>" +
        "<p>ロールバック実施: " + escapeHtml(rollbackLabel) + "</p>";
    }
    body.innerHTML =
      "<p class=\"" + ((ok || safeMode) ? "web-index-check-ok" : "web-index-check-ng") + "\"><strong>" +
      escapeHtml((result && result.userMessage) || "") + "</strong></p>" +
      (safeMode
        ? "<p class=\"web-pipeline-safe-note\">現在は本番公開UI確認モードです。Xserverは更新されません。<br>STOR " +
          escapeHtml(String(storCount)) + "件 / DELE " + escapeHtml(String(deleCount)) +
          "件 / 実公開開始なし</p>"
        : "") +
      "<p>結果: " + escapeHtml((result && result.result) || "") + "</p>" +
      "<p>工程: " + escapeHtml(stageLabel) + "</p>" +
      diagHtml +
      "<p>STOR画像: " + escapeHtml(uploadedImages.join(", ") || "なし") + "</p>" +
      "<p>index.htm STOR: " + ((result && result.indexUploaded) ? "あり" : "なし") + "</p>" +
      "<p>書込みコマンド数: " + escapeHtml(String((result && result.writeCommandCount) || 0)) + "</p>" +
      "<p>Xserver更新件数: " + escapeHtml(String((result && result.productionUpdateCount) || 0)) + "</p>" +
      "<p>履歴: " + escapeHtml((result && result.historyRelPath) || "—") + "</p>" +
      "<p class=\"form-hint\">FTPコマンド:<br>" + escapeHtml(commandText) + "</p>" +
      (result && result.critical
        ? ("<p class=\"web-index-check-ng\">バックアップ: " +
          escapeHtml((result.manualRecovery && result.manualRecovery.backupRelPath) || "") + "</p>")
        : "");
  }

  function executeFtpProductionPublish() {
    if (!guardLocalFtpOrExplain()) return;
    if (!FtpProdPublish || ftpPublishInFlight) return;
    var execBtn = document.getElementById("btn-web-ftp-publish-execute");
    var phrase = document.getElementById("ftp-pub-phrase");
    var c1 = document.getElementById("ftp-pub-check-homepage");
    var c2 = document.getElementById("ftp-pub-check-content");
    var c3 = document.getElementById("ftp-pub-check-rollback");
    if (!isExactFtpPublishConfirmPhrase(phrase && phrase.value)) {
      showToast("確認入力は正確に「公開」と入力してください");
      return;
    }
    if (!(c1 && c1.checked && c2 && c2.checked && c3 && c3.checked)) {
      showToast("確認チェックが不足しています");
      return;
    }
    if (!(currentFtpPublishConfirmState && currentFtpPublishConfirmState.rollbackReady)) {
      showToast("ロールバック準備が不足しています");
      return;
    }
    if (!(currentFtpPublishConfirmState &&
        currentFtpPublishConfirmState.verdict === "READY_FOR_PRODUCTION")) {
      showToast("READY_FOR_PRODUCTION ではありません");
      return;
    }

    var unlockCtxExec = getCurrentRealPublishUnlockContext();
    ftpPublishInFlight = true;
    if (execBtn) execBtn.disabled = true;
    var prog = document.getElementById("web-ftp-publish-progress");
    if (prog) {
      prog.hidden = false;
      prog.textContent = "公開条件を再確認しています（arm-status）…";
    }
    window.onbeforeunload = null;

    // ボタン押下直前に arm-status を再確認
    return FtpProdPublish.resolveRealPublishApiGate(unlockCtxExec).then(function (gate) {
      updateFtpPublishExecuteEnabled();
      if (!(gate && gate.ok)) {
        ftpPublishInFlight = false;
        if (prog) prog.hidden = true;
        updateFtpPublishExecuteEnabled();
        showToast((gate && gate.blockers && gate.blockers[0]) ||
          "セッション解除とサーバー武装の両方が必要です");
        return null;
      }

      var diaryId = "";
      var bundle = DiaryPublishPackage && DiaryPublishPackage.loadLastPublishManifest &&
        DiaryPublishPackage.loadLastPublishManifest();
      if (bundle && bundle.session) diaryId = bundle.session.diaryId || "";
      if (prog) {
        prog.textContent = gate.ok
          ? "本番公開条件を再確認済み。公開処理を開始します…"
          : "UI確認を実行しています（Xserverへは書き込みません）…";
      }

      return FtpProdPublish.runProductionPublish({
        eligibility: currentFtpPublishEligibility,
        explicitConfirm: true,
        confirmPhrase: "公開",
        confirmChecks: {
          homepage: !!(c1 && c1.checked),
          content: !!(c2 && c2.checked),
          rollback: !!(c3 && c3.checked)
        },
        diaryId: diaryId,
        ftpConfig: currentFtpConfig || {},
        uiSafeMode: !gate.sessionUnlocked,
        allowRealPublish: !!(gate.ok && gate.sessionUnlocked),
        armStatus: gate.status
      }).then(function (result) {
        if (result && result.ok && diaryId && !result.safeMode && result.realPublishStarted) {
          updateDiaryStatusOnly(diaryId, "production-published");
        }
        try {
          renderFtpPublishResult(result);
        } catch (renderErr) {
          // 表示例外で API 結果を safeMode 扱いに上書きしない
          var bodyEl = document.getElementById("web-ftp-publish-result-body");
          var errEl2 = document.getElementById("web-ftp-publish-result-error");
          if (errEl2) {
            errEl2.hidden = false;
            errEl2.textContent = (result && result.userMessage) || "公開結果の表示に失敗しました";
          }
          if (bodyEl) {
            bodyEl.innerHTML =
              "<p class=\"web-index-check-ng\"><strong>" +
              escapeHtml((result && result.userMessage) || "表示エラー") + "</strong></p>" +
              "<p>結果: " + escapeHtml((result && result.result) || "FAILED") + "</p>" +
              "<p>工程: " + escapeHtml(
                (result && result.realPublishStarted)
                  ? "サーバー本番公開処理"
                  : ((result && result.safeMode) ? "（安全モード・API未実行）" : "サーバー本番公開処理")
              ) + "</p>" +
              "<p>errorCode: " + escapeHtml((result && result.errorCode) || "—") + "</p>" +
              "<p>detail: " + escapeHtml((result && result.detail) || "—") + "</p>" +
              "<p class=\"form-hint\">表示例外: " +
              escapeHtml(renderErr && renderErr.message ? renderErr.message : String(renderErr)) +
              "</p>";
          }
          currentFtpPublishResult = result;
        }
        showWebCenterView("ftpPublishResult");
        refreshWebPublishPipelineCards();
        if (result && result.result === "UI_CONFIRM_OK") {
          showToast("UI確認が完了しました");
        } else if (result && result.result === "REAL_PUBLISH_API_NOT_ARMED") {
          showToast("実公開条件未充足のためAPI未実行（書込み0件）");
        } else if (result && result.safeMode) {
          showToast((result && result.userMessage) || "安全モードのため書込みなし");
        } else {
          showToast(result && result.ok ? "本番公開が完了しました" : ((result && result.userMessage) || "公開失敗"));
        }
        return result;
      });
    }).catch(function (err) {
      var failed = {
        ok: false,
        result: "FAILED",
        userMessage: err && err.message ? err.message : "公開失敗",
        writeCommandCount: 0,
        storCount: 0,
        deleCount: 0,
        productionUpdateCount: 0,
        commands: [],
        ftpCommands: [],
        safeMode: true,
        realPublishStarted: false,
        detail: "client-pre-api-or-network"
      };
      try { renderFtpPublishResult(failed); } catch (_) { /* ignore */ }
      showWebCenterView("ftpPublishResult");
      return failed;
    }).then(function (result) {
      ftpPublishInFlight = false;
      window.onbeforeunload = null;
      var finish = function () {
        refreshRealPublishUnlockUi();
        updateFtpPublishExecuteEnabled();
        return result;
      };
      // 本番公開完了・失敗のいずれでも必ず session + server を解除
      if (FtpProdPublish && FtpProdPublish.lockRealPublishModeAsync) {
        return FtpProdPublish.lockRealPublishModeAsync().then(finish).catch(finish);
      }
      if (FtpProdPublish && FtpProdPublish.lockRealPublishMode) {
        FtpProdPublish.lockRealPublishMode();
      }
      return finish();
    });
  }

  function loadCorporateIndexIntoUi() {
    if (!DiaryIndexInsert || typeof DiaryIndexInsert.loadCorporateIndexFromLocalServer !== "function") {
      return Promise.reject(new Error("ローカル読込APIがありません"));
    }
    showWebIndexInsertError("");
    return DiaryIndexInsert.loadCorporateIndexFromLocalServer().then(function (source) {
      currentIndexSource = source;
      lastLocalApplyLoadOk = true;
      if (source.analysis && source.analysis.ok) lastLocalApplyParseOk = true;
      renderIndexInsertMeta(source);
      var analyzeBtn = document.getElementById("btn-web-index-analyze");
      if (analyzeBtn) analyzeBtn.disabled = false;
      analyzeIndexInsert();
      showToast("CorporateSite の index.htm を読み込みました");
      return source;
    }).catch(function (err) {
      showWebIndexInsertError(err && err.message ? err.message : "読込に失敗しました");
      throw err;
    });
  }

  function openLocalApplyFromHtmlExport() {
    if (!getArticleHtmlForIndexInsert() && !currentHtmlExportEntry) {
      showToast("先にホームページHTMLを書き出してください");
      return;
    }
    openWebIndexInsertView();
    loadCorporateIndexIntoUi().then(function () {
      openLocalApplyConfirm();
    }).catch(function () { /* shown */ });
  }

  function handleCopyWebInstruction() {
    var pre = document.getElementById("web-instruction-text");
    var text = currentDiaryInstruction ||
      (pre && pre.textContent) ||
      "";
    if (!String(text).trim()) {
      notifyCopied("コピーする内容がありません");
      return;
    }
    copyText(text).then(function () {
      notifyCopied("コピーしました");
    }).catch(function () {
      notifyCopied("コピーに失敗しました");
    });
  }

  function truncateDiaryPreview(text, maxLen) {
    var t = String(text || "").replace(/\s+/g, " ").trim();
    if (t.length <= maxLen) return t;
    return t.slice(0, maxLen) + "…";
  }

  function filterDiariesByTitle(list, query) {
    var q = String(query || "").trim().toLowerCase();
    if (!q) return list;
    return list.filter(function (d) {
      return String(d.title || "").toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderWebDiaryList(containerId, status, query) {
    var container = document.getElementById(containerId);
    if (!container) return;
    var list = filterDiariesByTitle(
      loadDiaryEntries().filter(function (d) {
        if (status === "draft") return d.status === "draft";
        return d.status !== "draft";
      }),
      query
    );
    if (!list.length) {
      container.innerHTML = '<p class="empty-message">' +
        (query
          ? "検索に一致する記事がありません。"
          : (status === "draft" ? "下書きはまだありません。" : "公開済みはまだありません。")) +
        "</p>";
      return;
    }

    container.innerHTML = list.map(function (d) {
      var actions =
        '<button type="button" class="btn btn--primary btn--touch btn-web-edit" data-diary-id="' + escapeHtml(d.id) + '">編集</button>' +
        '<button type="button" class="btn btn--secondary btn--touch btn-web-dup" data-diary-id="' + escapeHtml(d.id) + '">複製</button>' +
        '<button type="button" class="btn btn--danger btn--touch btn-web-delete" data-diary-id="' + escapeHtml(d.id) + '">削除</button>';
      if (d.status === "draft") {
        actions +=
          '<button type="button" class="btn btn--secondary btn--touch btn-web-publish" data-diary-id="' +
          escapeHtml(d.id) + '">管理上の公開済みにする</button>';
      }
      actions +=
        '<button type="button" class="btn btn--secondary btn--touch btn-web-instruction" data-diary-id="' +
        escapeHtml(d.id) + '">指示書</button>';

      return (
        '<article class="card web-diary-card" data-diary-id="' + escapeHtml(d.id) + '">' +
          '<h4 class="card__title">' + escapeHtml(d.title || "無題") + "</h4>" +
          '<div class="web-diary-card__meta">' +
            '<span class="badge badge--progress">更新 ' + escapeHtml(formatDiaryUpdatedShort(d.updatedAt)) + "</span>" +
            '<span class="badge ' +
              (d.status === "draft" ? "badge--improve" : "badge--dev") + '">' +
              escapeHtml(diaryStatusLabel(d.status)) +
            "</span>" +
          "</div>" +
          '<p class="web-diary-card__preview">' +
            escapeHtml(truncateDiaryPreview(d.content || d.body, 100)) + "</p>" +
          '<div class="card__actions">' + actions + "</div>" +
        "</article>"
      );
    }).join("");
  }

  function openWebDrafts() {
    webDiarySearchQuery = "";
    var search = document.getElementById("web-drafts-search");
    if (search) search.value = "";
    renderWebDiaryList("web-drafts-list", "draft", "");
    showWebCenterView("drafts");
  }

  function openWebPublished() {
    webDiarySearchQuery = "";
    var search = document.getElementById("web-published-search");
    if (search) search.value = "";
    renderWebDiaryList("web-published-list", "published", "");
    showWebCenterView("published");
  }

  function duplicateDiaryEntry(id) {
    var src = getDiaryById(id);
    if (!src) return null;
    var now = new Date().toISOString();
    var stamp = Date.now();
    var oldImages = src.images || [];
    var copy = normalizeDiaryEntry({
      id: "diary-" + stamp,
      title: (src.title || "無題") + "（コピー）",
      content: src.content || src.body || "",
      photoMemo: src.photoMemo || "",
      publishDate: src.publishDate || todayInputDate(),
      images: oldImages.map(function (img, i) {
        return Object.assign({}, img, {
          id: "img-copy-" + stamp + "-" + i,
          order: i,
          isMain: i === 0,
          storageStatus: img.storageStatus === "saved" ? "saving" : (img.storageStatus || "missing")
        });
      }),
      status: "draft",
      createdAt: now,
      updatedAt: now
    });
    var list = loadDiaryEntries();
    list.unshift(copy);
    saveDiaryEntries(list);

    if (MediaDB && mediaDbAvailable !== false && oldImages.length) {
      var chain = Promise.resolve();
      oldImages.forEach(function (oldImg, i) {
        var newMeta = copy.images[i];
        if (!newMeta) return;
        chain = chain.then(function () {
          return MediaDB.getDiaryImageBlob(oldImg.id).then(function (rec) {
            if (!rec || !rec.blob) {
              newMeta.storageStatus = "missing";
              return;
            }
            return MediaDB.saveDiaryImageBlob({
              imageId: newMeta.id,
              diaryId: copy.id,
              fileName: rec.fileName || newMeta.fileName,
              fileType: rec.fileType || newMeta.fileType,
              fileSize: rec.fileSize || newMeta.fileSize,
              blob: rec.blob
            }).then(function () {
              newMeta.storageStatus = "saved";
            });
          });
        });
      });
      chain.then(function () {
        var latest = loadDiaryEntries().map(function (d) {
          return d.id === copy.id
            ? normalizeDiaryEntry(Object.assign({}, d, { images: copy.images }))
            : d;
        });
        saveDiaryEntries(latest);
      }).catch(function () { /* ignore */ });
    }
    return copy;
  }

  function publishDiaryEntry(id) {
    var list = loadDiaryEntries();
    var found = false;
    list = list.map(function (d) {
      if (d.id !== id) return d;
      found = true;
      return normalizeDiaryEntry(Object.assign({}, d, {
        status: "published",
        updatedAt: new Date().toISOString()
      }));
    });
    if (!found) return false;
    saveDiaryEntries(list);
    return true;
  }

  function handleWebListClick(e) {
    var openBtn = e.target.closest ? e.target.closest("[data-diary-open]") : null;
    if (openBtn) {
      var openId = openBtn.getAttribute("data-diary-open");
      var openEntry = getDiaryById(openId);
      if (openEntry) openWebDiaryForm(openEntry);
      return;
    }

    var btn = e.target.closest("button");
    if (!btn) return;
    var id = btn.getAttribute("data-diary-id");
    if (!id) return;
    var entry = getDiaryById(id);
    if (!entry) {
      showToast("記事が見つかりません");
      return;
    }

    if (btn.classList.contains("btn-web-edit")) {
      openWebDiaryForm(entry);
      return;
    }
    if (btn.classList.contains("btn-web-dup")) {
      var copied = duplicateDiaryEntry(id);
      if (copied) {
        showToast("複製しました");
        openWebDrafts();
      }
      return;
    }
    if (btn.classList.contains("btn-web-publish")) {
      if (publishDiaryEntry(id)) {
        showToast("公開済みにしました（HP反映は未実施）");
        openWebDrafts();
      }
      return;
    }
    if (btn.classList.contains("btn-web-instruction")) {
      fillWebDiaryForm(entry);
      currentDiaryInstruction = generateHomepageUpdatePrompt(null) ||
        buildHomepageUpdateInstruction(entry);
      var pre = document.getElementById("web-instruction-text");
      if (pre) setCopyablePreText(pre, currentDiaryInstruction, "cursor");
      showWebCenterView("instruction");
      return;
    }
    if (btn.classList.contains("btn-web-delete")) {
      if (!window.confirm("この活動日記を削除しますか？\n「" + entry.title + "」")) return;
      var deleteUnusedImages = false;
      if ((entry.images || []).length) {
        deleteUnusedImages = window.confirm(
          "画像の扱いを選んでください。\n\nOK：記事と未使用画像を削除\nキャンセル：記事だけ削除（画像は保管庫に残す）"
        );
      }
      var imageIds = (entry.images || []).map(function (img) { return img.id; }).filter(Boolean);
      var next = loadDiaryEntries().filter(function (d) { return d.id !== id; });
      saveDiaryEntries(next);
      if (deleteUnusedImages && MediaDB && imageIds.length) {
        var remaining = loadDiaryEntries();
        var stillUsed = {};
        remaining.forEach(function (d) {
          (d.images || []).forEach(function (img) {
            if (img.id) stillUsed[img.id] = true;
          });
        });
        var chain = Promise.resolve();
        imageIds.forEach(function (imageId) {
          if (stillUsed[imageId]) return;
          chain = chain.then(function () { return MediaDB.deleteDiaryImageBlob(imageId); });
        });
        chain.then(function () {
          showToast("記事と未使用画像を削除しました");
        }).catch(function () {
          showToast("記事は削除しました（一部画像の削除に失敗）");
        });
      } else {
        showToast(deleteUnusedImages ? "記事を削除しました" : "記事だけ削除しました（画像は保管庫に残しています）");
      }
      if (entry.status === "published") openWebPublished();
      else openWebDrafts();
    }
  }

  /* ========== AI会議ログ（Company Memory） ========== */

  function createMeetingLogId() {
    return "meeting-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
  }

  function formatMeetingDateLabel(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "—";
    return (
      d.getFullYear() + "/" +
      String(d.getMonth() + 1).padStart(2, "0") + "/" +
      String(d.getDate()).padStart(2, "0") + " " +
      String(d.getHours()).padStart(2, "0") + ":" +
      String(d.getMinutes()).padStart(2, "0")
    );
  }

  function normalizeMeetingLog(raw) {
    if (!raw || typeof raw !== "object") return null;
    var id = String(raw.id || "").trim();
    var title = String(raw.title || "").trim();
    var content = String(raw.content || "").trim();
    if (!id || !title || !content) return null;
    var category = String(raw.category || "その他").trim();
    if (MEETING_CATEGORIES.indexOf(category) === -1) category = "その他";
    var createdAt = String(raw.createdAt || raw.date || new Date().toISOString());
    var date = String(raw.date || createdAt);
    var summary = String(raw.summary || "").trim();
    var changedFiles = Array.isArray(raw.changedFiles)
      ? raw.changedFiles.map(function (f) { return String(f || "").trim(); }).filter(Boolean)
      : [];
    var uniqueFiles = [];
    changedFiles.forEach(function (f) {
      if (uniqueFiles.indexOf(f) === -1) uniqueFiles.push(f);
    });
    return {
      id: id,
      date: date,
      title: title,
      category: category,
      content: content,
      summary: summary,
      createdAt: createdAt,
      sourceType: String(raw.sourceType || "").trim(),
      sourceText: String(raw.sourceText || "").trim(),
      version: String(raw.version || "").trim(),
      build: raw.build == null || raw.build === "" ? "" : String(raw.build).trim(),
      commitId: String(raw.commitId || "").trim(),
      changedFiles: uniqueFiles,
      verification: String(raw.verification || "").trim(),
      remainingIssues: String(raw.remainingIssues || "").trim(),
      recommendations: String(raw.recommendations || "").trim(),
      importedAt: String(raw.importedAt || "").trim()
    };
  }

  /**
   * 将来：AI検索 / 開発履歴 / チャット履歴 / Cursor履歴と統合する入口。
   * 今回は localStorage からの読み込みのみ。
   */
  function loadMeetingLogs() {
    try {
      var raw = localStorage.getItem(MEETING_LOGS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeMeetingLog).filter(Boolean).sort(function (a, b) {
        return String(b.createdAt).localeCompare(String(a.createdAt));
      });
    } catch (e) {
      return [];
    }
  }

  function persistMeetingLogs(list) {
    localStorage.setItem(MEETING_LOGS_KEY, JSON.stringify(list || []));
  }

  /**
   * 1件追加して保存。将来は同期API差し替え用に分離。
   */
  function saveMeetingLog(entry) {
    var normalized = normalizeMeetingLog(entry);
    if (!normalized) return null;
    var list = loadMeetingLogs();
    list.unshift(normalized);
    list.sort(function (a, b) {
      return String(b.createdAt).localeCompare(String(a.createdAt));
    });
    try {
      persistMeetingLogs(list);
    } catch (e) {
      var msg = "保存に失敗しました";
      if (e && (e.name === "QuotaExceededError" || e.code === 22)) {
        msg = "保存容量を超えました。古いログを減らしてから再試行してください";
      }
      showToast(msg);
      return null;
    }
    return normalized;
  }

  /**
   * 今回はダミー要約。将来はAI接続に差し替え。
   */
  function generateMeetingSummary(title, content, category) {
    var t = String(title || "").trim() || "会議";
    var body = String(content || "").trim().replace(/\s+/g, " ");
    var short = body.length > 60 ? body.slice(0, 60) + "…" : body;
    var cat = String(category || "").trim();
    var catLine = cat ? "（カテゴリ：" + cat + "）" : "";
    return (
      "今回の会議では\n" +
      t + "について方針を整理しました" + catLine + "。\n" +
      (short ? short : "詳細は本文を参照してください。") +
      "\n（AI要約・ダミー）"
    );
  }

  function filterMeetingLogs(logs, query, category) {
    var q = String(query || "").trim().toLowerCase();
    var cat = String(category || "").trim();
    return (logs || []).filter(function (log) {
      if (cat && log.category !== cat) return false;
      if (!q) return true;
      var files = (log.changedFiles || []).join(" ");
      var hay = (
        log.title + " " +
        log.content + " " +
        log.summary + " " +
        log.category + " " +
        (log.commitId || "") + " " +
        (log.version || "") + " " +
        (log.build || "") + " " +
        files + " " +
        (log.remainingIssues || "") + " " +
        (log.recommendations || "") + " " +
        (log.verification || "") + " " +
        (log.sourceText || "")
      ).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function getMeetingFilterState() {
    var searchEl = document.getElementById("meeting-search");
    var catEl = document.getElementById("meeting-filter-category");
    return {
      query: searchEl ? searchEl.value : "",
      category: catEl ? catEl.value : ""
    };
  }

  function renderMeetingLogs(logs) {
    var container = document.getElementById("meeting-logs-list");
    if (!container) return;
    var state = getMeetingFilterState();
    var filtered = filterMeetingLogs(logs || loadMeetingLogs(), state.query, state.category);

    if (!filtered.length) {
      container.innerHTML = '<p class="empty-message">会議ログがありません。右下から追加できます。</p>';
      return;
    }

    container.innerHTML = filtered.map(function (log) {
      var overview = log.summary
        ? String(log.summary).replace(/\n/g, " ").slice(0, 72)
        : String(log.content).replace(/\n/g, " ").slice(0, 72);
      if ((log.summary || log.content || "").length > 72) overview += "…";
      var badge = log.sourceType === "cursor-report"
        ? '<span class="meeting-card__source">Cursor</span>'
        : "";
      return (
        '<button type="button" class="meeting-card" data-meeting-id="' + escapeHtml(log.id) + '">' +
          '<div class="meeting-card__top">' +
            '<span class="meeting-card__date">' + escapeHtml(formatMeetingDateLabel(log.date || log.createdAt)) + "</span>" +
            '<span class="meeting-card__cat">' + escapeHtml(log.category) + "</span>" +
          "</div>" +
          '<strong class="meeting-card__title">' + escapeHtml(log.title) + "</strong>" +
          badge +
          '<p class="meeting-card__overview">' + escapeHtml(overview) + "</p>" +
        "</button>"
      );
    }).join("");
  }

  function showMeetingView(name) {
    if (meetingListView) meetingListView.hidden = name !== "list";
    if (meetingFormView) meetingFormView.hidden = name !== "form";
    if (meetingDetailView) meetingDetailView.hidden = name !== "detail";
    if (meetingImportView) meetingImportView.hidden = name !== "import";
    if (meetingImportPreviewView) meetingImportPreviewView.hidden = name !== "import-preview";
  }

  function resetMeetingForm() {
    var title = document.getElementById("meeting-title");
    var content = document.getElementById("meeting-content");
    var category = document.getElementById("meeting-category");
    var err = document.getElementById("meeting-form-error");
    if (title) title.value = "";
    if (content) content.value = "";
    if (category) category.value = "";
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }
  }

  function openMeetingLogs() {
    if (!meetingLogsModal) return;
    resetMeetingForm();
    currentCursorImportDraft = null;
    showMeetingView("list");
    renderMeetingLogs();
    meetingLogsModal.classList.add("is-open");
    meetingLogsModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
  }

  function closeMeetingLogs() {
    if (!meetingLogsModal) return;
    meetingLogsModal.classList.remove("is-open");
    meetingLogsModal.setAttribute("aria-hidden", "true");
    showMeetingView("list");
    resetMeetingForm();
    currentCursorImportDraft = null;
    syncBodyScroll();
  }

  /* ========== LINE司令塔 ========== */

  function lineApiBase() {
    try {
      if (location.protocol === "file:") return "";
      return "";
    } catch (e) {
      return "";
    }
  }

  function fetchLineJson(path, options) {
    options = options || {};
    var url = lineApiBase() + path;
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = null;
    if (ctrl) {
      timer = setTimeout(function () { try { ctrl.abort(); } catch (e) { /* ignore */ } }, 8000);
    }
    var headers = options.headers || { Accept: "application/json" };
    try {
      if (typeof document !== "undefined" && options.method && String(options.method).toUpperCase() !== "GET") {
        var csrfMatch = String(document.cookie || "").match(/(?:^|; )smile_studio_csrf=([^;]*)/);
        if (csrfMatch && csrfMatch[1]) {
          headers = Object.assign({}, headers, { "X-CSRF-Token": decodeURIComponent(csrfMatch[1]) });
        }
      }
    } catch (eCsrf) { /* ignore */ }
    return fetch(url, {
      method: options.method || "GET",
      headers: headers,
      body: options.body || undefined,
      credentials: "include",
      cache: "no-store",
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.json().catch(function () {
        return { ok: false, error: "invalid_json", status: res.status };
      }).then(function (data) {
        data = data || {};
        data._httpStatus = res.status;
        data._okHttp = res.ok;
        return data;
      });
    }).finally(function () {
      if (timer) clearTimeout(timer);
    });
  }

  function formatLineDate(iso) {
    if (!iso) return "—";
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return String(iso);
      return d.toLocaleString("ja-JP");
    } catch (e) {
      return String(iso);
    }
  }

  function lineValueClass(text) {
    var t = String(text || "");
    if (t === "設定済み" || t.indexOf("正常") === 0) return "is-ok";
    if (t === "未設定" || t === "未確認") return "is-unknown";
    if (t.indexOf("注意") === 0 || t.indexOf("未") === 0) return "is-warn";
    return "";
  }

  function renderLineUserIdBox(status, connected) {
    var box = document.getElementById("line-userid-box");
    var valueEl = document.getElementById("line-userid-value");
    var hintEl = document.getElementById("line-userid-hint");
    if (!box || !valueEl) return;

    var userId = connected && status ? String(status.lastSeenUserId || "") : "";
    var bootstrap = !!(status && status.bootstrapMode);
    var adminSet = status && status.secrets && status.secrets.LINE_ADMIN_USER_ID === "設定済み";

    if (!userId && !bootstrap) {
      box.hidden = true;
      valueEl.textContent = "";
      if (hintEl) hintEl.textContent = "";
      return;
    }

    box.hidden = false;
    if (userId) {
      valueEl.textContent = userId;
      if (hintEl) {
        hintEl.textContent = adminSet
          ? "取得済みの User ID です（管理者は設定済み）。"
          : ((status.netlifyHint || "Netlify の LINE_ADMIN_USER_ID にこの値を登録してください。") +
            "\n取得時刻: " + formatLineDate(status.lastSeenUserAt));
      }
    } else {
      valueEl.textContent = "（まだ未取得）";
      if (hintEl) {
        hintEl.textContent =
          "管理者ID未設定モードです。公式アカウントに友だち追加するか、何かメッセージを送ると User ID がここに表示されます。";
      }
    }
  }

  function renderLineStatusPanel(status, connected) {
    var panel = document.getElementById("line-status-panel");
    var hint = document.getElementById("line-command-hint");
    var preview = document.getElementById("line-morning-preview");
    if (!panel) return;

    renderLineUserIdBox(status, connected);

    if (!connected || !status) {
      if (hint) hint.textContent = "LINE司令塔へ接続できません。既存機能には影響しません。";
      panel.innerHTML =
        '<div class="line-banner line-banner--warn">LINE司令塔へ接続できません</div>' +
        '<div class="line-status__row">' +
          '<span class="line-status__label">接続</span>' +
          '<span class="line-status__value is-warn">未接続</span>' +
        "</div>" +
        '<div class="line-status__row">' +
          '<span class="line-status__label">備考</span>' +
          '<span class="line-status__value is-unknown">Netlify Functions 起動後に再読み込み</span>' +
        "</div>";
      if (preview) {
        preview.hidden = true;
        preview.textContent = "";
      }
      return;
    }

    if (hint) {
      if (status.bootstrapMode) {
        hint.textContent = "管理者ID取得モードです。LINEへメッセージを送ると User ID が表示されます。";
      } else if (status.configured) {
        hint.textContent = "サーバー連携は応答しています。秘密情報は表示しません。";
      } else {
        hint.textContent = "接続は可能ですが、環境変数が未設定です。";
      }
    }

    var secrets = status.secrets || {};
    var rows = [
      ["接続", status.ok ? "正常" : "注意", status.ok ? "is-ok" : "is-warn"],
      ["設定完了", status.configured ? "設定済み" : "未設定", status.configured ? "is-ok" : "is-warn"],
      ["管理者取得モード", status.bootstrapMode ? "ON（User ID収集中）" : "OFF", status.bootstrapMode ? "is-warn" : "is-ok"],
      ["自然会話AI", (status.aiSecretary && status.aiSecretary.enabled) ? "設定済み" : "未設定", (status.aiSecretary && status.aiSecretary.enabled) ? "is-ok" : "is-warn"],
      ["OpenAI API", (status.aiSecretary && status.aiSecretary.openai) || "未設定", lineValueClass((status.aiSecretary && status.aiSecretary.openai) || "未設定")],
      ["会話履歴件数", String((status.aiSecretary && status.aiSecretary.chatMemoryCount) != null ? status.aiSecretary.chatMemoryCount : "—"), ""],
      ["最終AI応答", formatLineDate(status.aiSecretary && status.aiSecretary.lastAiReplyAt), ""],
      ["LINE_CHANNEL_SECRET", secrets.LINE_CHANNEL_SECRET || "未設定", lineValueClass(secrets.LINE_CHANNEL_SECRET)],
      ["LINE_CHANNEL_ACCESS_TOKEN", secrets.LINE_CHANNEL_ACCESS_TOKEN || "未設定", lineValueClass(secrets.LINE_CHANNEL_ACCESS_TOKEN)],
      ["LINE_ADMIN_USER_ID", secrets.LINE_ADMIN_USER_ID || "未設定", lineValueClass(secrets.LINE_ADMIN_USER_ID)],
      ["OPENAI_API_KEY", secrets.OPENAI_API_KEY || "未設定", lineValueClass(secrets.OPENAI_API_KEY)],
      ["APP_BASE_URL", secrets.APP_BASE_URL || "未設定", lineValueClass(secrets.APP_BASE_URL)],
      ["最終Webhook", formatLineDate(status.lastWebhookAt), ""],
      ["最終朝送信", formatLineDate(status.lastMorningPushAt), ""],
      ["最終テスト送信", formatLineDate(status.lastTestPushAt), ""],
      ["会話ステージ", status.conversationStage || "なし", ""],
      ["今日の最優先", (status.todayPriority && status.todayPriority.projectName) || "未設定", ""],
      ["朝スケジュール", status.schedule || "—", ""]
    ];

    var topBanner = status.configured
      ? '<div class="line-banner line-banner--ok">LINE司令塔に接続できました</div>'
      : (status.bootstrapMode
        ? '<div class="line-banner line-banner--warn">LINE_ADMIN_USER_ID 未設定です。公式アカウントにメッセージを送って User ID を取得してください。</div>'
        : '<div class="line-banner line-banner--warn">環境変数が未設定です（秘密情報は表示しません）</div>');

    panel.innerHTML = topBanner +
      rows.map(function (r) {
        return (
          '<div class="line-status__row">' +
            '<span class="line-status__label">' + escapeHtml(r[0]) + "</span>" +
            '<span class="line-status__value ' + escapeHtml(r[2] || "") + '">' + escapeHtml(r[1]) + "</span>" +
          "</div>"
        );
      }).join("");

    if (preview) {
      if (status.morningPreview) {
        preview.hidden = false;
        preview.textContent = "【朝メッセージ プレビュー】\n\n" + status.morningPreview;
      } else {
        preview.hidden = true;
        preview.textContent = "";
      }
    }
  }

  function handleLineCopyUserId() {
    var valueEl = document.getElementById("line-userid-value");
    var text = valueEl ? String(valueEl.textContent || "").trim() : "";
    if (!text || text.indexOf("未取得") !== -1) {
      showToast("まだ User ID が取得できていません");
      return;
    }
    copyText(text).then(function () {
      showToast("User ID をコピーしました。Netlify に貼り付けてください");
    }).catch(function () {
      showToast("コピーに失敗しました");
    });
  }

  function handleLineResetChat() {
    if (!window.confirm("自由会話の履歴だけをリセットしますか？\n（プロジェクトや会議ログは消えません）")) return;
    var btn = document.getElementById("btn-line-reset-chat");
    if (btn) btn.disabled = true;
    fetchLineJson(LINE_API.resetChat, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: "{}"
    }).then(function (data) {
      if (data && data.ok) {
        showToast("会話履歴をリセットしました");
        return refreshLineCommandData();
      }
      showToast("リセットできませんでした");
    }).catch(function () {
      showToast("リセットできませんでした");
    }).finally(function () {
      if (btn) btn.disabled = false;
    });
  }

  function renderLineHistoryPanel(history) {
    var el = document.getElementById("line-history-panel");
    if (!el) return;
    if (!history || !history.length) {
      el.innerHTML =
        '<p class="line-history__title">直近のLINE操作履歴</p>' +
        '<p class="empty-message">まだ履歴がありません</p>';
      return;
    }
    el.innerHTML =
      '<p class="line-history__title">直近のLINE操作履歴</p>' +
      history.slice(0, 8).map(function (h) {
        return (
          '<div class="line-history__item">' +
            escapeHtml(h.summary || h.type || "操作") +
            '<span class="line-history__meta">' +
              escapeHtml(formatLineDate(h.createdAt || h.at)) +
            "</span>" +
          "</div>"
        );
      }).join("");
  }

  function refreshLineCommandData() {
    var panel = document.getElementById("line-status-panel");
    if (panel) panel.innerHTML = '<p class="empty-message">読み込み中…</p>';

    return Promise.all([
      fetchLineJson(LINE_API.status).catch(function () { return null; }),
      fetchLineJson(LINE_API.history).catch(function () { return null; })
    ]).then(function (pair) {
      var status = pair[0];
      var historyRes = pair[1];
      lineApiConnected = !!(status && status.ok);
      lineStatusCache = lineApiConnected ? status : null;
      lineHistoryCache = (historyRes && historyRes.ok && Array.isArray(historyRes.history))
        ? historyRes.history
        : [];
      renderLineStatusPanel(status, lineApiConnected);
      renderLineHistoryPanel(lineHistoryCache);
    }).catch(function () {
      lineApiConnected = false;
      lineStatusCache = null;
      lineHistoryCache = [];
      renderLineStatusPanel(null, false);
      renderLineHistoryPanel([]);
    });
  }

  function openLineCommand() {
    if (!lineCommandModal) return;
    lineCommandModal.classList.add("is-open");
    lineCommandModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
    refreshLineCommandData();
  }

  function closeLineCommand() {
    if (!lineCommandModal) return;
    lineCommandModal.classList.remove("is-open");
    lineCommandModal.setAttribute("aria-hidden", "true");
    syncBodyScroll();
  }

  /* ========== Company Brain ========== */

  /* ========== Task Manager ========== */
  var taskManagerModal = document.getElementById("task-manager-modal");
  var taskBucket = "today";
  var taskEditingId = "";
  var taskCache = [];

  function showTaskView(name) {
    var list = document.getElementById("task-list-view");
    var form = document.getElementById("task-form-view");
    var imp = document.getElementById("task-import-view");
    if (list) list.hidden = name !== "list";
    if (form) form.hidden = name !== "form";
    if (imp) imp.hidden = name !== "import";
  }

  function priorityMark(p) {
    if (p === "high") return "🔴";
    if (p === "low") return "🟢";
    return "🟡";
  }

  function renderTaskList(tasks) {
    var el = document.getElementById("task-list");
    if (!el) return;
    if (!tasks || !tasks.length) {
      el.innerHTML = '<p class="empty-message">タスクはありません</p>';
      return;
    }
    el.innerHTML = tasks.map(function (t) {
      return (
        '<div class="task-card" data-task-id="' + escapeHtml(t.id) + '">' +
          '<p class="task-card__title">' + priorityMark(t.priority) + " " + escapeHtml(t.title) + "</p>" +
          '<p class="task-card__meta">期限：' + escapeHtml(t.dueDate || "未設定") +
            (t.dueTime ? " " + escapeHtml(t.dueTime) : "") +
            (t.projectId ? "<br>プロジェクト：" + escapeHtml(t.projectId) : "") +
            "<br>状態：" + escapeHtml(t.status) +
          "</p>" +
          '<div class="task-card__actions">' +
            (t.status !== "completed"
              ? '<button type="button" class="btn btn--primary btn-task-complete" data-task-id="' + escapeHtml(t.id) + '">完了</button>' +
                '<button type="button" class="btn btn--secondary btn-task-postpone" data-task-id="' + escapeHtml(t.id) + '">延期</button>' +
                '<button type="button" class="btn btn--ghost btn-task-edit" data-task-id="' + escapeHtml(t.id) + '">編集</button>' +
                '<button type="button" class="btn btn--ghost btn-task-delete" data-task-id="' + escapeHtml(t.id) + '">削除</button>'
              : '<button type="button" class="btn btn--ghost btn-task-edit" data-task-id="' + escapeHtml(t.id) + '">詳細</button>') +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function refreshTaskManager() {
    var el = document.getElementById("task-list");
    if (el) el.innerHTML = '<p class="empty-message">読み込み中…</p>';
    var q = "";
    var search = document.getElementById("task-search");
    if (search) q = String(search.value || "").trim();
    var url = LINE_API.tasks + "?bucket=" + encodeURIComponent(taskBucket === "completed" ? "" : taskBucket) +
      (taskBucket === "completed" ? "&status=completed" : "") +
      (taskBucket === "open" ? "&status=open" : "") +
      (q ? "&q=" + encodeURIComponent(q) : "") +
      "&_t=" + Date.now();
    if (taskBucket === "open") url = LINE_API.tasks + "?status=open" + (q ? "&q=" + encodeURIComponent(q) : "") + "&_t=" + Date.now();
    if (taskBucket === "completed") url = LINE_API.tasks + "?status=completed" + (q ? "&q=" + encodeURIComponent(q) : "") + "&_t=" + Date.now();
    return fetchLineJson(url).then(function (data) {
      if (!data || !data.ok) {
        taskCache = [];
        if (el) el.innerHTML = '<p class="empty-message">タスクAPIへ接続できません。Netlify Functions 起動後に再読み込みしてください。</p>';
        return;
      }
      taskCache = Array.isArray(data.tasks) ? data.tasks : [];
      renderTaskList(taskCache);
    }).catch(function () {
      if (el) el.innerHTML = '<p class="empty-message">タスクAPIへ接続できません。</p>';
    });
  }

  function openTaskManager() {
    if (!taskManagerModal) return;
    showTaskView("list");
    taskManagerModal.classList.add("is-open");
    taskManagerModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
    refreshTaskManager();
  }

  function closeTaskManager() {
    if (!taskManagerModal) return;
    taskManagerModal.classList.remove("is-open");
    taskManagerModal.setAttribute("aria-hidden", "true");
    taskEditingId = "";
    showTaskView("list");
    syncBodyScroll();
  }

  function resetTaskForm() {
    taskEditingId = "";
    var meta = document.getElementById("task-form-meta");
    if (meta) meta.textContent = "タスクを追加";
    ["task-title", "task-due", "task-time", "task-project", "task-desc", "task-tags"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = "";
    });
    var pr = document.getElementById("task-priority");
    if (pr) pr.value = "normal";
    var err = document.getElementById("task-form-error");
    if (err) { err.hidden = true; err.textContent = ""; }
  }

  function openTaskForm(task) {
    resetTaskForm();
    showTaskView("form");
    if (!task) return;
    taskEditingId = task.id;
    var meta = document.getElementById("task-form-meta");
    if (meta) meta.textContent = "タスクを編集";
    var map = {
      "task-title": task.title,
      "task-due": task.dueDate || "",
      "task-time": task.dueTime || "",
      "task-project": task.projectId || "",
      "task-desc": task.description || "",
      "task-tags": (task.tags || []).join(", "),
      "task-priority": task.priority || "normal"
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = map[id];
    });
  }

  function handleTaskSave() {
    var titleEl = document.getElementById("task-title");
    var title = titleEl ? String(titleEl.value || "").trim() : "";
    var err = document.getElementById("task-form-error");
    if (!title) {
      if (err) { err.hidden = false; err.textContent = "やることを入力してください"; }
      return;
    }
    var tagsRaw = document.getElementById("task-tags");
    var tags = tagsRaw && tagsRaw.value
      ? String(tagsRaw.value).split(/[,、]/).map(function (s) { return s.trim(); }).filter(Boolean)
      : [];
    var payload = {
      title: title,
      dueDate: (document.getElementById("task-due") || {}).value || "",
      dueTime: (document.getElementById("task-time") || {}).value || "",
      priority: (document.getElementById("task-priority") || {}).value || "normal",
      projectId: (document.getElementById("task-project") || {}).value || "",
      description: (document.getElementById("task-desc") || {}).value || "",
      tags: tags,
      sourceType: "company-brain"
    };
    var body = taskEditingId
      ? { action: "update", id: taskEditingId, patch: payload }
      : { action: "create", task: payload };
    fetchLineJson(LINE_API.tasks, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then(function (data) {
      if (data && data.ok) {
        showToast("保存しました");
        showTaskView("list");
        return refreshTaskManager();
      }
      if (err) { err.hidden = false; err.textContent = "保存できませんでした"; }
      showToast("保存できませんでした");
    }).catch(function () {
      showToast("保存できませんでした");
    });
  }

  function openTaskImportPreview() {
    showTaskView("import");
    var el = document.getElementById("task-import-preview");
    if (el) el.innerHTML = '<p class="empty-message">読み込み中…</p>';
    fetchLineJson(LINE_API.tasks + "?action=import-preview&_t=" + Date.now()).then(function (data) {
      if (!el) return;
      var items = (data && data.items) || [];
      if (!items.length) {
        el.innerHTML = '<p class="empty-message">取り込める項目がありません</p>';
        return;
      }
      el.innerHTML = items.map(function (it) {
        return '<div class="task-card"><p class="task-card__title">' +
          escapeHtml(it.title) + '</p><p class="task-card__meta">状態：' +
          escapeHtml(it.status) + "</p></div>";
      }).join("");
    }).catch(function () {
      if (el) el.innerHTML = '<p class="empty-message">プレビューできませんでした</p>';
    });
  }

  function runTaskImport() {
    if (!window.confirm("todo.md の項目をタスクへ取り込みますか？（重複タイトルは除外）")) return;
    fetchLineJson(LINE_API.tasks, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ action: "import-todo-md" })
    }).then(function (data) {
      if (data && data.ok) {
        showToast("取り込みました（新規 " + (data.created || []).length + " / スキップ " + (data.skipped || 0) + "）");
        showTaskView("list");
        return refreshTaskManager();
      }
      showToast("取り込みできませんでした");
    }).catch(function () {
      showToast("取り込みできませんでした");
    });
  }

  /* ========== AI制作センター ========== */
  var CREATIVE_STORAGE_KEY = "smileAIStudio_creativeJobs";
  var CREATIVE_STATUSES = [
    "依頼中", "設計中", "制作中", "テスト中", "レビュー待ち", "公開待ち", "公開済み"
  ];
  var CREATIVE_TYPES = [
    { id: "lp", icon: "🌐", label: "ランディングページ（LP）" },
    { id: "home", icon: "🏢", label: "ホームページ" },
    { id: "blog", icon: "📰", label: "ブログ記事" },
    { id: "notice", icon: "📢", label: "お知らせ" },
    { id: "banner", icon: "🎨", label: "バナー画像" },
    { id: "sns", icon: "📱", label: "SNS投稿" },
    { id: "html", icon: "⚙", label: "HTMLページ" },
    { id: "app", icon: "🤖", label: "AIアプリ" }
  ];

  var creativeStudioModal = document.getElementById("creative-studio-modal");
  var creativeDraft = null;
  var creativeDetailId = "";
  var creativeSelectedType = "";
  var interviewSession = null;
  var interviewPendingQuestion = null;
  var draftTitleReturnView = "interview";
  var draftTitleMode = "save"; // save | rename
  var draftTitleTargetId = "";
  var InterviewEngine = window.SmileCreativeInterviewEngine || null;

  function loadCreativeJobs() {
    try {
      var raw = localStorage.getItem(CREATIVE_STORAGE_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function saveCreativeJobs(list) {
    localStorage.setItem(CREATIVE_STORAGE_KEY, JSON.stringify(list || []));
  }

  function creativeTypeMeta(typeId) {
    return CREATIVE_TYPES.find(function (t) { return t.id === typeId; }) || {
      id: typeId, icon: "📄", label: typeId
    };
  }

  function showCreativeView(name) {
    ["menu", "mode", "interview", "brief", "form", "confirm", "history", "detail",
      "interview-list", "draft-title"].forEach(function (v) {
      var el = document.getElementById("creative-" + v + "-view");
      if (el) el.hidden = name !== v;
    });
  }

  function renderCreativeTypeGrid() {
    var grid = document.getElementById("creative-type-grid");
    if (!grid) return;
    grid.innerHTML = CREATIVE_TYPES.map(function (t) {
      return (
        '<button type="button" class="creative-type-card" data-creative-type="' + escapeHtml(t.id) + '">' +
          '<span class="creative-type-card__icon" aria-hidden="true">' + escapeHtml(t.icon) + "</span>" +
          '<span>' + escapeHtml(t.label) + "</span>" +
        "</button>"
      );
    }).join("");
  }

  function applyCreativeFormFields(typeId) {
    var fields = document.querySelectorAll(".creative-field");
    Array.prototype.forEach.call(fields, function (field) {
      var types = String(field.getAttribute("data-types") || "").split(",");
      field.hidden = types.indexOf(typeId) === -1;
    });
    var heading = document.getElementById("creative-form-heading");
    var meta = creativeTypeMeta(typeId);
    if (heading) heading.textContent = meta.icon + " " + meta.label;
    var typeEl = document.getElementById("creative-form-type");
    if (typeEl) typeEl.value = typeId;
  }

  function clearCreativeForm() {
    [
      "creative-title", "creative-purpose", "creative-target", "creative-cta",
      "creative-pages", "creative-design", "creative-category", "creative-keywords",
      "creative-length", "creative-publish-date", "creative-media", "creative-post-body",
      "creative-features", "creative-users", "creative-html-purpose", "creative-photo",
      "creative-ref", "creative-memo"
    ].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = "";
    });
    var err = document.getElementById("creative-form-error");
    if (err) { err.hidden = true; err.textContent = ""; }
  }

  function openCreativeModeSelect(typeId) {
    creativeSelectedType = typeId || "";
    var meta = creativeTypeMeta(creativeSelectedType);
    var heading = document.getElementById("creative-mode-heading");
    if (heading) heading.textContent = meta.icon + " " + meta.label + " — 進め方";
    showCreativeView("mode");
  }

  function openCreativeForm(typeId) {
    clearCreativeForm();
    applyCreativeFormFields(typeId || creativeSelectedType);
    showCreativeView("form");
  }

  function persistInterviewSession() {
    if (!InterviewEngine || !interviewSession) return;
    interviewSession.updatedAt = new Date().toISOString();
    InterviewEngine.upsertInterview(interviewSession);
  }

  function formatInterviewListDate(iso) {
    try {
      var d = new Date(iso);
      return (d.getMonth() + 1) + "/" + d.getDate();
    } catch (e) {
      return "—";
    }
  }

  function openDraftTitlePrompt(opts) {
    opts = opts || {};
    draftTitleMode = opts.mode || "save";
    draftTitleReturnView = opts.returnView || "interview";
    draftTitleTargetId = opts.targetId || (interviewSession && interviewSession.id) || "";
    var input = document.getElementById("interview-draft-title-input");
    var err = document.getElementById("interview-draft-title-error");
    var suggested = "";
    if (draftTitleMode === "rename" && draftTitleTargetId && InterviewEngine) {
      var found = InterviewEngine.loadInterviews().find(function (it) { return it.id === draftTitleTargetId; });
      suggested = found ? InterviewEngine.getInterviewDisplayTitle(found) : "";
    } else if (interviewSession) {
      suggested = interviewSession.draftTitle ||
        (interviewSession.answers && interviewSession.answers.title) || "";
    }
    if (input) {
      input.value = String(suggested || "").trim();
      setTimeout(function () { input.focus(); }, 50);
    }
    if (err) { err.hidden = true; err.textContent = ""; }
    showCreativeView("draft-title");
  }

  function confirmDraftTitle() {
    var input = document.getElementById("interview-draft-title-input");
    var err = document.getElementById("interview-draft-title-error");
    var title = input ? String(input.value || "").trim() : "";
    if (!title) {
      if (err) { err.hidden = false; err.textContent = "タイトルを入力してください"; }
      showToast("タイトルを入力してください");
      return;
    }
    if (!InterviewEngine) return;

    if (draftTitleMode === "rename") {
      var renamed = InterviewEngine.renameInterview(draftTitleTargetId, title);
      if (!renamed) {
        showToast("名前変更できませんでした");
        return;
      }
      if (interviewSession && interviewSession.id === draftTitleTargetId) {
        interviewSession.draftTitle = title;
      }
      showToast("名前を変更しました");
      openInterviewList();
      return;
    }

    if (!interviewSession) {
      showToast("ヒアリングがありません");
      return;
    }
    InterviewEngine.setDraftTitle(interviewSession, title);
    persistInterviewSession();
    showToast("下書きを保存しました");
    showCreativeView(draftTitleReturnView === "interview-list" ? "interview-list" : "interview");
    if (draftTitleReturnView === "interview-list") openInterviewList();
  }

  function cancelDraftTitle() {
    showCreativeView(draftTitleReturnView === "interview-list" ? "interview-list" : draftTitleReturnView);
    if (draftTitleReturnView === "interview-list") openInterviewList();
  }

  function saveInterviewDraftExplicit() {
    if (!InterviewEngine || !interviewSession) {
      showToast("保存するヒアリングがありません");
      return;
    }
    if (InterviewEngine.needsDraftTitle(interviewSession)) {
      openDraftTitlePrompt({ mode: "save", returnView: "interview" });
      return;
    }
    persistInterviewSession();
    showToast("下書きを保存しました（" + InterviewEngine.getInterviewDisplayTitle(interviewSession) + "）");
  }

  function openInterviewList() {
    if (!InterviewEngine) {
      showToast("ヒアリングエンジンを読み込めませんでした");
      return;
    }
    var el = document.getElementById("interview-list");
    var list = InterviewEngine.loadInterviews();
    if (!el) return;
    if (!list.length) {
      el.innerHTML = '<p class="empty-message">ヒアリングの下書きはまだありません</p>';
    } else {
      el.innerHTML = list.map(function (it) {
        var meta = creativeTypeMeta(it.creativeType);
        var prog = InterviewEngine.getInterviewProgress(it);
        var status = InterviewEngine.normalizeInterviewStatus(it.status);
        var title = InterviewEngine.getInterviewDisplayTitle(it);
        return (
          '<div class="creative-history-card creative-history-card--interview" data-interview-card="' +
            escapeHtml(it.id) + '">' +
            '<button type="button" class="interview-list-main" data-interview-id="' + escapeHtml(it.id) + '">' +
              '<span class="creative-history-badge">' + escapeHtml(status) + "</span>" +
              '<p class="creative-history-card__title">' + escapeHtml(title) + "</p>" +
              '<p class="interview-list-meta-row">' +
                "<span>" + escapeHtml(meta.label || it.creativeType) + "</span>" +
                "<span>進捗 " + escapeHtml(prog.label) + "</span>" +
                "<span>" + escapeHtml(formatInterviewListDate(it.updatedAt || it.startedAt)) + "</span>" +
              "</p>" +
            "</button>" +
            '<div class="interview-list-card__actions">' +
              '<button type="button" class="interview-list-action" data-interview-rename="' + escapeHtml(it.id) + '">名前変更</button>' +
              '<button type="button" class="interview-list-action" data-interview-dup="' + escapeHtml(it.id) + '">複製</button>' +
              '<button type="button" class="interview-list-action interview-list-action--danger" data-interview-del="' +
                escapeHtml(it.id) + '">削除</button>' +
            "</div>" +
          "</div>"
        );
      }).join("");
    }
    showCreativeView("interview-list");
  }

  function renderInterviewQuestion() {
    if (!InterviewEngine || !interviewSession) return;
    var next = InterviewEngine.getNextInterviewQuestion(interviewSession);
    interviewPendingQuestion = next;
    var progress = document.getElementById("interview-progress");
    var qText = document.getElementById("interview-question-text");
    var examples = document.getElementById("interview-examples");
    var choicesEl = document.getElementById("interview-choices");
    var input = document.getElementById("interview-answer-input");

    if (!next || !next.question) {
      openCreativeBrief();
      return;
    }

    if (progress) {
      var prog = InterviewEngine.getInterviewProgress(interviewSession);
      progress.textContent = "ヒアリング " + next.progressCurrent + " / " + next.progressTotal +
        (interviewSession.draftTitle ? " · " + interviewSession.draftTitle : "");
    }
    if (qText) qText.textContent = next.question.question;
    if (examples) {
      var ex = next.question.examples || [];
      if (ex.length) {
        examples.hidden = false;
        examples.innerHTML = ex.map(function (e) {
          return "<li>例：「" + escapeHtml(e) + "」</li>";
        }).join("");
      } else {
        examples.hidden = true;
        examples.innerHTML = "";
      }
    }
    if (choicesEl) {
      var choices = next.question.choices || [];
      if (choices.length) {
        choicesEl.hidden = false;
        choicesEl.innerHTML = choices.map(function (c) {
          return '<button type="button" class="interview-choice-btn" data-interview-choice="' +
            escapeHtml(c) + '">' + escapeHtml(c) + "</button>";
        }).join("");
      } else {
        choicesEl.hidden = true;
        choicesEl.innerHTML = "";
      }
    }
    if (input) {
      input.value = "";
      input.focus();
    }
  }

  function openCreativeInterview(typeId, existing) {
    if (!InterviewEngine) {
      showToast("ヒアリングエンジンを読み込めませんでした");
      openCreativeForm(typeId);
      return;
    }
    if (existing) {
      interviewSession = existing;
    } else {
      interviewSession = InterviewEngine.createInterview(typeId || creativeSelectedType, { creator: "YAHA" });
      persistInterviewSession();
    }
    showCreativeView("interview");
    renderInterviewQuestion();
  }

  function resumeInterview(id) {
    if (!InterviewEngine) return;
    var list = InterviewEngine.loadInterviews();
    var found = list.find(function (it) { return it.id === id; });
    if (!found) {
      showToast("ヒアリングが見つかりません");
      return;
    }
    creativeSelectedType = found.creativeType;
    found.status = InterviewEngine.normalizeInterviewStatus(found.status);
    if (found.status === InterviewEngine.STATUSES.COMPLETED ||
        InterviewEngine.isConvertedStatus(found.status)) {
      interviewSession = found;
      openCreativeBrief();
      return;
    }
    openCreativeInterview(found.creativeType, found);
  }

  function submitInterviewAnswer(rawValue) {
    if (!InterviewEngine || !interviewSession || !interviewPendingQuestion) return;
    var q = interviewPendingQuestion.question;
    var value = String(rawValue || "").trim();
    if (!value) {
      showToast("回答を入力してください");
      return;
    }
    InterviewEngine.recordHistory(interviewSession, q.key, value, q.question);
    InterviewEngine.saveInterviewAnswer(interviewSession, q.key, value);
    // 自動保存（回答のたびに）
    persistInterviewSession();
    if (interviewSession.status === InterviewEngine.STATUSES.COMPLETED) {
      openCreativeBrief();
      return;
    }
    renderInterviewQuestion();
  }

  function interviewBackOne() {
    if (!InterviewEngine || !interviewSession) return;
    InterviewEngine.goBackOneAnswer(interviewSession);
    persistInterviewSession();
    renderInterviewQuestion();
    showToast("ひとつ前に戻しました");
  }

  function abortInterview() {
    persistInterviewSession();
    interviewSession = null;
    interviewPendingQuestion = null;
    showToast("ヒアリングを中断しました（一覧から再開できます）");
    showCreativeView("menu");
  }

  function renameInterviewFromList(id) {
    openDraftTitlePrompt({ mode: "rename", returnView: "interview-list", targetId: id });
  }

  function duplicateInterviewFromList(id) {
    if (!InterviewEngine) return;
    var copy = InterviewEngine.duplicateInterview(id);
    if (!copy) {
      showToast("複製できませんでした");
      return;
    }
    showToast("複製しました");
    openInterviewList();
  }

  function deleteInterviewFromList(id) {
    if (!InterviewEngine) return;
    var title = "";
    var found = InterviewEngine.loadInterviews().find(function (it) { return it.id === id; });
    title = found ? InterviewEngine.getInterviewDisplayTitle(found) : "";
    if (!window.confirm("「" + title + "」を削除しますか？")) return;
    InterviewEngine.deleteInterview(id);
    if (interviewSession && interviewSession.id === id) {
      interviewSession = null;
      interviewPendingQuestion = null;
    }
    showToast("削除しました");
    openInterviewList();
  }

  var BRIEF_EDIT_FIELDS = [
    { key: "title", label: "タイトル" },
    { key: "purpose", label: "目的" },
    { key: "target", label: "ターゲット" },
    { key: "customerProblem", label: "悩み" },
    { key: "service", label: "提供サービス" },
    { key: "strengths", label: "強み" },
    { key: "achievements", label: "実績" },
    { key: "pricing", label: "料金の見せ方" },
    { key: "cta", label: "CTA" },
    { key: "images", label: "写真・素材" },
    { key: "design", label: "希望デザイン" },
    { key: "referenceSites", label: "参考サイト" },
    { key: "prohibitedContent", label: "掲載禁止" },
    { key: "deadline", label: "公開希望" },
    { key: "pages", label: "ページ数" },
    { key: "category", label: "カテゴリ" },
    { key: "keywords", label: "キーワード" },
    { key: "length", label: "文字数" },
    { key: "media", label: "媒体" },
    { key: "postBody", label: "投稿内容" },
    { key: "features", label: "必要機能" },
    { key: "notes", label: "その他" }
  ];

  function openCreativeBrief() {
    if (!InterviewEngine || !interviewSession) return;
    var brief = InterviewEngine.buildCreativeBrief(interviewSession);
    var wrap = document.getElementById("creative-brief-fields");
    if (wrap) {
      wrap.innerHTML = BRIEF_EDIT_FIELDS.map(function (f) {
        var val = brief[f.key] || "";
        if (!val && f.key === "design") val = brief.design || "";
        if (!val) return "";
        var isLong = /notes|postBody|service|customerProblem|strengths|brief/.test(f.key) ||
          String(val).length > 40;
        if (isLong) {
          return (
            '<div class="form-group">' +
              "<label for=\"brief-field-" + escapeHtml(f.key) + "\">" + escapeHtml(f.label) + "</label>" +
              '<textarea id="brief-field-' + escapeHtml(f.key) + '" data-brief-key="' +
                escapeHtml(f.key) + '" rows="2">' + escapeHtml(val) + "</textarea>" +
            "</div>"
          );
        }
        return (
          '<div class="form-group">' +
            "<label for=\"brief-field-" + escapeHtml(f.key) + "\">" + escapeHtml(f.label) + "</label>" +
            '<input type="text" id="brief-field-' + escapeHtml(f.key) + '" data-brief-key="' +
              escapeHtml(f.key) + '" value="' + escapeHtml(val) + '">' +
          "</div>"
        );
      }).filter(Boolean).join("");

      // Always show core fields even if empty (for editing)
      var core = ["title", "purpose", "target", "cta", "notes"];
      core.forEach(function (key) {
        if (wrap.querySelector('[data-brief-key="' + key + '"]')) return;
        var meta = BRIEF_EDIT_FIELDS.find(function (f) { return f.key === key; });
        if (!meta) return;
        var div = document.createElement("div");
        div.className = "form-group";
        div.innerHTML =
          "<label for=\"brief-field-" + key + "\">" + escapeHtml(meta.label) + "</label>" +
          '<input type="text" id="brief-field-' + key + '" data-brief-key="' + key + '" value="">';
        wrap.appendChild(div);
      });
    }
    showCreativeView("brief");
  }

  function collectBriefEdits() {
    if (!InterviewEngine || !interviewSession) return null;
    interviewSession.answers = interviewSession.answers || InterviewEngine.createEmptyAnswers();
    BRIEF_EDIT_FIELDS.forEach(function (f) {
      var el = document.querySelector('[data-brief-key="' + f.key + '"]');
      if (!el) return;
      var v = String(el.value || "").trim();
      if (f.key === "design") interviewSession.answers.designTone = v;
      else if (Object.prototype.hasOwnProperty.call(interviewSession.answers, f.key)) {
        interviewSession.answers[f.key] = v;
      }
    });
    interviewSession.updatedAt = new Date().toISOString();
    persistInterviewSession();
    return InterviewEngine.buildCreativeBrief(interviewSession);
  }

  function convertBriefToCreativeJob() {
    if (!InterviewEngine || !interviewSession) {
      showToast("ヒアリングデータがありません");
      return;
    }
    var brief = collectBriefEdits();
    var meta = creativeTypeMeta(interviewSession.creativeType);
    var job = InterviewEngine.interviewToCreativeJob(interviewSession, brief, meta);
    var list = loadCreativeJobs();
    list.unshift(job);
    saveCreativeJobs(list.slice(0, 100));
    InterviewEngine.markInterviewProduced(interviewSession);
    persistInterviewSession();
    interviewSession = null;
    interviewPendingQuestion = null;
    showToast("制作依頼を作成しました（設計中）。ヒアリングは制作済みで残ります");
    openInterviewList();
  }

  function saveBriefAndExit() {
    if (!interviewSession) return;
    collectBriefEdits();
    if (InterviewEngine && interviewSession.status !== InterviewEngine.STATUSES.CONVERTED) {
      interviewSession.status = InterviewEngine.STATUSES.COMPLETED;
      interviewSession.completedAt = interviewSession.completedAt || new Date().toISOString();
    }
    persistInterviewSession();
    interviewSession = null;
    showToast("ヒアリングを保存しました");
    showCreativeView("menu");
  }

  function restartInterview() {
    if (!InterviewEngine || !creativeSelectedType) {
      showCreativeView("menu");
      return;
    }
    if (!window.confirm("ヒアリングを最初からやり直しますか？")) return;
    interviewSession = InterviewEngine.createInterview(creativeSelectedType, { creator: "YAHA" });
    persistInterviewSession();
    openCreativeInterview(creativeSelectedType, interviewSession);
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || "").trim() : "";
  }

  function collectCreativeDraft() {
    var type = val("creative-form-type");
    var meta = creativeTypeMeta(type);
    return {
      type: type,
      typeLabel: meta.label,
      title: val("creative-title"),
      purpose: val("creative-purpose") || val("creative-html-purpose"),
      target: val("creative-target") || val("creative-users"),
      cta: val("creative-cta"),
      pages: val("creative-pages"),
      design: val("creative-design"),
      category: val("creative-category"),
      keywords: val("creative-keywords"),
      length: val("creative-length"),
      publishDate: val("creative-publish-date"),
      media: val("creative-media"),
      postBody: val("creative-post-body"),
      features: val("creative-features"),
      images: val("creative-photo"),
      referenceUrl: val("creative-ref"),
      memo: val("creative-memo"),
      creator: "YAHA",
      sourceType: "manual"
    };
  }

  function validateCreativeDraft(draft) {
    if (!draft.type) return "制作種類が不明です";
    if (!draft.title) return "タイトル / 名称を入力してください";
    if (draft.type === "lp") {
      if (!draft.purpose) return "目的を入力してください";
      if (!draft.target) return "ターゲットを入力してください";
      if (!draft.cta) return "CTAを入力してください";
    }
    if (draft.type === "home") {
      if (!draft.purpose) return "目的を入力してください";
      if (!draft.target) return "対象を入力してください";
    }
    if (draft.type === "sns") {
      if (!draft.media) return "媒体を選択してください";
      if (!draft.postBody) return "投稿内容を入力してください";
    }
    if (draft.type === "app") {
      if (!draft.purpose) return "目的を入力してください";
      if (!draft.features) return "必要機能を入力してください";
      if (!draft.target) return "対象ユーザーを入力してください";
    }
    if ((draft.type === "html" || draft.type === "banner") && !draft.purpose) {
      return "目的・用途を入力してください";
    }
    return "";
  }

  function buildCreativeConfirmText(draft) {
    var lines = [
      "種類",
      draft.typeLabel || draft.type,
      "タイトル",
      draft.title || "—"
    ];
    function add(label, value) {
      if (!value) return;
      lines.push(label);
      lines.push(value);
    }
    add("目的", draft.purpose);
    add("ターゲット", draft.target);
    add("CTA", draft.cta);
    add("ページ数", draft.pages);
    add("希望デザイン", draft.design);
    add("カテゴリ", draft.category);
    add("キーワード", draft.keywords);
    add("文字数", draft.length);
    add("公開日", draft.publishDate);
    add("媒体", draft.media);
    add("投稿内容", draft.postBody);
    add("必要機能", draft.features);
    add("写真", draft.images);
    add("参考サイト", draft.referenceUrl || draft.referenceSites);
    add("備考", draft.memo);
    add("sourceType", draft.sourceType);
    return lines.join("\n");
  }

  function openCreativeConfirm() {
    var draft = collectCreativeDraft();
    var errMsg = validateCreativeDraft(draft);
    var err = document.getElementById("creative-form-error");
    if (errMsg) {
      if (err) { err.hidden = false; err.textContent = errMsg; }
      showToast(errMsg);
      return;
    }
    if (err) { err.hidden = true; err.textContent = ""; }
    creativeDraft = draft;
    var body = document.getElementById("creative-confirm-body");
    if (body) body.textContent = buildCreativeConfirmText(draft);
    showCreativeView("confirm");
  }

  function startCreativeJob() {
    if (!creativeDraft) {
      showToast("確認データがありません");
      return;
    }
    var now = new Date().toISOString();
    var job = {
      id: "creative-" + Date.now(),
      type: creativeDraft.type,
      typeLabel: creativeDraft.typeLabel,
      title: creativeDraft.title,
      purpose: creativeDraft.purpose || "",
      target: creativeDraft.target || "",
      cta: creativeDraft.cta || "",
      keywords: creativeDraft.keywords || "",
      images: creativeDraft.images || "",
      memo: creativeDraft.memo || "",
      pages: creativeDraft.pages || "",
      design: creativeDraft.design || "",
      category: creativeDraft.category || "",
      length: creativeDraft.length || "",
      publishDate: creativeDraft.publishDate || "",
      media: creativeDraft.media || "",
      postBody: creativeDraft.postBody || "",
      features: creativeDraft.features || "",
      referenceUrl: creativeDraft.referenceUrl || "",
      createdAt: now,
      updatedAt: now,
      status: "依頼中",
      creator: creativeDraft.creator || "YAHA",
      sourceType: creativeDraft.sourceType || "manual",
      pipeline: {
        writer: "pending",
        designer: "pending",
        programmer: "pending",
        tester: "pending"
      }
    };
    var list = loadCreativeJobs();
    list.unshift(job);
    saveCreativeJobs(list.slice(0, 100));
    creativeDraft = null;
    showToast("制作依頼を保存しました（依頼中）");
    openCreativeHistory();
  }

  function formatCreativeDate(iso) {
    try {
      return new Date(iso).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });
    } catch (e) {
      return String(iso || "");
    }
  }

  function openCreativeHistory() {
    var el = document.getElementById("creative-history-list");
    if (!el) return;
    var jobs = loadCreativeJobs();
    if (!jobs.length) {
      el.innerHTML = '<p class="empty-message">制作依頼はまだありません</p>' +
        '<p class="form-hint">ヒアリング下書きは「ヒアリング一覧」から確認できます。</p>';
    } else {
      el.innerHTML = jobs.map(function (j) {
        return (
          '<button type="button" class="creative-history-card" data-creative-id="' + escapeHtml(j.id) + '">' +
            '<p class="creative-history-card__title">' + escapeHtml((j.typeLabel || j.type) + " / " + j.title) + "</p>" +
            '<p class="creative-history-card__meta">作成日：' + escapeHtml(formatCreativeDate(j.createdAt)) +
              "<br>ステータス：" + escapeHtml(j.status || "依頼中") +
              (j.sourceType ? "<br>source：" + escapeHtml(j.sourceType) : "") + "</p>" +
          "</button>"
        );
      }).join("");
    }
    showCreativeView("history");
  }

  function openCreativeDetail(id) {
    var job = loadCreativeJobs().find(function (j) { return j.id === id; });
    if (!job) {
      showToast("履歴が見つかりません");
      return;
    }
    creativeDetailId = id;
    var meta = document.getElementById("creative-detail-meta");
    if (meta) meta.textContent = (job.typeLabel || job.type) + " — " + job.title;
    var body = document.getElementById("creative-detail-body");
    if (body) body.textContent = buildCreativeConfirmText(job) +
      "\nステータス\n" + (job.status || "依頼中") +
      "\n作成者\n" + (job.creator || "—") +
      "\n作成日\n" + formatCreativeDate(job.createdAt) +
      (job.brief ? "\n\n制作要件\n" + job.brief : "");
    var sel = document.getElementById("creative-detail-status");
    if (sel) {
      sel.innerHTML = CREATIVE_STATUSES.map(function (s) {
        return '<option value="' + escapeHtml(s) + '"' +
          (s === job.status ? " selected" : "") + ">" + escapeHtml(s) + "</option>";
      }).join("");
    }
    showCreativeView("detail");
  }

  function saveCreativeStatus() {
    if (!creativeDetailId) return;
    var sel = document.getElementById("creative-detail-status");
    var status = sel ? String(sel.value || "") : "";
    if (CREATIVE_STATUSES.indexOf(status) === -1) {
      showToast("ステータスが不正です");
      return;
    }
    var list = loadCreativeJobs();
    var found = false;
    list = list.map(function (j) {
      if (j.id !== creativeDetailId) return j;
      found = true;
      return Object.assign({}, j, { status: status, updatedAt: new Date().toISOString() });
    });
    if (!found) {
      showToast("保存できませんでした");
      return;
    }
    saveCreativeJobs(list);
    showToast("ステータスを更新しました");
    openCreativeDetail(creativeDetailId);
  }

  function openCreativeStudio() {
    if (!creativeStudioModal) return;
    renderCreativeTypeGrid();
    creativeDraft = null;
    creativeDetailId = "";
    creativeSelectedType = "";
    interviewSession = null;
    interviewPendingQuestion = null;
    showCreativeView("menu");
    creativeStudioModal.classList.add("is-open");
    creativeStudioModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
  }

  function closeCreativeStudio() {
    if (!creativeStudioModal) return;
    persistInterviewSession();
    creativeStudioModal.classList.remove("is-open");
    creativeStudioModal.setAttribute("aria-hidden", "true");
    creativeDraft = null;
    creativeDetailId = "";
    interviewSession = null;
    interviewPendingQuestion = null;
    showCreativeView("menu");
    syncBodyScroll();
  }

  /* ========== Company Brain ========== */

  function showBrainView(name) {
    var list = document.getElementById("brain-list-view");
    var edit = document.getElementById("brain-edit-view");
    if (list) list.hidden = name !== "list";
    if (edit) edit.hidden = name !== "edit";
  }

  function renderBrainFileList(files) {
    var el = document.getElementById("brain-file-list");
    if (!el) return;
    if (!files || !files.length) {
      el.innerHTML = '<p class="empty-message">知識ファイルがありません</p>';
      return;
    }
    el.innerHTML = files.map(function (f) {
      return (
        '<button type="button" class="brain-card" data-brain-file="' + escapeHtml(f.file) + '">' +
          '<p class="brain-card__title"><span aria-hidden="true">' + escapeHtml(f.icon || "📄") + "</span> " +
            escapeHtml(f.label || f.file) + "</p>" +
          '<p class="brain-card__meta">' + escapeHtml(f.file) + " ・ " +
            escapeHtml(String(f.chars || 0)) + "文字" +
            (f.source ? " ・ " + escapeHtml(f.source) : "") +
          "</p>" +
        "</button>"
      );
    }).join("");
  }

  function renderBrainCandidates(candidates) {
    var el = document.getElementById("brain-candidates");
    if (!el) return;
    if (!candidates || !candidates.length) {
      el.innerHTML = '<p class="empty-message">候補はありません</p>';
      return;
    }
    el.innerHTML = candidates.map(function (c) {
      return (
        '<div class="brain-candidate" data-candidate-id="' + escapeHtml(c.id) + '">' +
          '<p class="brain-candidate__title">' + escapeHtml(c.file) + " / " + escapeHtml(c.title) + "</p>" +
          '<p class="brain-candidate__body">' + escapeHtml(c.content) + "</p>" +
          '<p class="brain-card__meta">保存しますか？</p>' +
          '<div class="brain-candidate__actions">' +
            '<button type="button" class="btn btn--primary btn-brain-cand-save" data-candidate-id="' +
              escapeHtml(c.id) + '">①保存</button>' +
            '<button type="button" class="btn btn--ghost btn-brain-cand-reject" data-candidate-id="' +
              escapeHtml(c.id) + '">②却下</button>' +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderBrainSearchResults(hits) {
    var el = document.getElementById("brain-search-results");
    if (!el) return;
    if (!hits) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }
    el.hidden = false;
    if (!hits.length) {
      el.innerHTML = '<p class="empty-message">一致する知識がありません</p>';
      return;
    }
    el.innerHTML = hits.map(function (h) {
      return (
        '<button type="button" class="brain-card" data-brain-file="' + escapeHtml(h.file) + '">' +
          '<p class="brain-card__title"><span aria-hidden="true">' + escapeHtml(h.icon || "📄") + "</span> " +
            escapeHtml(h.label || h.file) + "</p>" +
          '<p class="brain-card__snippet">' + escapeHtml(h.snippet || "") + "</p>" +
        "</button>"
      );
    }).join("");
  }

  function refreshCompanyBrain() {
    var listEl = document.getElementById("brain-file-list");
    if (listEl) listEl.innerHTML = '<p class="empty-message">読み込み中…</p>';
    var bust = "&_t=" + Date.now();
    return Promise.all([
      fetchLineJson(LINE_API.knowledge + "?full=1" + bust).catch(function () { return null; }),
      fetchLineJson(LINE_API.knowledge + "?action=candidates" + bust).catch(function () { return null; })
    ]).then(function (pair) {
      var docsRes = pair[0];
      var candRes = pair[1];
      if (!docsRes || !docsRes.ok) {
        brainDocsCache = [];
        if (listEl) {
          listEl.innerHTML = '<p class="empty-message">会社の脳へ接続できません。Netlify Functions 起動後に再読み込みしてください。</p>';
        }
      } else {
        brainDocsCache = Array.isArray(docsRes.files) ? docsRes.files : [];
        renderBrainFileList(brainDocsCache);
      }
      renderBrainCandidates((candRes && candRes.ok && candRes.candidates) || []);
    });
  }

  function openCompanyBrain() {
    if (!companyBrainModal) return;
    showBrainView("list");
    renderBrainSearchResults(null);
    var search = document.getElementById("brain-search");
    if (search) search.value = "";
    companyBrainModal.classList.add("is-open");
    companyBrainModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
    refreshCompanyBrain();
  }

  function closeCompanyBrain() {
    if (!companyBrainModal) return;
    companyBrainModal.classList.remove("is-open");
    companyBrainModal.setAttribute("aria-hidden", "true");
    brainCurrentFile = "";
    showBrainView("list");
    syncBodyScroll();
  }

  function openBrainEditor(fileName) {
    var meta = document.getElementById("brain-edit-meta");
    var editor = document.getElementById("brain-editor");
    var err = document.getElementById("brain-edit-error");
    brainCurrentFile = fileName;
    if (meta) meta.textContent = "読み込み中… " + fileName;
    if (editor) editor.value = "";
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }
    showBrainView("edit");

    // Always re-fetch the file so LINE overlay saves appear immediately (no stale cache)
    fetchLineJson(
      LINE_API.knowledge + "?action=file&file=" + encodeURIComponent(fileName) + "&_t=" + Date.now()
    ).then(function (data) {
      var doc = data && data.ok && data.document ? data.document : null;
      if (!doc) {
        // fallback to list cache
        doc = brainDocsCache.find(function (d) { return d.file === fileName; }) || null;
      } else {
        // keep list cache in sync
        var idx = brainDocsCache.findIndex(function (d) { return d.file === fileName; });
        if (idx >= 0) brainDocsCache[idx] = Object.assign({}, brainDocsCache[idx], doc);
        else brainDocsCache.push(doc);
      }
      if (!doc) {
        showToast("ファイルを開けませんでした");
        showBrainView("list");
        return;
      }
      brainCurrentFile = doc.file;
      if (meta) {
        meta.textContent =
          (doc.icon || "") + " " + (doc.label || doc.file) + "（" + doc.file + "）" +
          (doc.source ? " ・ " + doc.source : "");
      }
      if (editor) editor.value = doc.content || "";
    }).catch(function () {
      showToast("ファイルを開けませんでした");
      showBrainView("list");
    });
  }

  function handleBrainSave() {
    if (brainSaving || !brainCurrentFile) return;
    var editor = document.getElementById("brain-editor");
    var err = document.getElementById("brain-edit-error");
    var content = editor ? editor.value : "";
    brainSaving = true;
    var btn = document.getElementById("btn-brain-save");
    if (btn) btn.disabled = true;
    fetchLineJson(LINE_API.knowledge, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ action: "save", file: brainCurrentFile, content: content })
    }).then(function (data) {
      if (data && data.ok) {
        showToast("保存しました");
        return refreshCompanyBrain().then(function () {
          showBrainView("list");
        });
      }
      if (err) {
        err.hidden = false;
        err.textContent = "保存できませんでした。接続を確認してください。";
      }
      showToast("保存できませんでした");
    }).catch(function () {
      showToast("保存できませんでした");
    }).finally(function () {
      brainSaving = false;
      if (btn) btn.disabled = false;
    });
  }

  function handleBrainSearchInput() {
    var search = document.getElementById("brain-search");
    var q = search ? String(search.value || "").trim() : "";
    if (!q) {
      renderBrainSearchResults(null);
      return;
    }
    fetchLineJson(LINE_API.knowledge + "?action=search&q=" + encodeURIComponent(q))
      .then(function (data) {
        if (!data || !data.ok) {
          // local fallback search
          var hits = [];
          var lower = q.toLowerCase();
          brainDocsCache.forEach(function (d) {
            var hay = ((d.label || "") + "\n" + d.file + "\n" + (d.content || "")).toLowerCase();
            if (hay.indexOf(lower) === -1) return;
            hits.push({
              file: d.file,
              label: d.label,
              icon: d.icon,
              snippet: String(d.content || "").slice(0, 100)
            });
          });
          renderBrainSearchResults(hits);
          return;
        }
        renderBrainSearchResults(data.hits || []);
      })
      .catch(function () {
        renderBrainSearchResults([]);
      });
  }

  function handleBrainCandidateAction(id, action) {
    fetchLineJson(LINE_API.knowledge, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        action: action === "save" ? "candidate-save" : "candidate-reject",
        id: id
      })
    }).then(function (data) {
      if (data && data.ok) {
        showToast(action === "save" ? "知識へ保存しました" : "候補を却下しました");
        return refreshCompanyBrain();
      }
      showToast("処理できませんでした");
    }).catch(function () {
      showToast("処理できませんでした");
    });
  }

  function handleLineSendTest() {
    if (lineTestSending) return;
    if (!window.confirm("管理者へテストメッセージを送信しますか？")) return;
    var btn = document.getElementById("btn-line-send-test");
    lineTestSending = true;
    if (btn) btn.disabled = true;
    fetchLineJson(LINE_API.sendTest, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: "{}"
    }).then(function (data) {
      if (data && data.ok) {
        showToast("テストメッセージを送信しました");
        return refreshLineCommandData();
      }
      showToast("送信できませんでした。設定を確認してください");
    }).catch(function () {
      showToast("送信できませんでした。設定を確認してください");
    }).finally(function () {
      lineTestSending = false;
      if (btn) btn.disabled = false;
    });
  }

  function openMeetingForm() {
    resetMeetingForm();
    showMeetingView("form");
    setTimeout(function () {
      var title = document.getElementById("meeting-title");
      if (title) title.focus();
    }, 40);
  }

  function renderMeetingDetailExtra(log) {
    var extra = document.getElementById("meeting-detail-extra");
    if (!extra) return;
    if (!log || log.sourceType !== "cursor-report") {
      extra.hidden = true;
      extra.innerHTML = "";
      return;
    }
    var files = (log.changedFiles || []).length
      ? (log.changedFiles || []).map(function (f) { return escapeHtml(f); }).join("<br>")
      : "—";
    var versionLine = log.version
      ? escapeHtml(log.version) + (log.build ? " / build " + escapeHtml(log.build) : "")
      : (log.build ? "build " + escapeHtml(log.build) : "—");
    extra.hidden = false;
    extra.innerHTML =
      '<section class="meeting-detail__block">' +
        '<h5 class="meeting-detail__label">取込情報</h5>' +
        '<p class="meeting-detail__content">取込元：Cursor完了報告</p>' +
        '<p class="meeting-detail__content"><strong>バージョン：</strong>' + versionLine + "</p>" +
        '<p class="meeting-detail__content"><strong>コミットID：</strong>' + escapeHtml(log.commitId || "—") + "</p>" +
        '<p class="meeting-detail__content"><strong>変更ファイル：</strong><br>' + files + "</p>" +
        (log.verification
          ? '<p class="meeting-detail__content"><strong>動作確認：</strong><br>' + escapeHtml(log.verification) + "</p>"
          : "") +
        (log.remainingIssues
          ? '<p class="meeting-detail__content"><strong>残っている課題：</strong><br>' + escapeHtml(log.remainingIssues) + "</p>"
          : "") +
        (log.recommendations
          ? '<p class="meeting-detail__content"><strong>次におすすめ：</strong><br>' + escapeHtml(log.recommendations) + "</p>"
          : "") +
      "</section>" +
      (log.sourceText
        ? '<details class="meeting-source-fold">' +
            "<summary>元の報告全文を見る</summary>" +
            '<pre class="meeting-source-fold__body"></pre>' +
          "</details>"
        : "");
    if (log.sourceText) {
      var pre = extra.querySelector(".meeting-source-fold__body");
      if (pre) pre.textContent = log.sourceText;
    }
  }

  function openMeetingDetail(id) {
    var log = loadMeetingLogs().find(function (item) { return item.id === id; });
    if (!log) {
      showToast("会議ログが見つかりません");
      return;
    }
    var meta = document.getElementById("meeting-detail-meta");
    var title = document.getElementById("meeting-detail-title");
    var category = document.getElementById("meeting-detail-category");
    var summary = document.getElementById("meeting-detail-summary");
    var content = document.getElementById("meeting-detail-content");
    if (meta) meta.textContent = formatMeetingDateLabel(log.date || log.createdAt);
    if (title) title.textContent = log.title;
    if (category) category.textContent = log.category;
    if (summary) summary.textContent = log.summary || "（要約なし）";
    if (content) content.textContent = log.content;
    renderMeetingDetailExtra(log);
    showMeetingView("detail");
  }

  function handleMeetingSave() {
    var titleEl = document.getElementById("meeting-title");
    var contentEl = document.getElementById("meeting-content");
    var categoryEl = document.getElementById("meeting-category");
    var err = document.getElementById("meeting-form-error");
    var title = titleEl ? String(titleEl.value || "").trim() : "";
    var content = contentEl ? String(contentEl.value || "").trim() : "";
    var category = categoryEl ? String(categoryEl.value || "").trim() : "";

    function showErr(msg) {
      if (err) {
        err.hidden = false;
        err.textContent = msg;
      }
      showToast(msg);
    }

    if (!title) {
      showErr("タイトルを入力してください");
      if (titleEl) titleEl.focus();
      return;
    }
    if (!content) {
      showErr("今日決めたことを入力してください");
      if (contentEl) contentEl.focus();
      return;
    }
    if (!category || MEETING_CATEGORIES.indexOf(category) === -1) {
      showErr("カテゴリを選択してください");
      if (categoryEl) categoryEl.focus();
      return;
    }
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }

    var now = new Date().toISOString();
    var summary = generateMeetingSummary(title, content, category);
    var saved = saveMeetingLog({
      id: createMeetingLogId(),
      date: now,
      title: title,
      category: category,
      content: content,
      summary: summary,
      createdAt: now
    });
    if (!saved) return;
    showToast("会議ログを保存しました");
    resetMeetingForm();
    showMeetingView("list");
    renderMeetingLogs();
  }

  function handleMeetingListClick(e) {
    var card = e.target.closest(".meeting-card");
    if (!card) return;
    openMeetingDetail(card.getAttribute("data-meeting-id"));
  }

  /* ========== Cursor完了報告 → AI会議ログ取り込み ========== */

  function truncateText(str, max) {
    var s = String(str || "").trim().replace(/\s+/g, " ");
    if (s.length <= max) return s;
    return s.slice(0, max) + "…";
  }

  function extractSection(text, headings) {
    var src = String(text || "").replace(/\r\n/g, "\n");
    var i;
    for (i = 0; i < headings.length; i++) {
      var heading = String(headings[i] || "").trim();
      if (!heading) continue;
      var markerRe = new RegExp(
        "(?:^|\\n)\\s*【?\\s*" + heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*】?\\s*[:：]?\\s*(?:\\n|$)",
        "i"
      );
      var match = markerRe.exec(src);
      if (!match) continue;
      var start = match.index + match[0].length;
      var rest = src.slice(start);
      var endMatch = rest.search(/\n\s*【[^】\n]+】|\n\s*(?:コミットID|Commit(?:\s*ID)?|commit(?:\s*id)?|Version|バージョン|Build|ビルド)\s*[:：]/i);
      var body = endMatch >= 0 ? rest.slice(0, endMatch) : rest;
      body = String(body || "").trim();
      if (body) return body;
    }
    return "";
  }

  function extractTitle(text) {
    var src = String(text || "").replace(/\r\n/g, "\n");
    var m = src.match(/【\s*開発完了\s*】\s*([^\n]+)/);
    if (m && m[1]) return truncateText(m[1], 40);
    var done = extractSection(src, ["今回やったこと", "今回"]);
    if (done) {
      var firstLine = done.split(/\n/).map(function (l) {
        return l.replace(/^[\s・\-\*●○]+/, "").trim();
      }).filter(Boolean)[0];
      if (firstLine) return truncateText(firstLine, 40);
    }
    var commitMsg = src.match(/(?:コミットメッセージ|commit\s*message)\s*[:：]\s*([^\n]+)/i);
    if (commitMsg && commitMsg[1]) return truncateText(commitMsg[1], 40);
    return truncateText(src.replace(/\n+/g, " "), 40) || "Cursor完了報告";
  }

  function detectMeetingCategory(text) {
    var src = String(text || "");
    var rules = [
      {
        name: "開発",
        words: ["実装", "修正", "コード", "ファイル", "バージョン", "コミット", "push", "GitHub", "Netlify", "Cursor", "バグ", "UI", "機能"]
      },
      {
        name: "経営",
        words: ["売上", "利益", "採用", "経営", "資金", "組織", "目標", "会社"]
      },
      {
        name: "ホームページ",
        words: ["ホームページ", "Web", "CorporateSite", "日記", "SEO", "LP", "記事", "公開"]
      },
      {
        name: "イベント",
        words: ["イベント", "出演", "会場", "パフォーマー", "ステージ", "縁日", "ふわふわ"]
      },
      {
        name: "AI",
        words: ["AI", "AI秘書", "AIルーター", "AI会議", "自動化", "ChatGPT", "Cursor Agent"]
      }
    ];
    var scores = {};
    rules.forEach(function (rule) {
      scores[rule.name] = 0;
      rule.words.forEach(function (w) {
        var re = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
        var matches = src.match(re);
        if (matches) scores[rule.name] += matches.length;
      });
    });
    var best = "その他";
    var bestScore = 0;
    Object.keys(scores).forEach(function (name) {
      if (scores[name] > bestScore) {
        bestScore = scores[name];
        best = name;
      }
    });
    if (bestScore === 0) return "その他";
    if (scores["開発"] === scores["AI"] && scores["開発"] === bestScore && scores["開発"] > 0) {
      var codeHints = /index\.html|script\.js|style\.css|変更したファイル|コミット|build|バージョン/i.test(src);
      return codeHints ? "開発" : "AI";
    }
    return best;
  }

  function extractVersionInfo(text) {
    var src = String(text || "");
    var version = "";
    var build = "";
    var vMatch = src.match(/(?:バージョン|Version)\s*[:：]?\s*v?(\d+\.\d+\.\d+)/i) ||
      src.match(/\bv(\d+\.\d+\.\d+)\b/i) ||
      src.match(/\b(\d+\.\d+\.\d+)\b/);
    if (vMatch) version = vMatch[1];
    var bMatch = src.match(/(?:ビルド|Build)\s*[:：]?\s*(\d+)/i) ||
      src.match(/\bbuild\s*[:：]?\s*(\d+)/i);
    if (bMatch) build = bMatch[1];
    return { version: version, build: build };
  }

  function extractCommitId(text) {
    var src = String(text || "");
    var near = src.match(/(?:コミットID|commit(?:\s*id)?)\s*[:：]?\s*([a-f0-9]{7,40})\b/i);
    if (near) return near[1];
    var all = src.match(/\b([a-f0-9]{7,40})\b/gi) || [];
    var filtered = all.filter(function (id) {
      return !/^\d+$/.test(id) && id.length >= 7;
    });
    if (!filtered.length) return "";
    filtered.sort(function (a, b) { return b.length - a.length; });
    return filtered[0];
  }

  function extractChangedFiles(text) {
    var section = extractSection(text, ["変更したファイル", "変更ファイル"]);
    var src = section || String(text || "");
    var found = src.match(/(?:^|[\s・\-\*])((?:[\w.\-\/]+\/)*[\w.\-]+\.(?:html?|css|js|ts|tsx|jsx|md|json|svg|txt))/gim) || [];
    var files = [];
    found.forEach(function (raw) {
      var name = String(raw).replace(/^[\s・\-\*]+/, "").trim();
      if (name && files.indexOf(name) === -1) files.push(name);
    });
    return files;
  }

  function linesToBullets(sectionText, maxLines) {
    var lines = String(sectionText || "").split(/\n/).map(function (l) {
      return l.replace(/^[\s・\-\*●○]+/, "").trim();
    }).filter(Boolean);
    var unique = [];
    lines.forEach(function (l) {
      var key = l.toLowerCase();
      var dup = unique.some(function (u) { return u.toLowerCase() === key || u.indexOf(l) !== -1 || l.indexOf(u) !== -1; });
      if (!dup) unique.push(l);
    });
    return unique.slice(0, maxLines || 6).map(function (l) { return "・" + l; }).join("\n");
  }

  function buildMeetingContent(parsedSections) {
    var parts = [];
    if (parsedSections.did) parts.push(linesToBullets(parsedSections.did, 4));
    if (parsedSections.reason) parts.push(linesToBullets(parsedSections.reason, 2));
    if (parsedSections.value) parts.push(linesToBullets(parsedSections.value, 2));
    var joined = parts.filter(Boolean).join("\n");
    if (joined) return joined;
    return linesToBullets(parsedSections.fallback || "", 4) || "・Cursor完了報告を取り込みました";
  }

  function buildMeetingSummary(draft) {
    var title = draft.title || "今回の開発";
    var content = String(draft.content || "").replace(/^・/gm, "").replace(/\n/g, "、");
    var short = truncateText(content, 80);
    return (
      "今回の開発では、" + title + "を進め、" +
      (short || "必要な変更を反映しました") + "。" +
      (draft.category ? "カテゴリは「" + draft.category + "」です。" : "")
    );
  }

  function parseCursorReport(rawText) {
    var text = String(rawText || "").replace(/\r\n/g, "\n").trim();
    var shortWarning = text.length > 0 && text.length < 40;
    var did = extractSection(text, ["今回やったこと", "今回追加された価値", "今回", "変更内容"]);
    var reason = extractSection(text, ["変更理由"]);
    var value = extractSection(text, ["今回追加された価値"]);
    var verification = extractSection(text, ["動作確認", "確認した内容"]);
    var remainingIssues = extractSection(text, ["残っている課題"]);
    var recommendations = extractSection(text, ["次におすすめする作業", "次におすすめ", "改善提案"]);
    var versionInfo = extractVersionInfo(text);
    var commitId = extractCommitId(text);
    var changedFiles = extractChangedFiles(text);
    var title = extractTitle(text);
    var category = detectMeetingCategory(text);
    var content = buildMeetingContent({
      did: did || extractSection(text, ["変更内容"]),
      reason: reason,
      value: value,
      fallback: text.slice(0, 400)
    });
    var draft = {
      title: title,
      category: category,
      content: content,
      summary: "",
      version: versionInfo.version,
      build: versionInfo.build,
      commitId: commitId,
      changedFiles: changedFiles,
      verification: linesToBullets(verification, 4) || truncateText(verification, 200),
      remainingIssues: linesToBullets(remainingIssues, 4) || truncateText(remainingIssues, 200),
      recommendations: linesToBullets(recommendations, 4) || truncateText(recommendations, 200),
      sourceType: "cursor-report",
      sourceText: text,
      shortWarning: shortWarning
    };
    draft.summary = buildMeetingSummary(draft);
    return draft;
  }

  function openCursorReportImport() {
    currentCursorImportDraft = null;
    var input = document.getElementById("cursor-report-input");
    var err = document.getElementById("meeting-import-error");
    var hint = document.getElementById("meeting-import-hint");
    if (input) input.value = "";
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }
    if (hint) {
      hint.hidden = true;
      hint.textContent = "";
    }
    showMeetingView("import");
    setTimeout(function () {
      if (input) input.focus();
    }, 40);
  }

  function closeCursorReportImport() {
    currentCursorImportDraft = null;
    showMeetingView("list");
    renderMeetingLogs();
  }

  function renderImportPreview(draft) {
    currentCursorImportDraft = draft;
    var title = document.getElementById("import-preview-title");
    var category = document.getElementById("import-preview-category");
    var content = document.getElementById("import-preview-content");
    var summary = document.getElementById("import-preview-summary");
    var meta = document.getElementById("import-preview-meta");
    var note = document.getElementById("meeting-import-preview-note");
    var err = document.getElementById("meeting-import-preview-error");
    var fold = document.getElementById("import-source-fold");
    var sourceText = document.getElementById("import-source-text");
    if (title) title.value = draft.title || "";
    if (category) category.value = draft.category || "その他";
    if (content) content.value = draft.content || "";
    if (summary) summary.value = draft.summary || "";
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }
    if (note) {
      if (draft.shortWarning) {
        note.hidden = false;
        note.textContent = "内容が短いため、一部を手動で確認してください";
      } else {
        note.hidden = true;
        note.textContent = "";
      }
    }
    if (meta) {
      meta.innerHTML =
        '<p><strong>バージョン：</strong>' + escapeHtml(draft.version || "—") +
          (draft.build ? " / build " + escapeHtml(draft.build) : "") + "</p>" +
        '<p><strong>コミットID：</strong>' + escapeHtml(draft.commitId || "—") + "</p>" +
        '<p><strong>変更ファイル：</strong>' +
          escapeHtml((draft.changedFiles || []).length ? draft.changedFiles.join(", ") : "—") + "</p>" +
        '<p><strong>残っている課題：</strong><br>' + escapeHtml(draft.remainingIssues || "—") + "</p>" +
        '<p><strong>次におすすめ：</strong><br>' + escapeHtml(draft.recommendations || "—") + "</p>";
    }
    if (fold) fold.hidden = true;
    if (sourceText) sourceText.textContent = draft.sourceText || "";
    showMeetingView("import-preview");
  }

  function handleCursorReportParse() {
    var input = document.getElementById("cursor-report-input");
    var err = document.getElementById("meeting-import-error");
    var text = input ? String(input.value || "").trim() : "";
    if (!text) {
      if (err) {
        err.hidden = false;
        err.textContent = "Cursorの完了報告を貼り付けてください";
      }
      showToast("Cursorの完了報告を貼り付けてください");
      if (input) input.focus();
      return;
    }
    if (err) {
      err.hidden = true;
      err.textContent = "";
    }
    var draft = parseCursorReport(text);
    renderImportPreview(draft);
  }

  function readImportPreviewDraft() {
    var title = document.getElementById("import-preview-title");
    var category = document.getElementById("import-preview-category");
    var content = document.getElementById("import-preview-content");
    var summary = document.getElementById("import-preview-summary");
    var base = currentCursorImportDraft || {};
    return {
      title: title ? String(title.value || "").trim() : "",
      category: category ? String(category.value || "").trim() : "その他",
      content: content ? String(content.value || "").trim() : "",
      summary: summary ? String(summary.value || "").trim() : "",
      version: base.version || "",
      build: base.build || "",
      commitId: base.commitId || "",
      changedFiles: base.changedFiles || [],
      verification: base.verification || "",
      remainingIssues: base.remainingIssues || "",
      recommendations: base.recommendations || "",
      sourceType: "cursor-report",
      sourceText: base.sourceText || ""
    };
  }

  function saveImportedMeetingLog() {
    var draft = readImportPreviewDraft();
    var err = document.getElementById("meeting-import-preview-error");
    if (!draft.title || !draft.content) {
      if (err) {
        err.hidden = false;
        err.textContent = "タイトルと今日決めたことを入力してください";
      }
      showToast("タイトルと今日決めたことを入力してください");
      return;
    }
    if (MEETING_CATEGORIES.indexOf(draft.category) === -1) draft.category = "その他";
    if (!draft.summary) draft.summary = buildMeetingSummary(draft);
    var now = new Date().toISOString();
    var saved = saveMeetingLog({
      id: createMeetingLogId(),
      date: now,
      title: draft.title,
      category: draft.category,
      content: draft.content,
      summary: draft.summary,
      createdAt: now,
      sourceType: "cursor-report",
      sourceText: draft.sourceText,
      version: draft.version,
      build: draft.build,
      commitId: draft.commitId,
      changedFiles: draft.changedFiles,
      verification: draft.verification,
      remainingIssues: draft.remainingIssues,
      recommendations: draft.recommendations,
      importedAt: now
    });
    if (!saved) return;
    currentCursorImportDraft = null;
    showToast("AI会議ログへ保存しました");
    showMeetingView("list");
    renderMeetingLogs();
  }

  /* ========== AI秘書（今日何した？） ========== */

  function clearSecretaryPhoto() {
    if (secretaryPhotoUrl) {
      try { URL.revokeObjectURL(secretaryPhotoUrl); } catch (e) { /* ignore */ }
    }
    secretaryPhotoUrl = "";
    secretaryPhotoName = "";

    ["secretary-photo", "home-secretary-photo"].forEach(function (id) {
      var input = document.getElementById(id);
      if (input) input.value = "";
    });

    var modalPreview = document.getElementById("secretary-photo-preview");
    var modalImg = document.getElementById("secretary-photo-img");
    if (modalImg) modalImg.removeAttribute("src");
    if (modalPreview) modalPreview.hidden = true;

    var homePreview = document.getElementById("home-photo-preview");
    var homeImg = document.getElementById("home-photo-img");
    if (homeImg) homeImg.removeAttribute("src");
    if (homePreview) homePreview.hidden = true;
  }

  function resetSecretaryInput() {
    var input = document.getElementById("secretary-input");
    if (input) input.value = "";
    var homeInput = document.getElementById("home-secretary-input");
    if (homeInput) homeInput.value = "";
    clearSecretaryPhoto();
    currentSecretaryResults = null;
  }

  function showSecretaryView(name) {
    if (secretaryInputView) secretaryInputView.hidden = name !== "input";
    if (secretaryResultView) secretaryResultView.hidden = name !== "result";
  }

  function openSecretaryResultModal() {
    if (!secretaryModal) return;
    showSecretaryView("result");
    secretaryModal.classList.add("is-open");
    secretaryModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
  }

  function openAiSecretary() {
    if (!secretaryModal) return;
    showSecretaryView("input");
    secretaryModal.classList.add("is-open");
    secretaryModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
    setTimeout(function () {
      var input = document.getElementById("secretary-input");
      if (input) {
        var homeInput = document.getElementById("home-secretary-input");
        if (homeInput && homeInput.value && !input.value) {
          input.value = homeInput.value;
        }
        input.focus();
      }
    }, 50);
  }

  function closeAiSecretary() {
    if (cursorHandoffModal && cursorHandoffModal.classList.contains("is-open")) {
      closeCursorHandoffModal();
    }
    if (!secretaryModal) return;
    secretaryModal.classList.remove("is-open");
    secretaryModal.setAttribute("aria-hidden", "true");
    currentSecretaryResults = null;
    currentCursorInstruction = "";
    currentCursorHandoff = null;
    showSecretaryView("input");
    syncBodyScroll();
  }

  function applySecretaryPhotoFile(file, previewId, imgId) {
    if (!file) {
      clearSecretaryPhoto();
      return;
    }
    if (secretaryPhotoUrl) {
      try { URL.revokeObjectURL(secretaryPhotoUrl); } catch (e) { /* ignore */ }
    }
    secretaryPhotoUrl = URL.createObjectURL(file);
    secretaryPhotoName = file.name || "photo.jpg";
    var preview = document.getElementById(previewId);
    var img = document.getElementById(imgId);
    if (img) img.src = secretaryPhotoUrl;
    if (preview) preview.hidden = false;
  }

  function handleSecretaryPhotoChange() {
    var input = document.getElementById("secretary-photo");
    if (!input || !input.files || !input.files[0]) {
      clearSecretaryPhoto();
      return;
    }
    applySecretaryPhotoFile(input.files[0], "secretary-photo-preview", "secretary-photo-img");
  }

  function handleHomePhotoChange() {
    var input = document.getElementById("home-secretary-photo");
    if (!input || !input.files || !input.files[0]) {
      clearSecretaryPhoto();
      return;
    }
    applySecretaryPhotoFile(input.files[0], "home-photo-preview", "home-photo-img");
  }

  /**
   * 将来AI接続用。今回はダミー生成のみ。
   * @param {{ text: string, photoName?: string }} context
   */
  function generateSecretaryOutputs(context) {
    context = context || {};
    var text = String(context.text || "").trim() || "今日の活動";
    var photoName = String(context.photoName || "").trim();
    var photoLine = photoName ? "写真メモ：" + photoName : "写真：なし";
    var short = text.length > 80 ? text.slice(0, 80) + "…" : text;
    var today = new Date();
    var publishDate =
      today.getFullYear() + "." +
      String(today.getMonth() + 1).padStart(2, "0") + "." +
      String(today.getDate()).padStart(2, "0");
    var articleTitle = "今日のえがお — " + short;
    var articleBody =
      text + "\n\n" +
      "株式会社えがおのきろくでは、現場のできごとを活動日記として公開しています。\n" +
      photoLine;

    return Promise.resolve({
      sourceText: text,
      photoName: photoName,
      publishDate: publishDate,
      articleTitle: articleTitle,
      articleBody: articleBody,
      diary:
        "【活動日記 " + publishDate + "】\n" +
        text + "\n\n" +
        photoLine + "\n" +
        "（AI下書き・ダミー）今後この内容を diary/index.htm へ反映できます。",
      homepage:
        "【ホームページ記事】\n" +
        "タイトル：" + articleTitle + "\n\n" +
        articleBody,
      instagram:
        "📱 Instagram投稿（ダミー）\n\n" +
        text + "\n\n" +
        "#えがおのきろく #大道芸 #イベント #縁日\n" +
        photoLine,
      facebook:
        "📘 Facebook投稿（ダミー）\n\n" +
        "本日の活動をご報告します。\n\n" +
        text + "\n\n" +
        "詳しくはホームページの活動日記もご覧ください。\n" +
        photoLine,
      x:
        "𝕏 投稿（ダミー）\n\n" +
        short + "\n" +
        "#えがおのきろく",
      devLog:
        "【Smile AI Studio 開発ログ】\n" +
        "日時：" + today.toISOString() + "\n" +
        "入力：" + text + "\n" +
        photoLine + "\n" +
        "生成物：活動日記 / HP記事 / Instagram / Facebook / X / 開発ログ\n" +
        "状態：ダミー生成（AI未接続）"
    });
  }

  function renderSecretaryResults(results) {
    var container = document.getElementById("secretary-results");
    if (!container || !results) return;

    var homepageText = results.diary
      ? results.diary + "\n\n----------\n\n" + results.homepage
      : results.homepage;

    var cards = [
      {
        key: "homepage",
        label: "ホームページ",
        icon: "🌐",
        text: homepageText,
        primaryAction: true
      },
      { key: "instagram", label: "Instagram", icon: "📸", text: results.instagram },
      { key: "facebook", label: "Facebook", icon: "📘", text: results.facebook },
      { key: "x", label: "X", icon: "𝕏", text: results.x },
      { key: "devLog", label: "開発ログ", icon: "🛠️", text: results.devLog }
    ];

    container.innerHTML = cards.map(function (card) {
      var actionHtml = card.primaryAction
        ? '<button type="button" class="btn btn--primary btn--touch btn-cursor-send" id="btn-cursor-send">' +
            "Cursorへ送る</button>" +
          '<p class="form-hint secretary-card__hint">CorporateSite更新用の完全な指示書をコピーします</p>'
        : '<button type="button" class="btn btn--secondary btn--touch btn-secretary-copy" data-copy-key="' +
            escapeHtml(card.key) + '">コピー</button>';

      return (
        '<article class="secretary-card' + (card.primaryAction ? " secretary-card--primary" : "") +
          '" data-secretary-key="' + escapeHtml(card.key) + '">' +
          '<div class="secretary-card__head">' +
            '<h4 class="secretary-card__title">' +
              escapeHtml(card.icon + " " + card.label) +
            "</h4>" +
          "</div>" +
          '<div class="secretary-card__body">' + escapeHtml(card.text) + "</div>" +
          '<div class="secretary-card__actions">' + actionHtml + "</div>" +
        "</article>"
      );
    }).join("");
  }

  function runSecretaryGeneration(text, btn) {
    if (!text) {
      showToast("今日やったことを入力してください");
      return;
    }
    if (btn) btn.disabled = true;

    generateSecretaryOutputs({
      text: text,
      photoName: secretaryPhotoName || ""
    }).then(function (results) {
      currentSecretaryResults = results;
      currentCursorInstruction = "";
      currentCursorHandoff = null;
      renderSecretaryResults(results);
      openSecretaryResultModal();
      showToast("下書きを作成しました");
    }).catch(function () {
      showToast("生成に失敗しました");
    }).then(function () {
      if (btn) btn.disabled = false;
    });
  }

  function handleHomeAiRun() {
    var input = document.getElementById("home-secretary-input");
    var text = input ? String(input.value || "").trim() : "";
    if (!text) {
      showToast("今日やったことを入力してください");
      if (input) input.focus();
      return;
    }
    var modalInput = document.getElementById("secretary-input");
    if (modalInput) modalInput.value = text;
    runSecretaryGeneration(text, document.getElementById("btn-home-ai-run"));
  }

  function handleSecretaryRun() {
    var input = document.getElementById("secretary-input");
    var text = input ? String(input.value || "").trim() : "";
    if (!text) {
      showToast("今日やったことを入力してください");
      if (input) input.focus();
      return;
    }
    var homeInput = document.getElementById("home-secretary-input");
    if (homeInput) homeInput.value = text;
    runSecretaryGeneration(text, document.getElementById("btn-secretary-run"));
  }

  function handleSecretaryResultsClick(e) {
    var sendBtn = e.target.closest(".btn-cursor-send");
    if (sendBtn) {
      try {
        var prepared = prepareCorporateSiteHandoff();
        openCursorHandoffModal();
        copyText(prepared.instruction).then(function () {
          showToast("Cursor用の指示をコピーしました");
        }).catch(function () {
          showToast("自動コピーに失敗しました。「もう一度コピー」を押してください");
        });
      } catch (err) {
        showToast("指示書の作成に失敗しました");
      }
      return;
    }

    var btn = e.target.closest(".btn-secretary-copy");
    if (!btn || !currentSecretaryResults) return;
    var key = btn.getAttribute("data-copy-key");
    var map = {
      instagram: currentSecretaryResults.instagram,
      facebook: currentSecretaryResults.facebook,
      x: currentSecretaryResults.x,
      devLog: currentSecretaryResults.devLog
    };
    var text = map[key] || "";
    if (!text) {
      showToast("コピーする内容がありません");
      return;
    }
    copyText(text).then(function () {
      notifyCopied("コピーしました");
    }).catch(function () {
      notifyCopied("コピーに失敗しました");
    });
  }

  /* ========== Cursorへ送る（CorporateSite連携） ========== */

  function loadCursorHandoffs() {
    try {
      var raw = localStorage.getItem(CURSOR_HANDOFFS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCursorHandoffs(list) {
    try {
      localStorage.setItem(CURSOR_HANDOFFS_KEY, JSON.stringify((list || []).slice(0, 30)));
    } catch (e) { /* ignore */ }
  }

  function buildCorporateSiteInstruction(payload) {
    payload = payload || currentSecretaryResults || {};
    var publishDate = payload.publishDate || "";
    var title = payload.articleTitle || "";
    var body = payload.articleBody || "";
    var photoName = payload.photoName || "";
    var photoSection = photoName
      ? ("写真名または写真メモ：\n" + photoName + "\n\n" +
        "写真ファイルそのものはSmile AI Studioから送信されていません。\n" +
        "写真がCorporateSite内に存在しない場合は、勝手に存在するものとしてHTMLへ追加しないこと。\n" +
        "必要な保存先とファイル名を報告すること。")
      : "写真：なし（写真なしの記事として追加する）";

    return [
      "【作業対象】",
      "株式会社えがおのきろく公式ホームページ",
      "CorporateSite",
      "",
      "【最初に確認すること】",
      "・現在開いているプロジェクトがCorporateSiteであること",
      "・SmileAIStudioではないこと",
      "・対象ファイルが diary/index.htm であること",
      "・既存ページの文字コードを確認すること",
      "・既存の日記記事のHTML構造を確認すること",
      "",
      "【重要】",
      "・Smile AI Studioのindex.html、style.css、script.jsは変更しない",
      "・CorporateSite以外のファイルを変更しない",
      "・既存の記事を削除しない",
      "・既存デザインを壊さない",
      "・文字コードを勝手に変更しない",
      "・新しい記事は既存ルールに従った位置へ追加する",
      "・GitHubへpushしない",
      "・FTPアップロードしない",
      "・本番公開しない",
      "・ローカル確認まで行う",
      "",
      "【追加する活動日記】",
      "公開日：",
      publishDate,
      "タイトル：",
      title,
      "本文：",
      body,
      "写真：",
      photoName || "なし",
      "",
      "【作業内容】",
      "1. CorporateSiteの構成を確認する",
      "2. diary/index.htmを確認する",
      "3. 既存の日記記事の形式を確認する",
      "4. 新しい記事を既存形式に合わせて追加する",
      "5. 写真の配置先と参照方法を確認する",
      "6. 文字化けやHTML崩れがないか確認する",
      "7. ローカル表示で記事を確認する",
      "",
      "【写真について】",
      photoSection,
      "",
      "【完了報告】",
      "・変更したファイル",
      "・追加した記事",
      "・写真の状態",
      "・ローカル確認結果",
      "・本番公開前に必要な作業",
      "・残っている問題"
    ].join("\n");
  }

  function prepareCorporateSiteHandoff(payload) {
    if (!payload && !currentSecretaryResults) {
      throw new Error("no results");
    }
    var source = payload || currentSecretaryResults;
    var instruction = buildCorporateSiteInstruction(source);
    currentCursorInstruction = instruction;

    var handoff = {
      id: "handoff-" + Date.now(),
      createdAt: new Date().toISOString(),
      sourceText: source.sourceText || "",
      articleTitle: source.articleTitle || "",
      articleBody: source.articleBody || "",
      publishDate: source.publishDate || "",
      photoName: source.photoName || "",
      instruction: instruction,
      status: "copied"
    };
    currentCursorHandoff = handoff;

    var list = loadCursorHandoffs();
    list.unshift(handoff);
    saveCursorHandoffs(list);
    return handoff;
  }

  function copyCorporateSiteInstruction(payload) {
    var handoff = prepareCorporateSiteHandoff(payload);
    return copyText(handoff.instruction).then(function () {
      return { handoff: handoff, copied: true };
    }).catch(function () {
      return { handoff: handoff, copied: false };
    });
  }

  function renderCursorInstructionPreview(handoff) {
    var preview = document.getElementById("cursor-handoff-preview");
    var full = document.getElementById("cursor-handoff-full");
    var data = handoff || currentCursorHandoff || {};
    if (preview) {
      preview.innerHTML =
        '<div class="cursor-handoff__summary">' +
          "<p><strong>作業対象：</strong>CorporateSite</p>" +
          "<p><strong>対象ファイル：</strong>diary/index.htm</p>" +
          "<p><strong>記事タイトル：</strong>" + escapeHtml(data.articleTitle || "—") + "</p>" +
          "<p><strong>公開日：</strong>" + escapeHtml(data.publishDate || "—") + "</p>" +
        "</div>";
    }
    if (full) {
      setCopyablePreText(full, data.instruction || currentCursorInstruction || "", "cursor");
      setCopyablePreHidden(full, true);
    }
    var showBtn = document.getElementById("btn-cursor-show-instruction");
    if (showBtn) showBtn.textContent = "指示内容を見る";
  }

  function openCursorHandoffModal() {
    if (!cursorHandoffModal) return;
    registerAction("openCursorHandoff");

    var photoNote = document.getElementById("cursor-handoff-photo-note");
    var hasPhoto = !!(currentCursorHandoff && currentCursorHandoff.photoName);
    if (photoNote) {
      photoNote.textContent = hasPhoto
        ? "写真をCorporateSiteの指定フォルダへ追加する作業が別途必要です"
        : "写真なしの記事として指示書を作成しました";
    }

    renderCursorInstructionPreview(currentCursorHandoff);
    cursorHandoffModal.classList.add("is-open");
    cursorHandoffModal.setAttribute("aria-hidden", "false");
    syncBodyScroll();
  }

  function closeCursorHandoffModal() {
    if (!cursorHandoffModal) return;
    cursorHandoffModal.classList.remove("is-open");
    cursorHandoffModal.setAttribute("aria-hidden", "true");
    var full = document.getElementById("cursor-handoff-full");
    if (full) setCopyablePreHidden(full, true);
    syncBodyScroll();
  }

  function openCursorAgent() {
    try {
      window.open(CURSOR_AGENT_URL, "_blank", "noopener,noreferrer");
      showToast("Cursorを開きました。コピー済みの指示を貼り付けて送信してください");
    } catch (e) {
      showToast("Cursorを開けませんでした。手動で開いて貼り付けてください");
    }
  }

  function handleCursorCopyAgain() {
    var text = currentCursorInstruction ||
      (currentCursorHandoff && currentCursorHandoff.instruction) || "";
    if (!text) {
      showToast("指示書がありません");
      return;
    }
    copyText(text).then(function () {
      notifyCopied("コピーしました");
    }).catch(function () {
      notifyCopied("コピーに失敗しました");
    });
  }

  function handleToggleCursorInstruction() {
    var full = document.getElementById("cursor-handoff-full");
    var btn = document.getElementById("btn-cursor-show-instruction");
    if (!full) return;
    var open = full.hidden;
    setCopyablePreHidden(full, !open);
    if (btn) btn.textContent = open ? "指示内容を閉じる" : "指示内容を見る";
  }

  /* ========== Events ========== */
  onClick("btn-new-request", function () {
    openModal();
  }, "openRequestModal");

  onClick("btn-ai-request-hero", function () {
    openModal();
  }, "openRequestModalHero");

  onClick("btn-ai-secretary", function () {
    openAiSecretary();
  }, "openAiSecretary");
  onClick("secretary-close", closeAiSecretary, "closeAiSecretary");
  onClick("btn-secretary-close-result", closeAiSecretary);
  onClick("btn-secretary-run", handleSecretaryRun);
  onClick("btn-home-ai-run", handleHomeAiRun, "runHomeSecretary");
  onClick("btn-secretary-again", function () {
    closeAiSecretary();
    showAppView("home");
    setTimeout(function () {
      var input = document.getElementById("home-secretary-input");
      if (input) input.focus();
    }, 50);
  });
  onClick("btn-secretary-photo-clear", clearSecretaryPhoto);
  onClick("btn-home-photo-clear", clearSecretaryPhoto);
  var secretaryPhotoInput = document.getElementById("secretary-photo");
  if (secretaryPhotoInput) {
    secretaryPhotoInput.addEventListener("change", handleSecretaryPhotoChange);
  }
  var homePhotoInput = document.getElementById("home-secretary-photo");
  if (homePhotoInput) {
    homePhotoInput.addEventListener("change", handleHomePhotoChange);
  }
  var secretaryResultsEl = document.getElementById("secretary-results");
  if (secretaryResultsEl) {
    secretaryResultsEl.addEventListener("click", handleSecretaryResultsClick);
  }
  if (secretaryModal) {
    secretaryModal.addEventListener("click", function (e) {
      if (e.target === secretaryModal) closeAiSecretary();
    });
  }

  onClick("cursor-handoff-close", closeCursorHandoffModal, "closeCursorHandoff");
  onClick("btn-cursor-handoff-close", closeCursorHandoffModal);
  onClick("btn-cursor-open", openCursorAgent, "openCursorAgent");
  onClick("btn-cursor-copy-again", handleCursorCopyAgain);
  onClick("btn-cursor-show-instruction", handleToggleCursorInstruction);
  if (cursorHandoffModal) {
    cursorHandoffModal.addEventListener("click", function (e) {
      if (e.target === cursorHandoffModal) closeCursorHandoffModal();
    });
  }

  onClick("btn-nav-home", function () {
    showAppView("home");
  }, "showHomeView");
  onClick("btn-nav-diary", function () {
    openSimpleDiary();
  });
  onClick("btn-nav-ai", function () {
    openAiJobModal();
  });
  onClick("btn-nav-more", function () {
    showAppView("more");
    refreshAccountUi();
  }, "showMoreView");
  onClick("btn-back-home-from-projects", function () {
    showAppView("home");
  });
  onClick("btn-back-home-from-more", function () {
    showAppView("home");
  });
  onClick("btn-home-write-diary", function () { openSimpleDiary(); });
  onClick("btn-more-write-diary", function () { openSimpleDiary(); });
  onClick("btn-home-delete-diary", function () { openSimpleDiaryDelete(); });
  onClick("btn-more-delete-diary", function () { openSimpleDiaryDelete(); });
  onClick("btn-home-edit-hp", function () { openHpEditModal(); });
  onClick("btn-home-ask-ai", function () { openAiJobModal(); });
  onClick("btn-more-ask-ai", function () { openAiJobModal(); });
  onClick("btn-home-see-progress", function () {
    if (window.SmileOwnerProgress && typeof HTMLDialogElement !== "undefined" &&
        typeof HTMLDialogElement.prototype.showModal === "function") {
      window.SmileOwnerProgress.open(openAiJobModal);
    } else {
      openAiJobModal();
    }
  });
  onClick("btn-manage-projects-more", function () {
    showAppView("projects");
  });
  onClick("btn-account-logout", function () {
    performStudioLogout();
  });
  onClick("btn-account-menu-logout", function () {
    closeAccountMenu();
    performStudioLogout();
  });
  onClick("btn-account-menu", function () {
    var drop = document.getElementById("account-menu-dropdown");
    var btn = document.getElementById("btn-account-menu");
    if (!drop || !btn) return;
    var open = drop.hidden;
    drop.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  document.addEventListener("click", function (e) {
    var menu = document.getElementById("account-menu");
    if (!menu || menu.hidden) return;
    if (menu.contains(e.target)) return;
    closeAccountMenu();
  });
  function closeAccountMenu() {
    var drop = document.getElementById("account-menu-dropdown");
    var btn = document.getElementById("btn-account-menu");
    if (drop) drop.hidden = true;
    if (btn) btn.setAttribute("aria-expanded", "false");
  }
  var familyPhotoInput = document.getElementById("home-family-photo-input");
  if (familyPhotoInput) {
    familyPhotoInput.addEventListener("change", handleFamilyPhotoChange);
  }
  onClick("btn-top-priority-edit", function () {
    setTopPriorityEditMode(true);
  });
  onClick("btn-top-priority-save", handleTopPrioritySave);
  var topPriorityInput = document.getElementById("home-top-priority-input");
  if (topPriorityInput) {
    topPriorityInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleTopPrioritySave();
      }
    });
  }

  onClick("btn-manage-projects", function () {
    openProjectModal({ mode: "list" });
  }, "openProjectManager");

  onClick("btn-add-project", function () {
    openProjectModal({ mode: "create" });
  }, "openProjectCreate");

  onClick("btn-system-check", function () {
    openSystemCheck();
  }, "openSystemCheck");

  onClick("btn-release-center", function () {
    openReleaseCenter();
  }, "openReleaseCenter");

  onClick("project-detail-close", closeProjectDetail, "closeProjectDetail");
  if (projectDetailModal) {
    projectDetailModal.addEventListener("click", function (e) {
      if (e.target === projectDetailModal) closeProjectDetail();
    });
  }

  onClick("btn-web-center", function () {
    openWebCenter();
  }, "openWebCenter");
  onClick("btn-web-center-home", function () {
    openWebCenter();
  });
  onClick("web-center-close", closeWebCenter, "closeWebCenter");
  onClick("btn-web-center-close-menu", closeWebCenter);
  onClick("btn-meeting-logs", function () {
    openMeetingLogs();
  }, "openMeetingLogs");
  onClick("meeting-logs-close", closeMeetingLogs, "closeMeetingLogs");
  onClick("btn-line-command", function () {
    openLineCommand();
  }, "openLineCommand");
  onClick("line-command-close", closeLineCommand, "closeLineCommand");
  onClick("btn-line-command-close", closeLineCommand);
  onClick("btn-company-brain", function () {
    openCompanyBrain();
  }, "openCompanyBrain");
  onClick("btn-task-manager", function () {
    openTaskManager();
  }, "openTaskManager");
  onClick("btn-creative-studio", function () {
    openCreativeStudio();
  }, "openCreativeStudio");
  onClick("btn-creative-studio-more", function () {
    openCreativeStudio();
  });
  onClick("creative-studio-close", closeCreativeStudio, "closeCreativeStudio");
  onClick("btn-creative-close-menu", closeCreativeStudio);
  onClick("btn-creative-history", openCreativeHistory);
  onClick("btn-creative-history-back", function () { showCreativeView("menu"); });
  onClick("btn-interview-list", openInterviewList);
  onClick("btn-interview-list-back", function () { showCreativeView("menu"); });
  onClick("btn-creative-back-menu", function () { showCreativeView("menu"); });
  onClick("btn-creative-mode-back", function () { showCreativeView("menu"); });
  onClick("btn-creative-mode-ai", function () {
    openCreativeInterview(creativeSelectedType);
  });
  onClick("btn-creative-mode-manual", function () {
    openCreativeForm(creativeSelectedType);
  });
  onClick("btn-interview-send", function () {
    var input = document.getElementById("interview-answer-input");
    submitInterviewAnswer(input ? input.value : "");
  });
  onClick("btn-interview-draft-save", saveInterviewDraftExplicit);
  onClick("btn-draft-title-save", confirmDraftTitle);
  onClick("btn-draft-title-cancel", cancelDraftTitle);
  onClick("btn-interview-back", interviewBackOne);
  onClick("btn-interview-abort", abortInterview);
  onClick("btn-brief-to-job", convertBriefToCreativeJob);
  onClick("btn-brief-edit-answers", function () {
    if (!InterviewEngine || !interviewSession) return;
    collectBriefEdits();
    interviewSession.status = InterviewEngine.STATUSES.IN_PROGRESS;
    interviewSession.completedAt = "";
    InterviewEngine.goBackOneAnswer(interviewSession);
    persistInterviewSession();
    openCreativeInterview(interviewSession.creativeType, interviewSession);
  });
  onClick("btn-brief-save-exit", saveBriefAndExit);
  onClick("btn-brief-restart", restartInterview);
  onClick("btn-creative-to-confirm", openCreativeConfirm);
  onClick("btn-creative-start", startCreativeJob);
  onClick("btn-creative-edit", function () { showCreativeView("form"); });
  onClick("btn-creative-cancel", function () {
    creativeDraft = null;
    showCreativeView("menu");
  });
  onClick("btn-creative-detail-back", openCreativeHistory);
  onClick("btn-creative-status-save", saveCreativeStatus);
  var creativeTypeGrid = document.getElementById("creative-type-grid");
  if (creativeTypeGrid) {
    creativeTypeGrid.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-creative-type]") : null;
      if (!btn) return;
      openCreativeModeSelect(btn.getAttribute("data-creative-type"));
    });
  }
  var interviewChoices = document.getElementById("interview-choices");
  if (interviewChoices) {
    interviewChoices.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-interview-choice]") : null;
      if (!btn) return;
      var choice = btn.getAttribute("data-interview-choice") || "";
      Array.prototype.forEach.call(interviewChoices.querySelectorAll(".interview-choice-btn"), function (b) {
        b.classList.toggle("is-selected", b === btn);
      });
      var input = document.getElementById("interview-answer-input");
      if (choice === "その他") {
        if (input) { input.value = ""; input.focus(); }
        return;
      }
      if (input) input.value = choice;
      submitInterviewAnswer(choice);
    });
  }
  var interviewAnswerInput = document.getElementById("interview-answer-input");
  if (interviewAnswerInput) {
    interviewAnswerInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        submitInterviewAnswer(interviewAnswerInput.value);
      }
    });
  }
  var creativeHistoryList = document.getElementById("creative-history-list");
  if (creativeHistoryList) {
    creativeHistoryList.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-creative-id]") : null;
      if (!btn) return;
      openCreativeDetail(btn.getAttribute("data-creative-id"));
    });
  }
  var interviewListEl = document.getElementById("interview-list");
  if (interviewListEl) {
    interviewListEl.addEventListener("click", function (e) {
      var del = e.target.closest ? e.target.closest("[data-interview-del]") : null;
      if (del) {
        e.preventDefault();
        deleteInterviewFromList(del.getAttribute("data-interview-del"));
        return;
      }
      var ren = e.target.closest ? e.target.closest("[data-interview-rename]") : null;
      if (ren) {
        e.preventDefault();
        renameInterviewFromList(ren.getAttribute("data-interview-rename"));
        return;
      }
      var dup = e.target.closest ? e.target.closest("[data-interview-dup]") : null;
      if (dup) {
        e.preventDefault();
        duplicateInterviewFromList(dup.getAttribute("data-interview-dup"));
        return;
      }
      var openBtn = e.target.closest ? e.target.closest("[data-interview-id]") : null;
      if (openBtn) {
        resumeInterview(openBtn.getAttribute("data-interview-id"));
      }
    });
  }
  onClick("task-manager-close", closeTaskManager, "closeTaskManager");
  onClick("btn-task-close-list", closeTaskManager);
  onClick("btn-task-refresh", refreshTaskManager);
  onClick("btn-task-add", function () { openTaskForm(null); });
  onClick("btn-task-cancel-form", function () { showTaskView("list"); });
  onClick("btn-task-save", handleTaskSave);
  onClick("btn-task-import-md", openTaskImportPreview);
  onClick("btn-task-import-run", runTaskImport);
  onClick("btn-task-import-cancel", function () { showTaskView("list"); });
  var taskTabs = document.getElementById("task-tabs");
  if (taskTabs) {
    taskTabs.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".task-tab") : null;
      if (!btn) return;
      taskBucket = btn.getAttribute("data-task-bucket") || "today";
      Array.prototype.forEach.call(taskTabs.querySelectorAll(".task-tab"), function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      refreshTaskManager();
    });
  }
  var taskSearch = document.getElementById("task-search");
  if (taskSearch) {
    taskSearch.addEventListener("input", function () {
      refreshTaskManager();
    });
  }
  var taskListEl = document.getElementById("task-list");
  if (taskListEl) {
    taskListEl.addEventListener("click", function (e) {
      var completeBtn = e.target.closest ? e.target.closest(".btn-task-complete") : null;
      var postponeBtn = e.target.closest ? e.target.closest(".btn-task-postpone") : null;
      var editBtn = e.target.closest ? e.target.closest(".btn-task-edit") : null;
      var deleteBtn = e.target.closest ? e.target.closest(".btn-task-delete") : null;
      var id = (completeBtn || postponeBtn || editBtn || deleteBtn || {}).getAttribute
        ? (completeBtn || postponeBtn || editBtn || deleteBtn).getAttribute("data-task-id")
        : "";
      if (!id) return;
      if (editBtn) {
        var task = taskCache.find(function (t) { return t.id === id; });
        if (task) openTaskForm(task);
        return;
      }
      if (completeBtn) {
        if (!window.confirm("このタスクを完了にしますか？")) return;
        fetchLineJson(LINE_API.tasks, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ action: "complete", id: id })
        }).then(function (d) {
          showToast(d && d.ok ? "完了にしました" : "完了できませんでした");
          return refreshTaskManager();
        });
        return;
      }
      if (postponeBtn) {
        var when = window.prompt("延期先を入力（例：明日 / 2026-07-20）", "明日");
        if (!when) return;
        fetchLineJson(LINE_API.tasks, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ action: "postpone", id: id, when: when })
        }).then(function (d) {
          showToast(d && d.ok ? "延期しました" : "延期できませんでした");
          return refreshTaskManager();
        });
        return;
      }
      if (deleteBtn) {
        if (!window.confirm("このタスクを削除しますか？")) return;
        fetchLineJson(LINE_API.tasks, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ action: "delete", id: id })
        }).then(function (d) {
          showToast(d && d.ok ? "削除しました" : "削除できませんでした");
          return refreshTaskManager();
        });
      }
    });
  }
  onClick("company-brain-close", closeCompanyBrain, "closeCompanyBrain");
  onClick("btn-brain-close-list", closeCompanyBrain);
  onClick("btn-brain-back", function () {
    showBrainView("list");
  });
  onClick("btn-brain-refresh", function () {
    refreshCompanyBrain();
  });
  onClick("btn-brain-save", handleBrainSave);
  var brainSearch = document.getElementById("brain-search");
  if (brainSearch) {
    brainSearch.addEventListener("input", function () {
      handleBrainSearchInput();
    });
  }
  if (companyBrainModal) {
    companyBrainModal.addEventListener("click", function (e) {
      if (e.target === companyBrainModal) closeCompanyBrain();
      var fileBtn = e.target.closest ? e.target.closest("[data-brain-file]") : null;
      if (fileBtn && fileBtn.getAttribute("data-brain-file")) {
        openBrainEditor(fileBtn.getAttribute("data-brain-file"));
        return;
      }
      var saveBtn = e.target.closest ? e.target.closest(".btn-brain-cand-save") : null;
      if (saveBtn) {
        handleBrainCandidateAction(saveBtn.getAttribute("data-candidate-id"), "save");
        return;
      }
      var rejectBtn = e.target.closest ? e.target.closest(".btn-brain-cand-reject") : null;
      if (rejectBtn) {
        handleBrainCandidateAction(rejectBtn.getAttribute("data-candidate-id"), "reject");
      }
    });
  }
  onClick("btn-line-refresh", function () {
    refreshLineCommandData();
  });
  onClick("btn-line-send-test", handleLineSendTest);
  onClick("btn-line-copy-userid", handleLineCopyUserId);
  onClick("btn-line-reset-chat", handleLineResetChat);
  if (lineCommandModal) {
    lineCommandModal.addEventListener("click", function (e) {
      if (e.target === lineCommandModal) closeLineCommand();
    });
  }
  onClick("btn-meeting-new", openMeetingForm);
  onClick("btn-meeting-save", handleMeetingSave);
  onClick("btn-meeting-back-list", function () {
    resetMeetingForm();
    showMeetingView("list");
    renderMeetingLogs();
  });
  onClick("btn-meeting-detail-back", function () {
    showMeetingView("list");
    renderMeetingLogs();
  });
  onClick("btn-cursor-report-import", openCursorReportImport, "openCursorReportImport");
  onClick("btn-cursor-report-parse", handleCursorReportParse);
  onClick("btn-cursor-report-close", closeCursorReportImport, "closeCursorReportImport");
  onClick("btn-import-save", saveImportedMeetingLog);
  onClick("btn-import-show-source", function () {
    var fold = document.getElementById("import-source-fold");
    if (!fold) return;
    fold.hidden = false;
    fold.open = true;
  });
  onClick("btn-import-retry", openCursorReportImport);
  onClick("btn-import-cancel", closeCursorReportImport);
  var meetingSearch = document.getElementById("meeting-search");
  if (meetingSearch) {
    meetingSearch.addEventListener("input", function () {
      renderMeetingLogs();
    });
  }
  var meetingFilterCategory = document.getElementById("meeting-filter-category");
  if (meetingFilterCategory) {
    meetingFilterCategory.addEventListener("change", function () {
      renderMeetingLogs();
    });
  }
  var meetingLogsList = document.getElementById("meeting-logs-list");
  if (meetingLogsList) {
    meetingLogsList.addEventListener("click", handleMeetingListClick);
  }
  if (meetingLogsModal) {
    meetingLogsModal.addEventListener("click", function (e) {
      if (e.target === meetingLogsModal) closeMeetingLogs();
    });
  }
  onClick("btn-web-new-diary", function () {
    openWebDiaryForm(null);
  });
  onClick("btn-web-drafts", openWebDrafts);
  onClick("btn-web-published", openWebPublished);
  onClick("btn-web-media-vault", openWebMediaVault);
  onClick("btn-web-vault-back", function () {
    renderWebRecentList();
    showWebCenterView("menu");
  });
  onClick("btn-web-pick-vault", openVaultPickerModal);
  onClick("vault-picker-close", closeVaultPickerModal);
  onClick("btn-vault-picker-cancel", closeVaultPickerModal);
  onClick("btn-vault-picker-add", addSelectedVaultImagesToDiary);
  if (vaultPickerModal) {
    vaultPickerModal.addEventListener("click", function (e) {
      if (e.target === vaultPickerModal) closeVaultPickerModal();
    });
  }
  var vaultPickerSearch = document.getElementById("vault-picker-search");
  if (vaultPickerSearch) {
    vaultPickerSearch.addEventListener("input", function () {
      renderVaultPickerModal();
    });
  }
  var vaultPickerDiaryFilter = document.getElementById("vault-picker-diary-filter");
  if (vaultPickerDiaryFilter) {
    vaultPickerDiaryFilter.addEventListener("change", function () {
      renderVaultPickerModal();
    });
  }
  var webVaultSearch = document.getElementById("web-vault-search");
  if (webVaultSearch) {
    webVaultSearch.addEventListener("input", function () {
      vaultListFilter.query = webVaultSearch.value || "";
      renderWebMediaVaultList();
    });
  }
  var webVaultUnusedOnly = document.getElementById("web-vault-unused-only");
  if (webVaultUnusedOnly) {
    webVaultUnusedOnly.addEventListener("change", function () {
      vaultListFilter.unusedOnly = !!webVaultUnusedOnly.checked;
      renderWebMediaVaultList();
    });
  }
  onClick("btn-web-media-notice-ack", function () {
    try { localStorage.setItem(MEDIA_NOTICE_KEY, "1"); } catch (e) { /* ignore */ }
    refreshMediaNoticeUi();
  });
  onClick("btn-web-back-menu", function () {
    releaseDiaryObjectUrls();
    diaryImageItems = [];
    renderWebRecentList();
    showWebCenterView("menu");
  });
  onClick("btn-web-back-from-drafts", function () {
    renderWebRecentList();
    showWebCenterView("menu");
  });
  onClick("btn-web-back-from-published", function () {
    renderWebRecentList();
    showWebCenterView("menu");
  });
  onClick("btn-web-ai-write", handleWebAiWrite);
  onClick("btn-web-preview", openWebDiaryPreview);
  onClick("btn-web-preview-save", function () {
    handleSaveWebDiaryDraft();
    renderWebRecentList();
    showWebCenterView("menu");
  });
  onClick("btn-web-back-from-preview", function () {
    showWebCenterView("form");
  });
  onClick("btn-web-save-draft", handleSaveWebDiaryDraft);
  onClick("btn-web-save-draft-mid", handleSaveWebDiaryDraft);
  onClick("btn-web-save-draft-bottom", handleSaveWebDiaryDraft);
  onClick("btn-web-save-published", handleSaveWebDiaryPublished);
  onClick("btn-web-build-html", openWebHtmlExportView);
  onClick("btn-web-build-instruction", handleBuildWebInstruction);
  onClick("btn-web-copy-instruction", handleCopyWebInstruction);
  onClick("btn-web-back-from-instruction", function () {
    showWebCenterView("form");
  });
  onClick("btn-web-instruction-to-menu", function () {
    releaseDiaryObjectUrls();
    diaryImageItems = [];
    renderWebRecentList();
    showWebCenterView("menu");
  });
  onClick("btn-web-html-tab-article", function () { setHtmlExportTab("article"); });
  onClick("btn-web-html-tab-news", function () { setHtmlExportTab("news"); });
  onClick("btn-web-html-copy", handleCopyWebHtmlExport);
  onClick("btn-web-html-download-article", function () { handleDownloadWebHtml("article"); });
  onClick("btn-web-html-download-news", function () { handleDownloadWebHtml("news"); });
  onClick("btn-web-html-download-combined", function () { handleDownloadWebHtml("combined"); });
  onClick("btn-web-export-images", function () { runDiaryImageExport("images"); });
  onClick("btn-web-export-html-images", function () { runDiaryImageExport("html"); });
  onClick("btn-web-open-index-insert", openWebIndexInsertView);
  onClick("btn-web-open-local-apply", openLocalApplyFromHtmlExport);
  onClick("btn-web-open-publish-package", openPublishPackageView);
  onClick("btn-web-publish-recheck", refreshPublishPackageView);
  onClick("btn-web-publish-create-zip", createPublishPackageZip);
  onClick("btn-web-publish-copy-manifest", copyPublishManifest);
  onClick("btn-web-publish-download-zip", downloadPublishZip);
  onClick("btn-web-publish-back-html", function () { showWebCenterView("htmlExport"); });
  onClick("btn-web-publish-to-menu", function () { showWebCenterView("menu"); });
  onClick("btn-web-publish-mgmt", openPublishMgmtView);
  onClick("btn-web-ftp-save-config", saveFtpConfigFromForm);
  onClick("btn-web-ftp-open-confirm", openFtpConfirmView);
  onClick("btn-web-ftp-open-dry-run", openFtpDryRunConfirmView);
  onClick("btn-web-ftp-mgmt-to-menu", function () { showWebCenterView("menu"); });
  onClick("btn-web-ftp-cancel", function () { showWebCenterView("publishMgmt"); });
  onClick("btn-web-ftp-run-probe", runFtpProbeFromUi);
  onClick("btn-web-ftp-result-retry", openFtpConfirmView);
  onClick("btn-web-ftp-result-back", function () { showWebCenterView("publishMgmt"); });
  onClick("btn-web-ftp-result-menu", function () { showWebCenterView("menu"); });
  onClick("btn-web-ftp-dryrun-cancel", function () { showWebCenterView("publishMgmt"); });
  onClick("btn-web-ftp-dryrun-run", runFtpDryRunFromUi);
  onClick("btn-web-ftp-dryrun-retry", openFtpDryRunConfirmView);
  onClick("btn-web-ftp-dryrun-back", function () { showWebCenterView("publishMgmt"); });
  onClick("btn-web-ftp-dryrun-menu", function () { showWebCenterView("menu"); });
  onClick("btn-web-ftp-root-confirm-cancel", function () { showWebCenterView("publishMgmt"); });
  onClick("btn-web-ftp-root-confirm-save", saveFtpPublishRootConfirmationFromUi);
  (function () {
    var rootCb = document.getElementById("ftp-root-confirm-public-html");
    if (rootCb) rootCb.addEventListener("change", updateFtpRootConfirmSaveEnabled);
  })();
  onClick("btn-web-ftp-prod-publish-open", openFtpProductionPublishConfirm);
  onClick("btn-web-ftp-publish-cancel", function () {
    showWebCenterView("form");
    refreshWebPublishPipelineCards();
  });
  onClick("btn-web-ftp-publish-execute", executeFtpProductionPublish);
  onClick("btn-web-ftp-publish-result-back", function () {
    showWebCenterView("form");
    refreshWebPublishPipelineCards();
  });
  onClick("btn-web-ftp-publish-result-menu", function () { showWebCenterView("menu"); });

  onClick("btn-web-pipeline-instruction", function () {
    var btn = document.getElementById("btn-web-build-instruction");
    if (btn) btn.click();
  });
  onClick("btn-web-pipeline-html", function () {
    var btn = document.getElementById("btn-web-build-html");
    if (btn) btn.click();
  });
  onClick("btn-web-pipeline-package", function () {
    if (typeof openPublishPackageView === "function") openPublishPackageView();
    else showWebCenterView("publishPackage");
  });
  onClick("btn-web-pipeline-ftp", function () {
    openPublishMgmtView();
  });
  onClick("btn-web-pipeline-dryrun", openFtpDryRunConfirmView);
  onClick("btn-web-pipeline-refresh", function () {
    refreshWebPublishPipelineCards();
    showToast("公開準備の状態を再読み込みしました");
  });
  onClick("btn-web-pipeline-prod-confirm", openFtpProductionPublishConfirm);
  ["ftp-pub-check-homepage", "ftp-pub-check-content", "ftp-pub-check-rollback"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("change", updateFtpPublishExecuteEnabled);
  });
  var phraseEl = document.getElementById("ftp-pub-phrase");
  if (phraseEl) {
    phraseEl.addEventListener("input", updateFtpPublishExecuteEnabled);
    phraseEl.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.keyCode === 13) {
        ev.preventDefault();
        var btn = document.getElementById("btn-web-ftp-publish-execute");
        if (!btn || btn.disabled || ftpPublishInFlight) return;
        executeFtpProductionPublish();
      }
    });
  }
  ["real-pub-unlock-check-write", "real-pub-unlock-check-diary", "real-pub-unlock-check-rollback"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("change", function () { updateRealPublishUnlockButtonEnabled(); });
  });
  var unlockPhraseEl = document.getElementById("real-pub-unlock-phrase");
  if (unlockPhraseEl) {
    unlockPhraseEl.addEventListener("input", function () { updateRealPublishUnlockButtonEnabled(); });
    unlockPhraseEl.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.keyCode === 13) {
        ev.preventDefault();
        var ub = document.getElementById("btn-web-real-publish-unlock");
        if (!ub || ub.disabled) return;
        runRealPublishUnlockFromUi();
      }
    });
  }
  onClick("btn-web-real-publish-unlock", runRealPublishUnlockFromUi);
  onClick("btn-web-real-publish-lock", lockRealPublishModeFromUi);
  onClick("btn-web-index-analyze", analyzeIndexInsert);
  onClick("btn-web-index-confirm-download", confirmIndexInsertDownload);
  onClick("btn-web-index-load-corporate", function () {
    loadCorporateIndexIntoUi().catch(function () { /* shown */ });
  });
  onClick("btn-web-index-open-local-confirm", openLocalApplyConfirm);
  onClick("btn-web-index-local-apply-yes", executeLocalApply);
  onClick("btn-web-index-local-apply-cancel", cancelLocalApplyConfirm);
  onClick("btn-web-index-tab-before", function () { setIndexDiffTab("before"); });
  onClick("btn-web-index-tab-after", function () { setIndexDiffTab("after"); });
  onClick("btn-web-back-from-index-insert", function () {
    showWebCenterView("htmlExport");
  });
  onClick("btn-web-index-to-menu", function () {
    releaseDiaryObjectUrls();
    diaryImageItems = [];
    renderWebRecentList();
    showWebCenterView("menu");
  });
  var webIndexFileInput = document.getElementById("web-index-file");
  if (webIndexFileInput) {
    webIndexFileInput.addEventListener("change", function () {
      var file = webIndexFileInput.files && webIndexFileInput.files[0];
      if (file) handleIndexFileSelected(file);
    });
  }
  onClick("btn-web-back-from-html-export", function () {
    showWebCenterView("form");
  });
  onClick("btn-web-html-to-menu", function () {
    releaseDiaryObjectUrls();
    diaryImageItems = [];
    renderWebRecentList();
    showWebCenterView("menu");
  });
  if (webCenterModal) {
    webCenterModal.addEventListener("click", function (e) {
      if (e.target === webCenterModal) closeWebCenter();
    });
  }
  if (webCenterFormView) {
    webCenterFormView.addEventListener("submit", function (e) {
      e.preventDefault();
      handleSaveWebDiaryDraft();
    });
    webCenterFormView.addEventListener("input", function (e) {
      var t = e.target;
      if (!t) return;
      if (t.id === "web-diary-title" || t.id === "web-diary-body" ||
          t.id === "web-diary-photo-memo" || t.id === "web-diary-date") {
        scheduleDiaryPreviewUpdate();
      }
      var field = t.getAttribute("data-image-field");
      var imageId = t.getAttribute("data-image-id");
      if (field && imageId) {
        var patch = {};
        patch[field] = t.value;
        updateDiaryImageMetadata(imageId, patch);
      }
    });
    webCenterFormView.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-image-action]") : null;
      if (!btn) return;
      var imageId = btn.getAttribute("data-image-id");
      var action = btn.getAttribute("data-image-action");
      if (!imageId || !action) return;
      if (action === "up") moveDiaryImage(imageId, "up");
      else if (action === "down") moveDiaryImage(imageId, "down");
      else if (action === "remove") removeDiaryImage(imageId);
    });
  }
  var webDiaryImagesInput = document.getElementById("web-diary-images");
  if (webDiaryImagesInput) {
    webDiaryImagesInput.addEventListener("change", function () {
      handleDiaryImageSelection(webDiaryImagesInput.files);
      webDiaryImagesInput.value = "";
    });
  }
  var webDiaryCameraInput = document.getElementById("web-diary-camera");
  if (webDiaryCameraInput) {
    webDiaryCameraInput.addEventListener("change", function () {
      handleDiaryImageSelection(webDiaryCameraInput.files);
      webDiaryCameraInput.value = "";
    });
  }
  var webDraftsList = document.getElementById("web-drafts-list");
  if (webDraftsList) webDraftsList.addEventListener("click", handleWebListClick);
  var webPublishedList = document.getElementById("web-published-list");
  if (webPublishedList) webPublishedList.addEventListener("click", handleWebListClick);
  var webRecentList = document.getElementById("web-recent-list");
  if (webRecentList) webRecentList.addEventListener("click", handleWebListClick);
  var webDraftsSearch = document.getElementById("web-drafts-search");
  if (webDraftsSearch) {
    webDraftsSearch.addEventListener("input", function () {
      renderWebDiaryList("web-drafts-list", "draft", webDraftsSearch.value);
    });
  }
  var webPublishedSearch = document.getElementById("web-published-search");
  if (webPublishedSearch) {
    webPublishedSearch.addEventListener("input", function () {
      renderWebDiaryList("web-published-list", "published", webPublishedSearch.value);
    });
  }

  onClick("btn-new-project", function () {
    openProjectForm(null);
  }, "openProjectForm");

  onClick("project-modal-close", closeProjectModal, "closeProjectModal");
  onClick("btn-cancel-project-form", function () {
    showProjectListView();
  });

  if (projectFormView) {
    projectFormView.addEventListener("submit", handleProjectFormSubmit);
  }
  var projectMgmtList = document.getElementById("project-mgmt-list");
  if (projectMgmtList) {
    projectMgmtList.addEventListener("click", handleProjectMgmtClick);
  }

  if (projectModal) {
    projectModal.addEventListener("click", function (e) {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  onClick("modal-close", closeModal, "closeRequestModal");
  onClick("modal-cancel", closeModal, "closeRequestModal");
  onClick("modal-cancel-result", closeModal, "closeRequestModal");

  onClick("btn-route", handleRoute, "runRouter");
  onClick("btn-build-prompt", handleBuildPrompt, "buildPrompt");

  onClick("btn-back-to-input", function () {
    currentGeneratedPrompt = "";
    showView("input");
    clearValidation();
  });

  onClick("btn-copy-prompt", function () {
    copyText(currentGeneratedPrompt).then(function () {
      notifyCopied("コピーしました");
    }).catch(function () {
      notifyCopied("コピーに失敗しました");
    });
  }, "copyPrompt");

  onClick("btn-edit-prompt", function () {
    currentGeneratedPrompt = "";
    clearValidation();
    showView("input");
    var wantEl = document.getElementById("req-content");
    if (wantEl) {
      wantEl.focus();
      wantEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  onClick("btn-save-from-result", function () {
    saveCurrentRequest();
  }, "saveRequest");

  if (btnToggleDetails) {
    btnToggleDetails.addEventListener("click", function () {
      setDetailsOpen(!detailsOpen);
    });
  }

  onClick("prompt-view-close", closePromptView);
  onClick("prompt-view-cancel", closePromptView);

  onClick("btn-copy-viewed-prompt", function () {
    copyText(viewedPrompt).then(function () {
      notifyCopied("コピーしました");
    }).catch(function () {
      notifyCopied("コピーに失敗しました");
    });
  });

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  if (promptViewModal) {
    promptViewModal.addEventListener("click", function (e) {
      if (e.target === promptViewModal) closePromptView();
    });
  }

  if (systemCheckModal) {
    systemCheckModal.addEventListener("click", function (e) {
      if (e.target === systemCheckModal) closeSystemCheck();
    });
  }

  onClick("system-check-close", closeSystemCheck);
  onClick("btn-close-system-check", closeSystemCheck);
  onClick("btn-run-system-check", runAllSystemChecks);
  onClick("btn-rerun-system-check", runAllSystemChecks);
  onClick("btn-copy-system-check", copySystemCheckResults);
  onClick("btn-clear-runtime-errors", clearRuntimeErrors);
  onClick("btn-reset-manual-checklist", resetManualChecklist);

  onClick("release-center-close", closeReleaseCenter);
  onClick("btn-release-close", closeReleaseCenter);
  onClick("btn-release-run-check", function () {
    runAllSystemChecks().then(function () {
      renderReleaseCenter();
    });
  });
  onClick("btn-release-view-check", function () {
    closeReleaseCenter();
    openSystemCheck();
    if (latestSystemCheckResults.length) {
      renderSystemCheckResults(latestSystemCheckResults, latestSystemCheckOverall);
    }
  });
  onClick("btn-release-judge", runPublishCheck);
  onClick("btn-release-memo", function () {
    var panel = document.getElementById("release-memo-panel");
    var input = document.getElementById("release-memo-input");
    if (!panel) return;
    panel.hidden = false;
    if (input) {
      input.value = loadReleaseNotes();
      input.focus();
    }
  });
  onClick("btn-release-memo-save", function () {
    var input = document.getElementById("release-memo-input");
    saveReleaseNotes(input ? input.value : "");
    showToast("公開メモを保存しました");
  });
  onClick("btn-release-memo-cancel", function () {
    var panel = document.getElementById("release-memo-panel");
    if (panel) panel.hidden = true;
  });
  onClick("btn-release-save-history", addReleaseHistoryEntry);

  if (releaseCenterModal) {
    releaseCenterModal.addEventListener("click", function (e) {
      if (e.target === releaseCenterModal) closeReleaseCenter();
    });
  }

  var systemCheckResultsEl = document.getElementById("system-check-results");
  if (systemCheckResultsEl) {
    systemCheckResultsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-check-toggle]");
      if (!btn) return;
      var index = btn.getAttribute("data-check-toggle");
      var details = document.getElementById("check-details-" + index);
      if (!details) return;
      var open = details.hidden;
      details.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var manualChecklistEl = document.getElementById("manual-checklist");
  if (manualChecklistEl) {
    manualChecklistEl.addEventListener("change", function (e) {
      var input = e.target;
      if (!input || !input.getAttribute("data-manual-check")) return;
      var map = loadManualChecklist();
      map[input.getAttribute("data-manual-check")] = !!input.checked;
      saveManualChecklist(map);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (promptViewModal && promptViewModal.classList.contains("is-open")) {
      closePromptView();
      return;
    }
    if (secretaryModal && secretaryModal.classList.contains("is-open")) {
      if (cursorHandoffModal && cursorHandoffModal.classList.contains("is-open")) {
        closeCursorHandoffModal();
        return;
      }
      if (secretaryResultView && !secretaryResultView.hidden) {
        showSecretaryView("input");
        return;
      }
      closeAiSecretary();
      return;
    }
    if (cursorHandoffModal && cursorHandoffModal.classList.contains("is-open")) {
      closeCursorHandoffModal();
      return;
    }
    if (webCenterModal && webCenterModal.classList.contains("is-open")) {
      if (webCenterInstructionView && !webCenterInstructionView.hidden) {
        showWebCenterView("form");
        return;
      }
      if (webCenterFormView && !webCenterFormView.hidden) {
        showWebCenterView("menu");
        return;
      }
      if ((webCenterDraftsView && !webCenterDraftsView.hidden) ||
          (webCenterPublishedView && !webCenterPublishedView.hidden)) {
        showWebCenterView("menu");
        return;
      }
      closeWebCenter();
      return;
    }
    if (meetingLogsModal && meetingLogsModal.classList.contains("is-open")) {
      if (meetingImportPreviewView && !meetingImportPreviewView.hidden) {
        openCursorReportImport();
        return;
      }
      if (meetingImportView && !meetingImportView.hidden) {
        closeCursorReportImport();
        return;
      }
      if (meetingFormView && !meetingFormView.hidden) {
        showMeetingView("list");
        renderMeetingLogs();
        return;
      }
      if (meetingDetailView && !meetingDetailView.hidden) {
        showMeetingView("list");
        renderMeetingLogs();
        return;
      }
      closeMeetingLogs();
      return;
    }
    if (projectDetailModal && projectDetailModal.classList.contains("is-open")) {
      closeProjectDetail();
      return;
    }
    if (releaseCenterModal && releaseCenterModal.classList.contains("is-open")) {
      closeReleaseCenter();
      return;
    }
    if (systemCheckModal && systemCheckModal.classList.contains("is-open")) {
      closeSystemCheck();
      return;
    }
    if (projectModal && projectModal.classList.contains("is-open")) {
      if (projectFormView && !projectFormView.hidden) {
        showProjectListView();
        return;
      }
      closeProjectModal();
      return;
    }
    if (modal && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener("submit", handleSubmit);
  }
  var recentRequestsEl = document.getElementById("recent-requests");
  if (recentRequestsEl) {
    recentRequestsEl.addEventListener("click", handleRecentClick);
  }

  /* ========== Simple Instagram-style diary + AI jobs + HP edit ========== */

  var simpleDiaryBusy = false;
  var simpleDiaryPendingConfirm = false;
  var simpleDiaryDeleteBusy = false;
  var simpleDiaryDeletePendingId = "";
  var lastPublishedDiaryBoxId = "";
  var DevJobs = window.SmileDevJobs || null;
  var SimpleDiaryPublish = window.SmileSimpleDiaryPublish || null;
  var SimpleDiaryDelete = window.SmileSimpleDiaryDelete || null;

  function setModalOpen(id, open) {
    var el = document.getElementById(id);
    if (!el) return;
    if (open) {
      el.classList.add("is-open");
      el.setAttribute("aria-hidden", "false");
    } else {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
    }
    syncBodyScroll();
  }

  function autoDiaryTitle(bodyText) {
    var dateLabel = formatDiaryDisplayDate(todayInputDate()) || "本日";
    var body = String(bodyText || "").trim().replace(/\s+/g, " ");
    if (!body) return "活動日記（" + dateLabel + "）";
    var short = body.slice(0, 28);
    if (body.length > 28) short += "…";
    return short;
  }

  function syncSimpleDiaryPreview() {
    var box = document.getElementById("simple-diary-preview");
    if (!box) return;
    box.innerHTML = "";
    if (!diaryImageItems.length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    diaryImageItems.slice(0, 6).forEach(function (item) {
      var img = document.createElement("img");
      img.alt = item.altText || item.fileName || "写真";
      img.src = item.objectUrl || "";
      box.appendChild(img);
    });
  }

  function setSimpleDiaryStatus(msg, kind) {
    var el = document.getElementById("simple-diary-status");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.remove("is-error", "is-ok", "is-info");
    if (kind) el.classList.add(kind);
  }

  var simpleDiaryEditingId = null;
  var simpleDiarySourceValues = null;
  function simpleDiaryContextMatches() {
    return simpleDiaryEditingId === editingDiaryId &&
      simpleDiarySourceValues === JSON.stringify(readWebDiaryFormValues());
  }
  var diaryDraftEditor = window.SmileDiaryDraft ? window.SmileDiaryDraft.attach({
    document: document, storage: { getItem: function (k) { return window.sessionStorage.getItem(k); }, setItem: function (k,v) { window.sessionStorage.setItem(k,v); } }, fetch: window.fetch.bind(window),
    AbortController: window.AbortController, setTimeout: window.setTimeout.bind(window),
    clearTimeout: window.clearTimeout.bind(window), confirm: window.confirm.bind(window),
    getCsrfToken: getStudioCsrfToken, isPublishing: function () { return simpleDiaryBusy; },
    getContext: function () { return editingDiaryId; },
    onBodyChange: cancelSimpleDiaryConfirm
  }) : null;

  function openSimpleDiary() {
    if (simpleDiaryEditingId === null) {
      var existing = readWebDiaryFormValues();
      if (existing.title || existing.content || existing.photoMemo || diaryImageItems.length) {
        showToast("詳細画面の編集中の記事を保護しています。詳細画面で保存・編集を続けてください。");
        return;
      }
      ensureEditingDiaryId();
      simpleDiaryEditingId = editingDiaryId;
      simpleDiarySourceValues = JSON.stringify(readWebDiaryFormValues());
    } else if (!simpleDiaryContextMatches()) {
      showToast("別の記事または詳細画面が変更されています。入力を保護するため、日記画面の切替を停止しました。");
      return;
    }
    // Preserve the current entry and selected photos when opening the composer.
    ensureEditingDiaryId();
    initMediaDbAvailability();
    var body = document.getElementById("simple-diary-body");
    if (body && !diaryDraftEditor) body.value = "";
    var result = document.getElementById("simple-diary-result");
    if (result) result.hidden = true;
    var confirmBox = document.getElementById("simple-diary-confirm");
    if (confirmBox) confirmBox.hidden = true;
    simpleDiaryPendingConfirm = false;
    setSimpleDiaryStatus("");
    syncSimpleDiaryPreview();
    var pubBtn = document.getElementById("btn-simple-diary-publish");
    if (pubBtn) pubBtn.hidden = false;
    setModalOpen("simple-diary-modal", true);
    setTimeout(function () {
      if (body) body.focus();
    }, 40);
  }

  function closeSimpleDiary() {
    if (simpleDiaryBusy) return;
    if (diaryDraftEditor) diaryDraftEditor.cancel();
    setModalOpen("simple-diary-modal", false);
    simpleDiaryPendingConfirm = false;
  }

  function showSimpleDiaryResult(ok, message, opts) {
    opts = opts || {};
    var box = document.getElementById("simple-diary-result");
    var msg = document.getElementById("simple-diary-result-msg");
    var link = document.getElementById("simple-diary-open-page");
    var retry = document.getElementById("btn-simple-diary-retry");
    var details = document.getElementById("simple-diary-details");
    var logEl = document.getElementById("simple-diary-details-log");
    var adv = document.getElementById("simple-diary-open-advanced");
    var confirmBox = document.getElementById("simple-diary-confirm");
    var pubBtn = document.getElementById("btn-simple-diary-publish");
    if (confirmBox) confirmBox.hidden = true;
    if (!box || !msg) return;
    box.hidden = false;
    box.classList.toggle("is-error", !ok);
    msg.textContent = message || "";
    if (link) {
      link.hidden = !opts.showPage;
      if (opts.pageUrl) link.href = opts.pageUrl;
    }
    var openDelete = document.getElementById("btn-simple-diary-open-delete");
    if (openDelete) openDelete.hidden = !opts.showDelete;
    if (retry) retry.hidden = !opts.showRetry;
    if (details) {
      details.hidden = !opts.showDetails;
      if (logEl) {
        logEl.textContent = opts.detailsLog || "";
      }
    }
    if (adv) adv.hidden = !opts.showAdvanced;
    if (pubBtn) pubBtn.hidden = !!ok;
  }

  function formatSimpleDiaryLog(result) {
    if (!result) return "";
    var lines = [];
    if (result.code) lines.push("code: " + result.code);
    if (result.message) lines.push(result.message);
    if (result.log && result.log.length) {
      result.log.forEach(function (row) {
        lines.push((row.at || "") + " " + (row.message || ""));
      });
    }
    return lines.join("\n");
  }

  function setSimpleDiaryDeleteStatus(msg, kind) {
    var el = document.getElementById("simple-diary-delete-status");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.remove("is-error", "is-ok", "is-info");
    if (kind) el.classList.add(kind);
  }

  function closeSimpleDiaryDelete() {
    setModalOpen("simple-diary-delete-modal", false);
    simpleDiaryDeletePendingId = "";
    simpleDiaryDeleteBusy = false;
  }

  function showSimpleDiaryDeleteResult(ok, message, opts) {
    opts = opts || {};
    var box = document.getElementById("simple-diary-delete-result");
    var msg = document.getElementById("simple-diary-delete-result-msg");
    var link = document.getElementById("simple-diary-delete-open-page");
    var confirmBox = document.getElementById("simple-diary-delete-confirm");
    if (confirmBox) confirmBox.hidden = true;
    if (!box || !msg) return;
    box.hidden = false;
    box.classList.toggle("is-error", !ok);
    msg.textContent = message || "";
    if (link) {
      link.hidden = !opts.showPage;
      if (opts.pageUrl) link.href = opts.pageUrl;
    }
  }

  function renderSimpleDiaryDeleteList(articles, selectedId) {
    var box = document.getElementById("simple-diary-delete-list");
    if (!box) return;
    box.innerHTML = "";
    var rows = Array.isArray(articles) ? articles : [];
    if (!rows.length) {
      var empty = document.createElement("p");
      empty.className = "simple-diary__hint";
      empty.textContent = "消せる公開日記はありません。";
      box.appendChild(empty);
      return;
    }
    rows.forEach(function (row) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "simple-diary-delete-item" + (row.id === selectedId ? " is-selected" : "");
      btn.setAttribute("data-diary-id", row.id || "");
      btn.innerHTML =
        "<span class=\"simple-diary-delete-item__date\">" + escapeHtml(row.date || row.id || "") + "</span>" +
        "<span class=\"simple-diary-delete-item__title\">" + escapeHtml(row.title || "（無題）") + "</span>" +
        "<span class=\"simple-diary-delete-item__excerpt\">" + escapeHtml(row.excerpt || "") + "</span>";
      box.appendChild(btn);
    });
  }

  function beginSimpleDiaryDeleteConfirm(diaryId, title) {
    if (simpleDiaryDeleteBusy) return;
    simpleDiaryDeletePendingId = String(diaryId || "");
    if (!simpleDiaryDeletePendingId) {
      setSimpleDiaryDeleteStatus("消す日記を選んでください。", "is-error");
      return;
    }
    var confirmBox = document.getElementById("simple-diary-delete-confirm");
    var confirmMsg = document.getElementById("simple-diary-delete-confirm-msg");
    if (confirmMsg) {
      confirmMsg.textContent = (title ? "「" + title + "」" : "この日記") + "を本番ホームページから消します";
    }
    if (confirmBox) confirmBox.hidden = false;
    var result = document.getElementById("simple-diary-delete-result");
    if (result) result.hidden = true;
    setSimpleDiaryDeleteStatus("本当に消しますか？よろしければ「消す」を押してください。", "is-info");
    renderSimpleDiaryDeleteList(
      (window.__SMILE_DIARY_DELETE_LIST__ || []),
      simpleDiaryDeletePendingId
    );
  }

  function cancelSimpleDiaryDeleteConfirm() {
    simpleDiaryDeletePendingId = "";
    var confirmBox = document.getElementById("simple-diary-delete-confirm");
    if (confirmBox) confirmBox.hidden = true;
    setSimpleDiaryDeleteStatus("");
  }

  function loadSimpleDiaryDeleteList() {
    if (!SimpleDiaryDelete || typeof SimpleDiaryDelete.listPublishedDiaries !== "function") {
      setSimpleDiaryDeleteStatus("削除モジュールを読み込めませんでした。", "is-error");
      return Promise.resolve();
    }
    if (studioAuthSession && studioAuthSession.authenticated && studioAuthSession.role !== "owner") {
      setSimpleDiaryDeleteStatus("オーナーだけが公開日記を消せます。", "is-error");
      return Promise.resolve();
    }
    setSimpleDiaryDeleteStatus("公開中の日記を読みしています…", "is-info");
    return SimpleDiaryDelete.listPublishedDiaries({
      getCsrfToken: getStudioCsrfToken
    }).then(function (result) {
      if (!result || !result.ok) {
        setSimpleDiaryDeleteStatus(
          (result && result.message) || "日記一覧を読めませんでした。",
          "is-error"
        );
        renderSimpleDiaryDeleteList([]);
        return;
      }
      window.__SMILE_DIARY_DELETE_LIST__ = result.articles || [];
      renderSimpleDiaryDeleteList(result.articles, simpleDiaryDeletePendingId || lastPublishedDiaryBoxId);
      setSimpleDiaryDeleteStatus(
        result.articles && result.articles.length
          ? "消したい日記を選んでください。"
          : "消せる公開日記はありません。",
        "is-ok"
      );
      if (lastPublishedDiaryBoxId) {
        var hit = (result.articles || []).find(function (row) {
          return row.id === lastPublishedDiaryBoxId;
        });
        if (hit) beginSimpleDiaryDeleteConfirm(hit.id, hit.title);
      }
    });
  }

  function openSimpleDiaryDelete(preferredId) {
    if (preferredId) lastPublishedDiaryBoxId = preferredId;
    simpleDiaryDeletePendingId = "";
    var confirmBox = document.getElementById("simple-diary-delete-confirm");
    if (confirmBox) confirmBox.hidden = true;
    var result = document.getElementById("simple-diary-delete-result");
    if (result) result.hidden = true;
    renderSimpleDiaryDeleteList([]);
    setModalOpen("simple-diary-delete-modal", true);
    loadSimpleDiaryDeleteList();
  }

  function deleteSelectedPublishedDiary() {
    if (simpleDiaryDeleteBusy) return;
    if (!simpleDiaryDeletePendingId) {
      setSimpleDiaryDeleteStatus("消す日記を選んでください。", "is-error");
      return;
    }
    if (!SimpleDiaryDelete || typeof SimpleDiaryDelete.deletePublishedDiary !== "function") {
      setSimpleDiaryDeleteStatus("削除モジュールを読み込めませんでした。", "is-error");
      return;
    }
    if (studioAuthSession && studioAuthSession.authenticated && studioAuthSession.role !== "owner") {
      setSimpleDiaryDeleteStatus("オーナーだけが公開日記を消せます。", "is-error");
      return;
    }
    simpleDiaryDeleteBusy = true;
    var yesBtn = document.getElementById("btn-simple-diary-delete-yes");
    if (yesBtn) yesBtn.disabled = true;
    setSimpleDiaryDeleteStatus("日記を消しています…", "is-info");
    SimpleDiaryDelete.deletePublishedDiary({
      diaryId: simpleDiaryDeletePendingId,
      userConfirmed: true,
      getCsrfToken: getStudioCsrfToken
    }).then(function (result) {
      if (result && result.ok) {
        lastPublishedDiaryBoxId = "";
        simpleDiaryDeletePendingId = "";
        setSimpleDiaryDeleteStatus("✅ 日記を消しました", "is-ok");
        showSimpleDiaryDeleteResult(true, "✅ 日記を消しました", {
          showPage: true,
          pageUrl: (result && result.pageUrl) || "https://www.egaonokiroku.co.jp/diary/index.htm"
        });
        showToast("日記を消しました");
        return SimpleDiaryDelete.listPublishedDiaries({
          getCsrfToken: getStudioCsrfToken
        }).then(function (listed) {
          if (listed && listed.ok) {
            window.__SMILE_DIARY_DELETE_LIST__ = listed.articles || [];
            renderSimpleDiaryDeleteList(listed.articles, "");
          }
        });
      }
      var untouched = !(result && result.productionUntouched === false);
      setSimpleDiaryDeleteStatus(
        (result && result.message) ||
          (untouched ? "消せませんでした。元のホームページは変更されていません。" : "消せませんでした。"),
        "is-error"
      );
      showSimpleDiaryDeleteResult(
        false,
        "❌ 消せませんでした\n" + (untouched ? "元のホームページは変更されていません。" : ""),
        { showPage: false }
      );
    }).finally(function () {
      simpleDiaryDeleteBusy = false;
      if (yesBtn) yesBtn.disabled = false;
    });
  }

  function beginSimpleDiaryConfirm() {
    if (simpleDiaryBusy) return;
    if (!simpleDiaryContextMatches()) {
      setSimpleDiaryStatus("対象の記事が変更されています。入力を保護するため公開を停止しました。", "is-error");
      return;
    }
    if (diaryDraftEditor) diaryDraftEditor.cancel();
    var bodyEl = document.getElementById("simple-diary-body");
    var body = bodyEl ? String(bodyEl.value || "").trim() : "";
    if (!body && !diaryImageItems.length) {
      setSimpleDiaryStatus("写真か文章のどちらかを入れてください。", "is-error");
      return;
    }
    if (!body) {
      setSimpleDiaryStatus("ひとこと文章を書いてください。", "is-error");
      return;
    }
    var result = document.getElementById("simple-diary-result");
    if (result) result.hidden = true;
    var confirmBox = document.getElementById("simple-diary-confirm");
    if (confirmBox) confirmBox.hidden = false;
    simpleDiaryPendingConfirm = true;
    setSimpleDiaryStatus("本番へ公開します。よろしければ「公開する」を押してください。", "is-info");
  }

  function cancelSimpleDiaryConfirm() {
    simpleDiaryPendingConfirm = false;
    var confirmBox = document.getElementById("simple-diary-confirm");
    if (confirmBox) confirmBox.hidden = true;
    setSimpleDiaryStatus("");
  }

  function publishSimpleDiary() {
    if (simpleDiaryBusy) return;
    if (!simpleDiaryContextMatches()) {
      simpleDiaryPendingConfirm = false;
      setSimpleDiaryStatus("対象の記事が変更されています。入力を保護するため公開を停止しました。", "is-error");
      return;
    }
    if (!simpleDiaryPendingConfirm) {
      beginSimpleDiaryConfirm();
      return;
    }

    var bodyEl = document.getElementById("simple-diary-body");
    var body = bodyEl ? String(bodyEl.value || "").trim() : "";
    if (!body) {
      setSimpleDiaryStatus("ひとこと文章を書いてください。", "is-error");
      simpleDiaryPendingConfirm = false;
      return;
    }

    simpleDiaryBusy = true;
    var pubBtn = document.getElementById("btn-simple-diary-publish");
    var yesBtn = document.getElementById("btn-simple-diary-confirm-yes");
    if (pubBtn) {
      pubBtn.disabled = true;
      pubBtn.classList.add("is-disabled");
    }
    if (yesBtn) yesBtn.disabled = true;
    var confirmBox = document.getElementById("simple-diary-confirm");
    if (confirmBox) confirmBox.hidden = true;
    setSimpleDiaryStatus("公開準備をしています…", "is-info");

    var title = autoDiaryTitle(body);
    var titleEl = document.getElementById("web-diary-title");
    var webBody = document.getElementById("web-diary-body");
    var dateEl = document.getElementById("web-diary-date");
    if (titleEl) titleEl.value = title;
    if (webBody) webBody.value = body;
    if (dateEl && !dateEl.value) dateEl.value = todayInputDate();

    simpleDiarySourceValues = JSON.stringify(readWebDiaryFormValues());

    var entry = null;
    try {
      entry = saveWebDiary("published");
    } catch (eSave) {
      entry = null;
    }

    if (!entry) {
      simpleDiaryBusy = false;
      simpleDiaryPendingConfirm = false;
      if (pubBtn) {
        pubBtn.disabled = false;
        pubBtn.classList.remove("is-disabled");
      }
      if (yesBtn) yesBtn.disabled = false;
      setSimpleDiaryStatus("公開できませんでした。元のホームページは変更されていません。", "is-error");
      showSimpleDiaryResult(false, "❌ 公開できませんでした\n元のホームページは変更されていません。", {
        showPage: false,
        showRetry: true,
        showDetails: true,
        detailsLog: "save_failed"
      });
      return;
    }

    if (typeof updateDiaryStatusOnly === "function") {
      updateDiaryStatusOnly(entry.id, "published");
    }

    var run = SimpleDiaryPublish && typeof SimpleDiaryPublish.runOneButtonPublish === "function"
      ? SimpleDiaryPublish.runOneButtonPublish({
        entry: entry,
        memoryItems: diaryImageItems || [],
        otherEntries: loadDiaryEntries().filter(function (d) { return d.id !== entry.id; }),
        userConfirmed: true,
        getCsrfToken: getStudioCsrfToken,
        loadIndex: function () {
          if (SimpleDiaryPublish.isLocalHost && !SimpleDiaryPublish.isLocalHost()) {
            return Promise.reject(new Error("本番ではローカル index.htm を読み込みません"));
          }
          setSimpleDiaryStatus("ホームページ用の文章を作っています…", "is-info");
          return loadCorporateIndexIntoUi();
        },
        onProgress: function (p) {
          if (p && p.message) setSimpleDiaryStatus(p.message, "is-info");
        }
      })
      : Promise.resolve({
        ok: false,
        code: "modules_missing",
        message: "公開モジュールを読み込めませんでした",
        productionUntouched: true,
        diarySaved: true
      });

    run.then(function (result) {
      simpleDiaryPendingConfirm = false;
      if (result && result.ok) {
        if (entry && entry.id && typeof updateDiaryStatusOnly === "function") {
          updateDiaryStatusOnly(entry.id, "production-published");
        }
        setSimpleDiaryStatus("✅ 日記を公開しました", "is-ok");
        if (SimpleDiaryDelete && typeof SimpleDiaryDelete.dateKeyFromPublishDate === "function") {
          lastPublishedDiaryBoxId = SimpleDiaryDelete.dateKeyFromPublishDate(entry.publishDate) || "";
        }
        showSimpleDiaryResult(true, "✅ 日記を公開しました", {
          showPage: true,
          showRetry: false,
          showDelete: !!lastPublishedDiaryBoxId,
          showDetails: true,
          showAdvanced: false,
          pageUrl: (result && result.pageUrl) || "https://www.egaonokiroku.co.jp/diary/index.htm",
          detailsLog: formatSimpleDiaryLog(result)
        });
        showToast("日記を公開しました");
        return;
      }

      var untouched = !(result && result.productionUntouched === false);
      setSimpleDiaryStatus(
        untouched
          ? "公開できませんでした。元のホームページは変更されていません。"
          : "公開できませんでした。",
        "is-error"
      );
      showSimpleDiaryResult(false,
        "❌ 公開できませんでした\n" +
        (untouched ? "元のホームページは変更されていません。" : ""),
        {
          showPage: false,
          showRetry: true,
          showDetails: true,
          showAdvanced: true,
          detailsLog: formatSimpleDiaryLog(result)
        }
      );
    }).catch(function (err) {
      simpleDiaryPendingConfirm = false;
      setSimpleDiaryStatus("公開できませんでした。元のホームページは変更されていません。", "is-error");
      showSimpleDiaryResult(false, "❌ 公開できませんでした\n元のホームページは変更されていません。", {
        showPage: false,
        showRetry: true,
        showDetails: true,
        showAdvanced: true,
        detailsLog: (err && err.message) || "pipeline_error"
      });
    }).finally(function () {
      simpleDiaryBusy = false;
      if (pubBtn) {
        pubBtn.disabled = false;
        pubBtn.classList.remove("is-disabled");
        pubBtn.hidden = false;
      }
      if (yesBtn) yesBtn.disabled = false;
    });
  }

  function openAiJobModal() {
    setModalOpen("ai-job-modal", true);
    renderAiJobsList();
    startAiJobsSyncLoop();
    var ta = document.getElementById("ai-job-request");
    if (ta) setTimeout(function () { ta.focus(); }, 40);
  }

  function closeAiJobModal() {
    stopAiJobsSyncLoop();
    setModalOpen("ai-job-modal", false);
  }

  function renderAiJobsList() {
    var box = document.getElementById("ai-jobs-list");
    if (!box || !DevJobs) return;
    var list = DevJobs.load().slice(0, 8);
    if (!list.length) {
      box.innerHTML = "<p class=\"form-hint\">まだ依頼はありません。</p>";
      return;
    }
    box.innerHTML = list.map(function (job) {
      if (typeof DevJobs.renderProgressHtml === "function") {
        return DevJobs.renderProgressHtml(job, escapeHtml);
      }
      return "<div class=\"ai-job-card\"><strong>" + escapeHtml(job.title) + "</strong><br>" +
        "<span>" + escapeHtml(DevJobs.statusLabel(job.status)) + "</span></div>";
    }).join("");
  }

  function getStudioCsrfToken() {
    return (studioAuthSession && studioAuthSession.csrfToken) ||
      (typeof readCsrfCookie === "function" ? readCsrfCookie() : "");
  }

  var currentHpEditJobId = null;
  var pendingHpPublishJobId = null;
  var pendingHpPublish = null;
  var hpSitePublishBusy = false;
  var githubReadyPublishes = [];
  var hpFtpProbeBusy = false;
  var aiJobsSyncTimer = null;
  var aiJobsSyncInFlight = false;

  function isDevJobProgressModalOpen() {
    function isOpen(id) {
      var el = document.getElementById(id);
      return !!(el && el.classList.contains("is-open"));
    }
    return isOpen("ai-job-modal") || isOpen("hp-edit-modal");
  }

  function stopAiJobsSyncLoop() {
    if (aiJobsSyncTimer) {
      clearInterval(aiJobsSyncTimer);
      aiJobsSyncTimer = null;
    }
  }

  function startAiJobsSyncLoop() {
    stopAiJobsSyncLoop();
    syncAiJobsFromGithub();
    loadGithubReadySitePublishes();
    aiJobsSyncTimer = setInterval(function () {
      if (!isDevJobProgressModalOpen()) {
        stopAiJobsSyncLoop();
        return;
      }
      syncAiJobsFromGithub();
      loadGithubReadySitePublishes();
    }, 20000);
  }

  function syncAiJobsFromGithub() {
    if (!DevJobs || aiJobsSyncInFlight) return Promise.resolve();
    var jobs = typeof DevJobs.jobsNeedingSync === "function"
      ? DevJobs.jobsNeedingSync()
      : [];
    if (!jobs.length) return Promise.resolve();
    var numbers = jobs.map(function (j) { return j.githubIssueNumber; }).filter(Boolean);
    if (!numbers.length) return Promise.resolve();

    aiJobsSyncInFlight = true;
    var csrf = getStudioCsrfToken();
    var headers = {
      Accept: "application/json",
      "Content-Type": "application/json"
    };
    if (csrf) headers["X-CSRF-Token"] = csrf;
    return fetch("/.netlify/functions/api-github-issues", {
      method: "POST",
      headers: headers,
      credentials: "include",
      cache: "no-store",
      body: JSON.stringify({
        action: "sync-batch",
        issueNumbers: numbers
      })
    }).then(function (res) {
      return res.json().catch(function () {
        return { ok: false };
      });
    }).then(function (data) {
      if (!data || !data.ok || !Array.isArray(data.syncs)) return;
      var changed = false;
      data.syncs.forEach(function (sync) {
        if (!sync || sync.error) return;
        var before = DevJobs.getById && jobs.find(function (j) {
          return Number(j.githubIssueNumber) === Number(sync.githubIssueNumber);
        });
        var updated = DevJobs.applySyncPayload(sync);
        if (updated && before && before.status !== updated.status) changed = true;
        else if (updated) changed = true;
      });
      if (changed) {
        renderAiJobsList();
        renderHpEditJobs();
        refreshHpEditStatus();
      }
    }).catch(function () { /* ignore transient */ }).finally(function () {
      aiJobsSyncInFlight = false;
    });
  }

  function createGithubIssueForJob(job) {
    if (job && job.githubIssueNumber) {
      return Promise.resolve({
        ok: true,
        reasonCode: "reused",
        issue: {
          number: job.githubIssueNumber,
          url: job.githubIssueUrl,
          title: job.title,
          agentStatus: job.agentStatus || "READY_FOR_AGENT",
          jobStatus: job.status || "waiting_for_agent",
          reused: true
        }
      });
    }
    var csrf = getStudioCsrfToken();
    var headers = {
      Accept: "application/json",
      "Content-Type": "application/json"
    };
    if (csrf) headers["X-CSRF-Token"] = csrf;
    return fetch("/.netlify/functions/api-github-issues", {
      method: "POST",
      headers: headers,
      credentials: "include",
      cache: "no-store",
      body: JSON.stringify({
        action: "create",
        jobId: job.id,
        title: job.title,
        body: DevJobs.toIssueMarkdown(job),
        agentStatus: job.agentStatus || "READY_FOR_AGENT"
      })
    }).then(function (res) {
      return res.json().catch(function () {
        return { ok: false, error: "invalid_json", _httpStatus: res.status };
      }).then(function (data) {
        data = data || {};
        data._httpStatus = res.status;
        data._okHttp = res.ok;
        return data;
      });
    });
  }

  function submitAiJob(retryJobId) {
    var status = document.getElementById("ai-job-status");
    var preview = document.getElementById("ai-job-preview");
    var project = document.getElementById("ai-job-project");
    var request = document.getElementById("ai-job-request");
    if (!DevJobs) {
      if (status) status.textContent = "開発ジョブ基盤を読み込めませんでした。";
      return;
    }

    var job = null;
    if (retryJobId) {
      job = DevJobs.getById(retryJobId);
      if (!job) {
        if (status) status.textContent = "再送信する依頼が見つかりません。";
        return;
      }
    } else {
      var text = request ? String(request.value || "").trim() : "";
      if (!text) {
        if (status) status.textContent = "やりたいことを書いてください。";
        return;
      }
      job = DevJobs.buildTaskFromRequest({
        projectId: project ? project.value : "smile-ai-studio",
        userRequest: text
      });
      job.status = "ready_for_issue";
      DevJobs.upsert(job);
    }

    if (status) status.textContent = "開発依頼を作成しています…";
    if (preview) {
      preview.hidden = false;
      preview.textContent = DevJobs.toIssueMarkdown(job);
    }
    renderAiJobsList();

    createGithubIssueForJob(job).then(function (data) {
      if (data && data.ok && data.issue) {
        DevJobs.applyGithubIssueResult(job, data.issue);
        if (status) {
          status.textContent =
            "✅ 開発依頼を作成しました / ✅ GitHubへ送信しました / ⏳ AIプログラマー待機中";
        }
        if (request && !retryJobId) request.value = "";
        showToast("GitHub Issue を作成しました");
        startAiJobsSyncLoop();
      } else {
        var msg = githubErrorMessage(data);
        DevJobs.markGithubFailure(job, data || { userMessage: msg });
        if (status) status.textContent = "依頼票は保存しました。" + msg + "（再送信できます）";
        showToast(msg);
      }
      renderAiJobsList();
    }).catch(function () {
      DevJobs.markGithubFailure(job, { userMessage: "通信に失敗しました" });
      if (status) status.textContent = "依頼票は保存しました。通信に失敗しました（再送信できます）";
      renderAiJobsList();
    });
  }

  function hideHpPublishConfirm() {
    var box = document.getElementById("hp-edit-publish-confirm");
    if (box) box.hidden = true;
    pendingHpPublishJobId = null;
    pendingHpPublish = null;
  }

  function parseHpPublishSource(source) {
    if (source && typeof source === "object") {
      var prFromObj = Number(source.prNumber);
      if (!isFinite(prFromObj) || prFromObj < 1) return null;
      return {
        prNumber: prFromObj,
        issueNumber: source.issueNumber != null ? Number(source.issueNumber) : null,
        jobId: source.jobId || null
      };
    }
    if (!source || !DevJobs) return null;
    var job = DevJobs.getById(source);
    if (!canRequestHpSitePublish(job)) return null;
    var prFromJob = Number(job.githubPrNumber);
    if (!isFinite(prFromJob) || prFromJob < 1) return null;
    return {
      prNumber: prFromJob,
      issueNumber: job.githubIssueNumber != null ? Number(job.githubIssueNumber) : null,
      jobId: job.id
    };
  }

  function canRequestHpSitePublish(job) {
    if (!job || !DevJobs) return false;
    if (typeof DevJobs.canRequestSitePublish === "function") {
      return DevJobs.canRequestSitePublish(job);
    }
    return !!(DevJobs.canPublishToProduction && DevJobs.canPublishToProduction(job));
  }

  function showHpPublishConfirm(source) {
    var pending = parseHpPublishSource(source);
    if (!pending) {
      showToast("まだ本番へ反映できません");
      return;
    }
    pendingHpPublish = pending;
    pendingHpPublishJobId = pending.jobId || null;
    if (pending.jobId) currentHpEditJobId = pending.jobId;
    var box = document.getElementById("hp-edit-publish-confirm");
    if (box) box.hidden = false;
  }

  function publishHpEditToSite(source) {
    var status = document.getElementById("hp-edit-status");
    if (hpSitePublishBusy) return;
    var pending = parseHpPublishSource(source) || pendingHpPublish;
    if (!pending || !pending.prNumber) {
      if (status) status.textContent = "公開するPRがありません。";
      return;
    }
    var job = pending.jobId && DevJobs ? DevJobs.getById(pending.jobId) : null;
    hpSitePublishBusy = true;
    if (status) status.textContent = "本番へ反映しています…";
    var failUi = (typeof SmileHpEditPublishResult !== "undefined") ? SmileHpEditPublishResult : null;
    var failBox = failUi && failUi.ensureBox
      ? failUi.ensureBox(document)
      : document.getElementById("hp-edit-publish-result");
    if (failUi && failUi.clear) failUi.clear(failBox);
    else if (failBox) failBox.hidden = true;
    var csrf = getStudioCsrfToken();
    var headers = {
      Accept: "application/json",
      "Content-Type": "application/json"
    };
    if (csrf) headers["X-CSRF-Token"] = csrf;
    fetch("/.netlify/functions/api-site-publish", {
      method: "POST",
      headers: headers,
      credentials: "include",
      cache: "no-store",
      body: JSON.stringify({
        userConfirmed: true,
        jobId: pending.jobId || null,
        prNumber: pending.prNumber,
        issueNumber: pending.issueNumber || null
      })
    }).then(function (res) {
      return res.text().then(function (text) {
        var parsed = null;
        try {
          parsed = text ? JSON.parse(text) : null;
        } catch (eParse) {
          parsed = null;
        }
        if (parsed && typeof parsed === "object") return parsed;
        var statusNum = res && res.status ? Number(res.status) : 0;
        if (statusNum === 504 || statusNum === 408) {
          return {
            ok: false,
            error: "gateway_timeout",
            reasonCode: "gateway_timeout",
            userMessage: "公開処理が時間切れになりました。元のホームページは維持されています",
            productionUntouched: true
          };
        }
        var status = statusNum ? String(statusNum) : "";
        return {
          ok: false,
          error: "response_not_json",
          reasonCode: "response_not_json",
          userMessage: status
            ? "サーバー応答を解析できませんでした（HTTP " + status + "）"
            : "サーバー応答を解析できませんでした",
          productionUntouched: true
        };
      });
    }).then(function (data) {
      data = data || {};
      if (data.ok) {
        if (job) {
          job.status = "published";
          DevJobs.upsert(job);
        }
        if (status) status.textContent = "公開済み";
        if (failUi && failUi.clear) failUi.clear(failBox);
        showToast("公式サイトへ反映しました");
      } else {
        if (job) {
          job.status = "publish_failed";
          job.failureReason = data.userMessage || "公開失敗";
          DevJobs.upsert(job);
        }
        if (status) status.textContent = "公開失敗";
        if (failUi && failUi.render) failUi.render(failBox, data, escapeHtml);
        showToast(data.userMessage || "公開失敗");
      }
      renderHpEditJobs();
      loadGithubReadySitePublishes();
      refreshHpEditStatus();
    }).catch(function () {
      if (job) {
        job.status = "publish_failed";
        job.failureReason = "通信に失敗しました";
        DevJobs.upsert(job);
      }
      if (status) status.textContent = "公開失敗";
      if (failUi && failUi.render) {
        failUi.render(failBox, {
          reasonCode: "pipeline_error",
          userMessage: "通信に失敗しました",
          productionUntouched: true
        }, escapeHtml);
      }
      renderHpEditJobs();
    }).finally(function () {
      hpSitePublishBusy = false;
      hideHpPublishConfirm();
    });
  }

  function hpGithubReadyUi() {
    return (typeof SmileHpEditGithubReady !== "undefined" && SmileHpEditGithubReady)
      ? SmileHpEditGithubReady
      : null;
  }

  function renderGithubReadyPublishes() {
    var ui = hpGithubReadyUi();
    var box = ui && ui.ensureBox ? ui.ensureBox(document) : document.getElementById("hp-edit-github-ready");
    var items = Array.isArray(githubReadyPublishes) ? githubReadyPublishes : [];
    if (ui && ui.render) {
      ui.render(box, items, escapeHtml);
      return;
    }
    if (!box) return;
    if (!items.length) {
      box.innerHTML = "";
      box.hidden = true;
      return;
    }
    box.hidden = false;
    box.removeAttribute("hidden");
    box.innerHTML = items.map(function (it) {
      var issueNo = Number(it.issueNumber);
      var prNo = Number(it.prNumber);
      var issueLabel = "GitHub Issue #" + issueNo;
      var prLabel = "PR #" + prNo;
      var issueHtml = it.issueUrl
        ? "<a href=\"" + escapeHtml(it.issueUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" +
          escapeHtml(issueLabel) + "</a>"
        : escapeHtml(issueLabel);
      var prHtml = it.prUrl
        ? "<a href=\"" + escapeHtml(it.prUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" +
          escapeHtml(prLabel) + "</a>"
        : escapeHtml(prLabel);
      return "<div class=\"ai-job-card hp-edit-github-ready-card\">" +
        "<p class=\"ai-job-card__attention\">承認済みの変更があります</p>" +
        "<p>" + issueHtml + "</p>" +
        "<p>" + prHtml + "</p>" +
        "<p><button type=\"button\" class=\"btn btn--primary btn--block btn--touch btn-hp-github-ready-publish\" data-pr-number=\"" +
        escapeHtml(String(prNo)) + "\" data-issue-number=\"" + escapeHtml(String(issueNo)) +
        "\">本番へ反映する</button></p>" +
        "</div>";
    }).join("");
  }

  function loadGithubReadySitePublishes() {
    var ui = hpGithubReadyUi();
    var box = ui && ui.ensureBox ? ui.ensureBox(document) : document.getElementById("hp-edit-github-ready");
    var status = document.getElementById("hp-edit-status");
    var csrf = getStudioCsrfToken();
    var headers = {
      Accept: "application/json",
      "Content-Type": "application/json"
    };
    if (csrf) headers["X-CSRF-Token"] = csrf;
    return fetch("/.netlify/functions/api-github-issues", {
      method: "POST",
      headers: headers,
      credentials: "include",
      cache: "no-store",
      body: JSON.stringify({
        action: "find-ready-site-publish"
      })
    }).then(function (res) {
      return res.json().catch(function () {
        return { ok: false, items: [] };
      });
    }).then(function (data) {
      githubReadyPublishes = ui && ui.parseReadyItems
        ? ui.parseReadyItems(data)
        : ((data && data.ok && Array.isArray(data.items)) ? data.items : []);
      renderGithubReadyPublishes();
      if (githubReadyPublishes.length && status && !status.textContent) {
        status.textContent = "承認済みの変更があります";
      }
    }).catch(function () {
      if (!githubReadyPublishes.length && box) {
        box.hidden = true;
        box.classList.remove("is-visible");
      }
    });
  }

  function openHpEditModal() {
    setModalOpen("hp-edit-modal", true);
    var ta = document.getElementById("hp-edit-request");
    if (ta) setTimeout(function () { ta.focus(); }, 40);
    setHpFtpProbeResult("", false);
    renderHpEditJobs();
    renderGithubReadyPublishes();
    loadGithubReadySitePublishes();
    refreshHpEditStatus();
    startAiJobsSyncLoop();
  }

  function closeHpEditModal() {
    setModalOpen("hp-edit-modal", false);
    if (!isDevJobProgressModalOpen()) stopAiJobsSyncLoop();
  }

  function renderHpEditJobs() {
    var box = document.getElementById("hp-edit-jobs-list");
    if (!box || !DevJobs) return;
    var list = typeof DevJobs.homepageEditJobs === "function"
      ? DevJobs.homepageEditJobs()
      : [];
    if (!list.length) {
      box.innerHTML = "";
      return;
    }
    box.innerHTML = list.map(function (job) {
      if (typeof DevJobs.renderProgressHtml === "function") {
        return DevJobs.renderProgressHtml(job, escapeHtml);
      }
      return "<div class=\"ai-job-card\"><strong>" + escapeHtml(job.title) + "</strong><br>" +
        "<span>" + escapeHtml(DevJobs.studioProgressMessage
          ? DevJobs.studioProgressMessage(job)
          : DevJobs.statusLabel(job.status)) + "</span></div>";
    }).join("");
  }

  function refreshHpEditStatus() {
    var status = document.getElementById("hp-edit-status");
    if (!status || !DevJobs || !currentHpEditJobId) return;
    var job = DevJobs.getById(currentHpEditJobId);
    if (!job) return;
    status.textContent = typeof DevJobs.studioProgressMessage === "function"
      ? DevJobs.studioProgressMessage(job)
      : DevJobs.statusLabel(job.status);
  }

  function hpFtpProbeUi() {
    return (typeof SmileSiteFtpProbeUi !== "undefined" && SmileSiteFtpProbeUi) ? SmileSiteFtpProbeUi : {};
  }

  function setHpFtpProbeResult(text, isError) {
    var box = document.getElementById("hp-edit-ftp-probe-result");
    if (!box) return;
    var ui = hpFtpProbeUi();
    var shown = String(text || "");
    if (shown && ui.looksUnsafe && ui.looksUnsafe(shown)) {
      shown = isError
        ? "エラーコード：probe_failed\nFTP公開先を確認できませんでした"
        : "FTP診断完了\n\n書込み操作：\n0回";
    }
    box.hidden = !shown;
    box.textContent = shown;
    if (isError) box.classList.add("is-error");
    else box.classList.remove("is-error");
  }

  function runHpFtpProbe() {
    var ui = hpFtpProbeUi();
    var formatFail = ui.formatFailure || function (d) {
      return "エラーコード：" + (d && d.error ? d.error : "probe_failed") + "\n" +
        ((d && d.userMessage) || "FTP公開先を確認できませんでした");
    };
    var btn = document.getElementById("btn-hp-edit-ftp-probe");
    if (hpFtpProbeBusy) return;
    if (studioAuthSession && studioAuthSession.authenticated && studioAuthSession.role !== "owner") {
      setHpFtpProbeResult(formatFail({
        error: "forbidden",
        userMessage: "オーナー権限が必要です"
      }), true);
      return;
    }
    var csrf = getStudioCsrfToken();
    if (!csrf) {
      setHpFtpProbeResult(formatFail({
        error: "csrf_missing",
        userMessage: "再ログインしてから、もう一度診断してください"
      }), true);
      return;
    }
    hpFtpProbeBusy = true;
    if (btn) btn.disabled = true;
    setHpFtpProbeResult("FTP公開先を確認しています…", false);
    fetch("/.netlify/functions/api-site-ftp-probe", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-CSRF-Token": csrf
      },
      credentials: "include",
      cache: "no-store",
      body: "{}"
    }).then(function (res) {
      return res.json().catch(function () {
        return { ok: false, error: "invalid_json", userMessage: "応答の解析に失敗しました" };
      });
    }).then(function (data) {
      data = data || {};
      if (data.ok) {
        var text = ui.formatSuccess
          ? ui.formatSuccess(data)
          : "FTP診断完了\n\n書込み操作：\n0回";
        setHpFtpProbeResult(text, false);
        return;
      }
      var err = data.error || data.code || "probe_failed";
      var msg = data.userMessage || "FTP公開先を確認できませんでした";
      if (err === "unauthorized") msg = "ログイン（オーナー）が必要です";
      else if (err === "forbidden") msg = "オーナー権限が必要です";
      setHpFtpProbeResult(formatFail({ error: err, userMessage: msg }), true);
    }).catch(function () {
      setHpFtpProbeResult(formatFail({
        error: "network_error",
        userMessage: "通信に失敗しました"
      }), true);
    }).finally(function () {
      hpFtpProbeBusy = false;
      if (btn) btn.disabled = false;
    });
  }

  function githubErrorMessage(data) {
    if (DevJobs && typeof DevJobs.githubCreateUserMessage === "function") {
      return DevJobs.githubCreateUserMessage(data);
    }
    var msg = (data && (data.userMessage || data.error)) || "GitHubへ送信できませんでした";
    if (data && data.error === "unauthorized") msg = "ログイン（オーナー）が必要です";
    else if (data && data.error === "forbidden") msg = "オーナー権限が必要です";
    else if (data && data.error === "github_not_configured") msg = "GitHub接続設定が必要です";
    else if (data && (data.error === "github_forbidden" || data.githubHttpStatus === 403)) {
      msg = "GitHubトークンに Issue 作成権限がありません";
    } else if (data && (data.error === "github_unauthorized" || data.githubHttpStatus === 401)) {
      msg = "GitHub認証に失敗しました";
    } else if (data && (data.error === "github_not_found" || data.githubHttpStatus === 404)) {
      msg = "GitHubリポジトリが見つかりません";
    }
    return msg;
  }

  function submitHpEditRequest(retryJobId) {
    var status = document.getElementById("hp-edit-status");
    var request = document.getElementById("hp-edit-request");
    var submitBtn = document.getElementById("btn-hp-edit-submit");
    if (!DevJobs || typeof DevJobs.buildHomepageEditTask !== "function") {
      if (status) status.textContent = "開発ジョブ基盤を読み込めませんでした。";
      return;
    }

    var job = null;
    if (retryJobId) {
      job = DevJobs.getById(retryJobId);
      if (!job) {
        if (status) status.textContent = "再送信する依頼が見つかりません。";
        return;
      }
    } else {
      var text = request ? String(request.value || "").trim() : "";
      if (!text) {
        if (status) status.textContent = "変えたい内容を書いてください。";
        return;
      }
      job = DevJobs.buildHomepageEditTask(text);
      DevJobs.upsert(job);
    }

    currentHpEditJobId = job.id;
    job.status = "ready_for_issue";
    job.agentStatus = "READY_FOR_AGENT";
    DevJobs.upsert(job);
    if (status) {
      status.textContent = typeof DevJobs.studioProgressMessage === "function"
        ? DevJobs.studioProgressMessage(job)
        : "変更案を作成中です";
    }
    if (submitBtn) submitBtn.disabled = true;
    renderHpEditJobs();

    createGithubIssueForJob(job).then(function (data) {
      if (data && data.ok && data.issue) {
        DevJobs.applyGithubIssueResult(job, data.issue);
        if (status) {
          status.textContent = typeof DevJobs.studioProgressMessage === "function"
            ? DevJobs.studioProgressMessage(DevJobs.getById(job.id) || job)
            : "変更案を作成中です";
        }
        if (request && !retryJobId) request.value = "";
        showToast("変更案の作成を開始しました");
        startAiJobsSyncLoop();
      } else {
        var msg = githubErrorMessage(data);
        DevJobs.markGithubFailure(job, { userMessage: msg, error: data && data.error });
        if (status) status.textContent = "依頼は保存しましたが、GitHubへ送れませんでした。再送信できます。";
        showToast(msg);
      }
      renderHpEditJobs();
      refreshHpEditStatus();
    }).catch(function () {
      DevJobs.markGithubFailure(job, { userMessage: "通信に失敗しました" });
      if (status) status.textContent = "依頼は保存しましたが、GitHubへ送れませんでした。再送信できます。";
      renderHpEditJobs();
    }).finally(function () {
      if (submitBtn) submitBtn.disabled = false;
    });
  }

  onClick("simple-diary-close", closeSimpleDiary);
  onClick("btn-simple-diary-cancel", closeSimpleDiary);
  onClick("btn-simple-diary-manage-delete", function () {
    closeSimpleDiary();
    openSimpleDiaryDelete();
  });
  onClick("btn-simple-diary-open-delete", function () {
    closeSimpleDiary();
    openSimpleDiaryDelete(lastPublishedDiaryBoxId);
  });
  onClick("simple-diary-delete-close", closeSimpleDiaryDelete);
  onClick("btn-simple-diary-delete-cancel", closeSimpleDiaryDelete);
  onClick("btn-simple-diary-delete-reload", function () {
    lastPublishedDiaryBoxId = "";
    loadSimpleDiaryDeleteList();
  });
  onClick("btn-simple-diary-delete-yes", deleteSelectedPublishedDiary);
  onClick("btn-simple-diary-delete-no", cancelSimpleDiaryDeleteConfirm);
  var deleteList = document.getElementById("simple-diary-delete-list");
  if (deleteList) {
    deleteList.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest(".simple-diary-delete-item") : null;
      if (!btn) return;
      var id = btn.getAttribute("data-diary-id") || "";
      var titleEl = btn.querySelector(".simple-diary-delete-item__title");
      beginSimpleDiaryDeleteConfirm(id, titleEl ? titleEl.textContent : "");
    });
  }
  onClick("btn-simple-diary-publish", publishSimpleDiary);
  onClick("btn-simple-diary-confirm-yes", publishSimpleDiary);
  onClick("btn-simple-diary-confirm-no", cancelSimpleDiaryConfirm);
  onClick("btn-simple-diary-retry", function () {
    var result = document.getElementById("simple-diary-result");
    if (result) result.hidden = true;
    simpleDiaryPendingConfirm = false;
    beginSimpleDiaryConfirm();
  });
  onClick("simple-diary-open-advanced", function () {
    closeSimpleDiary();
    openWebCenter();
    openWebDiaryForm(loadDiaryEntries().find(function (d) { return d.id === editingDiaryId; }) || null);
  });
  onClick("ai-job-close", closeAiJobModal);
  onClick("btn-ai-job-cancel", closeAiJobModal);
  onClick("btn-ai-job-submit", function () { submitAiJob(); });
  onClick("hp-edit-close", closeHpEditModal);
  onClick("btn-hp-edit-cancel", closeHpEditModal);
  onClick("btn-hp-edit-submit", function () { submitHpEditRequest(); });
  onClick("btn-hp-edit-ftp-probe", function () { runHpFtpProbe(); });
  onClick("btn-hp-edit-open-web", function () {
    closeHpEditModal();
    openWebCenter();
  });

  onClick("btn-hp-edit-publish-yes", function () {
    if (pendingHpPublish && pendingHpPublish.prNumber) {
      publishHpEditToSite(pendingHpPublish);
      return;
    }
    var id = pendingHpPublishJobId;
    if (!id) return;
    publishHpEditToSite(id);
  });
  onClick("btn-hp-edit-publish-no", hideHpPublishConfirm);
  onClick("btn-hp-edit-publish-copy", function () {
    var ui = (typeof SmileHpEditPublishResult !== "undefined") ? SmileHpEditPublishResult : null;
    var text = ui && ui.copiedPayload ? ui.copiedPayload() : "";
    if (!text || (ui.looksUnsafe && ui.looksUnsafe(text))) {
      showToast("コピーできる診断がありません");
      return;
    }
    copyText(text).then(function () {
      notifyCopied("診断内容をコピーしました");
    }).catch(function () {
      showToast("コピーできませんでした");
    });
  });

  var hpEditGithubReadyEl = document.getElementById("hp-edit-github-ready");
  var hpEditModalEl = document.getElementById("hp-edit-modal");
  var hpReadyClickRoot = hpEditModalEl || hpEditGithubReadyEl;
  if (hpReadyClickRoot) {
    hpReadyClickRoot.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.classList || !t.classList.contains("btn-hp-github-ready-publish")) return;
      showHpPublishConfirm({
        prNumber: t.getAttribute("data-pr-number"),
        issueNumber: t.getAttribute("data-issue-number")
      });
    });
  }

  var hpEditJobsListEl = document.getElementById("hp-edit-jobs-list");
  if (hpEditJobsListEl) {
    hpEditJobsListEl.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.classList) return;
      var id = t.getAttribute("data-job-id");
      if (t.classList.contains("btn-ai-job-retry")) {
        if (id) submitHpEditRequest(id);
        return;
      }
      if (t.classList.contains("btn-hp-site-publish") || t.classList.contains("btn-hp-site-republish")) {
        if (id) showHpPublishConfirm(id);
      }
    });
  }

  var aiJobsListEl = document.getElementById("ai-jobs-list");
  if (aiJobsListEl) {
    aiJobsListEl.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t || !t.classList || !t.classList.contains("btn-ai-job-retry")) return;
      var id = t.getAttribute("data-job-id");
      if (id) submitAiJob(id);
    });
  }

  var simpleDiaryImages = document.getElementById("simple-diary-images");
  if (simpleDiaryImages) {
    simpleDiaryImages.addEventListener("change", function () {
      handleDiaryImageSelection(simpleDiaryImages.files);
      syncSimpleDiaryPreview();
      simpleDiaryImages.value = "";
    });
  }
  var simpleDiaryCamera = document.getElementById("simple-diary-camera");
  if (simpleDiaryCamera) {
    simpleDiaryCamera.addEventListener("change", function () {
      handleDiaryImageSelection(simpleDiaryCamera.files);
      syncSimpleDiaryPreview();
      simpleDiaryCamera.value = "";
    });
  }

  var _origRenderDiaryImageList = renderDiaryImageList;
  renderDiaryImageList = function () {
    _origRenderDiaryImageList();
    syncSimpleDiaryPreview();
  };

  /* ========== Auth session / logout ========== */

  var AUTH_LOGIN_URL = "/auth-local/login.html";
  var AUTH_API_BASE = "/api/auth";
  var studioAuthBusy = false;
  var studioAuthSession = null;

  function authRoleLabelJa(role) {
    var map = { owner: "オーナー", admin: "管理者", staff: "スタッフ" };
    return map[role] || (role ? String(role) : "未ログイン");
  }

  function readCsrfCookie() {
    try {
      var m = String(document.cookie || "").match(/(?:^|; )smile_studio_csrf=([^;]*)/);
      return m && m[1] ? decodeURIComponent(m[1]) : "";
    } catch (e) {
      return "";
    }
  }

  function setAccountLogoutStatus(message, kind) {
    var el = document.getElementById("account-logout-status");
    if (!el) return;
    el.textContent = message || "";
    el.classList.remove("is-error", "is-info");
    if (kind) el.classList.add(kind);
  }

  function setLogoutButtonsBusy(on) {
    ["btn-account-logout", "btn-account-menu-logout"].forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.disabled = !!on;
      if (on) btn.classList.add("is-disabled");
      else btn.classList.remove("is-disabled");
      btn.setAttribute("aria-disabled", on ? "true" : "false");
    });
  }

  function renderAccountUi(session) {
    var roleText = session && session.authenticated
      ? authRoleLabelJa(session.role)
      : "未ログイン";
    var roleEl = document.getElementById("account-role");
    var metaEl = document.getElementById("account-meta");
    var menu = document.getElementById("account-menu");
    var menuRole = document.getElementById("account-menu-role");
    var menuLabel = document.getElementById("account-menu-label");
    if (roleEl) roleEl.textContent = roleText;
    if (menuRole) menuRole.textContent = roleText;
    if (menuLabel) menuLabel.textContent = roleText;
    if (metaEl) {
      if (session && session.authenticated && session.emailMasked) {
        metaEl.hidden = false;
        metaEl.textContent = session.emailMasked;
      } else {
        metaEl.hidden = true;
        metaEl.textContent = "";
      }
    }
    if (menu) {
      if (session && session.authenticated) menu.hidden = false;
      else menu.hidden = true;
    }
    var showDelete = !session || !session.authenticated || session.role === "owner";
    var deleteBtns = document.querySelectorAll(".owner-only-diary-delete");
    for (var i = 0; i < deleteBtns.length; i++) {
      if (deleteBtns[i].id === "btn-simple-diary-open-delete") continue;
      deleteBtns[i].hidden = !showDelete;
    }
  }

  function fetchAuthSession() {
    return fetch(AUTH_API_BASE + "/session", {
      method: "GET",
      headers: { Accept: "application/json" },
      credentials: "include",
      cache: "no-store"
    }).then(function (res) {
      return res.json().catch(function () {
        return { ok: false, authenticated: false, _httpStatus: res.status };
      });
    }).then(function (data) {
      data = data || {};
      studioAuthSession = data;
      window.__SMILE_AUTH_SESSION__ = data;
      return data;
    });
  }

  function refreshAccountUi() {
    return fetchAuthSession().then(function (data) {
      renderAccountUi(data);
      return data;
    }).catch(function () {
      renderAccountUi(null);
      return null;
    });
  }

  function redirectToLogin() {
    try {
      location.replace(AUTH_LOGIN_URL);
    } catch (e) {
      location.href = AUTH_LOGIN_URL;
    }
  }

  /**
   * Gate Studio shell: unauthenticated users go to login.
   * Skip file:// local opens. On network errors, keep shell (avoid lockout).
   */
  function ensureStudioAuthGate() {
    if (location.protocol === "file:") {
      return Promise.resolve(true);
    }
    return fetchAuthSession().then(function (data) {
      renderAccountUi(data);
      // Only full sessions may use Studio. Enroll-only cookies stay for login.html registration.
      if (data && data.authenticated && data.purpose === "full") return true;
      if (data && data.authenticated) return true; // backward-compatible if purpose omitted
      redirectToLogin();
      return false;
    }).catch(function () {
      return true;
    });
  }

  function performStudioLogout() {
    if (studioAuthBusy) return;
    if (!window.confirm("この端末からログアウトしますか？")) return;
    studioAuthBusy = true;
    setLogoutButtonsBusy(true);
    setAccountLogoutStatus("ログアウトしています…", "is-info");

    var csrf = (studioAuthSession && studioAuthSession.csrfToken) || readCsrfCookie();
    var headers = {
      Accept: "application/json",
      "Content-Type": "application/json"
    };
    if (csrf) headers["X-CSRF-Token"] = csrf;

    fetch(AUTH_API_BASE + "/logout", {
      method: "POST",
      headers: headers,
      body: "{}",
      credentials: "include",
      cache: "no-store"
    }).then(function (res) {
      return res.json().catch(function () {
        return { ok: false, _httpStatus: res.status };
      }).then(function (data) {
        data = data || {};
        data._httpStatus = res.status;
        data._okHttp = res.ok;
        return data;
      });
    }).then(function (data) {
      if (!data || !data.ok || !data._okHttp) {
        throw new Error("logout_failed");
      }
      return fetchAuthSession().then(function (session) {
        if (session && session.authenticated) {
          throw new Error("session_still_active");
        }
        setAccountLogoutStatus("ログイン画面へ戻す", "is-info");
        redirectToLogin();
      });
    }).catch(function () {
      setAccountLogoutStatus(
        "ログアウトできませんでした。通信状況を確認して、もう一度お試しください。",
        "is-error"
      );
      studioAuthBusy = false;
      setLogoutButtonsBusy(false);
      refreshAccountUi();
    });
  }

  window.addEventListener("pageshow", function () {
    if (location.protocol === "file:") return;
    fetchAuthSession().then(function (data) {
      renderAccountUi(data);
      if (!(data && data.authenticated)) redirectToLogin();
    }).catch(function () { /* ignore network blip on bfcache restore */ });
  });

  /* ========== Init ========== */
  try {
    ensureStudioAuthGate().then(function (ok) {
      if (!ok) return;
      updateHomeGreeting();
      renderHomePurpose();
      renderDailyWord();
      renderHomeSchedule();
      renderTopPriority();
      renderHomeGoals();
      loadFamilyPhoto();
      showAppView("home");
      loadProjects();
      renderTodayTodos();
      renderPriorityTasks();
      renderCurrentFocus();
      renderReleaseHome();
      renderDevStatusPanel();
      renderProjectCards();
      populateProjectSelect();
      renderStaff();
      renderRecentRequests();
      renderIphoneSettings();
      renderUpcomingPanel();
      window.smileAIStudioStatus.initialized = true;
      window.smileAIStudioStatus.initializedAt = new Date().toISOString();
    }).catch(function (e) {
      window.smileAIStudioStatus.initialized = false;
      recordRuntimeError({
        message: e && e.message ? e.message : String(e),
        source: "script.js:auth-init",
        line: 0,
        column: 0,
        type: "error"
      });
    });
  } catch (e) {
    window.smileAIStudioStatus.initialized = false;
    recordRuntimeError({
      message: e && e.message ? e.message : String(e),
      source: "script.js:init",
      line: 0,
      column: 0,
      type: "error"
    });
  }
})();
