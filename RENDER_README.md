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

## Memilih versi
    VIDEO=02_big_mike     npx remotion render src/index.ts Preview out/v1.mp4  --concurrency=2 --gl=swangle   # V1 tetap utuh
    VIDEO=02_big_mike_v2b npx remotion render src/index.ts Preview out/v2b.mp4 --concurrency=2 --gl=swangle   # V2 baru (default sekarang)
Di GitHub Actions, ubah baris `VIDEO:` di .github/workflows/render.yml.
Root.tsx tidak berisi nama cerita: ia memuat engine, dan remotion.config.ts memilih folder cerita lewat VIDEO (default 02_big_mike_v2b).

## Menerapkan zip perubahan di proyek V1 yang sudah ada
    unzip -o big_mike_v2b_changes.zip -d tmp_v2b
    cp -r tmp_v2b/big_mike_project_v2b/. .
    rm -rf tmp_v2b
