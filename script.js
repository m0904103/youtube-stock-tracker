
const usInfluencersData = [
    {
        "name": "Brent Kochuba (SpotGamma)",
        "avatar": "https://ui-avatars.com/api/?name=BK&background=00f0ff&color=fff",
        "market": "US",
        "type": "Options GEX & 0DTE",
        "tier": "Alpha",
        "brierScore": "0.192",
        "ece": "1%",
        "viewpoint": "【2026.12.23 資料截止校準】暗池 DIX 為 44.4%、GEX 為 4.51B 美元；⚠️ NVDA 現價 134.93 美元已跌破 200 日年線 (198.75，乖離 -32.1%) 且遠低於 Zero-Gamma (176.93)，上方層層套牢皆為壓力，反彈勿誤判為鐵底。",
        "stocks": [
            "NVDA",
            "QQQ",
            "SGOV"
        ],
        "entryPoint": "🛑 破年線防呆：NVDA 未重新站回 Zero-Gamma (176.93) 與 200MA (198.75) 前嚴禁追高，僅列觀察。｜🧬 RSI實戰驗證：勝率 78.3% (23筆結算)",
        "instMatch": 2,
        "rsiBadge": "🧬 RSI實戰驗證：勝率 78.3% (23筆結算)"
    },
    {
        "name": "Cem Karsan (Kai Volatility)",
        "avatar": "https://ui-avatars.com/api/?name=CK&background=9b59b6&color=fff",
        "market": "US",
        "type": "Vanna/Charm Flows",
        "tier": "Inverse",
        "brierScore": "0.551",
        "ece": "2%",
        "viewpoint": "【2026.12.23 資料截止校準】VIX 回落至 17.35、SKEW 為 152.34；波動率收斂有利 Vanna/Charm 造市商買盤回流，支撐標普延續多頭節奏。",
        "stocks": [
            "SPX",
            "VIX",
            "NVDA"
        ],
        "entryPoint": "VIX 處低檔穩定區，順勢持有核心大盤與強勢權值股。｜🔻 RSI自動降級反指標 (實戰勝率 34.8% / 23筆)",
        "instMatch": 5,
        "rsiBadge": "🔻 RSI自動降級反指標 (實戰勝率 34.8% / 23筆)"
    },
    {
        "name": "Charlie McElligott (Nomura)",
        "avatar": "https://ui-avatars.com/api/?name=CM&background=ff0055&color=fff",
        "market": "US",
        "type": "CTA & Derivatives",
        "tier": "Inverse",
        "brierScore": "0.532",
        "ece": "3%",
        "viewpoint": "【2026.12.23 資料截止校準】⚠️ 標普 SPX (7318.07) 目前低於季線 (7481，-2.2%) 且跌破 CTA 長線觸發線 (7382，-0.9%)，趨勢量化基金轉向系統性減碼防守。",
        "stocks": [
            "SGOV",
            "SPX",
            "GLD"
        ],
        "entryPoint": "🛑 CTA 警戒：SPX 未收復 7382 與季線 7481 前，嚴禁高槓桿與追高，維持高現金水位。｜🔻 RSI自動降級反指標 (實戰勝率 39.1% / 23筆)",
        "instMatch": 2,
        "rsiBadge": "🔻 RSI自動降級反指標 (實戰勝率 39.1% / 23筆)"
    },
    {
        "name": "Howard Marks (Oaktree)",
        "avatar": "https://ui-avatars.com/api/?name=HM&background=34495e&color=fff",
        "market": "US",
        "type": "Credit / Cycle",
        "tier": "Alpha",
        "brierScore": "0.029",
        "ece": "3%",
        "viewpoint": "【2026.12.23 資料截止校準】美債 10 年期殖利率高居 5.01%，無風險短債 (SGOV 100.3) 即可提供具吸引力的防禦收益；在信用利差與估值重新定價期，核心原則仍是「零槓桿、保本優先，絕不在黎明前因槓桿倒下」。",
        "stocks": [
            "SGOV",
            "PGR",
            "LLY"
        ],
        "entryPoint": "堅持零槓桿現股＋SGOV 超短債現金盾配置，確保任何回檔都有充足容錯率。｜🧬 RSI實戰驗證：勝率 100.0% (23筆結算)",
        "instMatch": 5,
        "rsiBadge": "🧬 RSI實戰驗證：勝率 100.0% (23筆結算)"
    },
    {
        "name": "Stanley Druckenmiller",
        "avatar": "https://ui-avatars.com/api/?name=SD&background=f1c40f&color=000",
        "market": "US",
        "type": "Macro / 13F",
        "tier": "Alpha",
        "brierScore": "0.026",
        "ece": "2%",
        "viewpoint": "【2026.12.23 資料截止校準】美債 10 年殖利率 5.01% 壓抑高估值科技股本益比，大資金正從「高資本支出燒錢股」輪動至「高自由現金流、具定價權與防禦屬性」標的；紀律上永遠先保本、等趨勢明朗再重押。",
        "stocks": [
            "SGOV",
            "LLY",
            "PGR"
        ],
        "entryPoint": "空頭／高利率期先守美元短債與防禦龍頭，科技權值待站回季線再切入。｜🧬 RSI實戰驗證：勝率 100.0% (23筆結算)",
        "instMatch": 5,
        "rsiBadge": "🧬 RSI實戰驗證：勝率 100.0% (23筆結算)"
    },
    {
        "name": "Dylan Patel (SemiAnalysis)",
        "avatar": "https://ui-avatars.com/api/?name=DP&background=00ffcc&color=000",
        "market": "US",
        "type": "Semiconductor",
        "tier": "Inverse",
        "brierScore": "0.598",
        "ece": "2%",
        "viewpoint": "【2026.12.23 資料截止校準】長期 AI 算力與先進製程基本面具結構性需求，但短線股價反映估值修正（TSM 現價 347.09 距季線 -12.2%、NVDA 現價 134.93 距年線 -32.1%）；基本面研究與技術面進場必須分開執行。",
        "stocks": [
            "TSM",
            "NVDA",
            "AMD"
        ],
        "entryPoint": "⚠️ 估值修正期：TSM (347.09) / NVDA (134.93) 均處均線下方，右側交易必須等站回 60MA/200MA 再動手。｜🔻 RSI自動降級反指標 (實戰勝率 30.4% / 23筆)",
        "instMatch": 2,
        "rsiBadge": "🔻 RSI自動降級反指標 (實戰勝率 30.4% / 23筆)"
    },
    {
        "name": "Tom Lee (Fundstrat)",
        "avatar": "https://ui-avatars.com/api/?name=TL&background=2ecc71&color=fff",
        "market": "US",
        "type": "Macro Bull (賣方偏多派)",
        "tier": "Inverse",
        "brierScore": "0.646",
        "ece": "5%",
        "viewpoint": "【2026.12.23 賣方多頭觀點】仍維持結構性偏多立場，押注企業獲利韌性與季節性反彈動能。 ⚠️【系統風險提醒】目前 SPX (7318.07) 低於季線 (7481) 且 VIX 達 17.35，賣方喊買在空頭格局常屬「跌深反彈」，慎防二次探底！",
        "stocks": [
            "SPY",
            "IWM",
            "NVDA"
        ],
        "entryPoint": "僅作多頭情緒參考；在雙師體系下，未站回 60MA 與 AVWAP 前絕不跟單抄底。｜🔻 RSI自動降級反指標 (實戰勝率 26.1% / 23筆)",
        "instMatch": 1,
        "rsiBadge": "🔻 RSI自動降級反指標 (實戰勝率 26.1% / 23筆)"
    },
    {
        "name": "Jim Cramer",
        "avatar": "https://ui-avatars.com/api/?name=JC&background=e74c3c&color=fff",
        "market": "US",
        "type": "Retail Sentiment (反指標)",
        "tier": "Inverse",
        "brierScore": "0.252",
        "ece": "12%",
        "viewpoint": "【2026.12.23 散戶情緒監控】媒體熱點仍高度聚焦 AI 晶片與科技巨頭短線消息面波動。 ⚠️【反指標警戒】目前大盤處於高波動空頭警戒區 (VIX 17.35)，切忌因節目喊買而盲目追反彈。",
        "stocks": [
            "NVDA",
            "AMD",
            "AMZN"
        ],
        "entryPoint": "反向指標參考：大漲不追高、跌破季線絕不接飛刀。｜🧬 RSI實戰驗證：勝率 78.3% (23筆結算)",
        "instMatch": 1,
        "rsiBadge": "🧬 RSI實戰驗證：勝率 78.3% (23筆結算)"
    },
    {
        "name": "Cathie Wood (ARK Invest)",
        "avatar": "https://ui-avatars.com/api/?name=CW&background=9b59b6&color=fff",
        "market": "US",
        "type": "Disruptive Tech (高波動反指標)",
        "tier": "Inverse",
        "brierScore": "0.532",
        "ece": "11%",
        "viewpoint": "【2026.12.23 長線夢想派】持續高調看好顛覆性創新、自駕與 AI 應用長線潛力。 ⚠️【高利率警訊】美債 10Y 高達 5.01%，對高本益比/無獲利成長股殺傷力最大，退休防禦資金嚴禁重押。",
        "stocks": [
            "TSLA",
            "PLTR"
        ],
        "entryPoint": "高波動題材股嚴禁槓桿，空頭格局維持 0% 部位。｜🧬 RSI實戰驗證：勝率 43.5% (23筆結算)",
        "instMatch": 1,
        "rsiBadge": "🧬 RSI實戰驗證：勝率 43.5% (23筆結算)"
    }
];


