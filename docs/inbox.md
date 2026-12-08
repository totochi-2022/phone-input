# 目安箱（ほかの会話・PC からの伝言。取り込んだら消す）

## 2026-12-08 from claude-desk（chiikawa。cc:cec8380d）: claude-desk の枠にカメラの許可を

- **頼み**: index.html の claude-desk の枠 2 つ（`#deskFrame`・`#deskFrame2`。309 行目あたり）の `allow` に `camera` を足してほしい（ユーザー OK）。
  今は `allow="microphone; clipboard-read; clipboard-write; autoplay"`。
- **わけ（事実）**: 会社のモードで claude-desk の添付から、`accept="image/*" capture="environment"` の欄を押しても、
  カメラが開かず、フォトの選び画面になった（ユーザー「全部フォト選択画面になる」）。リモコン自身の 📸（枠の外。同じ書き方）はすぐカメラが開く。
  `capture` の無い `accept="image/*,video/*"` の欄なら、選び画面に「カメラで撮る」が出て撮れた。
- **わけ（推測）**: 枠にカメラの許可（Permissions Policy の camera）が無いと、Chrome が capture を見ずに選び画面にしている。直して確かめたい。
  ページの中のカメラ（getUserMedia）にも、この許可が要る。
- **claude-desk の側**: ＋ のメニューを「📷 カメラで撮る・🖼 写真・動画・📄 ファイル」の 3 つにしたい（ユーザー）。
  phone-input が直るまでは、🖼 から「カメラで撮る」を選ぶ形。
- 直したら、ユーザーに「会社のモードの claude-desk で ＋ → 📷 がカメラで開くか」を見てもらう
  （会社のモードは Service Worker が覚えたページなので、一度家で開き直してから）。
