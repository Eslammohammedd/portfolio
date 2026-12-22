"""
Automated Local QA Suite for Portfolio Website:
- Link & local asset validation (all HTML pages)
- Secret & credential scanning (no exposed API keys or .env)
- SEO & Accessibility structural checks (title, meta, JSON-LD, alt, skip-link, aria)
- Zero dead '#' links check
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML_FILES = [
    ROOT / "index.html",
    ROOT / "404.html",
    ROOT / "projects" / "medical-image-diagnosis.html",
    ROOT / "projects" / "autonomous-perception.html",
    ROOT / "projects" / "elevvo-nlp.html",
    ROOT / "projects" / "codveda-data-science.html",
]

SECRET_PATTERNS = [
    (r"AIza[0-9A-Za-z\-_]{35}", "Google API Key"),
    (r"sk-[A-Za-z0-9]{20,}", "OpenAI-style Secret Key"),
    (r"ghp_[A-Za-z0-9]{36}", "GitHub Personal Access Token"),
    (r"roboflow.*api[_-]?key\s*[:=]\s*['\"][A-Za-z0-9]{10,}", "Roboflow API Key"),
    (r"-----BEGIN (RSA |EC )?PRIVATE KEY-----", "Private Key Block"),
]


def check_metadata(html_path: Path, txt: str) -> list[str]:
    issues: list[str] = []
    if not re.search(r"<title>.+?</title>", txt, re.S):
        issues.append("Missing <title>")
    if html_path.name != "404.html" and 'name="description"' not in txt:
        issues.append("Missing meta description")
    if 'rel="icon"' not in txt:
        issues.append("Missing favicon")
    dead_hrefs = re.findall(r'href\s*=\s*"#"', txt)
    if dead_hrefs:
        issues.append(f"Found {len(dead_hrefs)} dead href='#' links")
    return issues


def check_local_refs(html_path: Path, txt: str) -> tuple[int, list[str]]:
    issues: list[str] = []
    checked = 0
    for ref in re.findall(r'(?:href|src)\s*=\s*"([^"]+)"', txt):
        if ref.startswith(("http://", "https://", "mailto:", "#", "data:")):
            continue
        clean_ref = ref.split("#")[0].split("?")[0]
        if not clean_ref:
            continue
        checked += 1
        if clean_ref.startswith("/portfolio/"):
            rel_sub = clean_ref[len("/portfolio/"):]
            target = (ROOT / (rel_sub if rel_sub else "index.html")).resolve()
        else:
            target = (html_path.parent / clean_ref).resolve()
        if not target.exists():
            issues.append(f"Broken local reference: {ref}")
    return checked, issues


def check_images_and_index(html_path: Path, txt: str) -> tuple[int, list[str]]:
    issues: list[str] = []
    imgs = re.findall(r"<img\b[^>]*>", txt)
    for img in imgs:
        if 'alt="' not in img or 'alt=""' in img:
            issues.append(f"Image missing descriptive alt: {img[:60]}")
    if html_path.name == "index.html":
        for req in ['application/ld+json', 'rel="canonical"', 'class="skip-link"', 'id="hero-video"', 'id="theme-toggle"', 'id="menu-btn"', 'id="cert-toggle-btn"']:
            if req not in txt:
                issues.append(f"Missing expected index.html feature: {req}")
    return len(imgs), issues


def audit_html(html_path: Path) -> dict:
    txt = html_path.read_text(encoding="utf-8")
    checked_local, ref_issues = check_local_refs(html_path, txt)
    img_count, img_issues = check_images_and_index(html_path, txt)
    issues = check_metadata(html_path, txt) + ref_issues + img_issues
    return {
        "file": html_path.relative_to(ROOT).as_posix(),
        "checked_local_refs": checked_local,
        "images": img_count,
        "issues": issues,
    }


def secret_scan() -> list[str]:
    findings: list[str] = []
    for p in ROOT.rglob("*"):
        if not p.is_file() or p.suffix.lower() in {".png", ".jpg", ".gif", ".webp", ".webm", ".mp4", ".pdf", ".zip"} or ".git" in p.parts:
            continue
        if p.name == ".env":
            findings.append(f"Forbidden .env file present: {p}")
            continue
        content = p.read_text(encoding="utf-8", errors="ignore")
        for pat, label in SECRET_PATTERNS:
            if re.search(pat, content, re.I):
                findings.append(f"{label} matched in {p.relative_to(ROOT).as_posix()}")
    return findings


def main() -> None:
    page_results = [audit_html(p) for p in HTML_FILES]
    secrets = secret_scan()
    all_issues = [i for r in page_results for i in r["issues"]] + secrets
    report = {
        "passed": len(all_issues) == 0,
        "pages_audited": len(page_results),
        "secret_findings": len(secrets),
        "results": page_results,
        "secrets": secrets,
    }
    print(json.dumps(report, indent=2))
    if not report["passed"]:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
