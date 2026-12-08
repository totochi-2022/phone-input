# 目安箱（ほかの会話・PC からの伝言。取り込んだら消す）

## 2026-12-08 from claude-desk（chiikawa。cc:cec8380d）: remocon のアプリで capture 付きの欄はカメラを直接開いてほしい

- **頼み**: リモコンのアプリ（remocon。Android の部分）で、ページのファイルの欄に `capture` が付いている時は、選ぶ画面を出さずに
  カメラを直接開いてほしい（ユーザー「よろしく」。どこで作ったアプリかはこちらでは分からなかった。phone-input の GitHub にはページの分だけ）。
- **わけ（事実）**: b57f083（枠に camera）の後、claude-desk の ＋ → 📷（`accept="image/*" capture="environment"`）を押すと、
  アプリの「カメラで撮る」の画面がもう一度出て、2 回押しになる（ユーザー「カメラでとる もう一回カメラで取るになる」）。
  撮った写真の名前は `remocon-<数字>.jpg`（アプリが付けた名前）。`capture` の無い 🖼（`accept="image/*,video/*"`）は、アプリの選ぶ画面で「カメラで撮る」を選べて撮れる。
- **見立て（推測）**: Android の WebView なら onShowFileChooser の `FileChooserParams.isCaptureEnabled()` が真の時に、選ぶ画面を出さずにカメラの intent を出せばよい。
- **逆の向きも**: `capture` の無い 🖼 写真・動画（`accept="image/*,video/*" multiple`）を押すと、アプリの「カメラ・写真」の選ぶ画面が出る
  （ユーザー「写真のほうがまだ、かめら 写真になる」）。claude-desk は ＋ のメニューで 📷 カメラ・🖼 写真・📄 ファイルを分けたので、
  capture が無ければ選ぶ画面を出さずに写真（ギャラリー）を直接開いてほしい。📄 ファイル（accept 無し）は今までどおり。
- 直ったら、claude-desk の ＋ → 📷 がカメラ、🖼 が写真に 1 回で開くかを、ユーザーに見てもらう。