const twInfluencersData = [
    {
        "name": "郭明錤 (Ming-Chi Kuo)",
        "avatar": "https://ui-avatars.com/api/?name=MK&background=e67e22&color=fff",
        "market": "TW",
        "type": "Supply Chain BOM",
        "tier": "Core",
        "brierScore": "0.270",
        "ece": "3%",
        "viewpoint": "【2026.12.23 資料截止校準】AI 伺服器與先進製程長線供應鏈能見度仍在，但台股加權 (37271.13，距季線 -13.3%) 與台積電 (2065.0 元，距季線 -9.7%) 目前仍處季線下方修正整理，基本面好不等於短線能抄底，須防外資提款賣壓。",
        "stocks": [
            "台積電 2330",
            "鴻海 2317",
            "廣達 2382"
        ],
        "entryPoint": "🛑 季線下觀望：台積電 (2065.0 元) 低於季線 (2286.17)，ADR 折溢價 +11.4%，靜待站回季線再右側佈局。｜🧬 RSI實戰驗證：勝率 69.6% (23筆結算)",
        "instMatch": 2,
        "rsiBadge": "🧬 RSI實戰驗證：勝率 69.6% (23筆結算)"
    },
    {
        "name": "陸行之 (Andrew Lu)",
        "avatar": "https://ui-avatars.com/api/?name=AL&background=16a085&color=fff",
        "market": "TW",
        "type": "Semiconductor",
        "tier": "Inverse",
        "brierScore": "0.605",
        "ece": "4%",
        "viewpoint": "【2026.12.23 資料截止校準】先進製程代工護城河長期不變，但須持續追蹤美系雲端巨頭資本支出回收效率與關稅政策變數；目前台積電 ADR (347.09 美元) 折溢價 +11.4%，現貨 (2065.0 元) 距季線 -9.7%。",
        "stocks": [
            "台積電 2330",
            "聯發科 2454"
        ],
        "entryPoint": "台積電尚未站回季線 (2286.17)，嚴守資金控管、不急於左側接刀。｜🔻 RSI自動降級反指標 (實戰勝率 30.4% / 23筆)",
        "instMatch": 2,
        "rsiBadge": "🔻 RSI自動降級反指標 (實戰勝率 30.4% / 23筆)"
    },
    {
        "name": "林啟超 (國泰世華)",
        "avatar": "https://ui-avatars.com/api/?name=LC&background=2c3e50&color=fff",
        "market": "TW",
        "type": "Macro & FX",
        "tier": "Alpha",
        "brierScore": "0.036",
        "ece": "4%",
        "viewpoint": "【2026.12.23 資料截止校準】美元兌台幣位於 33.13、美債 10Y 殖利率 5.01%；強勢美元與高利率環境易引發外資匯出與台股波動，美元資產直接停泊超短債 (SGOV) 優於盲目換回低利台幣。",
        "stocks": [
            "SGOV",
            "台幣匯率",
            "兆豐金 2886"
        ],
        "entryPoint": "高利率與強美元期間，原幣美元優先配置 SGOV 短債防禦，台股金融避開壽險債券風險。｜🔺 RSI實戰晉升Alpha (勝率 100.0% / 23筆)",
        "instMatch": 5,
        "rsiBadge": "🔺 RSI實戰晉升Alpha (勝率 100.0% / 23筆)"
    },
    {
        "name": "財報狗",
        "avatar": "https://ui-avatars.com/api/?name=SD&background=d35400&color=fff",
        "market": "TW",
        "type": "Quant Screener",
        "tier": "Core",
        "brierScore": "0.291",
        "ece": "5%",
        "viewpoint": "【2026.12.23 資料截止校準】「三率三升（毛利率、營益率、淨利率同步成長）」是篩選好公司的基本功，但在台股大盤跌破季線的空頭格局下，仍必須嚴格配合 60MA 季線與 60 日 AVWAP 確認趨勢，避免賺了財報、賠了估值。",
        "stocks": [
            "2355 敬鵬",
            "台積電 2330",
            "兆豐金 2886"
        ],
        "entryPoint": "基本面三率三升 ＋ 技術面站穩 20 週線與 60 日 AVWAP 缺一不可。｜🧬 RSI實戰驗證：勝率 69.6% (23筆結算)",
        "instMatch": 4,
        "rsiBadge": "🧬 RSI實戰驗證：勝率 69.6% (23筆結算)"
    },
    {
        "name": "程正樺 (Tenor Capital)",
        "avatar": "https://ui-avatars.com/api/?name=CH&background=27ae60&color=fff",
        "market": "TW",
        "type": "Supply Chain",
        "tier": "Inverse",
        "brierScore": "0.606",
        "ece": "4%",
        "viewpoint": "【2026.12.23 資料截止校準】硬體供應鏈須緊盯 AI 訂單真實消化進度與關稅轉嫁能力；目前台股大盤 (37271.13) 距季線 -13.3%，多數電子權值仍在均線下方，短線反彈先視為籌碼整理。",
        "stocks": [
            "台積電 2330",
            "台達電 2308",
            "廣達 2382"
        ],
        "entryPoint": "嚴守季線生命線，破線不攤平、站回才分批承接。｜🔻 RSI自動降級反指標 (實戰勝率 30.4% / 23筆)",
        "instMatch": 2,
        "rsiBadge": "🔻 RSI自動降級反指標 (實戰勝率 30.4% / 23筆)"
    },
    {
        "name": "谷月涵 (QIC 寬量國際)",
        "avatar": "https://ui-avatars.com/api/?name=PK&background=7f8c8d&color=fff",
        "market": "TW",
        "type": "Foreign Capital Flow",
        "tier": "Inverse",
        "brierScore": "0.307",
        "ece": "8%",
        "viewpoint": "【2026.12.23 資料截止校準】外資動向高度受美元匯率 (33.13) 與美債殖利率 (5.01%) 牽動；在系統性波動期，高現金比例與防禦型配置是唯一保命符。",
        "stocks": [
            "SGOV",
            "0050",
            "防禦型價值股"
        ],
        "entryPoint": "保留高比例現金防禦，等待外資空單明顯收斂與大盤站回季線。｜🧬 RSI實戰驗證：勝率 69.6% (23筆結算)",
        "instMatch": 3,
        "rsiBadge": "🧬 RSI實戰驗證：勝率 69.6% (23筆結算)"
    },
    {
        "name": "郭哲榮",
        "avatar": "https://ui-avatars.com/api/?name=JR&background=c0392b&color=fff",
        "market": "TW",
        "type": "Retail Hype (反指標)",
        "tier": "Inverse",
        "brierScore": "0.652",
        "ece": "15%",
        "viewpoint": "【2026.12.23 反指標監控】市場名嘴在急跌時常高喊「報復性反彈、絕不殺低」。⚠️ 雙師提醒：目前台股距季線 -13.3%，切勿受情緒話術影響而盲目滿倉抄底。",
        "stocks": [
            "0050",
            "台積電 2330"
        ],
        "entryPoint": "反指標警示：不聽情緒喊單，一切以均線與停損紀律為準。｜🧬 RSI實戰驗證：勝率 30.4% (23筆結算)",
        "instMatch": 1,
        "rsiBadge": "🧬 RSI實戰驗證：勝率 30.4% (23筆結算)"
    }
];


