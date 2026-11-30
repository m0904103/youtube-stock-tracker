# -*- coding: utf-8 -*-
"""
🧬 KOL RSI 自我遞迴改進引擎 (KOL Recursive Self-Improvement Engine)
==================================================================
功能：
1. 每日自動記錄每位美/台股 KOL 之觀點方向 (BULLISH / BEARISH / DEFENSIVE) 與對應基準標的價格。
2. 滿 5 個日曆日 (5D) / 20 個日曆日 (20D) 後自動對帳真實收盤價，計算扣費後真實勝率與期望報酬。
3. 採貝氏平滑 (Bayesian Shrinkage, prior_weight=5) 動態更新 Brier Score，杜絕小樣本運氣欺騙。
4. 滿 5 筆實戰結算後自動執行 RSI 升降級：勝率 <40% 自動降為 Inverse (反指標)，勝率 >=65% 自動晉升 Alpha。
"""
import os
import json
from datetime import datetime, timezone, timedelta

TAIPEI_TZ = timezone(timedelta(hours=8))

# 每位 KOL 對應之客觀對帳基準標的與市場類型
KOL_BENCHMARK_MAP = {
    "Brent Kochuba (SpotGamma)": ("NVDA", "US"),
    "Cem Karsan (Kai Volatility)": ("%5EGSPC", "US"),
    "Charlie McElligott (Nomura)": ("%5EGSPC", "US"),
    "Howard Marks (Oaktree)": ("SGOV", "US"),
    "Stanley Druckenmiller": ("SGOV", "US"),
    "Dylan Patel (SemiAnalysis)": ("TSM", "US"),
    "Tom Lee (Fundstrat)": ("SPY", "US"),
    "Jim Cramer": ("NVDA", "US"),
    "Cathie Wood (ARK Invest)": ("TSLA", "US"),
    "郭明錤 (Ming-Chi Kuo)": ("2330.TW", "TW"),
    "陸行之 (Andrew Lu)": ("2330.TW", "TW"),
    "林啟超 (國泰世華)": ("SGOV", "US"),
    "財報狗": ("2330.TW", "TW"),
    "程正樺 (Tenor Capital)": ("2330.TW", "TW"),
    "谷月涵 (QIC 寬量國際)": ("0050.TW", "TW"),
    "郭哲榮": ("0050.TW", "TW"),
}


def infer_stance(kol_item):
    """根據 KOL 觀點與進場建議自動判定當日客觀立場 (BULLISH / BEARISH / DEFENSIVE)"""
    text = f"{kol_item.get('viewpoint', '')} {kol_item.get('entryPoint', '')}"
    name = kol_item.get("name", "")
    # 賣方偏多與夢想派／名嘴常態偏多
    if any(k in name for k in ["Tom Lee", "Cathie Wood", "郭哲榮"]):
        return "BULLISH"
    if any(k in text for k in ["跌破", "破年線", "季線下觀望", "嚴禁追高", "系統性減碼", "空頭", "嚴禁左側接刀", "高現金"]):
        if "SGOV" in text or "短債" in text or "保本" in text:
            return "DEFENSIVE"
        return "BEARISH"
    if any(k in text for k in ["站穩", "偏多", "順勢", "淨買入", "多頭順風"]):
        return "BULLISH"
    return "DEFENSIVE"


def evaluate_prediction(stance, entry_price, eval_price, fee_pct=0.30):
    """計算方向真實報酬 (%) 與是否命中 (1/0)"""
    if not entry_price or not eval_price or entry_price <= 0:
        return None, None
    raw_ret = ((eval_price / entry_price) - 1.0) * 100.0
    if stance == "BULLISH":
        adj_ret = round(raw_ret - fee_pct, 2)
        hit = 1 if adj_ret > 0 else 0
    elif stance == "BEARISH":
        # 看空/避險：若標的下跌（或未大漲超過 +1%）即代表避災成功
        adj_ret = round(-raw_ret, 2)
        hit = 1 if raw_ret <= 0 else 0
    else:
        # DEFENSIVE (如停泊 SGOV 或保本觀望)：淨值未重挫 (>= -0.5%) 即達標
        adj_ret = round(raw_ret, 2)
        hit = 1 if raw_ret >= -0.5 else 0
    return adj_ret, hit


