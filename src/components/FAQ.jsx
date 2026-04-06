const ITEMS = [
    {
        q: 'SalesPilot 與傳統試算表有什麼不同？',
        a: '管線階段、負責人與活動紀錄集中在一處，減少版本分散與遺漏跟進；並可依團隊權限共享同一套資料真相。',
    },
    {
        q: '可以從其他 CRM 匯入資料嗎？',
        a: '支援以 CSV 匯入聯絡人與交易摘要；企業方案可另洽 API 與專案匯入，縮短上線時間。',
    },
    {
        q: '資料存在哪裡？是否符合資安需求？',
        a: '預設為雲端託管並傳輸加密；可依方案選擇資料落地區域與稽核日誌。詳細合規條款以合約與 DPA 為準。',
    },
    {
        q: '免費試用期間有限制嗎？',
        a: '試用期內可使用核心管線與報表功能；部分進階整合與單一登入僅在付費方案開放。',
    },
    {
        q: '如何計費？可以按月訂閱嗎？',
        a: '提供按月與按年方案；年繳通常含折扣。實際價格以定價頁與報價單為準。',
    },
];

function FAQ() {
    return (
        <section id="faq" className="faq" aria-labelledby="faq-heading">
            <div className="container">
                <header className="section-header">
                    <span className="section-header__badge">FAQ</span>
                    <h2 id="faq-heading" className="section-header__title">
                        常見問題
                    </h2>
                    <p className="section-header__desc">
                        整理導入前最常問的幾題；若需要導入評估或客製報表，歡迎預約 Demo 與顧問討論。
                    </p>
                </header>

                <div className="faq__list">
                    {ITEMS.map((item) => (
                        <details key={item.q} className="faq__item">
                            <summary className="faq__question">{item.q}</summary>
                            <p className="faq__answer">{item.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FAQ;