function renderGrid(containerId, data) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    
    grid.innerHTML = ''; 

    data.forEach((influencer, idx) => {
        const card = document.createElement('div');
        const tier = influencer.tier || (influencer.instMatch >= 4 ? 'Alpha' : (influencer.instMatch >= 2 ? 'Core' : 'Noise'));
        card.className = `card kol-row tier-${tier.toLowerCase()}`;
        card.dataset.tier = tier;
        card.dataset.search = `${influencer.name} ${influencer.type || ''} ${influencer.stocks.join(' ')} ${influencer.viewpoint}`.toLowerCase();

        const stocksHtml = influencer.stocks.map(stock => 
            `<span class="stock-tag">${stock}</span>`
        ).join('');

        const vpText = influencer.viewpoint || '';
        const epText = influencer.entryPoint || '';
        const needVpToggle = vpText.length > 90;
        const needEpToggle = epText.length > 90;
        const rsiHtml = influencer.rsiBadge
            ? `<span class="badge badge-rsi" style="font-size:0.72rem; padding:3px 8px; border-radius:6px; font-weight:bold; background:rgba(16,185,129,0.12); color:#6ee7b7; border:1px solid rgba(16,185,129,0.35);">${influencer.rsiBadge}</span>`
            : '';

        card.innerHTML = `
            <div class="card-header" style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <div>
                    <div class="influencer-name">${influencer.name}</div>
                    <div class="influencer-style">${influencer.type || ''}</div>
                </div>
                <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px; flex-shrink:0;">
                    <span class="badge badge-${tier.toLowerCase()}" style="font-size:0.75rem; padding:3px 8px; border-radius:6px; font-weight:bold; background:rgba(255,255,255,0.1); color:#38bdf8;" title="人工分類標籤（非自動升降級）">人工: ${tier}</span>
                    ${rsiHtml}
                </div>
            </div>
            
            <div class="section-title">最新觀點 </div>
            <p class="${needVpToggle ? 'clamped-text' : ''}">${vpText}</p>
            ${needVpToggle ? `<button type="button" class="btn-expand-text" onclick="const p=this.previousElementSibling; const c=p.classList.toggle('clamped-text'); this.textContent=c?'展開全文 ▾':'收合 ▴';">展開全文 ▾</button>` : ''}

            <div class="section-title">關注標的</div>
            <div class="stock-list">
                ${stocksHtml}
            </div>

            <div class="section-title">操作與買入點位</div>
            <p class="${needEpToggle ? 'clamped-text' : ''}">${epText}</p>
            ${needEpToggle ? `<button type="button" class="btn-expand-text" onclick="const p=this.previousElementSibling; const c=p.classList.toggle('clamped-text'); this.textContent=c?'展開全文 ▾':'收合 ▴';">展開全文 ▾</button>` : ''}

            <button class="btn-copy-quote" onclick="copyQuoteToClipboard('${influencer.name.replace(/'/g, "\\'")}')">
                📋 複製觀點
            </button>
        `;

        grid.appendChild(card);
    });
}