def run_kol_rsi_cycle(base_dir, us_data, tw_data, fetch_price_fn):
    """
    執行完整 KOL RSI 遞迴閉環：
    1. 載入 kol_rsi_ledger.json
    2. 抓取所有基準標的最新價格
    3. 記錄今日預測（同日去重）
    4. 對帳滿 5D / 20D 歷史預測
    5. 貝氏平滑更新 Brier Score 與自動升降級，回寫至 us_data / tw_data
    """
    now_tp = datetime.now(TAIPEI_TZ)
    today_str = now_tp.strftime("%Y-%m-%d")
    now_full = now_tp.strftime("%Y-%m-%d %H:%M:%S")
    ledger_path = os.path.join(base_dir, "kol_rsi_ledger.json")

    if os.path.exists(ledger_path):
        try:
            with open(ledger_path, "r", encoding="utf-8") as f:
                ledger = json.load(f)
        except Exception:
            ledger = {}
    else:
        ledger = {}

    records = ledger.get("records", [])
    evolution_log = ledger.get("evolution_log", [])

    # 1. 一次抓取所有不重複基準標的現價
    needed_tickers = sorted(set(v[0] for v in KOL_BENCHMARK_MAP.values()))
    live_prices = {}
    for tk in needed_tickers:
        res = fetch_price_fn(tk)
        if res and res.get("price"):
            live_prices[tk] = float(res["price"])

    all_kols = us_data + tw_data
    existing_keys = {(r.get("date"), r.get("kol")) for r in records}

    # 2. 記錄今日觀點
    added_today = 0
    for kol in all_kols:
        name = kol["name"]
        ticker, mkt = KOL_BENCHMARK_MAP.get(name, ("%5EGSPC", "US"))
        price = live_prices.get(ticker)
        if not price:
            continue
        stance = infer_stance(kol)
        if (today_str, name) not in existing_keys:
            records.append({
                "date": today_str,
                "kol": name,
                "market": mkt,
                "ticker": ticker.replace("%5E", "^"),
                "raw_ticker": ticker,
                "stance": stance,
                "entry_price": round(price, 2),
                "prior_brier": float(kol.get("brierScore", 0.25)),
                "ret_5d": None,
                "hit_5d": None,
                "settled_5d_at": None,
                "ret_20d": None,
                "hit_20d": None,
                "settled_20d_at": None,
            })
            existing_keys.add((today_str, name))
            added_today += 1

    # 3. 結算滿 5 天 / 20 天的歷史預測
    newly_settled = 0
    for rec in records:
        try:
            rec_dt = datetime.strptime(rec["date"], "%Y-%m-%d").replace(tzinfo=TAIPEI_TZ)
        except Exception:
            continue
        days_elapsed = (now_tp - rec_dt).days
        raw_tk = rec.get("raw_ticker") or rec.get("ticker", "").replace("^", "%5E")
        curr_p = live_prices.get(raw_tk)
        if not curr_p:
            continue

        if rec.get("hit_5d") is None and days_elapsed >= 5:
            adj_ret, hit = evaluate_prediction(rec["stance"], rec["entry_price"], curr_p)
            if hit is not None:
                rec["ret_5d"] = adj_ret
                rec["hit_5d"] = hit
                rec["settled_5d_at"] = today_str
                newly_settled += 1

        if rec.get("hit_20d") is None and days_elapsed >= 20:
            adj_ret, hit = evaluate_prediction(rec["stance"], rec["entry_price"], curr_p)
            if hit is not None:
                rec["ret_20d"] = adj_ret
                rec["hit_20d"] = hit
                rec["settled_20d_at"] = today_str
                newly_settled += 1

    # 4. 依每位 KOL 聚合實戰戰績並執行貝氏平滑 + RSI 自動升降級
    kol_stats = {}
    for kol in all_kols:
        name = kol["name"]
        prior_brier = float(kol.get("brierScore", 0.25))
        k_recs = [r for r in records if r["kol"] == name]
        s5 = [r for r in k_recs if r.get("hit_5d") is not None]
        s20 = [r for r in k_recs if r.get("hit_20d") is not None]

        settled = s5 + s20
        n_settled = len(settled)
        hits = sum(r["hit_5d"] for r in s5) + sum(r["hit_20d"] for r in s20)
        win_rate = round((hits / n_settled) * 100.0, 1) if n_settled > 0 else None
        avg_ret_5d = round(sum(r["ret_5d"] for r in s5) / len(s5), 2) if s5 else None

        # 貝氏平滑 Brier Score (prior_weight = 5，防小樣本雜訊)
        if n_settled > 0:
            emp_brier = 1.0 - (hits / n_settled)
            live_brier = round((prior_brier * 5.0 + emp_brier * n_settled) / (5.0 + n_settled), 3)
        else:
            live_brier = round(prior_brier, 3)

        orig_tier = kol.get("tier", "Core")
        new_tier = orig_tier
        rsi_badge = f"🧬 RSI 追蹤中 ({len(k_recs)}筆 / 已結算{n_settled}筆)"

        if n_settled >= 5 and win_rate is not None:
            if win_rate < 40.0 and orig_tier != "Inverse":
                new_tier = "Inverse"
                rsi_badge = f"🔻 RSI自動降級反指標 (實戰勝率 {win_rate}% / {n_settled}筆)"
                evolution_log.append({
                    "date": today_str,
                    "kol": name,
                    "action": "DEMOTE_TO_INVERSE",
                    "reason": f"實戰勝率 {win_rate}% (<40%，樣本 {n_settled} 筆)"
                })
            elif win_rate >= 65.0 and live_brier <= 0.20 and orig_tier != "Alpha":
                new_tier = "Alpha"
                rsi_badge = f"🔺 RSI實戰晉升Alpha (勝率 {win_rate}% / {n_settled}筆)"
                evolution_log.append({
                    "date": today_str,
                    "kol": name,
                    "action": "PROMOTE_TO_ALPHA",
                    "reason": f"實戰勝率 {win_rate}% (>=65%，樣本 {n_settled} 筆)"
                })
            else:
                rsi_badge = f"🧬 RSI實戰驗證：勝率 {win_rate}% ({n_settled}筆結算)"

        # 回寫至 KOL 物件
        kol["brierScore"] = f"{live_brier:.3f}"
        kol["tier"] = new_tier
        kol["rsiBadge"] = rsi_badge
        if rsi_badge not in kol.get("entryPoint", ""):
            kol["entryPoint"] = f"{kol['entryPoint']}｜{rsi_badge}"

        kol_stats[name] = {
            "total_logged": len(k_recs),
            "settled_count": n_settled,
            "win_rate_pct": win_rate,
            "avg_ret_5d_pct": avg_ret_5d,
            "live_brier": live_brier,
            "tier": new_tier,
            "latest_stance": k_recs[-1]["stance"] if k_recs else "DEFENSIVE",
            "rsi_badge": rsi_badge,
        }

    # 保留最近 60 筆 evolution_log 與最近 2000 筆對帳紀錄
    evolution_log = evolution_log[-60:]
    records = records[-2000:]

    total_settled_5d = sum(1 for r in records if r.get("hit_5d") is not None)
    total_settled_20d = sum(1 for r in records if r.get("hit_20d") is not None)

    summary = {
        "engine": "KOL-RSI-ClosedLoop-v1",
        "updated_at": now_full,
        "total_predictions_logged": len(records),
        "added_today": added_today,
        "newly_settled_today": newly_settled,
        "settled_5d_count": total_settled_5d,
        "settled_20d_count": total_settled_20d,
        "auto_promotion_min_samples": 5,
        "kol_scoreboard": kol_stats,
        "evolution_log": evolution_log,
        "records": records,
    }

    with open(ledger_path, "w", encoding="utf-8") as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    print(
        f"[KOL-RSI] 帳本同步完成：累計 {len(records)} 筆預測（今日+{added_today}），"
        f"已結算 5D={total_settled_5d} / 20D={total_settled_20d} 筆。"
    )
    return summary
