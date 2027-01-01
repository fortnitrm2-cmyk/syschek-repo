import hashlib, subprocess
from pathlib import Path

repo = Path.home() / "syscheck-repo"
debs = sorted(repo.glob("*.deb"))
out = []

for deb in debs:
    f = subprocess.check_output(["dpkg-deb", "-f", str(deb), "Package", "Version", "Architecture", "Maintainer", "Description", "Homepage"], text=True)
    d = dict(line.split(": ", 1) for line in f.splitlines() if ": " in line)
    data = deb.read_bytes()
    out.append(
        f"Package: {d.get('Package')}\n"
        f"Version: {d.get('Version')}\n"
        f"Architecture: {d.get('Architecture', 'all')}\n"
        f"Maintainer: {d.get('Maintainer', 'Mr_solven <fortnitrm2@gmail.com>')}\n"
        f"Filename: ./{deb.name}\n"
        f"Size: {len(data)}\n"
        f"MD5sum: {hashlib.md5(data).hexdigest()}\n"
        f"SHA256: {hashlib.sha256(data).hexdigest()}\n"
        f"Description: {d.get('Description', 'Termux System Checker')}\n"
        + (f"Homepage: {d['Homepage']}\n" if 'Homepage' in d else "")
        + "\n"
    )

(repo / "Packages").write_text("".join(out), encoding="utf-8")