function switchTab(tabId) {
    const tabs = ['us', 'tw', 'quant'];
    tabs.forEach(id => {
        const section = document.getElementById('section-' + id);
        const btn = document.getElementById('btn-' + id);
        if (section) {
            section.style.display = 'none';
            section.classList.remove('active');
        }
        if (btn) btn.classList.remove('active');
    });

    const targetSection = document.getElementById('section-' + tabId);
    if(targetSection) {
        targetSection.style.display = 'block';
        void targetSection.offsetWidth;
        targetSection.classList.add('active');
    }

    const targetBtn = document.getElementById('btn-' + tabId);
    if(targetBtn) targetBtn.classList.add('active');

    // 動態更改標題與敘述
    if(tabId === 'us') {
        document.getElementById('page-title').textContent = "拾人牙慧 👁️ 美股輿情監控";
        document.getElementById('page-desc').textContent = "US Market Sentiment Radar - 匯聚傳奇巨鯨與華爾街權威的第一手洞察";
    } else if(tabId === 'tw') {
        document.getElementById('page-title').textContent = "拾人牙慧 👁️ 台股輿情監控";
        document.getElementById('page-desc').textContent = "TW Market Sentiment Radar - 追蹤最具指標性的台股大老與草根散戶佈局";
    } else if(tabId === 'quant') {
        document.getElementById('page-title').textContent = "拾人牙慧 👁️ 量化情報中樞";
        document.getElementById('page-desc').textContent = "Global Quant Intelligence - 追蹤暗池資金流、造市商曝險與另類數據前瞻";
    }

    // 動態變更 FAB 圖示
    const fab = document.getElementById('fab-top');
    if(fab) {
        if(tabId === 'quant') {
            fab.innerHTML = '💡';
        } else {
            fab.innerHTML = '🏆';
        }
    }

}

