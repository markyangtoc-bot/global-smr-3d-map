// SMR 全球發展數據集 (基於 IAEA ARIS 及 WNA 公開報告整理)
const smrData = [
    // --- 輕水反應爐 (LWR / PWR / BWR) ---
    {
        lat: 39.8283, lng: -98.5795, country: "美國 (USA)", project: "NuScale VOYGR", status: "planning", statusText: "設計認證階段", techType: "LWR", tech: "輕水反應爐 (LWR)", desc: "首個獲美國核管會(NRC)設計認證的SMR。", value: 80, color: "#00ffcc"
    },
    {
        lat: 43.8345, lng: -78.7118, country: "加拿大 (Canada) / 安大略", project: "BWRX-300", status: "planning", statusText: "執照申請階段", techType: "LWR", tech: "沸水反應爐 (BWR)", desc: "安大略省的達靈頓核電廠欲部署北美首個商用SMR。", value: 85, color: "#00ffcc"
    },
    {
        lat: -34.025, lng: -59.076, country: "阿根廷 (Argentina)", project: "CAREM-25", status: "building", statusText: "實體建設中", techType: "LWR", tech: "一體化壓水反應爐 (iPWR)", desc: "由阿根廷國家原子能委員會自主研發的原型堆。", value: 92, color: "#ff0080"
    },
    {
        lat: 53.4808, lng: -2.2426, country: "英國 (UK)", project: "Rolls-Royce SMR", status: "planning", statusText: "通用設計審查階段", techType: "LWR", tech: "壓水反應爐 (PWR)", desc: "預期單座提供 470MW 潔淨電力，獲政府與私人大量投資。", value: 70, color: "#00ffcc"
    },
    {
        lat: 46.2276, lng: 2.2137, country: "法國 (France)", project: "Nuward", status: "planning", statusText: "基礎設計階段", techType: "LWR", tech: "整合式壓水反應爐 (PWR)", desc: "由 EDF 主導，專注取代燃煤電廠或為海水淡化供能。", value: 65, color: "#00ffcc"
    },
    {
        lat: 19.297, lng: 108.973, country: "中國 (China) / 海南", project: "玲龍一號 (ACP100)", status: "building", statusText: "實體建設中", techType: "LWR", tech: "多用途模組化壓水反應爐", desc: "全球首個通過IAEA安全審查的陸上商用SMR。", value: 98, color: "#ff0080"
    },
    {
        lat: 35.9078, lng: 127.7669, country: "韓國 (South Korea)", project: "SMART / i-SMR", status: "planning", statusText: "設計認證與研發", techType: "LWR", tech: "整體式壓水反應爐", desc: "韓國開發超過20年的SMR型號，目前積極推銷至中東。", value: 75, color: "#00ffcc"
    },
    {
        lat: 69.3, lng: 170.3, country: "俄羅斯 (Russia) / 佩韋克", project: "羅曼諾索夫號 (KLT-40S)", status: "building", statusText: "已商轉 (海上浮動)", techType: "LWR", tech: "壓水反應爐 (PWR)", desc: "全球首座浮動式核電廠，部署於北極圈為偏遠地區供電。", value: 95, color: "#ff0080"
    },
    {
        lat: 67.882, lng: 134.821, country: "俄羅斯 (Russia) / 雅庫特", project: "RITM-200N", status: "building", statusText: "實體建設中", techType: "LWR", tech: "壓水反應爐 (PWR)", desc: "原設計用於破冰船，現建置於陸上為遠東偏遠地區供電。", value: 85, color: "#ff0080"
    },

    // --- 高溫氣冷堆 (HTGR) ---
    {
        lat: 36.897, lng: 122.427, country: "中國 (China) / 山東", project: "石島灣 HTR-PM", status: "building", statusText: "已併網商轉", techType: "HTGR", tech: "高溫氣冷堆 (HTGR)", desc: "全球首座具備第四代核安特徵的商業化高溫氣冷反應爐。", value: 100, color: "#ff0080"
    },
    {
        lat: 36.204, lng: 138.252, country: "日本 (Japan)", project: "HTTR", status: "planning", statusText: "研究重啟 / 技術盤點", techType: "HTGR", tech: "高溫氣冷實驗堆", desc: "日本在福島核災後重新關注小型化與高溫技術以產綠氫。", value: 55, color: "#00ffcc"
    },
    {
        lat: 28.538, lng: -96.82, country: "美國 (USA) / 德州", project: "X-energy Xe-100", status: "planning", statusText: "預備選址階段", techType: "HTGR", tech: "高溫氣冷堆 (HTGR)", desc: "獲美國能源部資助，與陶氏化學合作建置工業用高溫供熱反應爐。", value: 65, color: "#00ffcc"
    },

    // --- 液態金屬 / 快中子堆 (LFR / LMFR) ---
    {
        lat: 56.598, lng: 84.887, country: "俄羅斯 (Russia) / 謝維爾斯克", project: "BREST-OD-300", status: "building", statusText: "實體建設中", techType: "LFR", tech: "鉛冷快中子反應爐 (LFR)", desc: "具備封閉燃料循環能力的第四代快堆原型。", value: 88, color: "#ff0080"
    },
    {
        lat: 41.878, lng: -87.629, country: "美國 (USA) / 懷俄明", project: "Natrium (TerraPower)", status: "planning", statusText: "預備選址階段", techType: "LFR", tech: "鈉冷快中子反應爐 (SFR)", desc: "由比爾蓋茲創立之 TerraPower 主導，結合熔鹽儲能系統。", value: 75, color: "#00ffcc"
    },

    // --- 熔鹽反應爐 (MSR) ---
    {
        lat: 45.421, lng: -75.697, country: "加拿大 (Canada) / 新布藍茲維", project: "Moltex SSR-W", status: "planning", statusText: "廠商設計審查", techType: "MSR", tech: "穩定鹽反應爐 (SSR)", desc: "能消耗現有核廢料轉換為綠色能源的創新設計。", value: 60, color: "#00ffcc"
    },
    {
        lat: 38.04, lng: -103.58, country: "中國 (China) / 甘肅", project: "TMSR-LF1", status: "planning", statusText: "運轉執照審查", techType: "MSR", tech: "液態釩鹽實驗堆", desc: "中國正在沙漠地區進行實驗的釷基熔鹽反應爐。", value: 70, color: "#00ffcc"
    },

    // --- 微型反應爐 (Microreactor) ---
    {
        lat: 43.897, lng: -112.812, country: "美國 (USA) / 愛達荷", project: "MARVEL Microreactor", status: "building", statusText: "建設佈署中", techType: "Micro", tech: "微型熱導管反應爐", desc: "愛達荷國家實驗室(INL)推動的超微型核反應爐。", value: 60, color: "#ff0080"
    },
    {
        lat: 64.837, lng: -147.716, country: "美國 (USA) / 阿拉斯加", project: "eVinci (Westinghouse)", status: "planning", statusText: "設計與選址", techType: "Micro", tech: "固態電池微型反應爐", desc: "預計在阿拉斯加偏遠社區測試供電。", value: 55, color: "#00ffcc"
    }
];

