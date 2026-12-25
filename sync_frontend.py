#!/usr/bin/env python3
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
FRONTEND = ROOT / "frontend"
DIST = FRONTEND / "dist"
READY = ROOT / "site-gata-de-urcat"

subprocess.run([sys.executable, str(FRONTEND / "build.py")], check=True, cwd=FRONTEND)

def clear_folder(folder, keep=()):
    folder.mkdir(parents=True, exist_ok=True)
    for item in folder.iterdir():
        if item.name in keep:
            continue
        if item.is_dir():
            shutil.rmtree(item)
        else:
            item.unlink()

def copy_contents(source, destination):
    for item in source.iterdir():
        target = destination / item.name
        if item.is_dir():
            shutil.copytree(item, target)
        else:
            shutil.copy2(item, target)

clear_folder(ROOT, keep={"frontend", "backend", "VicPort-Instalare.exe", "site-gata-de-urcat", ".github", ".git", "sync_frontend.py"})
copy_contents(DIST, ROOT)

clear_folder(READY)
copy_contents(DIST, READY)

print("VicPort sincronizat în rădăcina repository-ului și în site-gata-de-urcat/.")