// 獲取並渲染另類數據
async function fetchAltData() {
    try {
        const response = await fetch('alt_data.json?v=' + new Date().getTime());
        const data = await response.json();
        window.altData = data;
        
        const altEl = document.getElementById('alt-last-updated');
        if (altEl) {
            const rawAltTs = data.last_updated || '';
            const altDate = new Date(String(rawAltTs).trim().replace(' ', 'T') + '+08:00');
            const altAgeH = !Number.isNaN(altDate.getTime()) ? (Date.now() - altDate.getTime()) / 3600000 : 999;
            const altDays = Math.floor(altAgeH / 24);
            const staleTag = altAgeH > 24 ? ` ⚠️ 資料已過期 (${altDays >= 1 ? altDays + '天前' : Math.round(altAgeH) + '小時前'})` : '';
            altEl.textContent = `另類數據截止: ${rawAltTs} (UTC+8 台北時間)${staleTag}`;
            if (altAgeH > 24) altEl.style.color = '#fbbf24';
        }
        
        // 渲染 DIX & GEX
        document.getElementById('q-dix-val').textContent = data.derivatives.dix.value + '%';
        document.getElementById('q-dix-status').textContent = data.derivatives.dix.status;
        document.getElementById('q-dix-status').style.color = data.derivatives.dix.color;
        
        document.getElementById('q-gex-val').textContent = '$ ' + data.derivatives.gex.value + ' B';
        document.getElementById('q-gex-status').textContent = data.derivatives.gex.status;
        document.getElementById('q-gex-status').style.color = data.derivatives.gex.color;

        // 渲染 Tail Risk
        if (data.derivatives.tail_risk) {
            document.getElementById('q-skew-val').textContent = data.derivatives.tail_risk.skew;
            document.getElementById('q-vix-val').textContent = data.derivatives.tail_risk.vix;
            document.getElementById('q-tail-status').textContent = data.derivatives.tail_risk.status;
            document.getElementById('q-tail-status').style.color = data.derivatives.tail_risk.color;
        }

        // 渲染 Liquidity
        if (data.derivatives.liquidity_levels) {
            document.getElementById('q-spx-val').textContent = 'SPX ' + data.derivatives.liquidity_levels.current_spx;
            document.getElementById('q-liq-status').textContent = data.derivatives.liquidity_levels.status;
            document.getElementById('q-liq-status').style.color = data.derivatives.liquidity_levels.color;
            // q-liq-fill
            const spx = data.derivatives.liquidity_levels.current_spx;
            const cta = data.derivatives.liquidity_levels.cta_sell_trigger;
            const flip = data.derivatives.liquidity_levels.gamma_flip;
            const ctaLbl = document.getElementById('q-liq-cta-label');
            const flipLbl = document.getElementById('q-liq-flip-label');
            if (ctaLbl) ctaLbl.textContent = `SPX 大盤 CTA 拋售 (${cta})`;
            if (flipLbl) flipLbl.textContent = `SPX 大盤 Gamma Flip (${flip})`;
            let pct = 50 + (spx - flip) / 20; 
            if (pct > 100) pct = 100;
            if (pct < 0) pct = 0;
            document.getElementById('q-liq-fill').style.width = pct + '%';
        }

        // 渲染 Sector Rotation
        if (data.derivatives.sector_rotation) {
            const outContainer = document.getElementById('q-sec-out');
            let outHTML = '';
            data.derivatives.sector_rotation.outflows.forEach(s => {
                outHTML += `<span class="ticker-badge" style="background: rgba(231,76,60,0.2); color:#e74c3c; border:1px solid #e74c3c; padding:4px 8px; border-radius:4px; font-size:0.85rem; margin-right:4px;">${s}</span>`;
            });
            outContainer.innerHTML = outHTML;

            const inContainer = document.getElementById('q-sec-in');
            let inHTML = '';
            data.derivatives.sector_rotation.inflows.forEach(s => {
                inHTML += `<span class="ticker-badge" style="background: rgba(46,204,113,0.2); color:#2ecc71; border:1px solid #2ecc71; padding:4px 8px; border-radius:4px; font-size:0.85rem; margin-right:4px;">${s}</span>`;
            });
            inContainer.innerHTML = inHTML;
            
            document.getElementById('q-sec-status').textContent = data.derivatives.sector_rotation.status;
        }


        // 渲染 NLP（附 0-100 情緒量尺圖形條）
        const nlpContainer = document.getElementById('q-nlp-container');
        let nlpHTML = `
            <div style="margin-bottom:12px; padding:8px 10px; border-radius:8px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08);">
                <div style="height:8px; width:100%; border-radius:999px; background:linear-gradient(90deg, #ef4444 0%, #f59e0b 50%, #10b981 100%); position:relative;">
                    <span style="position:absolute; left:50%; top:-2px; width:2px; height:12px; background:#fff; opacity:0.8;"></span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:0.72rem; color:#94a3b8; margin-top:5px;">
                    <span>0 極度恐慌</span>
                    <span>50 中性</span>
                    <span>100 極度貪婪</span>
                </div>
            </div>
        `;
        data.nlp_sentiment.retail_forums.forEach(f => {
            nlpHTML += `
                <div class="nlp-row">
                    <span class="nlp-name">${f.name}</span>
                    <div class="nlp-bar-container">
                        <div class="nlp-bar-fill" style="width: ${f.score}%; background: ${f.color};"></div>
                    </div>
                    <span class="nlp-score-label" style="color: ${f.color}">${f.label} (${f.score})</span>
                </div>
            `;
        });
        nlpContainer.innerHTML = nlpHTML;
        
        // 渲染 Macro
        document.getElementById('q-macro-val').textContent = data.nlp_sentiment.macro_confidence.score;
        document.getElementById('q-macro-status').textContent = data.nlp_sentiment.macro_confidence.label;

        // 渲染 Alt Fundamentals
        const altTbody = document.getElementById('q-alt-tbody');
        let altHTML = '';
        data.alt_fundamentals.forEach(item => {
            let probColor = item.probability === '高' ? '#e74c3c' : '#f39c12';
            altHTML += `
                <tr>
                    <td data-label="監控標的" class="ticker-cell">${item.ticker}<br><small>${item.sector}</small></td>
                    <td data-label="另類數據訊號"><span class="mentions hot">${item.signal}</span></td>
                    <td data-label="財報異動機率"><strong style="color: ${probColor};">${item.probability}</strong></td>
                    <td data-label="底層邏輯">${item.description}</td>
                </tr>
            `;
        });
        altTbody.innerHTML = altHTML;

    } catch (e) {
        console.error("Failed to fetch alt data", e);
        document.getElementById('alt-last-updated').textContent = "資料載入失敗";
    }
}


