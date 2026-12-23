"""Optional functional browser smoke test. Requires playwright + installed Chromium.
Run from repo root: python tests/browser-smoke.py
Set RELAY_CHROMIUM=/path/to/chrome if using a system browser.
"""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ATTEST = ("attSynthetic", "attScope", "attIndependent", "attSemantics")

def test_app(page, uri):
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(uri)
    page.locator("#quickClean").click()
    page.wait_for_selector("#mapPanel", state="visible")
    assert page.locator("#mappingStat").inner_text() == "8/8"
    for key in ATTEST:
        page.locator("#" + key).check()
    page.locator("#approve").click()
    page.wait_for_selector("#resultsPanel", state="visible")
    assert page.locator("#resultBadge").inner_text() == "Ready for review"
    with page.expect_download() as capture:
        page.locator("#downloadReview").click()
    packet = json.loads(Path(capture.value.path()).read_text())
    assert packet["status"] == "READY_FOR_REVIEW"
    assert len(packet["normalized_rows"]) == 2

    page.locator("#quickOffset").click()
    page.wait_for_selector("#mapPanel", state="visible")
    for key in ATTEST:
        page.locator("#" + key).check()
    page.locator("#approve").click()
    page.wait_for_selector("#resultsPanel", state="visible")
    assert page.locator("#resultBadge").inner_text() == "Blocked"
    assert page.locator("#downloadReview").is_disabled()
    assert page.locator("#aggregateRows .ok").count() == 5
    assert "ROW_MISMATCH" in page.locator("#findings").inner_text()
    with page.expect_download() as capture:
        page.locator("#downloadDiagnostic").click()
    assert json.loads(Path(capture.value.path()).read_text())["normalized_rows"] is None

    page.locator("#quickUnfamiliar").click()
    page.wait_for_selector("#mapPanel", state="visible")
    page.locator("#clearMap").click()
    page.locator("#modelPanel summary").click()
    page.locator("#makePrompt").click()
    page.wait_for_function("document.getElementById('prompt').value.length > 0")
    page.locator("#mockModel").click()
    page.locator("#applyModel").click()
    page.wait_for_function("document.getElementById('mappingStat').textContent === '8/8'")
    for key in ATTEST:
        page.locator("#" + key).check()
    page.locator("#approve").click()
    page.wait_for_selector("#resultsPanel", state="visible")
    assert page.locator("#resultBadge").inner_text() == "Ready for review"
    page.locator("#attScope").uncheck()
    assert page.locator("#resultsPanel").is_hidden()
    assert page.locator("#reviewBadge").inner_text() == "Not confirmed"
    assert page.locator("#downloadReview").is_disabled()
    assert page.locator("#reviewMessage").inner_text() == ""
    page.locator("#manualMode").check()
    page.locator("#quickClean").click()
    page.wait_for_selector("#mapPanel", state="visible")
    assert page.locator("#mappingStat").inner_text() == "0/8"
    assert page.locator("#rerunRules").is_disabled()
    assert page.locator("#modelPanel").is_hidden()
    assert all(x == "" for x in page.locator("#mapRows select").evaluate_all("(sels) => sels.map(s => s.value)"))
    assert page.locator("#sourcePreview").input_value()
    assert page.locator("#controlPreview").input_value()
    assert not errors, errors

if __name__ == "__main__":
    with sync_playwright() as p:
        opts = {"executable_path": os.environ["RELAY_CHROMIUM"]} if os.environ.get("RELAY_CHROMIUM") else {}
        browser = p.chromium.launch(headless=True, **opts)
        for filename in ("v02/index.html", "relay-v02.html"):
            page = browser.new_page(accept_downloads=True, viewport={"width": 1440, "height": 1000})
            test_app(page, (ROOT / filename).as_uri())
            page.close()
        browser.close()
    print("Modular and standalone browser smoke tests passed.")
