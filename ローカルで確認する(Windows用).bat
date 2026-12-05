@echo off
chcp 65001 > nul
cd /d "%~dp0"
echo ============================================
echo  物語観測録 - ローカル確認サーバーを起動します
echo ============================================
where node > nul 2>&1
if errorlevel 1 (
  echo [エラー] Node.js が見つかりません。
  echo 記事の公開だけなら Node.js は不要です。「投稿スタジオを開く.html」を使ってください。
  pause
  exit /b
)
if not exist "node_modules" (
  echo 初回のみ必要な部品を自動インストールしています...
  call npm install
)
echo ブラウザで http://localhost:4321 を開きます...
start "" http://localhost:4321
call npm run dev
