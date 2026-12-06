# Big Mike - render versi 1 (tanpa audio)

Video: 540x960 (Preview) atau 1080x1920 (Video), 30 fps, 1.971 frame, sekitar 65,7 detik.

## A. GitHub Actions (disarankan)
1. Buat repo GitHub baru, unggah semua isi folder ini (termasuk `.github/workflows/render.yml` dan `package-lock.json`).
2. Tab **Actions** -> **Render Big Mike** -> **Run workflow** -> pilih `Preview` dulu.
3. Setelah selesai, unduh hasilnya di bagian **Artifacts**.
Catatan: alur ini belum diuji di GitHub. Kalau gagal, kirim log merahnya.

## B. Termux (belum diuji)
Remotion butuh Chrome Linux. Di Termux biasa kemungkinan tidak jalan, jadi coba lewat Ubuntu di dalam Termux:
    pkg install proot-distro && proot-distro install ubuntu && proot-distro login ubuntu
    apt update && apt install -y nodejs npm ffmpeg libnss3 libatk1.0-0 libgbm1 libasound2 libcups2 libxkbcommon0 libxcomposite1 libxdamage1 libxrandr2
    npm ci && VIDEO=02_big_mike npx remotion render src/index.ts Preview out/big_mike_noaudio.mp4 --concurrency=2 --gl=swangle
Perkiraan: lambat. Di sandbox-ku satu frame butuh sekitar 15 detik (1 CPU).

## Cek tanpa render
    npm run gates        # harus PASS

## Menempelkan audio setelah render
    ffmpeg -i out/big_mike_Preview_noaudio.mp4 -i final_mix.m4a -map 0:v -map 1:a -c:v copy -c:a copy -shortest big_mike_final.mp4

## Memilih versi (semua tetap utuh)
    VIDEO=02_big_mike     npx remotion render src/index.ts Preview out/v1.mp4  --concurrency=2 --gl=swangle   # V1
    VIDEO=02_big_mike_v2b npx remotion render src/index.ts Preview out/v2.mp4  --concurrency=2 --gl=swangle   # V2 (cahaya baru)
    VIDEO=02_big_mike_v3  npx remotion render src/index.ts Preview out/v3.mp4  --concurrency=2 --gl=swangle   # V3 (default sekarang)
Di GitHub Actions, ubah baris `VIDEO:` di .github/workflows/render.yml.
Root.tsx tidak berisi nama cerita: ia memuat engine, dan remotion.config.ts memilih folder cerita lewat VIDEO (default 02_big_mike_v3).
Perubahan engine V3 hanya aktif kalau cerita mengekspor bendera (FACE_INK, CHAR_SHADOW, WALK_V3, SUN_REMOTE, LIGHT_TUNE); V1 dan V2 tidak mengekspornya, jadi hasilnya sama seperti sebelumnya.

## Menerapkan zip perubahan di proyek yang sudah ada
    unzip -o big_mike_v3_changes.zip -d tmp_v3
    cp -r tmp_v3/big_mike_project_v3/. .
    rm -rf tmp_v3