// 初始化 3D 地球
const elem = document.getElementById('globeViz');
const world = Globe()(elem)
    .globeImageUrl('//unpkg.com/three-globe/example/img/earth-blue-marble.jpg') // 換成較亮的地球紋理
    .bumpImageUrl('//unpkg.com/three-globe/example/img/earth-topology.png') // 地形凹凸紋理
    .backgroundImageUrl('//unpkg.com/three-globe/example/img/night-sky.png') // 星空背景
    .showAtmosphere(true) // 大氣層效果
    .atmosphereColor('#3a228a') // 調整大氣層邊緣顏色
    .atmosphereAltitude(0.15)
    // 設定地理特徵的柱狀圖 (Hex Bin) 或光柱點
    .hexBinPointsData(smrData)
    .hexBinPointWeight('value')
    .hexAltitude(d => d.sumWeight / 200)
    .hexTopColor(d => d.points[0].color)
    .hexSideColor(() => 'rgba(0, 0, 0, 0.6)')
    .hexBinResolution(3)
    .hexLabel(d => `
        <div class="smr-tooltip">
            <h3 style="color:${d.points[0].color}">${d.points[0].country}</h3>
            <span class="status status-${d.points[0].status}">${d.points[0].statusText}</span>
            <p class="desc">${d.points[0].project}</p>
            <p class="desc">${d.points[0].desc}</p>
            <div class="tech">技術類型：${d.points[0].tech}</div>
        </div>
    `)
    // 增加光柱/圓點效果
    .pointOfView({ lat: 35, lng: 10, altitude: 2 }) // 初始視角
    .pointsData(smrData)
    .pointColor('color')
    .pointAltitude(0.08)
    .pointRadius(0.5)
    .pointsMerge(true)
    // 設定網頁懸停的 Tooltip 原生 HTML
    .pointLabel(d => `
        <div class="smr-tooltip">
            <h3 style="color:${d.color}">${d.country}</h3>
            <span class="status status-${d.status}">${d.statusText}</span>
            <p class="desc">${d.project}</p>
            <p class="desc">${d.desc}</p>
            <div class="tech">技術類型：${d.tech}</div>
        </div>
    `);

// 自動旋轉動畫
world.controls().autoRotate = true;
world.controls().autoRotateSpeed = 0.5;

// 動態：當滑鼠懸停於 柱狀圖 (HexBin) 或 光點 (Point) 時，停止自轉
world.onPointHover(point => {
    world.controls().autoRotate = !point;
});

world.onHexHover(hex => {
    world.controls().autoRotate = !hex;
});

// 響應式處理：視窗大小改變時重繪畫布大小
window.addEventListener('resize', () => {
    world.width(window.innerWidth);
    world.height(window.innerHeight);
});

// === 實作按鈕點擊過濾邏輯 ===
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 移除所有 active 狀態，並把點擊的設為 active
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // 取得該按鈕的技術標籤
        const targetTech = btn.getAttribute('data-tech');

        // 過濾資料陣列的邏輯
        let filteredData;
        if (targetTech === 'all') {
            filteredData = smrData;
        } else {
            filteredData = smrData.filter(item => item.techType === targetTech);
        }

        // 讓模型重繪對應的六角柱與光點
        world.hexBinPointsData(filteredData);
        world.pointsData(filteredData);
    });
});