// 頁面載入時執行渲染
document.addEventListener('DOMContentLoaded', () => {
    renderGrid('influencers-grid-us', usInfluencersData);
    renderGrid('influencers-grid-tw', twInfluencersData);
    fetchAltData();
    initSearchAndFilter();
    initGexCalculator();
    renderBrierLeaderboard();

    // 根據當前時間自動切換市場標籤 (台灣時間)
    const currentHour = new Date().getHours();
    if (currentHour >= 8 && currentHour < 14) {
        switchTab('tw');
    } else {
        switchTab('us');
    }

    // 不自動彈窗遮擋主頁（改由右下角 🏆 按鈕手動開啟戰情雷達）
});

// 計算排行邏輯 (支援過濾)
function normalizeStock(stock) {
    // 去除價格標註，例如 "MSFT (微軟 ~$410)" → "MSFT (微軟)"
    // 也處理 "NVDA (~$208)" → "NVDA"
    return stock
        .replace(/\s*~\$[\d,\.]+/g, '')  // 移除 ~$xxx
        .replace(/\s*\(~\$[\d,\.]+\)/g, '') // 移除 (~$xxx)
        .replace(/\s+/g, ' ')             // 壓縮多餘空格
        .replace(/\s+\)/g, ')')           // 清理括號前空格
        .trim();
}

function calculateTopStocks(data, filterFn = null) {
    const counts = {};
    const filteredData = filterFn ? data.filter(filterFn) : data;
    filteredData.forEach(inf => {
        inf.stocks.forEach(stock => {
            const key = normalizeStock(stock);
            counts[key] = (counts[key] || 0) + 1;
        });
    });
    return Object.entries(counts)
        .sort((a, b) => b[1] - a[1]);
}


function showFabAction() {
    const isQuant = document.getElementById('btn-quant').classList.contains('active');
    if (isQuant) {
        showQuantSummary();
    } else {
        showTopStocks();
    }
}

function showQuantSummary() {
    document.getElementById('modal-title').innerHTML = `👴 阿村伯的量化解盤`;
    const tbody = document.getElementById('modal-body');
    
    if (!window.altData) {
        tbody.innerHTML = `<p style="color: #ccc; text-align: center; padding: 20px;">資料載入中，阿村伯正在戴老花眼鏡...</p>`;
        document.getElementById('top-modal').style.display = 'block';
        fetchAltData().then(() => {
            if (window.altData) showQuantSummary();
        });
        return;
    }

    const dix = window.altData.derivatives.dix.value;
    const gex = window.altData.derivatives.gex.value;
    
    let signalText = "";
    let color = "";
    let desc = "";

    if (dix >= 45 && gex > 0) {
        signalText = "【阿村伯開示：大力買進 / 抱緊處理】";
        color = "#2ecc71";
        desc = "少年仔！暗池大戶都在偷買啦！加上莊家在壓制波動，現在大盤有鐵板護體，跌不下去的，逢低勇敢加碼就對了！";
    } else if (dix <= 40 && gex < 0) {
        signalText = "【阿村伯開示：塊陶啊 / 現金為王】";
        color = "#e74c3c";
        desc = "夭壽喔！大戶早就腳底抹油溜了，莊家也放手不管，現在盤面跟紙糊的一樣，隨時會崩，趕快減碼保命！";
    } else if (dix <= 40 && gex > 0) {
        signalText = "【阿村伯開示：逢高賣出 / 準備收網】";
        color = "#f39c12";
        desc = "注意啦！雖然大盤看起來還穩穩的，但大戶已經沒在買了。這叫『外強中乾』，有賺的股票記得先落袋為安，不要太貪心。";
    } else if (dix >= 45 && gex < 0) {
        signalText = "【阿村伯開示：大怒神啟動 / 暴跌暴漲】";
        color = "#e67e22";
        desc = "刺激了！大戶在偷偷吸籌碼，但莊家沒在控盤，接下來會像大怒神一樣暴洗盤！心臟不好的先綁好安全帶，等恐慌殺出再撿便宜。";
    } else {
        signalText = "【阿村伯開示：看戲就好 / 照紀律來】";
        color = "#3498db";
        desc = "目前水溫剛好，大戶跟莊家都沒什麼大動作。大盤會跟著個股基本面走，你手上的好股票就續抱，不要隨便被洗出場。";
    }

    const html = `
        <div style="padding: 15px; text-align: center;">
            <h3 style="color: ${color}; font-size: 1.5rem; margin-bottom: 10px;">${signalText}</h3>
            <p style="color: #f8fafc; font-size: 1.1rem; line-height: 1.6;">${desc}</p>
            <div style="margin-top: 20px; text-align: left; background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px;">
                <p><strong>DIX 暗池買盤:</strong> ${dix}%</p>
                <p><strong>GEX 莊家曝險:</strong> $ ${gex} B</p>
            </div>
        </div>
    `;

    tbody.innerHTML = html;
    document.getElementById('top-modal').style.display = 'block';
}

function showTopStocks() {

    const isUS = document.getElementById('btn-us').classList.contains('active');
    const data = isUS ? usInfluencersData : twInfluencersData;
    const marketName = isUS ? "🇺🇸 美股" : "🇹🇼 台股";
    
    const topStocks = calculateTopStocks(data).slice(0, 5);
    
    document.getElementById('modal-title').innerHTML = `🔥 ${marketName} 戰情雷達`;
    const tbody = document.getElementById('modal-body');
    
    let html = '';
    
    // 綜合 Top 5
    topStocks.forEach((item, index) => {
        let medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`;
        html += `
            <div class="top-item" style="flex-direction: row; align-items: center;">
                <span class="rank">${medal}</span>
                <span class="stock">${item[0]}</span>
                <span class="count">${item[1]} 票</span>
            </div>
        `;
    });
    
    tbody.innerHTML = html;
    document.getElementById('top-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('top-modal').style.display = 'none';
}

window.onclick = function(event) {
    const topModal = document.getElementById('top-modal');
    if (event.target == topModal) {
        topModal.style.display = 'none';
    }
}

// Hover Glow Effect for premium cards
document.addEventListener('mousemove', e => {
    for(const card of document.querySelectorAll('.card')) {
        const rect = card.getBoundingClientRect(),
              x = e.clientX - rect.left,
              y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    }
});

// ================= 🔍 搜尋、Tier 篩選、GEX 試算器與 Brier 排行榜 =================

let activeTiers = new Set(["Alpha", "Core", "Inverse", "Noise"]);
let searchQuery = "";

function initSearchAndFilter() {
    const searchInput = document.getElementById("searchInput");
    const tierBtns = document.querySelectorAll(".tier-btn");

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.trim().toLowerCase();
            applyFilters();
        });
    }

    tierBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const selectedTier = btn.dataset.tier;

            if (selectedTier === "ALL") {
                activeTiers = new Set(["Alpha", "Core", "Noise"]);
                tierBtns.forEach(b => b.classList.add("active"));
            } else {
                if (activeTiers.has(selectedTier)) {
                    activeTiers.delete(selectedTier);
                    btn.classList.remove("active");
                } else {
                    activeTiers.add(selectedTier);
                    btn.classList.add("active");
                }
            }
            applyFilters();
        });
    });
}

function applyFilters() {
    const cards = document.querySelectorAll(".card");
    const tableRows = document.querySelectorAll(".consensus-table tbody tr");

    cards.forEach(card => {
        const cardTier = card.dataset.tier || "Core";
        const cardSearchText = (card.dataset.search || card.innerText || "").toLowerCase();

        const matchesTier = activeTiers.has(cardTier);
        const matchesSearch = !searchQuery || cardSearchText.includes(searchQuery);

        if (matchesTier && matchesSearch) {
            card.style.display = "";
            card.classList.remove("hidden", "fade-out");
        } else {
            card.style.display = "none";
            card.classList.add("hidden");
        }
    });

    tableRows.forEach(row => {
        const rowText = row.innerText.toLowerCase();
        const matchesSearch = !searchQuery || rowText.includes(searchQuery);
        if (matchesSearch) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

function initGexCalculator() {
    const priceInput = document.getElementById("nvdaPriceInput");
    if (priceInput) {
        priceInput.addEventListener("input", updateGexDisplay);
        updateGexDisplay();
    }
}

function updateGexDisplay() {
    const priceInput = document.getElementById("nvdaPriceInput");
    if (!priceInput) return;

    const currentPrice = parseFloat(priceInput.value) || 0;
    const zeroGammaPrice = 176.93;
    const sma200Price = 198.75;

    const statusText = document.getElementById("gexStatusText");
    const statusBox = document.getElementById("gexStatusBox");
    const progressBar = document.getElementById("gexProgressBar");

    if (!statusText || !statusBox || !progressBar) return;

    const minPrice = 120;
    const maxPrice = 240;
    let percentage = ((currentPrice - minPrice) / (maxPrice - minPrice)) * 100;
    percentage = Math.max(0, Math.min(100, percentage));

    progressBar.style.width = `${percentage}%`;

    if (currentPrice >= sma200Price) {
        statusText.textContent = `Long Gamma + 站穩 200 SMA (波動抑制安全區)`;
        statusBox.className = "status-indicator-box status-long-gamma";
        progressBar.style.backgroundColor = "#10b981";
    } else if (currentPrice > zeroGammaPrice) {
        statusText.textContent = `Short Gamma (踩踏危險區 - 造市商追跌拋售)`;
        statusBox.className = "status-indicator-box status-short-gamma";
        progressBar.style.backgroundColor = "#f59e0b";
    } else {
        statusText.textContent = `Short Gamma + CTA 清算區 (極限清算引爆線)`;
        statusBox.className = "status-indicator-box status-short-gamma";
        progressBar.style.backgroundColor = "#ef4444";
    }
}

function renderBrierLeaderboard() {
    const container = document.getElementById("brierLeaderboard");
    if (!container) return;

    const allData = [...usInfluencersData, ...twInfluencersData];
    const sortedData = allData
        .map(inf => ({
            name: inf.name,
            tier: inf.tier || (inf.instMatch >= 4 ? 'Alpha' : (inf.instMatch >= 2 ? 'Core' : 'Noise')),
            score: parseFloat(inf.brierScore) || (inf.instMatch >= 4 ? 0.095 : (inf.instMatch >= 2 ? 0.178 : 0.340))
        }))
        .sort((a, b) => a.score - b.score)
        .slice(0, 7);

    container.innerHTML = sortedData.map((kol, index) => `
        <li style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.08); font-size: 0.9rem;">
            <span><strong style="color: #00f0ff;">#${index + 1}</strong> ${kol.name} <span style="font-size:0.75rem; color:#94a3b8;">(${kol.tier})</span></span>
            <span style="color: ${kol.score < 0.15 ? '#10b981' : '#f59e0b'}; font-weight: bold;">
                BS: ${kol.score.toFixed(3)}
            </span>
        </li>
    `).join('');
}

function copyQuoteToClipboard(name) {
    const allData = [...usInfluencersData, ...twInfluencersData];
    const kol = allData.find(item => item.name === name);
    if (!kol) return;

    const tier = kol.tier || (kol.instMatch >= 4 ? 'Alpha' : (kol.instMatch >= 2 ? 'Core' : 'Noise'));

    const formattedText = 
`🎯 【拾人牙慧 股市輿情監控】
👤 KOL 專家：${kol.name} (${tier})
📊 關注標的：${kol.stocks.join(', ')}
💬 最新觀點：${kol.viewpoint}
🎯 建議買點：${kol.entryPoint}

🔗 系統輿情監控面板：https://m0904103.github.io/youtube-stock-tracker/`;

    navigator.clipboard.writeText(formattedText).then(() => {
        alert(`✅ 已成功複製【${kol.name}】的最新觀點至剪貼簿！可直接貼上分享至 LINE / PTT / X。`);
    }).catch(err => {
        console.error("複製失敗：", err);
    });
}
