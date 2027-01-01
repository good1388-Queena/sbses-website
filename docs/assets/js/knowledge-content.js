/*
 * SBSES — Knowledge Centre content: topics, official links and articles (English + Chinese).
 *
 * HOW TO ADD AN ARTICLE
 *   Copy the example in `articles`, give it a new `slug` (lowercase letters, numbers, dashes),
 *   and fill in both languages. Newest first.
 *
 * RULES FOR EVERY ARTICLE
 *   - status "draft" keeps it hidden from visitors (viewable only with ?preview=1 in the
 *     address). Change to "published" only after the Owner has approved the text.
 *   - Anything about tax, SST, e-Invoice, EPF, SOCSO, EIS, PCB or HRDF must be checked against
 *     the official announcement on the day of writing, and that page must be listed in
 *     `sources`. Never write rates, thresholds or deadlines from memory.
 *   - `reviewed` is the date the facts were last checked against the sources.
 *   - General information only: no advice on what a particular business should do, and SBSES
 *     is never described as a tax agent, audit firm, or licensed / certified / chartered.
 *
 * BODY FORMAT
 *   A list. Plain text = a paragraph. { h: "…" } = a sub-heading. { list: ["…", "…"] } = bullets.
 */
window.SBSES_KNOWLEDGE = {
  topics: [
    {
      id: "income-tax",
      label: { en: "LHDN / Income Tax", zh: "LHDN / 所得税" },
      sources: [
        { label: { en: "Inland Revenue Board of Malaysia (LHDN / HASiL)", zh: "马来西亚内陆税收局（LHDN / HASiL）" }, url: "https://www.hasil.gov.my/" },
        { label: { en: "MyTax portal", zh: "MyTax 报税平台" }, url: "https://mytax.hasil.gov.my/" }
      ]
    },
    {
      id: "sst",
      label: { en: "SST", zh: "SST 销售与服务税" },
      sources: [
        { label: { en: "MySST (Royal Malaysian Customs Department)", zh: "MySST（马来西亚皇家关税局）" }, url: "https://mysst.customs.gov.my/" },
        { label: { en: "Royal Malaysian Customs Department", zh: "马来西亚皇家关税局" }, url: "https://www.customs.gov.my/" }
      ]
    },
    {
      id: "e-invoice",
      label: { en: "e-Invoice", zh: "e-Invoice 电子发票" },
      sources: [
        { label: { en: "LHDN e-Invoice information", zh: "LHDN 电子发票专页" }, url: "https://www.hasil.gov.my/e-invois/" },
        { label: { en: "MyInvois portal", zh: "MyInvois 平台" }, url: "https://myinvois.hasil.gov.my/" }
      ]
    },
    {
      id: "payroll-statutory",
      label: { en: "EPF / SOCSO / EIS / PCB / HRDF", zh: "EPF / SOCSO / EIS / PCB / HRDF" },
      sources: [
        { label: { en: "Employees Provident Fund (KWSP / EPF)", zh: "雇员公积金局（KWSP / EPF）" }, url: "https://www.kwsp.gov.my/" },
        { label: { en: "Social Security Organisation (PERKESO / SOCSO, EIS)", zh: "社会保险机构（PERKESO / SOCSO、EIS）" }, url: "https://www.perkeso.gov.my/" },
        { label: { en: "LHDN (PCB / monthly tax deduction)", zh: "LHDN（PCB 预扣税）" }, url: "https://www.hasil.gov.my/" },
        { label: { en: "HRD Corp (HRDF levy)", zh: "人力资源发展机构（HRD Corp）" }, url: "https://hrdcorp.gov.my/" }
      ]
    },
    {
      id: "guides",
      label: { en: "Accounting & Payroll Guides", zh: "会计与薪资指南" },
      sources: [
        { label: { en: "Companies Commission of Malaysia (SSM)", zh: "马来西亚公司委员会（SSM）" }, url: "https://www.ssm.com.my/" }
      ]
    }
  ],

  articles: [
    /*
     * DRAFT written 2026-12-31 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-31-revised/2026-12-31_lhdn-gphdn-4-2026-cp204-estimate.jpg, made with Grok). Every point was read
     * on 2026-12-31 in HASiL GPHDN 4/2026 (PDF, Malay, paras 3.1-3.9, 5.1-5.3, 6.1-6.4) and on the HASiL
     * announcement page. The Finance Act 2025 itself was not opened: sections 14 and 15 are quoted from the guideline.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "cp204-instalment-changes-ya2027-ya2028",
      topic: "income-tax",
      status: "published",
      published: "2026-12-31",
      reviewed: "2026-12-31",
      image: {
        src: "assets/img/knowledge/cp204-instalment-changes-gphdn-4-2026.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: HASiL Operational Guideline 4/2026. For operating entities with a 12-month basis period, CP204 is paid in 12 instalments up to YA 2026, 11 instalments for YA 2027, and 12 instalments starting in month 1 from YA 2028.",
          zh: "图解：HASiL 操作指南第 4/2026 号：基期 12 个月的营运中实体，CP204 截至 2026 课税年分 12 期，2027 课税年分 11 期，2028 课税年起分 12 期并从基期第 1 个月开始缴付。"
        }
      },
      title: {
        en: "CP204 instalments: what changes for YA 2027 and YA 2028 (HASiL Operational Guideline 4/2026)",
        zh: "CP204 分期付款：2027 和 2028 课税年有什么改变（HASiL 操作指南第 4/2026 号）"
      },
      summary: {
        en: "For companies, LLPs, trust bodies and co-operatives already in operation with a 12-month basis period: 11 instalments for YA 2027, and from YA 2028 payment starts in the first month of the basis period.",
        zh: "营运中的公司、LLP、信托团体及合作社，基期 12 个月的：2027 课税年分 11 期缴付；2028 课税年起，从基期第 1 个月开始缴付。"
      },
      body: {
        en: [
          "HASiL announced Operational Guideline No. 4/2026 (GPHDN 4/2026) on 30 December 2026. The guideline is dated 28 December 2026 and explains estimates of tax payable under section 107C of the Income Tax Act 1967. It says the instalment changes come from sections 14 and 15 of the Finance Act 2025.",
          { h: "Instalments for entities in operation (12-month basis period)" },
          { list: [
            "Up to YA 2026: 12 instalments, from month 2 of the basis period to month 1 of the next basis period.",
            "YA 2027 only: 11 instalments, from month 2 to the last month of the basis period. The number of instalments is the number of months in the basis period minus one (para 3.6.6).",
            "From YA 2028: 12 instalments, from month 1 to the last month of the basis period (para 3.6.5)."
          ] },
          "Each instalment is due by the 15th of the month (section 107C(12), para 3.6.4).",
          { h: "HASiL's example: 31 December year-end, estimate of RM132,000 each year" },
          { list: [
            "YA 2026: RM11,000 a month, 15 February 2026 to 15 January 2027.",
            "YA 2027: RM12,000 a month, 15 February 2027 to 15 December 2027.",
            "YA 2028: RM11,000 a month, 15 January 2028 to 15 December 2028."
          ] },
          "In this example, the payment on 15 January 2027 is the last instalment for YA 2026. Other year-ends have different dates: for a 30 June year-end, the YA 2027 instalments run from 15 August 2026 to 15 June 2027. Paragraph 3.6.8 of the guideline has a table by closing month.",
          { h: "New entities" },
          "Entities that have just commenced operations pay from month 6 of the basis period (section 107C(6), para 3.6.3). The YA 2028 change does not apply to newly commenced entities whose basis period ends in YA 2028 (para 3.6.9).",
          { h: "Submitting and revising" },
          { list: [
            "e-CP204: entities in operation, no later than 30 days before the basis period begins; new entities with a first basis period of at least six months, within three months of commencing operations.",
            "The estimate must be at least 85% of the previous year's estimate, or of the revised estimate if there was one (section 107C(3)).",
            "e-CP204A: revisions may be made in month 6, 9 and/or 11 of the basis period. They must be reasonable and based on current financial information (paras 3.7.2 and 3.7.4). HASiL may review a revision and ask for supporting documents.",
            "Certain newly commenced resident companies with paid-up ordinary share capital of RM2.5 million or less are exempt from submitting an estimate for a limited period, subject to conditions (para 3.9)."
          ] },
          { h: "Late payment, under-estimation or no estimate" },
          { list: [
            "Late instalment: 10% increase on the unpaid instalment, without notice (section 107C(9)).",
            "Actual tax exceeds the estimate and withholding tax paid by more than 30% of the actual tax: 10% on the part above 30% (section 107C(10)).",
            "No estimate submitted, no CP205 issued, no prosecution under section 120(1)(f), and tax is payable: 10% of the tax payable (section 107C(10A)).",
            "HASiL may remit all or part of an increase if there are reasonable grounds (section 107C(11))."
          ] },
          "This is a summary for general information. Please read the guideline for the conditions and examples that apply to each situation."
        ],
        zh: [
          "HASiL 于 2026 年 12 月 30 日公告《操作指南第 4/2026 号》（GPHDN 4/2026）。指南日期是 2026 年 12 月 28 日，说明《1967 年所得税法令》第 107C 条的应缴税额预估。指南写明，分期付款的改变来自《2025 年财政法令》第 14 条和第 15 条。",
          { h: "营运中实体的分期（基期 12 个月）" },
          { list: [
            "截至 2026 课税年：12 期，从基期第 2 个月到下一个基期的第 1 个月。",
            "只限 2027 课税年：11 期，从基期第 2 个月到基期最后一个月。期数是基期月数减 1（第 3.6.6 段）。",
            "2028 课税年起：12 期，从基期第 1 个月到基期最后一个月（第 3.6.5 段）。"
          ] },
          "每期最迟在当月 15 日缴付（第 107C(12) 条，第 3.6.4 段）。",
          { h: "HASiL 的例子：12 月 31 日结账，每年预估 RM132,000" },
          { list: [
            "2026 课税年：每月 RM11,000，2026 年 2 月 15 日至 2027 年 1 月 15 日。",
            "2027 课税年：每月 RM12,000，2027 年 2 月 15 日至 2027 年 12 月 15 日。",
            "2028 课税年：每月 RM11,000，2028 年 1 月 15 日至 2028 年 12 月 15 日。"
          ] },
          "在这个例子里，2027 年 1 月 15 日缴付的是 2026 课税年的最后一期。其他结账月份的日期不同：例如 6 月 30 日结账的，2027 课税年分期是 2026 年 8 月 15 日至 2027 年 6 月 15 日。指南第 3.6.8 段有按结账月份列出的时间表。",
          { h: "新开业的实体" },
          "刚开始营运的实体，从基期第 6 个月起缴付（第 107C(6) 条，第 3.6.3 段）。2028 课税年的改变，不适用于基期在 2028 课税年结束的新开业实体（第 3.6.9 段）。",
          { h: "提交和修改预估" },
          { list: [
            "e-CP204：营运中的实体，最迟在基期开始前 30 天提交；首个基期不少于六个月的新开业实体，在开始营运后三个月内提交。",
            "预估不可少于上一课税年预估的 85%；上一年有修改的，以修改后的金额计算（第 107C(3) 条）。",
            "e-CP204A：可在基期第 6、第 9 及/或第 11 个月修改。修改须合理，并依据当前财务资料（第 3.7.2、3.7.4 段）。HASiL 可以审查，并要求提供证明文件。",
            "部分新开业的居民公司，普通股实缴资本不超过 RM250 万，在符合条件下可在一段期间内豁免提交预估（第 3.9 段）。"
          ] },
          { h: "迟缴、低估或没有提交" },
          { list: [
            "迟缴分期：未缴的该期金额加征 10%，不另发通知（第 107C(9) 条）。",
            "实际税额减去预估和已缴预扣税后，差额超过实际税额的 30%：超出 30% 的部分加征 10%（第 107C(10) 条）。",
            "没有提交预估、HASiL 没有发出 CP205、没有依第 120(1)(f) 条起诉，而且有应缴税：加征应缴税额的 10%（第 107C(10A) 条）。",
            "有合理理由时，HASiL 可豁免全部或部分加征的金额（第 107C(11) 条）。"
          ] },
          "本文只是一般资讯的摘要。各种情况适用的条件和例子，请以指南原文为准。"
        ]
      },
      sources: [
        { label: { en: "HASiL: Operational Guideline No. 4/2026, estimate of tax payable under section 107C (PDF, Malay)", zh: "HASiL：操作指南第 4/2026 号，第 107C 条应缴税额预估（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/GARIS-PANDUAN-OPERASI-BIL.-4-TAHUN-2026-PENGEMUKAAN-ANGGARAN-CUKAI-KENA-DIBAYAR.pdf" },
        { label: { en: "HASiL: announcement, 30 December 2026", zh: "HASiL：2026 年 12 月 30 日公告" }, url: "https://www.hasil.gov.my/butiran-media/?item=cGVuZ3VtdW1hbnwxMjk=" }
      ]
    },
    /*
     * DRAFT written 2026-12-31 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-30_sst-sales-tax-refund-policy-4-5-2026.jpg, made with Grok). Every point was read on 2026-12-31 in
     * RMCD Sales Tax Policy No. 4/2026 and No. 5/2026 (Malay PDFs, 4 pages each) and on the MySST Sales Tax Policy page.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "sales-tax-policy-4-5-2026-refund-traders",
      topic: "sst",
      status: "published",
      published: "2026-12-31",
      reviewed: "2026-12-31",
      image: {
        src: "assets/img/knowledge/sales-tax-policy-4-5-2026-refund.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: Sales Tax Policy No. 4/2026 and No. 5/2026. From 1 January 2027 local traders or distributors who paid sales tax may claim a refund on specified goods sold to qualifying manufacturers, within 12 months of the invoice date.",
          zh: "图解：销售税政策第 4/2026 号和第 5/2026 号：2027 年 1 月 1 日起，已缴销售税的本地贸易商或经销商，把指定货物卖给合格制造商后，可在发票日期起 12 个月内申请退税。"
        }
      },
      title: {
        en: "Sales tax refund for traders selling to qualifying manufacturers, from 1 January 2027 (Sales Tax Policy No. 4/2026 and No. 5/2026)",
        zh: "卖货给合格制造商的贸易商：2027 年 1 月 1 日起可申请退还已缴销售税（销售税政策第 4/2026 号、第 5/2026 号）"
      },
      summary: {
        en: "Two Customs policies let local traders or distributors claim back sales tax they paid on certain goods sold to qualifying manufacturers, subject to conditions and a 12-month claim period.",
        zh: "关税局两份新政策：本地贸易商或经销商把某些货物卖给合格制造商，可申请退还自己已缴的销售税，须符合条件，并在 12 个月内申请。"
      },
      body: {
        en: [
          "The Royal Malaysian Customs Department published Sales Tax Policy No. 4/2026 and No. 5/2026 on MySST on 30 December 2026. Under section 35(3)(c) of the Sales Tax Act 2018, the Minister of Finance approved refunds of sales tax to local traders or distributors. Both take effect on 1 January 2027.",
          { h: "Policy No. 4/2026: machinery, spare parts and equipment" },
          { list: [
            "Covers machinery, spare parts and equipment sold to qualifying manufacturers under Item 55, Schedule A, Sales Tax (Persons Exempted from Payment of Tax) Order 2018. The list is in the guide on MySST.",
            "The manufacturer must operate in the principal customs area and hold a Manufacturing Licence or a licence exemption confirmation letter, a MIDA confirmation letter (SPM 1), and a valid local authority licence.",
            "The trader must have paid the sales tax, and must sell the goods within 12 months of import, purchase or transport.",
            "The goods must be new and unused, with no further process other than labelling, packing or repacking."
          ] },
          { h: "Policy No. 5/2026: inputs for pharmaceuticals, animal feed, fertiliser and pesticide" },
          { list: [
            "Item 2, Schedule B: all goods used to manufacture pharmaceutical products under Chapter 30 of the Customs Duties Order.",
            "Items 5, 6 and 7, Schedule B: raw materials approved by the Minister of Finance for animal feed, fertiliser and pesticide.",
            "The goods must be imported, bought from a registered manufacturer, or transported from a licensed warehouse, a licensed manufacturing warehouse or a free zone. The trader must not use or further process them.",
            "The manufacturer must have a Schedule B non-registrant ID on MySST, use the goods directly, and hold a Manufacturing Licence or a licence exemption confirmation letter."
          ] },
          "Under both policies the supply chain is limited to one tier: the trader or distributor sells to the manufacturer, with no third party in between.",
          { h: "How to claim" },
          { list: [
            "Apply within 12 months of the date the goods are sold (invoice date), to the Revenue Accounting Branch, Technical Services Division, of the state Customs office.",
            "Submit Form JKDM No. 2; proof that sales tax was paid, such as Customs Form No. 1 or No. 9, the purchase invoice and proof of payment; the sales invoice and delivery note; and the manufacturer's licence or exemption letter.",
            "Policy No. 4/2026 also requires the SPM 1 letter and the local authority licence."
          ] },
          "Both documents state that they may be amended if government policy changes. We read the Malay versions; the English here is our own summary. Please read the policies themselves before making a claim."
        ],
        zh: [
          "马来西亚皇家关税局于 2026 年 12 月 30 日在 MySST 发布《销售税政策第 4/2026 号》和《第 5/2026 号》。财政部长依《2018 年销售税法令》第 35(3)(c) 条，批准向本地贸易商或经销商退还销售税。两份政策都从 2027 年 1 月 1 日起生效。",
          { h: "第 4/2026 号：机器、零件和设备" },
          { list: [
            "适用于卖给合格制造商的机器、零件和设备，即《2018 年销售税（豁免缴税人士）令》附表 A 第 55 项。清单列在 MySST 的指南里。",
            "制造商须在主要关税区运作，并持有制造业执照或执照豁免确认信、MIDA 确认信（SPM 1），以及地方政府发出的有效执照。",
            "贸易商须已缴销售税，并在进口、购买或运输日期起 12 个月内售出货物。",
            "货物须全新、未使用过；除了贴标、包装或重新包装，不可再做其他加工。"
          ] },
          { h: "第 5/2026 号：药品、饲料、肥料、农药的投入品" },
          { list: [
            "附表 B 第 2 项：用于制造药品（关税令第 30 章）的所有货物。",
            "附表 B 第 5、6、7 项：经财政部长批准、用于制造饲料、肥料和农药的原料。",
            "货物须为进口、向注册制造商购买，或从持牌仓库、持牌制造仓库或自由区运出。贸易商不可使用或再加工。",
            "制造商须在 MySST 有附表 B 的 non-registrant ID、直接使用这些货物，并持有制造业执照或执照豁免确认信。"
          ] },
          "两份政策都规定供应链只限一层：贸易商或经销商直接卖给制造商，中间没有第三方。",
          { h: "怎样申请" },
          { list: [
            "在货物售出日期（发票日期）起 12 个月内，向州关税局技术服务组税收会计科提出申请。",
            "提交 JKDM No. 2 表格；已缴销售税的证明，例如关税表格 No. 1 或 No. 9、购买发票和付款证明；销售发票和送货单；制造商的执照或豁免确认信。",
            "第 4/2026 号另外要求 SPM 1 确认信和地方政府执照。"
          ] },
          "两份文件都注明：政府政策如有改变，可再作修订。我们读的是马来文版，本文是我们自己的摘要。申请前请先阅读政策原文。"
        ]
      },
      sources: [
        { label: { en: "Royal Malaysian Customs Department: Sales Tax Policy No. 4/2026, 30 December 2026 (PDF, Malay)", zh: "马来西亚皇家关税局：销售税政策第 4/2026 号，2026 年 12 月 30 日（PDF，马来文）" }, url: "https://pub-359af8e1f79c472292a7e44ec60f3027.r2.dev/Sales%20Tax%20Policy/MS/DASAR%20BIL%204-2026--29.12.2026.pdf" },
        { label: { en: "Royal Malaysian Customs Department: Sales Tax Policy No. 5/2026, 30 December 2026 (PDF, Malay)", zh: "马来西亚皇家关税局：销售税政策第 5/2026 号，2026 年 12 月 30 日（PDF，马来文）" }, url: "https://pub-359af8e1f79c472292a7e44ec60f3027.r2.dev/Sales%20Tax%20Policy/MS/DASAR%20BIL%205-2026--REFUND%20B5%2CB6%2CB7-Edited%2029.12.2026...V2.pdf" },
        { label: { en: "MySST: Sales Tax Policy page", zh: "MySST：销售税政策页" }, url: "https://mysst.customs.gov.my/sales-tax-policy/" }
      ]
    },
    /*
     * DRAFT written 2026-12-31 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-30_lhdn-44-6-iot-guideline-2-dec-2026.jpg, made with Grok). Read on 2026-12-31: the HASiL guidelines
     * dated 2 December 2026 (paras 1.2, 4.6-4.10, 5.10-5.12, 8, 11, 12) and the version of 23 October 2025
     * (paras 4.1, 4.8, 5.10-5.12, 8, 11), compared paragraph by paragraph, and the HASiL announcement page.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "section-44-6-donation-bodies-guidelines-2026",
      topic: "income-tax",
      status: "published",
      published: "2026-12-31",
      reviewed: "2026-12-31",
      image: {
        src: "assets/img/knowledge/section-44-6-iot-guideline-dec-2026.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: HASiL guidelines dated 2 December 2026 for bodies approved under section 44(6). Approval of up to 10 years, a new receipt note from 1 January 2027, online submission, and new sections on sports activities and the Social Exchange platform.",
          zh: "图解：HASiL 2026 年 12 月 2 日第 44(6) 条批准机构指南：批准期最长 10 年、2027 年 1 月 1 日起收据用新注明、一律在线提交，以及体育活动和 Social Exchange 平台的新段落。"
        }
      },
      title: {
        en: "Donation bodies approved under section 44(6): main changes in HASiL's guidelines dated 2 December 2026",
        zh: "第 44(6) 条批准的捐款机构：HASiL 2026 年 12 月 2 日新版指南的主要改变"
      },
      summary: {
        en: "Approvals may now run up to 10 years, official receipts need a new note from 1 January 2027, and submissions go online. The 10% limit for donors is unchanged.",
        zh: "批准期最长可达 10 年；2027 年 1 月 1 日起正式收据要用新的注明；申请和文件一律在线提交。捐款人 10% 的扣除上限没有改变。"
      },
      body: {
        en: [
          "On 29 December 2026 HASiL announced new guidelines on approval under section 44(6) of the Income Tax Act 1967 for institutions, organisations and funds. The guidelines are dated 2 December 2026 and replace the version of 23 October 2025. They do not cover houses of worship, schools or hospital welfare funds, which have separate guidelines.",
          { h: "1. Approval of up to 10 years (para 8.1)" },
          "New approvals and extensions granted on or after 27 November 2025 may run up to 10 years. The old version said up to five years. Approvals of up to five years given before that date continue until they expire; the next extension may be considered for up to 10 years, subject to conditions.",
          { h: "2. New note on receipts from 1 January 2027 (para 4.8(h))" },
          "The note goes at the bottom left of the receipt, or in a space where it can be clearly seen: \"Potongan Di Bawah Subseksyen 44(6) Akta Cukai Pendapatan 1967: No. Kelulusan: XXXX, Tempoh kuat kuasa: hh/bb/tttt hingga hh/bb/tttt\". The old version used \"No. Rujukan: LHDN.AG.600-12/1/4-6.XXXX\". For an e-Invoice, the same details go in the product or service description field (para 4.9).",
          { h: "3. Online submission and yearly self-review" },
          { list: [
            "From 15 June 2026, applications, information and documents under the guidelines must be sent through online services: e-Derma on MyTax, or the HASiL portal, depending on the type (para 4.6).",
            "Every approved body completes a self-compliance review form (Lampiran BPK) each year from YA 2026 and submits it with its yearly documents (para 8.3)."
          ] },
          { h: "4. New sections" },
          { list: [
            "Institutions and organisations, but not funds, may use part of their income for sports activities. It is limited to surplus income after spending on their objectives and running costs, and the activity must meet the criteria in the guidelines (para 5.12).",
            "Institutions and organisations may list social impact projects on the Securities Commission's Social Exchange platform, subject to conditions (para 4.10). The platform operator's 8% fee counts towards the 20% limit on operating and administrative spending.",
            "For funds, the guidelines now state that operating and administrative spending may not exceed 20% of the previous year's income (para 5.10.2)."
          ] },
          { h: "For donors: no change (para 11)" },
          "Cash donations to an approved body, supported by an official receipt, are deductible up to 10% of the aggregate income of the individual or company. Donations in kind do not qualify for a tax deduction receipt.",
          "This is a summary of the main points, not a full list of changes. Please read the guidelines themselves."
        ],
        zh: [
          "HASiL 于 2026 年 12 月 29 日公告《1967 年所得税法令》第 44(6) 条批准机构、组织和基金的新版指南。指南日期是 2026 年 12 月 2 日，取代 2025 年 10 月 23 日的版本。宗教场所、学校和医院福利基金另有指南，不在这份指南范围内。",
          { h: "1. 批准期最长 10 年（第 8.1 段）" },
          "2025 年 11 月 27 日或之后批准的新申请和延期，最长可达 10 年。旧版写的是最长五年。在那之前已获最长五年批准的，维持到期满；之后的延期申请，在符合条件下最长可考虑 10 年。",
          { h: "2. 2027 年 1 月 1 日起收据用新注明（第 4.8(h) 段）" },
          "在收据左下角，或可以清楚看见的位置注明：「Potongan Di Bawah Subseksyen 44(6) Akta Cukai Pendapatan 1967: No. Kelulusan: XXXX，Tempoh kuat kuasa: hh/bb/tttt hingga hh/bb/tttt」。旧版写的是「No. Rujukan: LHDN.AG.600-12/1/4-6.XXXX」。开电子发票时，同样的资料填在「产品或服务说明」栏（第 4.9 段）。",
          { h: "3. 在线提交和每年自我检查" },
          { list: [
            "2026 年 6 月 15 日起，指南要求的申请、资料和文件须经在线服务提交：按类别使用 MyTax 的 e-Derma 或 HASiL 网站（第 4.6 段）。",
            "每个获批机构从 2026 课税年起，每年填写自我合规检查表（Lampiran BPK），与年度文件一起提交（第 8.3 段）。"
          ] },
          { h: "4. 新增的段落" },
          { list: [
            "机构和组织（不包括基金）可把部分收入用于体育活动，只限扣除宗旨活动和营运行政开支后的盈余，活动也须符合指南列出的条件（第 5.12 段）。",
            "机构和组织可在证券委员会的 Social Exchange 平台列出社会影响项目，须符合条件（第 4.10 段）。平台营运者收取的 8% 费用，算进营运和行政开支的 20% 上限。",
            "基金方面，指南现在写明营运和行政开支不可超过上一年收入的 20%（第 5.10.2 段）。"
          ] },
          { h: "捐款人：没有改变（第 11 段）" },
          "向获批机构捐现金，凭正式收据可以扣税，上限是个人或公司总收入的 10%。实物捐赠不能获得扣税收据。",
          "本文只列主要内容，不是全部改变的清单，请以指南原文为准。"
        ]
      },
      sources: [
        { label: { en: "HASiL: guidelines on section 44(6) approval, 2 December 2026 (PDF, Malay)", zh: "HASiL：第 44(6) 条批准指南，2026 年 12 月 2 日（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/GARIS-PANDUAN-KPHDN-DI-BAWAH-SUBSEKSYEN-446-AKTA-CUKAI-PENDAPATAN-1967.pdf" },
        { label: { en: "HASiL: previous version of the guidelines (PDF, Malay)", zh: "HASiL：旧版指南（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/garisp-1.pdf" },
        { label: { en: "HASiL: announcements (29 December 2026)", zh: "HASiL：公告页（2026 年 12 月 29 日）" }, url: "https://www.hasil.gov.my/media/pengumuman/" }
      ]
    },
    /*
     * DRAFT written 2026-12-31 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-29_lhdn-public-ruling-8-2026-pre-operational-expenses.jpg, made with Grok). Every point was read on
     * 2026-12-31 in HASiL Public Ruling No. 8/2026 (PDF, Malay, 23 pages) and on the HASiL announcement page.
     * The gazetted Rules themselves were not opened. The HRD levy point (para 8.6) is not on the image.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "public-ruling-8-2026-pre-operational-expenses",
      topic: "income-tax",
      status: "published",
      published: "2026-12-31",
      reviewed: "2026-12-31",
      image: {
        src: "assets/img/knowledge/public-ruling-8-2026-pre-operational.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: HASiL Public Ruling No. 8/2026 on expenses incurred before a business starts: general rule, incorporation expenses, staff training and recruitment, and franchise fees.",
          zh: "图解：HASiL 公共裁决第 8/2026 号，开业前的费用：一般原则、公司注册费用、员工培训与招聘、特许经营加盟费。"
        }
      },
      title: {
        en: "Expenses before a business starts: which are deductible? (HASiL Public Ruling No. 8/2026)",
        zh: "开业前的费用，哪些可以扣税？（HASiL 公共裁决第 8/2026 号）"
      },
      summary: {
        en: "Expenses before commencement are generally not deductible. The ruling explains the listed exceptions, including incorporation costs, staff training, recruitment and local franchise fees.",
        zh: "开业前的费用一般不能扣税。这份裁决说明列明的例外，包括公司注册费用、员工培训、招聘费用和本地特许经营加盟费。"
      },
      body: {
        en: [
          "HASiL issued Public Ruling No. 8/2026 on 28 December 2026. It is the second edition and replaces Public Ruling No. 11/2013 of 18 November 2013. A public ruling sets out how HASiL interprets the law; most paragraphs here are carried over and renumbered.",
          { h: "General rule (paras 4 and 5)" },
          { list: [
            "Expenses incurred before a business commences are generally not deductible. Schedule 4B of the Income Tax Act 1967 and the Rules listed in the ruling allow certain items.",
            "When a business commences depends on the facts of each case. Examples of commencement are buying raw materials (manufacturing), buying goods for resale (retail), and planting the first seedlings or buying livestock (agriculture).",
            "Buying raw materials before the machines are ready, or a trial run only to test the machines, does not count as commencement."
          ] },
          { h: "Incorporation expenses (para 7)" },
          { list: [
            "Applies to companies incorporated in Malaysia on or after 13 September 2003 with authorised capital of not more than RM2,500,000, from YA 2004.",
            "Covers items such as preparing and printing the memorandum and articles, registration and statutory document costs with fees and stamp duty, preliminary contracts, the company seal and underwriting commission.",
            "They are treated as incurred in the basis period for the YA in which the business commences. In HASiL's Example 5, secretarial fees, travel and sundry costs were not allowed."
          ] },
          { h: "Staff training (paras 8 and 9)" },
          { list: [
            "Single deduction: training that gives employees the basic skills needed for the company to commence business, incurred within one year before commencement, and of a type allowed under section 33.",
            "Double deduction: manufacturing companies that have not commenced business, on the amount paid to the training institution for training of Malaysian employees under a MIDA-approved programme or at an institution approved by the Minister of Finance.",
            "Companies contributing to the Human Resources Development Fund do not qualify for that double deduction (para 8.6)."
          ] },
          { h: "Recruitment (para 11)" },
          "A Malaysian resident may deduct recruitment expenses incurred within one year before commencement, such as job fairs and payments to employment agencies and head-hunters. They are treated as incurred on the date the business commences. Salaries paid before commencement are not recruitment expenses (Example 11).",
          { h: "Franchise fees (para 12)" },
          "A resident franchisee may deduct a non-refundable franchise fee paid to the franchisor before the franchise business commences, in a lump sum or by instalments. Royalties and other periodic payments are not included. It must be a local franchise brand that meets the conditions in the ruling; where the franchisor is a company, at least 70% of its issued share capital must be owned by Malaysian citizens.",
          "The ruling also covers approved overseas ventures, REITs and integrated refinery and petrochemical projects. This is a summary for general information. Please read the ruling for the full conditions."
        ],
        zh: [
          "HASiL 于 2026 年 12 月 28 日发布《公共裁决第 8/2026 号》。这是第二版，取代 2013 年 11 月 18 日的第 11/2013 号。公共裁决说明 HASiL 怎样解释法律；这一版多数段落沿用旧版并重新编号。",
          { h: "一般原则（第 4、5 段）" },
          { list: [
            "开业前的费用一般不能扣税。《1967 年所得税法令》附表 4B 和裁决列出的规则，准许扣除某些项目。",
            "什么时候算开业，要看每个个案的事实。算开业的例子：制造业购买原料、零售业购入转售的货品、农业种下首批种苗或购入牲畜。",
            "机器还不能运作时购买原料，或只为测试机器的 trial run，不算开业。"
          ] },
          { h: "公司注册费用（第 7 段）" },
          { list: [
            "适用于 2003 年 9 月 13 日或之后在马来西亚注册、法定资本不超过 RM2,500,000 的公司，自 2004 课税年起。",
            "包括拟备和印制公司章程、公司注册及法定文件的费用和印花税、初步合约、公司印章、包销佣金等。",
            "这些费用视为在开业那个课税年的基期产生。HASiL 的例子 5 里，秘书费、交通费和杂费不获扣除。"
          ] },
          { h: "员工培训（第 8、9 段）" },
          { list: [
            "扣除一次：让员工掌握基本技能、使公司可以开业的培训，在开业前一年内产生，而且属于第 33 条可扣的类型。",
            "双重扣除：还没开业的制造业公司，为大马公民员工参加 MIDA 批准的培训计划，或财政部长批准的培训机构的课程，付给培训机构的金额。",
            "有缴纳人力资源发展基金（HRDF）的公司，不能享有这项双重扣除（第 8.6 段）。"
          ] },
          { h: "招聘费用（第 11 段）" },
          "马来西亚居民在开业前一年内的招聘费用可以扣除，例如参加招聘会、付给职业介绍所和 head-hunter 的费用，视为在开业日产生。开业前付的薪金不算招聘费用（例子 11）。",
          { h: "特许经营加盟费（第 12 段）" },
          "居民加盟商在特许经营业务开始前付给特许人、不可退回的加盟费可以扣除，一次付清或分期付都可以。权利金和其他定期付款不包括在内。品牌须是符合裁决条件的本地特许经营品牌；特许人是公司的，至少 70% 已发行股本须由马来西亚公民持有。",
          "裁决也涵盖获批准的海外投资、REIT，以及炼油与石化综合发展项目。本文只是一般资讯的摘要，完整条件请以裁决原文为准。"
        ]
      },
      sources: [
        { label: { en: "HASiL: Public Ruling No. 8/2026, 28 December 2026 (PDF, Malay)", zh: "HASiL：公共裁决第 8/2026 号，2026 年 12 月 28 日（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/KETETAPAN-UMUM-NO.-8-2026-PERBELANJAAN-PRAOPERASI-PERNIAGAAN.pdf" },
        { label: { en: "HASiL: Public Rulings page", zh: "HASiL：公共裁决列表页" }, url: "https://www.hasil.gov.my/undang-undang/ketetapan-umum/" }
      ]
    },
    /*
     * DRAFT written 2026-12-31 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-28_lhdn-public-ruling-7-2026-appeal-relief.jpg, made with Grok). Every point was read on 2026-12-31 in
     * HASiL Public Ruling No. 7/2026 (PDF, Malay, 34 pages) and on the HASiL announcement page. The six-month limit
     * for returns with no chargeable income (para 13.3) is not on the image.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "public-ruling-7-2026-tax-appeal-relief",
      topic: "income-tax",
      status: "published",
      published: "2026-12-31",
      reviewed: "2026-12-31",
      image: {
        src: "assets/img/knowledge/public-ruling-7-2026-appeal-relief.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: HASiL Public Ruling No. 7/2026. Form Q within 30 days of the notice of assessment, Form N within seven years from YA 2020, and section 131 relief for errors in a return within five years.",
          zh: "图解：HASiL 公共裁决第 7/2026 号：评估通知送达后 30 天内交 Borang Q；2020 课税年起逾期上诉 Borang N 限 7 年内；报税表有错，依第 131 条在 5 年内申请减免。"
        }
      },
      title: {
        en: "Disagree with a tax assessment? Time limits for appeals and relief (HASiL Public Ruling No. 7/2026)",
        zh: "不同意税务评估？上诉与申请减免的时限（HASiL 公共裁决第 7/2026 号）"
      },
      summary: {
        en: "Form Q within 30 days, Form N for late appeals, and section 131 relief for mistakes in a return: the time limits and conditions in HASiL's updated ruling.",
        zh: "30 天内交 Borang Q、逾期上诉用 Borang N、报税表有错可依第 131 条申请减免：HASiL 新版裁决里的时限和条件。"
      },
      body: {
        en: [
          "HASiL issued Public Ruling No. 7/2026 on 24 December 2026. It is the fifth edition and replaces Public Ruling No. 7/2020 of 7 October 2020. It explains appeals against an assessment and applications for relief.",
          { h: "Appeal within time: Form Q" },
          { list: [
            "File Form Q within 30 days after the notice of assessment is served (section 99(1), para 4.5). This covers assessments after an audit or investigation, and estimated assessments made because a return was not submitted or was late.",
            "Companies, LLPs, trust bodies and co-operatives appealing an estimated assessment under section 90(3) must file Form Q together with the return for that year, within the same 30 days (section 99(1A), para 4.8.1).",
            "Other persons do not have to file the return at the same time as Form Q, but must still submit it (para 4.8.3).",
            "Form Q must be signed by the taxpayer; a tax agent or lawyer may not sign it (paras 7.3 and 7.4).",
            "Form Q may also be submitted online through e-Rayuan Taksiran on MyTax (para 7.6, a new paragraph in this edition). An application for more time under Form N may be made the same way (para 9.5)."
          ] },
          "A deemed assessment based on the taxpayer's own return generally cannot be appealed this way. The exception is where the taxpayer disagrees with the treatment in a public ruling or HASiL's stated position at that time (paras 4.2 and 4.3).",
          { h: "Late appeal: Form N" },
          { list: [
            "Form N applies for more time and needs good reasons, such as long hospitalisation or a natural disaster (para 9.2).",
            "From YA 2020, it must be filed within seven years after the 30-day period ends (section 100, para 9.3). There is no such limit for earlier years.",
            "If approved, HASiL issues Form CP15A and Form Q is due 30 days from the date of that form (para 9.7)."
          ] },
          { h: "Mistake in your own return: section 131 relief" },
          { list: [
            "All tax for that year must have been paid, and the assessment must be excessive because of an error or mistake in the return.",
            "Apply in writing, by letter or Form CP15C, within five years after the end of the YA in which the assessment was deemed made (para 13.1.7).",
            "HASiL's example: a YA 2022 return submitted on 30 April 2023 left out a deduction. The last day to apply is 31 December 2028.",
            "If the return showed no chargeable income, a different limit applies to errors or mistakes: six months from the date the return was submitted (section 97A(5), para 13.3.2)."
          ] },
          { h: "Appeals already with the Special Commissioners" },
          "From 1 January 2025, changes to the grounds of appeal in Form Q must be made within six months of receiving HASiL's written notice that the appeal has been sent to the Special Commissioners of Income Tax (para 8.4).",
          "This is a summary for general information and does not say whether a particular appeal or application will succeed. Please read the ruling itself."
        ],
        zh: [
          "HASiL 于 2026 年 12 月 24 日发布《公共裁决第 7/2026 号》。这是第五版，取代 2020 年 10 月 7 日的第 7/2020 号，说明对税务评估的上诉和减免申请。",
          { h: "期限内上诉：Borang Q" },
          { list: [
            "评估通知送达后 30 天内提交 Borang Q（第 99(1) 条，第 4.5 段）。适用于审计或调查后的评估，以及没交或迟交报税表而作出的估计评估。",
            "公司、LLP、信托团体和合作社，对第 90(3) 条估计评估上诉，须在同样的 30 天内把 Borang Q 连同该年报税表一起提交（第 99(1A) 条，第 4.8.1 段）。",
            "其他人不必同时提交报税表，但仍须补交（第 4.8.3 段）。",
            "Borang Q 须由纳税人签名，税务代理或律师不能代签（第 7.3、7.4 段）。",
            "Borang Q 也可经 MyTax 的 e-Rayuan Taksiran 在线提交（第 7.6 段，这一版新增的段落）。用 Borang N 申请延长时间，同样可以在线提交（第 9.5 段）。"
          ] },
          "依自己报税表得出的视同评估，一般不能这样上诉。例外是纳税人不同意公共裁决或 HASiL 当时立场的税务处理（第 4.2、4.3 段）。",
          { h: "逾期上诉：Borang N" },
          { list: [
            "Borang N 用来申请延长时间，须有充分理由，例如长期住院或天灾（第 9.2 段）。",
            "2020 课税年起，须在 30 天期限届满后七年内提交（第 100 条，第 9.3 段）。更早的课税年没有这个时限。",
            "获准后，HASiL 发出 CP15A 表格，Borang Q 须在该表格日期起 30 天内提交（第 9.7 段）。"
          ] },
          { h: "自己的报税表有错：第 131 条减免" },
          { list: [
            "须已缴清该课税年的全部税款，而且评估是因为报税表的错误而过高。",
            "在视同评估的课税年结束后五年内，以信函或 CP15C 表格书面申请（第 13.1.7 段）。",
            "HASiL 的例子：2022 课税年报税表在 2023 年 4 月 30 日提交，漏报一项扣除，最迟可在 2028 年 12 月 31 日申请。",
            "如果报税表没有应课税收入，错误或遗漏适用另一个时限：提交报税表日期起六个月内（第 97A(5) 条，第 13.3.2 段）。"
          ] },
          { h: "上诉已交到所得税特别专员" },
          "2025 年 1 月 1 日起，修改 Borang Q 的上诉理由，须在收到 HASiL 书面通知（上诉已提交所得税特别专员）之日起六个月内提出（第 8.4 段）。",
          "本文只是一般资讯的摘要，不就个别上诉或申请能否成功作出结论，请以裁决原文为准。"
        ]
      },
      sources: [
        { label: { en: "HASiL: Public Ruling No. 7/2026, 24 December 2026 (PDF, Malay)", zh: "HASiL：公共裁决第 7/2026 号，2026 年 12 月 24 日（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/KETETAPAN-UMUM-NO.7.2026_RAYUAN-TERHADAP-SESUATU-TAKSIRAN-DAN-PERMOHONAN-RELIF.pdf" },
        { label: { en: "HASiL: Public Rulings page", zh: "HASiL：公共裁决列表页" }, url: "https://www.hasil.gov.my/undang-undang/ketetapan-umum/" }
      ]
    },
    /*
     * DRAFT written 2026-12-22 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-21_lhdn-foreign-ecommerce-einvoice-v4-10.jpg, made with Grok). Every point was read on
     * 2026-12-22 in the IRBM e-Invoice Specific Guideline Version 4.10 (PDF, 158 pages: cover, Summary of
     * Changes p.6, Sections 14.7-14.9 pp.124-138, Section 8.3) and the General FAQs updated 16 December 2026
     * (PDF, 62 pages: cover, Q81 p.30, Q105-Q106 p.51, Q110 p.52), and on the HASiL guidelines page.
     * Published 2026-12-31 (Owner said "publish") after re-reading both PDFs. Two changes at publish time:
     * (1) FAQ 110 says the MSME continues to issue e-Invoices "to foreign e-commerce platform providers";
     *     the draft and the image said "to buyers". The text is corrected.
     * (2) The image carries the same mistake, so the article is published WITHOUT an image. The held copy is
     *     reference/einvoice-foreign-ecommerce-v4-10-held-2026-12-31.jpg; Grok has been asked to redo it.
     *     When a corrected image is approved, add back an `image` block (1080 x 1440) after `reviewed`.
     */
    {
      slug: "e-invoice-foreign-ecommerce-platforms-2027",
      topic: "e-invoice",
      status: "published",
      published: "2026-12-31",
      reviewed: "2026-12-31",
      title: {
        en: "e-Invoice for foreign e-commerce platforms from 1 January 2027, and the transitional rules until 31 December 2027",
        zh: "境外电商平台 2027 年 1 月 1 日起实施电子发票，以及至 2027 年 12 月 31 日的过渡安排"
      },
      summary: {
        en: "IRBM's e-Invoice Specific Guideline Version 4.10 (16 December 2026) adds Sections 14.7 to 14.9: from 1 January 2027 foreign e-commerce platform providers issue e-Invoices to purchasers, self-billed e-Invoices to merchants, and e-Invoices for platform charges. The updated FAQs keep some obligations on Malaysian buyers and MSMEs until 31 December 2027.",
        zh: "内陆税收局 2026 年 12 月 16 日发布的电子发票专项指南第 4.10 版新增第 14.7 至 14.9 条：2027 年 1 月 1 日起，境外电商平台须向买家开电子发票、向商家开自开电子发票，并就平台费用开电子发票。同日更新的常见问答写明，马来西亚买家和中小微企业的部分责任延续到 2027 年 12 月 31 日。"
      },
      body: {
        en: [
          "On 16 December 2026 the Inland Revenue Board of Malaysia (IRBM / HASiL) published the e-Invoice Specific Guideline (Version 4.10), issued under section 134A of the Income Tax Act 1967. It replaces Version 4.9 issued on 7 September 2026. The Summary of Changes lists an amendment to Sections 14.4 to 14.6 (local e-commerce) and the addition of Sections 14.7 to 14.9. The General FAQs were updated on the same day.",
          "The Guideline states: effective 1 January 2027, foreign e-commerce platform providers are also required to implement e-Invoice for e-commerce transactions.",
          { h: "1. e-Invoice to the purchaser (Section 14.7)" },
          { list: [
            "The foreign platform provider assumes the role of Supplier and issues an e-Invoice if the purchaser requests one, or a receipt if not (14.7.2, 14.7.4).",
            "For purchasers who do not need an e-Invoice, the platform may aggregate the transactions monthly and submit a consolidated e-Invoice to IRBM within 7 calendar days after the month end, except for the activities or transactions in Table 3.6 of the Guideline, where consolidation is not allowed (14.7.3).",
            "The merchant or service provider does not need to issue an e-Invoice or receipt to the purchaser for these sales (14.7.5)."
          ] },
          { h: "2. Self-billed e-Invoice to the merchant (Section 14.8)" },
          { list: [
            "The foreign platform provider issues a self-billed e-Invoice to the merchant or service provider for all transactions concluded on the platform (14.8.2). The merchant is the Supplier; the platform is the Buyer and takes on the issuing (14.8.3).",
            "The platform may create and submit these self-billed e-Invoices in line with how often it already issues statements to merchants, for example daily, weekly, monthly or bi-monthly (14.8.6)."
          ] },
          { h: "3. e-Invoice for platform charges (Section 14.9)" },
          "When the foreign platform provider charges the merchant or service provider for using the platform, it issues an e-Invoice for those charges as Supplier (14.9.2, 14.9.3).",
          { h: "Not required: foreign merchant to foreign purchaser" },
          "Where the transaction is between a foreign merchant or service provider and a foreign purchaser, the platform does not need to issue the e-Invoice to the purchaser (14.7.6), the self-billed e-Invoice to the merchant (14.8.4), or the e-Invoice for the related platform charges (14.9.4).",
          "The Guideline also states that these e-Invoices are issued only for complying with tax legislation (such as the Income Tax Act 1967) and do not change the nature of the transaction or the commercial liability (14.7.2, 14.8.2).",
          { h: "Until 31 December 2027: what the FAQs say" },
          { list: [
            "Malaysian buyers (FAQ 81): in a foreign e-commerce transaction under Section 14.7, a Malaysian buyer shall issue self-billed e-Invoices until 31 December 2027, following Section 8.3 of the Guideline.",
            "MSME sellers (FAQ 110): sales through a physical store still need e-Invoices. For sales through e-commerce platforms, the obligation generally rests with the local and foreign platform providers; however, notwithstanding Section 14.8, an MSME shall continue to issue e-Invoices to foreign e-commerce platform providers for foreign e-commerce transactions until 31 December 2027.",
            "Below RM3 million (FAQ 106): an MSME with annual turnover or revenue below RM3 million that sells on an e-commerce platform must still provide its details to the platform, because the platform issues the e-Invoice or self-billed e-Invoice for all transactions on it.",
            "Exempted taxpayers (FAQ 105): taxpayers exempted from issuing e-Invoices under section 1.6.1 of the e-Invoice Guideline are not required to issue consolidated or self-billed e-Invoices."
          ] },
          "This is a summary for general information. It does not say how a particular business is affected; please read the Guideline and FAQs themselves."
        ],
        zh: [
          "马来西亚内陆税收局（LHDN / HASiL）于 2026 年 12 月 16 日发布《电子发票专项指南》（e-Invoice Specific Guideline）第 4.10 版，依据是《1967 年所得税法》第 134A 条。它取代 2026 年 9 月 7 日发布的第 4.9 版。「修改摘要」列出两项：修订第 14.4 至 14.6 条（本地电商），新增第 14.7 至 14.9 条。同一天，《电子发票常见问答》（General FAQs）也更新了。",
          "指南写明：自 2027 年 1 月 1 日起，境外电商平台也须就电商交易实施电子发票。",
          { h: "一、向买家开电子发票（第 14.7 条）" },
          { list: [
            "境外电商平台以「供应商」的身份，买家要求时开电子发票，没有要求时开收据（第 14.7.2、14.7.4 条）。",
            "不需要电子发票的买家，平台可以按月汇总，在月底后 7 个历日内向内陆税收局提交合并电子发票；但指南表 3.6 所列、不准合并的活动或交易除外（第 14.7.3 条）。",
            "商家或服务提供者不需要就这些销售向买家开电子发票或收据（第 14.7.5 条）。"
          ] },
          { h: "二、向商家开自开电子发票（第 14.8 条）" },
          { list: [
            "境外电商平台须就平台上成交的所有交易，向商家或服务提供者开自开电子发票（第 14.8.2 条）。商家是供应商，平台是买方并负责开票（第 14.8.3 条）。",
            "平台可以按现有给商家发对账单的频率（例如每日、每周、每月、每两个月）开具并提交自开电子发票（第 14.8.6 条）。"
          ] },
          { h: "三、平台费用开电子发票（第 14.9 条）" },
          "境外电商平台向商家或服务提供者收取平台使用费时，须以供应商身份就这些费用开电子发票（第 14.9.2、14.9.3 条）。",
          { h: "不需要开的情况：境外商家卖给境外买家" },
          "境外商家或服务提供者与境外买家之间的交易，平台不需要向买家开电子发票（第 14.7.6 条），不需要向商家开自开电子发票（第 14.8.4 条），相关平台费用也不需要开电子发票（第 14.9.4 条）。",
          "指南也写明：平台开这些电子发票只是为了遵守税法（例如《1967 年所得税法》），不改变交易的性质，也不改变相关的商业责任（第 14.7.2、14.8.2 条）。",
          { h: "到 2027 年 12 月 31 日为止：常见问答怎么说" },
          { list: [
            "马来西亚买家（第 81 题）：在第 14.7 条所说的境外电商交易中，马来西亚买家须按指南第 8.3 条继续开自开电子发票，直到 2027 年 12 月 31 日。",
            "中小微企业卖家（第 110 题）：实体店的销售照常要开电子发票。电商平台上的销售，原则上由本地和境外电商平台负责开票；但尽管有第 14.8 条，中小微企业就境外电商交易仍须继续向境外电商平台开电子发票，直到 2027 年 12 月 31 日。",
            "营业额低于 RM300 万（第 106 题）：全年营业额或收入低于 RM300 万、在电商平台卖货的中小微企业，仍须向平台提供资料，因为平台要为平台上的所有交易开电子发票或自开电子发票。",
            "获豁免的纳税人（第 105 题）：依电子发票指南第 1.6.1 条获豁免开电子发票的纳税人，不需要开合并电子发票和自开电子发票。"
          ] },
          "本文只是一般资讯的摘要，不就个别企业受到什么影响作出结论，请以指南和常见问答原文为准。"
        ]
      },
      sources: [
        { label: { en: "IRBM: e-Invoice Specific Guideline, Version 4.10 (16 December 2026), Summary of Changes and Sections 14.7 to 14.9 (PDF)", zh: "内陆税收局：《电子发票专项指南》第 4.10 版（2026 年 12 月 16 日），修改摘要及第 14.7 至 14.9 条（PDF）" }, url: "https://www.hasil.gov.my/wp-content/uploads/IRBM-e-Invoice-Specific-Guideline.pdf" },
        { label: { en: "IRBM: Implementation of e-Invoice in Malaysia, FAQs (updated 16 December 2026), questions 81, 105, 106 and 110 (PDF)", zh: "内陆税收局：《马来西亚电子发票实施常见问答》（2026 年 12 月 16 日更新），第 81、105、106、110 题（PDF）" }, url: "https://www.hasil.gov.my/wp-content/uploads/lhdnm-e-invoice-general-faqs.pdf" },
        { label: { en: "HASiL: e-Invoice guidelines page (last updated 16 December 2026)", zh: "HASiL：电子发票指南页（最后更新 2026 年 12 月 16 日）" }, url: "https://www.hasil.gov.my/en/e-invois/rujukan-pelaksanaan-e-invois/garis-panduan/" }
      ]
    },
    /*
     * DRAFT written 2026-12-18 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-18_sst-amusement-theme-park-exemption-policy-9-2026.jpg, made with Grok). Every point was
     * read on 2026-12-18 in RMCD Service Tax Policy No. 9/2026 (Amendment No. 1) (English and Malay PDFs,
     * 2 pages each, linked from the MySST Service Tax Policy page), in the withdrawn 16 December 2026
     * Malay version, and on the MySST home page announcement list. The gazette P.U.(A) 232/2019 itself
     * was not opened: Item 11, Group I is quoted from the policy text.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "service-tax-policy-9-2026-amusement-theme-park-services",
      topic: "sst",
      status: "published",
      published: "2026-12-31",
      reviewed: "2026-12-31",
      image: {
        src: "assets/img/knowledge/sst-policy-9-2026-amusement-theme-park.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: Service Tax Policy No. 9/2026 (Amendment No. 1) dated 17 December 2026. From 1 December 2026, amusement park and theme park services provided by registered accommodation, food and beverage, or rental or leasing providers within their place of business are exempt from service tax, subject to conditions.",
          zh: "图解：关税局 2026 年 12 月 17 日《服务税政策第 9/2026 号（第 1 号修订）》：2026 年 12 月 1 日起，住宿、餐饮或租赁服务的注册业者在其营业场所内提供的游乐园及主题公园服务，在符合条件下豁免服务税。"
        }
      },
      title: {
        en: "Amusement park and theme park services provided with accommodation, F&B or rental: exempt from service tax from 1 December 2026 (Service Tax Policy No. 9/2026, Amendment No. 1)",
        zh: "游乐园与主题公园服务：与住宿、餐饮或租赁一起提供的，2026 年 12 月 1 日起免服务税（服务税政策第 9/2026 号第 1 号修订）"
      },
      summary: {
        en: "From 1 December 2026, amusement park and theme park services provided by registered accommodation, food and beverage, or rental or leasing providers within their own place of business are exempt from service tax, subject to the conditions in the policy.",
        zh: "2026 年 12 月 1 日起，住宿、餐饮或租赁服务的注册业者在自己营业场所内提供的游乐园及主题公园服务，在符合政策所列条件下豁免服务税。"
      },
      body: {
        en: [
          "The Royal Malaysian Customs Department issued Service Tax Policy No. 9/2026 (Amendment No. 1), dated 17 December 2026. The MySST website lists it under 17 December 2026. It withdraws, revokes and replaces Service Tax Policy No. 9/2026 dated 16 December 2026. Under paragraph 34(3)(a) and subsection 34(4) of the Service Tax Act 2018, the Minister of Finance exempts the payment, imposition and collection of service tax, with effect from 1 December 2026, for amusement park or theme park services provided together with other taxable services.",
          { h: "What the policy lists" },
          { list: [
            "Item 1: the provision of amusement park services, including theme park services. The policy states that these are not subject to service tax pursuant to Item 11, Group I, First Schedule to the Service Tax (Amendment) Regulations 2019 [P.U.(A) 232/2019].",
            "Item 2: amusement park services, including theme park services, provided by service providers registered under the First Schedule to the Service Tax Regulations 2018 for Group A (Accommodation), Group B (Food and Beverage) or Group K (Rental or Leasing)."
          ] },
          { h: "Conditions for Item 2" },
          { list: [
            "(a) The service provider is a registered person under Group A, B or K of the First Schedule to the Service Tax Regulations 2018.",
            "(b) The service provider provides services under Group A, B or K and also provides amusement park or theme park services within its area or place of business.",
            "(c) Any service tax collected shall be remitted to the Royal Malaysian Customs Department pursuant to Section 26 of the Service Tax Act 2018.",
            "(d) No refund of service tax shall be granted to any person who has paid the said service tax.",
            "(e) The service provider referred to in (b) shall maintain separate business accounts and employee records relating to theme park services from those relating to other services provided."
          ] },
          { h: "Points to note" },
          { list: [
            "The English version is headed \"Accommodation, food and beverage, or rental or leasing services provided together with amusement park or theme park services\". The Malay version is headed as amusement park or theme park services provided together with other taxable services. In both versions the exemption table lists amusement park services, including theme park services.",
            "The policy states that if there is any discrepancy or inconsistency between the Bahasa Melayu and English versions, the Bahasa Melayu version prevails.",
            "The policy states that it is subject to amendment should the relevant policy change."
          ] },
          "This is a summary for general information. It does not say whether a particular business or service qualifies; please read the policy itself."
        ],
        zh: [
          "马来西亚皇家关税局发布《服务税政策第 9/2026 号（第 1 号修订）》，文件日期是 2026 年 12 月 17 日，MySST 网站的公告日期也是 2026 年 12 月 17 日。它撤销并取代 2026 年 12 月 16 日的《服务税政策第 9/2026 号》。财政部长依《2018 年服务税法》第 34(3)(a) 条和第 34(4) 条，自 2026 年 12 月 1 日起，豁免与其他应税服务一起提供的游乐园或主题公园服务的服务税（包括缴付、征收）。",
          { h: "政策列出的两项" },
          { list: [
            "第 1 项：提供游乐园服务（包括主题公园服务）。政策写明，依《2019 年服务税（修订）条例》[P.U.(A) 232/2019] 第一附表 I 组第 11 项，这类服务不须缴服务税。",
            "第 2 项：在《2018 年服务税条例》第一附表 A 组（住宿）、B 组（餐饮）或 K 组（租赁）下注册的服务提供者所提供的游乐园服务（包括主题公园服务）。"
          ] },
          { h: "第 2 项的条件" },
          { list: [
            "(a) 服务提供者是《2018 年服务税条例》第一附表 A 组、B 组或 K 组下的注册人士。",
            "(b) 服务提供者提供 A 组、B 组或 K 组的服务，并且在其营业区域或营业场所内也提供游乐园或主题公园服务。",
            "(c) 任何已收取的服务税，须依《2018 年服务税法》第 26 条缴交给马来西亚皇家关税局。",
            "(d) 已缴付上述服务税的任何人，不获退还服务税。",
            "(e) 条件 (b) 所指的服务提供者，须把与主题公园服务有关的商业账目和员工记录，与所提供的其他服务分开保存。"
          ] },
          { h: "要留意的地方" },
          { list: [
            "英文版的标题写的是「与游乐园或主题公园服务一起提供的住宿、餐饮或租赁服务」，马来文版的标题写的是「与其他应税服务一起提供的游乐园或主题公园服务」。两个版本的豁免表格列出的都是游乐园服务（包括主题公园服务）。",
            "文件注明：马来文版本与英文版本如有出入，以马来文版本为准。",
            "文件注明：政策如有改变，可再作修订。"
          ] },
          "本文只是一般资讯的摘要，不就个别企业或服务是否符合资格作出结论，请以政策原文为准。"
        ]
      },
      sources: [
        { label: { en: "Royal Malaysian Customs Department: Service Tax Policy No. 9/2026 (Amendment No. 1), 17 December 2026 (PDF, English)", zh: "马来西亚皇家关税局：服务税政策第 9/2026 号（第 1 号修订），2026 年 12 月 17 日（PDF，英文）" }, url: "https://pub-359af8e1f79c472292a7e44ec60f3027.r2.dev/Service%20Tax%20Policy/EN/STP92026Amendment1.pdf" },
        { label: { en: "Royal Malaysian Customs Department: Dasar Cukai Perkhidmatan Bil. 9/2026 (Pindaan No. 1), 17 December 2026 (PDF, Malay; prevailing version)", zh: "马来西亚皇家关税局：服务税政策第 9/2026 号（第 1 号修订），2026 年 12 月 17 日（PDF，马来文，以此版本为准）" }, url: "https://pub-359af8e1f79c472292a7e44ec60f3027.r2.dev/Service%20Tax%20Policy/MS/DCP9-2026Pindaan1.pdf" },
        { label: { en: "MySST: Service Tax Policy page", zh: "MySST：服务税政策页" }, url: "https://mysst.customs.gov.my/service-tax-policy/" },
        { label: { en: "MySST: home page announcements (17 December 2026)", zh: "MySST：首页公告栏（2026 年 12 月 17 日）" }, url: "https://mysst.customs.gov.my/" }
      ]
    },
    /*
     * DRAFT written 2026-12-13 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-11_sst-funeral-facility-construction-exemption-policy-8-2026.jpg, made with Grok). Every point
     * was read on 2026-12-13 in RMCD Service Tax Policy No. 8/2026 (English PDF, 4 pages, linked from the
     * MySST Service Tax Policy page) and on the MySST Announcements page.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "service-tax-policy-8-2026-funeral-facilities-construction",
      topic: "sst",
      status: "published",
      published: "2026-12-13",
      reviewed: "2026-12-13",
      image: {
        src: "assets/img/knowledge/sst-policy-8-2026-funeral-construction.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: Service Tax Policy No. 8/2026 dated 9 December 2026. From 1 January 2027, construction or renovation works for funeral management buildings and facilities received by non-profit bodies are exempt from service tax, subject to conditions.",
          zh: "图解：关税局 2026 年 12 月 9 日《服务税政策第 8/2026 号》：2027 年 1 月 1 日起，非营利团体接受的殡葬管理楼宇及设施建筑或翻新工程服务，在符合条件下豁免服务税。"
        }
      },
      title: {
        en: "Funeral management buildings and facilities: construction works exempt from service tax from 1 January 2027 (Service Tax Policy No. 8/2026)",
        zh: "殡葬设施建筑工程：2027 年 1 月 1 日起免服务税（服务税政策第 8/2026 号）"
      },
      summary: {
        en: "From 1 January 2027, construction or renovation works for funeral management buildings and facilities, received by non-profit bodies, are exempt from service tax, subject to the conditions in the policy.",
        zh: "2027 年 1 月 1 日起，非营利团体接受的殡葬管理楼宇及设施建筑或翻新工程服务，在符合政策所列条件下豁免服务税。"
      },
      body: {
        en: [
          "The Royal Malaysian Customs Department issued Service Tax Policy No. 8/2026, dated 9 December 2026. It was listed on the MySST announcements page on 10 December 2026. Under paragraph 34(3)(a) and subsection 34(4) of the Service Tax Act 2018, the Minister of Finance exempts the payment, imposition and collection of service tax, with effect from 1 January 2027, on construction or renovation works services for buildings and facilities related to funeral management.",
          { h: "Works covered" },
          { list: [
            "Construction of funeral management buildings or funeral parlours, crematoriums, columbarium, graves, and the installation of tombstones or memorial monuments.",
            "Renovation of completed non-residential buildings converted into funeral management buildings, funeral parlours or cemeteries.",
            "Extension or addition of space to an existing non-residential building structure for conversion into a funeral management building, funeral parlour or cemetery."
          ] },
          { h: "Who the exemption is for" },
          { list: [
            "It is limited to construction work services received by bodies, organisations, associations or institutions that are non-profit-oriented (non-commercial in nature).",
            "The recipient gives the construction contractor evidence of its status: a certificate of registration with the Registrar of Societies (ROS), establishment documents of a statutory body or religious body, the constitution of the organisation, documents of a company limited by guarantee, or other documents evidencing its non-profit-oriented status. The recipient then makes a self-declaration to the contractor based on those documents.",
            "For funeral management buildings or parlours, crematoriums, columbarium or graves, the exemption is based on a construction contract supported by planning permission approved by the Local Authority, a Pre-Com Plan, or other documents relating to the project.",
            "For tombstones or memorial monuments, it is based on a construction contract supported by an approval letter from the cemetery land administrator, a copy of the burial permit, the grave construction plan or specifications, or other documents relating to the project.",
            "The exemption may be applied directly under the self-compliance method."
          ] },
          { h: "Points to note" },
          { list: [
            "Other non-residential buildings built on a commercial basis in the same area, such as shop lots or offices, are not eligible. That portion is apportioned by the built-up area of those buildings over the total built-up area.",
            "Where a funeral management building or facility is used for commercial purposes, such as rental, the taxable services concerned remain subject to service tax under the prevailing legislation.",
            "Where the construction period extends beyond the effective date, only the portion of work carried out after that date is eligible. On request by the proper officer of Customs, the company submits a certification of the value of work carried out before and after that date, signed by a person authorised under any written law.",
            "No refund is given for completed non-residential premises or buildings on which service tax was previously charged on construction work services and which are later converted to funeral use, whether or not a Certificate of Completion and Compliance (CCC) has been obtained.",
            "The Director General of Customs may prescribe additional operational conditions through a Public Ruling or Guideline.",
            "The policy states that it is subject to amendment should the relevant policy change."
          ] },
          "This is a summary for general information. It does not say whether a particular project or organisation qualifies; please read the policy itself."
        ],
        zh: [
          "马来西亚皇家关税局发布《服务税政策第 8/2026 号》，文件日期是 2026 年 12 月 9 日，MySST 公告栏在 2026 年 12 月 10 日列出。财政部长依《2018 年服务税法》第 34(3)(a) 条和第 34(4) 条，自 2027 年 1 月 1 日起，豁免殡葬管理相关楼宇及设施的建筑或翻新工程服务的服务税（包括缴付、征收）。",
          { h: "哪些工程" },
          { list: [
            "新建殡葬管理楼或殡仪馆、火化场、骨灰塔、坟墓，以及安装墓碑或纪念碑。",
            "把已完工的非住宅楼翻新，改作殡葬管理楼、殡仪馆或墓地。",
            "扩建或增加现有非住宅楼的空间，改作殡葬管理楼、殡仪馆或墓地。"
          ] },
          { h: "谁可以享有" },
          { list: [
            "只限非营利（非商业性质）的团体、组织、协会或机构所接受的建筑工程服务。",
            "接受服务的一方须向建筑承包商提交证明身份的文件：社团注册局（ROS）注册证书、法定团体或宗教团体的设立文件、组织章程、担保有限公司的文件，或其他证明非营利性质的文件，并根据这些文件向承包商作自我声明。",
            "殡葬管理楼或殡仪馆、火化场、骨灰塔、坟墓：以建筑合约为依据，并附地方政府批准的规划许可、Pre-Com Plan，或其他与工程有关的文件。",
            "墓碑或纪念碑安装：以建筑合约为依据，并附墓地土地管理者的批准信、埋葬准证副本、坟墓建造图或规格，或其他与工程有关的文件。",
            "豁免可按自我合规方式直接适用。"
          ] },
          { h: "要留意的地方" },
          { list: [
            "同一区域内以商业方式兴建的其他非住宅楼（例如店屋、办公室）不获豁免，这一部分按该类楼宇的建筑面积占总建筑面积的比例分摊。",
            "殡葬管理楼宇或设施如果作商业用途（例如出租），有关的应税服务仍按现行法律征收服务税。",
            "工程期跨越生效日的，只有生效日之后进行的部分可享豁免。关税官员要求时，公司须提交证明，确认生效日前后的工程价值，并由依成文法律获授权的人签署。",
            "已完工、建筑工程服务已被征收服务税的非住宅楼，之后才改作殡葬用途的，不获退还服务税，不论是否已取得完工与合规证书（CCC）。",
            "关税总监可通过公共裁决或指南另定操作条件。",
            "文件注明：政策如有改变，可再作修订。"
          ] },
          "本文只是一般资讯的摘要，不就个别工程或团体是否符合资格作出结论，请以政策原文为准。"
        ]
      },
      sources: [
        { label: { en: "Royal Malaysian Customs Department: Service Tax Policy No. 8/2026, 9 December 2026 (PDF)", zh: "马来西亚皇家关税局：服务税政策第 8/2026 号，2026 年 12 月 9 日（PDF，英文）" }, url: "https://pub-359af8e1f79c472292a7e44ec60f3027.r2.dev/Service%20Tax%20Policy/EN/STP%20NO.8_2026-%20CONSTRUCTION_RENOVATION%20BUILDING%20FUNERAL%20MGT.pdf" },
        { label: { en: "MySST: Service Tax Policy page", zh: "MySST：服务税政策页" }, url: "https://mysst.customs.gov.my/service-tax-policy/" },
        { label: { en: "MySST: Announcements (10 December 2026)", zh: "MySST：公告栏（2026 年 12 月 10 日）" }, url: "https://mysst.customs.gov.my/announcements/" }
      ]
    },
    /*
     * DRAFT written 2026-12-13 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-10_sst-b2b-rental-leasing-policy-7-2026.jpg, made with Grok). Every point was read on
     * 2026-12-13 in RMCD Service Tax Policy No. 7/2026 (English PDF, 3 pages, linked from the MySST
     * Service Tax Policy page) and on the MySST Announcements page.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "service-tax-policy-7-2026-b2b-exemption-rental-leasing",
      topic: "sst",
      status: "published",
      published: "2026-12-13",
      reviewed: "2026-12-13",
      image: {
        src: "assets/img/knowledge/sst-policy-7-2026-b2b-rental-leasing.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: Service Tax Policy No. 7/2026 dated 7 December 2026. The B2B service tax exemption on rental or leasing services is not allowed where the tangible asset has changed in nature, or where temporary space is sub-rented for less than six months.",
          zh: "图解：关税局 2026 年 12 月 7 日《服务税政策第 7/2026 号》：租赁服务的 B2B 服务税豁免，在出租的有形资产性质已改变、或转租临时空间少于 6 个月这两种情况下不适用。"
        }
      },
      title: {
        en: "B2B service tax exemption on rental or leasing: two situations where it is not allowed (Service Tax Policy No. 7/2026)",
        zh: "租赁服务 B2B 服务税豁免：这两种情况不适用（服务税政策第 7/2026 号）"
      },
      summary: {
        en: "Customs has set out two situations where the B2B exemption on rental or leasing services is not allowed: the rented asset has changed in nature, or temporary space is sub-rented for less than six months.",
        zh: "关税局说明租赁服务 B2B 豁免不适用的两种情况：出租的有形资产性质已改变，或转租临时空间的租期少于 6 个月。"
      },
      body: {
        en: [
          "The Royal Malaysian Customs Department issued Service Tax Policy No. 7/2026, dated 7 December 2026. It was listed on the MySST announcements page on 8 December 2026. It concerns the business-to-business (B2B) exemption on rental or leasing services (Group K, First Schedule, Service Tax Regulations 2018).",
          { h: "Background" },
          "Effective 1 July 2025, under Item 8 of the Schedule to the Service Tax (Persons Exempted from Payment of Tax) Order 2018, rental or leasing service providers are eligible for the B2B exemption, subject to the prescribed conditions. The policy states how the Minister of Finance has determined eligibility in two specific situations.",
          { h: "Situation 1: the asset has changed in nature" },
          "The B2B exemption is limited to the sub-rental or sub-leasing of the same tangible asset. Where the tangible asset rented or leased has changed in nature, the exemption is not allowed.",
          "The policy’s illustration: A rents land to B. B constructs a building on that land and rents the building to C, and also rents out the vacant land to D.",
          { list: [
            "B is not eligible to apply the B2B exemption to the building rented to C, because land and a building are different tangible assets. B is required to charge service tax on the rental of the building to C.",
            "B is eligible for the B2B exemption limited to the land area of the building site rented to C and the vacant land rented to D. Any area not rented out by B is not eligible."
          ] },
          { h: "Situation 2: temporary space for less than six months" },
          "The B2B exemption on the sub-rental or sub-leasing of temporary spaces is limited to a rental or leasing period of six months and above. It is not allowed for less than six months.",
          "The policy’s illustration: XYZ Company rents a shopping mall building and sub-rents part of the common area as temporary booths, usually for less than 30 days for specific events or programmes. These booths are not eligible for the B2B exemption.",
          { list: [
            "The same treatment applies to the sub-rental of temporary spaces in event halls, exhibition centres, multipurpose halls or other similar premises.",
            "It does not apply to court rentals, which are usually sub-rented based on hourly usage rates."
          ] },
          { h: "Points to note" },
          { list: [
            "The policy is dated 7 December 2026 and does not state a separate effective date.",
            "The policy states that it is subject to amendment should the relevant policy change."
          ] },
          "This is a summary for general information. It does not say whether the exemption applies to a particular business; please read the policy itself."
        ],
        zh: [
          "马来西亚皇家关税局发布《服务税政策第 7/2026 号》，文件日期是 2026 年 12 月 7 日，MySST 公告栏在 2026 年 12 月 8 日列出。内容是《2018 年服务税条例》第一附表 K 组租赁服务的企业对企业（B2B）豁免。",
          { h: "背景" },
          "自 2025 年 7 月 1 日起，依《2018 年服务税（获豁免缴税人士）令》附表第 8 项，租赁服务提供者在符合规定条件下可享 B2B 豁免。这份政策说明财政部长对两种特定情况的决定。",
          { h: "情况一：资产性质已改变" },
          "B2B 豁免只限于转租同一项有形资产。出租的有形资产如果性质已改变，就不获豁免。",
          "政策里的例子：A 把土地租给 B，B 在这块地上建了楼，把楼宇租给 C，另外把空地租给 D。",
          { list: [
            "B 把楼宇租给 C，不可以用 B2B 豁免，因为土地和楼宇是不同的有形资产。B 须就楼宇的租金收取服务税。",
            "B 只可就租给 C 的楼宇占地面积，以及租给 D 的空地，享有 B2B 豁免。B 没有出租的面积不可享豁免。"
          ] },
          { h: "情况二：临时空间租期少于 6 个月" },
          "转租临时空间，租期须 6 个月或以上才可享 B2B 豁免；少于 6 个月不获豁免。",
          "政策里的例子：XYZ 公司租下一座商场，把公共区域的一部分转租作临时摊位，通常租期少于 30 天，用于特定活动或节目。这些摊位不获 B2B 豁免。",
          { list: [
            "活动礼堂、展览中心、多用途礼堂或其他类似场所的临时空间转租，同样处理。",
            "这项处理不适用于球场（court）租用，球场通常按小时收费转租。"
          ] },
          { h: "要留意的地方" },
          { list: [
            "文件日期是 2026 年 12 月 7 日，没有另外写生效日期。",
            "文件注明：政策如有改变，可再作修订。"
          ] },
          "本文只是一般资讯的摘要，不就个别企业是否适用作出结论，请以政策原文为准。"
        ]
      },
      sources: [
        { label: { en: "Royal Malaysian Customs Department: Service Tax Policy No. 7/2026, 7 December 2026 (PDF)", zh: "马来西亚皇家关税局：服务税政策第 7/2026 号，2026 年 12 月 7 日（PDF，英文）" }, url: "https://pub-359af8e1f79c472292a7e44ec60f3027.r2.dev/Service%20Tax%20Policy/EN/STP%20No.7-2026%20(Rental%20or%20Leasing)%2007%20December%202026.pdf" },
        { label: { en: "MySST: Service Tax Policy page", zh: "MySST：服务税政策页" }, url: "https://mysst.customs.gov.my/service-tax-policy/" },
        { label: { en: "MySST: Announcements (8 December 2026)", zh: "MySST：公告栏（2026 年 12 月 8 日）" }, url: "https://mysst.customs.gov.my/announcements/" }
      ]
    },
    /*
     * DRAFT written 2026-12-13 by the scheduled intake review. Text-only: the Drive intake folder
     * 2026-12-09 held only the note file (2026-12-09_aca-machinery-ict-equipment.md); the image it names
     * was not there, so this draft has no image. Every point was read on 2026-12-13 in the gazette
     * P.U. (A) 403/2026 (AGC PDF, 11 pages, Malay and English) and on the AGC P.U.(A) list page.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "accelerated-capital-allowance-machinery-ict-pua-403-2026",
      topic: "income-tax",
      status: "published",
      published: "2026-12-13",
      reviewed: "2026-12-13",
      title: {
        en: "Accelerated capital allowance for machinery and equipment, including ICT equipment (P.U. (A) 403/2026)",
        zh: "机器和设备（包括 ICT 设备）的加速资本津贴：P.U.(A) 403/2026"
      },
      summary: {
        en: "Rules gazetted on 3 December 2026 give an initial allowance of one-fifth and an annual allowance of two-fifths on qualifying purchases made from 11 October 2025 to 31 December 2030.",
        zh: "2026 年 12 月 3 日刊宪的规则：2025 年 10 月 11 日至 2030 年 12 月 31 日期间的合格购买，初始津贴五分之一，年度津贴五分之二。"
      },
      body: {
        en: [
          "The Income Tax (Accelerated Capital Allowance) (Machinery and Equipment including Information and Communication Technology Equipment) Rules 2026, P.U. (A) 403/2026, were made on 12 November 2026 under paragraph 154(1)(b) of the Income Tax Act 1967, read with paragraphs 10 and 15 of Schedule 3, and published in the Federal Government Gazette on 3 December 2026. The Rules are deemed to have come into operation on 11 October 2025.",
          { h: "Who may claim" },
          "A person resident in Malaysia who has incurred qualifying capital expenditure in the basis period for a year of assessment, from a business source, on the purchase of machinery and equipment, including information and communication technology (ICT) equipment, for use in that business (rule 3(1)).",
          { h: "The allowances" },
          { list: [
            "Initial allowance: one-fifth of the qualifying capital expenditure (rule 5).",
            "Annual allowance: two-fifths of the qualifying capital expenditure (rule 6)."
          ] },
          { h: "Conditions on the purchase" },
          { list: [
            "The purchase must be made within the period 11 October 2025 to 31 December 2030 (rule 3(2)(c)).",
            "Machinery: only heavy machinery or general machinery that is locally manufactured by a manufacturer licensed, or exempted from a licence, for a manufacturing activity under the Industrial Co-ordination Act 1975 (rule 3(2)(a)).",
            "Equipment, including ICT equipment: the purchase includes the consultation and licensing fee and any payment related to the development of customised computer software (rule 3(2)(b)).",
            "ICT equipment means the items listed in the Schedule to the Rules: access control system, banking system, bar code equipment, burster or decollator, cable and connector, computer-aided design, computer-aided manufacturing, computer-aided engineering, card reader, computer and component, central processing unit, storage, screen, printer, scanner or reader, accessories, communication and network, and software system or software package."
          ] },
          { h: "Hire purchase" },
          "Where the expenditure is incurred under a hire purchase agreement, the person is treated as the owner, and the qualifying capital expenditure for a basis period is the capital portion of the instalment payments made in that basis period (rule 4).",
          { h: "When the Rules do not apply" },
          "Under rule 7, the Rules do not apply if, in respect of the qualifying capital expenditure, the person:",
          { list: [
            "has been granted investment tax allowance under the Promotion of Investments Act 1986;",
            "has claimed reinvestment allowance under Schedule 7A to the Act;",
            "has claimed investment allowance for the service sector under Schedule 7B to the Act;",
            "has claimed a deduction under any rules made under section 154 of the Act, except the audit expenditure rules (P.U. (A) 129/2006) and the secretarial fee and tax filing fee rules (P.U. (A) 162/2020); or",
            "has been granted an exemption under paragraph 127(3)(b) or subsection 127(3A) of the Act in relation to statutory income equivalent to part or all of that expenditure."
          ] },
          "The Rules do not state a ringgit cap. This is a summary for general information. It does not say whether a particular purchase or business qualifies; please read the gazetted Rules."
        ],
        zh: [
          "《2026 年所得税（加速资本津贴）（机器及设备包括资讯与通讯科技设备）规则》，编号 P.U.(A) 403/2026，依《1967 年所得税法令》第 154(1)(b) 条（连同附表 3 第 10 段和第 15 段）于 2026 年 11 月 12 日订立，2026 年 12 月 3 日在联邦政府宪报刊登。规则视为自 2025 年 10 月 11 日起生效。",
          { h: "谁可以申请" },
          "马来西亚居民，在某个课税年的基期内，为自己的业务购买机器及设备（包括资讯与通讯科技 ICT 设备）供业务使用，因而产生合格资本开支（第 3(1) 条）。",
          { h: "津贴" },
          { list: [
            "初始津贴：合格资本开支的五分之一（第 5 条）。",
            "年度津贴：合格资本开支的五分之二（第 6 条）。"
          ] },
          { h: "购买的条件" },
          { list: [
            "须在 2025 年 10 月 11 日至 2030 年 12 月 31 日期间购买（第 3(2)(c) 条）。",
            "机器：只限本地制造的重型机器或一般机器，而且制造商是依《1975 年工业协调法令》持有制造执照或获豁免执照的（第 3(2)(a) 条）。",
            "设备（包括 ICT 设备）：购买包括咨询费和许可费，以及与开发定制电脑软件有关的付款（第 3(2)(b) 条）。",
            "ICT 设备指规则附表所列的项目：门禁控制系统、银行系统、条码设备、分纸或分页设备、电缆及连接器、电脑辅助设计、电脑辅助制造、电脑辅助工程、读卡器、电脑及零件、中央处理器、储存、屏幕、打印机、扫描器或读取器、配件、通讯及网络、软件系统或软件配套。"
          ] },
          { h: "租购（分期付款）" },
          "以租购协议购买的，买方视为拥有人；每个基期的合格资本开支，按该基期内所付分期款项的本金部分计算（第 4 条）。",
          { h: "规则不适用的情况" },
          "依第 7 条，就该笔合格资本开支而言，有以下任何一种情况的，规则不适用：",
          { list: [
            "已获《1986 年投资促进法令》下的投资税津贴；",
            "已申索所得税法令附表 7A 的再投资津贴；",
            "已申索附表 7B 的服务业投资津贴；",
            "已按依第 154 条订立的任何规则申索扣除，但审计费规则（P.U.(A) 129/2006）和秘书费与报税费规则（P.U.(A) 162/2020）除外；或",
            "已依第 127(3)(b) 条或第 127(3A) 条，就相等于该开支部分或全部的法定收入获得豁免。"
          ] },
          "规则没有写金额上限。本文只是一般资讯的摘要，不就个别购买或企业是否符合资格作出结论，请以宪报原文为准。"
        ]
      },
      sources: [
        { label: { en: "Federal Government Gazette P.U. (A) 403/2026, 3 December 2026 (PDF, Attorney General’s Chambers)", zh: "联邦政府宪报 P.U.(A) 403/2026，2026 年 12 月 3 日（PDF，总检察署，马来文及英文）" }, url: "https://lom.agc.gov.my/ilims/upload/portal/akta/outputp/3847121/PUA%20403_2026.pdf" },
        { label: { en: "Attorney General’s Chambers: P.U.(A) list", zh: "总检察署：P.U.(A) 列表" }, url: "https://lom.agc.gov.my/subsid.php?type=pua&lang=BI" }
      ]
    },
    /*
     * DRAFT written 2026-12-02 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-02_hasil-po-quotation-stamp-duty-refund.jpg, made with Grok). Every point was read in the
     * HASiL media statement PDFs HASiL/2026/12/01-59 and HASiL/2026/11/29-57 on 2026-12-02.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "stamp-duty-po-quotation-refund",
      topic: "income-tax",
      status: "published",
      published: "2026-12-13",
      reviewed: "2026-12-13",
      image: {
        src: "assets/img/knowledge/stamp-duty-po-quotation-refund.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: HASiL media statement of 1 December 2026. Stamp duty, including any penalty, paid on purchase orders and quotations stamped through STSDS between 1 January and 28 November 2026 can be refunded through e-Duti Setem.",
          zh: "图解：HASiL 2026 年 12 月 1 日媒体声明：2026 年 1 月 1 日至 11 月 28 日通过 STSDS 盖印、已缴清印花税（包括罚款）的 PO 和报价单，可通过 e-Duti Setem 申请退款。"
        }
      },
      title: {
        en: "Stamp duty paid on purchase orders and quotations can be refunded (HASiL, 1 December 2026)",
        zh: "已缴印花税的 PO、报价单可申请退款（HASiL，2026 年 12 月 1 日）"
      },
      summary: {
        en: "Stamp duty and any penalty already paid on POs and quotations stamped through STSDS from 1 January to 28 November 2026 can be claimed back through e-Duti Setem.",
        zh: "2026 年 1 月 1 日至 11 月 28 日通过 STSDS 盖印的 PO 和报价单，已缴的印花税和罚款可以通过 e-Duti Setem 申请退回。"
      },
      body: {
        en: [
          "On 1 December 2026 the Inland Revenue Board of Malaysia (HASiL) issued media statement HASiL/2026/12/01-59. It follows HASiL's statement of 29 November 2026 that purchase orders (POs) and quotations issued in the ordinary course of business, for the purchase and delivery of goods or services, are not subject to stamp duty.",
          { h: "Who can apply for a refund" },
          "Duty payers who have paid stamp duty, including any penalty imposed, on these documents may apply for a refund through the e-Duti Setem system, subject to both of these conditions:",
          { list: [
            "the PO or quotation was stamped through the Stamp Duty Self-Assessment System (STSDS) between 1 January 2026 and 28 November 2026; and",
            "the stamp duty, including any penalty imposed, on the PO or quotation has been paid."
          ] },
          { h: "Points to note" },
          { list: [
            "Only POs and quotations issued in the ordinary course of business are covered.",
            "The statement does not give an application deadline or a processing time.",
            "Enquiries can be made through HASiL's official channels: Hasil Contact Centre (03-8911 1000), HASiL Live Chat, HAFY Tax Assist, e-Janji Temu video consultation, or the customer feedback form."
          ] },
          "This is a summary of the HASiL statement, which is in Malay; please read the statement itself."
        ],
        zh: [
          "马来西亚内陆税收局（HASiL）在 2026 年 12 月 1 日发出媒体声明 HASiL/2026/12/01-59，承接 2026 年 11 月 29 日的声明：在一般业务往来中、为购买及交付货品或服务而发出的采购单（PO）和报价单，不须缴印花税。",
          { h: "谁可以申请退款" },
          "已经为这些文件缴付印花税（包括任何罚款）的缴税人，可以通过 e-Duti Setem 系统申请退款，但须同时符合以下两项条件：",
          { list: [
            "该 PO 或报价单是在 2026 年 1 月 1 日至 2026 年 11 月 28 日期间，通过印花税自行评税系统（STSDS）盖印；以及",
            "该 PO 或报价单的印花税，包括任何罚款，已经缴清。"
          ] },
          { h: "要留意的地方" },
          { list: [
            "只限一般业务往来中发出的 PO 和报价单。",
            "声明没有写申请截止日期，也没有写处理需要多久。",
            "有疑问可通过 HASiL 官方渠道查询：Hasil Contact Centre（03-8911 1000）、HASiL Live Chat、HAFY Tax Assist、e-Janji Temu 视频咨询或客户反馈表格。"
          ] },
          "本文只是 HASiL 声明的摘要，声明原文是马来文，请以原文为准。"
        ]
      },
      sources: [
        { label: { en: "HASiL media statement HASiL/2026/12/01-59, 1 December 2026 (PDF, in Malay)", zh: "HASiL 媒体声明 HASiL/2026/12/01-59，2026 年 12 月 1 日（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/20261201_Kenyataan-Media-HASiL-1-Disember-2026_PERMOHONAN-BAYARAN-BALIK-DUTI-SETEM-BAGI-PO.pdf" },
        { label: { en: "HASiL media statement HASiL/2026/11/29-57, 29 November 2026 (PDF, in Malay)", zh: "HASiL 媒体声明 HASiL/2026/11/29-57，2026 年 11 月 29 日（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/20261129-Kenyataan-Media-HASiL-29-November-2026_Layanan-Duti-Setem-bagi-Purchase-Order-dan-Sebut-Harga.pdf" }
      ]
    },
    /*
     * DRAFT written 2026-12-02 by the scheduled intake review. Image from the Drive intake folder
     * (2026-12-01_hasil-cp500-penalty-concession-ya2026.jpg, made with Grok). Every point was read in the
     * HASiL media statement PDFs HASiL/2026/11/30-58 and HASiL/2026/01/05-02 on 2026-12-02.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "cp500-penalty-concession-ya2026",
      topic: "income-tax",
      status: "published",
      published: "2026-12-13",
      reviewed: "2026-12-13",
      image: {
        src: "assets/img/knowledge/cp500-penalty-concession-ya2026.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: HASiL media statement of 30 November 2026. The CP500 penalty concession for individuals with employment income remains in force for year of assessment 2026.",
          zh: "图解：HASiL 2026 年 11 月 30 日媒体声明：有受雇收入个人的 CP500 免罚优惠，2026 课税年继续有效。"
        }
      },
      title: {
        en: "CP500 penalty concession for individuals with employment income stays in force for YA 2026 (HASiL, 30 November 2026)",
        zh: "受薪人士 CP500 免罚优惠，2026 课税年继续有效（HASiL，2026 年 11 月 30 日）"
      },
      summary: {
        en: "HASiL's recent CP500 reminder emails do not change the concession announced on 5 January 2026: no penalty for unpaid CP500 instalments for YA 2026 for individuals with employment income.",
        zh: "HASiL 最近发出的 CP500 提醒电邮不影响 2026 年 1 月 5 日宣布的优惠：有受雇收入的个人，2026 课税年没缴 CP500 分期不会被罚。"
      },
      body: {
        en: [
          "On 30 November 2026 the Inland Revenue Board of Malaysia (HASiL) issued media statement HASiL/2026/11/30-58. It says the penalty concession on CP500 instalments for individuals receiving employment income, announced on 5 January 2026, remains in force for year of assessment (YA) 2026.",
          { h: "Why HASiL issued the statement" },
          "HASiL recently emailed CP500 instalment reminders to all CP500 notice recipients, including taxpayers given the concession. It issued the statement to avoid confusion and apologised for the confusion the emails caused.",
          { h: "HASiL's two clarifications" },
          { list: [
            "Individuals who receive only employment income do not need to pay CP500 instalments and may disregard the CP500 notice and the reminder email.",
            "Individuals who receive employment income and income from other sources, such as rent, interest and royalties, will not be penalised if they do not pay CP500 instalments for YA 2026. HASiL still encourages voluntary payment, to reduce the tax balance to be settled later."
          ] },
          { h: "From the 5 January 2026 statement" },
          { list: [
            "HASiL/2026/01/05-02 describes the concession as a transition period for CP500 compliance for YA 2026.",
            "Taxpayers are advised to update how they report their income in the income tax return (BNCP) for YA 2025, to avoid receiving CP500 instalment instructions in future."
          ] },
          "Both statements describe the concession for YA 2026; neither mentions arrangements for later years. This is a summary of the HASiL statements, which are in Malay; please read the statements themselves."
        ],
        zh: [
          "马来西亚内陆税收局（HASiL）在 2026 年 11 月 30 日发出媒体声明 HASiL/2026/11/30-58，说明：2026 年 1 月 5 日宣布的、针对有受雇收入个人的 CP500 分期免罚优惠，2026 课税年继续有效。",
          { h: "为什么发这份声明" },
          "HASiL 最近向所有 CP500 通知收件人发出分期付款提醒电邮，其中也包括已获这项优惠的纳税人。为了避免混淆，HASiL 发出这份声明，并为电邮造成的混淆致歉。",
          { h: "HASiL 的两点说明" },
          { list: [
            "只有受雇收入的个人：不需要缴 CP500 分期，可以不理会 CP500 通知和提醒电邮。",
            "有受雇收入，另外还有租金、利息、版税等其他来源收入的个人：2026 课税年没有缴 CP500 分期，不会被罚款。不过 HASiL 鼓励自愿缴付，以减少日后要缴清的税款余额。"
          ] },
          { h: "2026 年 1 月 5 日声明里的说明" },
          { list: [
            "HASiL/2026/01/05-02 把这项优惠称为 2026 课税年 CP500 的过渡期。",
            "声明提醒纳税人在 2025 课税年所得税报税表（BNCP）里更新收入申报，以免将来再收到 CP500 分期指示。"
          ] },
          "两份声明讲的都是 2026 课税年的优惠，没有提到之后年份的安排。本文只是 HASiL 声明的摘要，声明原文是马来文，请以原文为准。"
        ]
      },
      sources: [
        { label: { en: "HASiL media statement HASiL/2026/11/30-58, 30 November 2026 (PDF, in Malay)", zh: "HASiL 媒体声明 HASiL/2026/11/30-58，2026 年 11 月 30 日（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/20261130-Kenyataan-Media-HASiL-30-November-2026_KONSESI-PENALTI-CP500.pdf" },
        { label: { en: "HASiL media statement HASiL/2026/01/05-02, 5 January 2026 (PDF, in Malay)", zh: "HASiL 媒体声明 HASiL/2026/01/05-02，2026 年 1 月 5 日（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/20260105-kenyataan-media-hasil-konsesi-pengenaan-penalti-cp500-bg-individu-yg-menerima-pendapatan-penggajian.pdf" }
      ]
    },
    /*
     * DRAFT written 2026-11-30 by the scheduled intake review. Image from the Drive intake folder
     * (2026-11-30_hasil-po-quotation-stamp-duty.jpg, made with Grok). Every point was read in the
     * HASiL media statement PDF HASiL/2026/11/29-57 and on the HASiL Media Release page on 2026-11-30.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "stamp-duty-purchase-orders-quotations",
      topic: "income-tax",
      status: "published",
      published: "2026-12-13",
      reviewed: "2026-12-13",
      image: {
        src: "assets/img/knowledge/stamp-duty-po-quotation.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: HASiL media statement of 29 November 2026. Purchase orders and quotations issued in the ordinary course of business are not subject to stamp duty, effective immediately.",
          zh: "图解：HASiL 2026 年 11 月 29 日媒体声明：一般业务往来中发出的采购单和报价单不须缴印花税，即日生效。"
        }
      },
      title: {
        en: "Purchase orders and quotations: no stamp duty (HASiL, 29 November 2026)",
        zh: "采购单（PO）与报价单不须缴印花税（HASiL，2026 年 11 月 29 日）"
      },
      summary: {
        en: "HASiL says POs and quotations issued in the ordinary course of business are not subject to stamp duty and need not be stamped. Effective immediately, including earlier documents.",
        zh: "HASiL 宣布：一般业务往来中发出的 PO 和报价单不须缴印花税，也不须拿去盖印。即日生效，之前发出的也适用。"
      },
      body: {
        en: [
          "On 29 November 2026 the Inland Revenue Board of Malaysia (HASiL) issued media statement HASiL/2026/11/29-57 on the stamp duty treatment of purchase orders (POs) and quotations, responding to concern and confusion in the business community.",
          { h: "The principle" },
          "HASiL restates that stamp duty on a document depends on its content and legal effect, not merely on its name or title.",
          { h: "What the Government has agreed" },
          { list: [
            "All POs and quotations issued in the ordinary course of business are not subject to stamp duty.",
            "There is no need to submit these POs and quotations to HASiL for stamping or endorsement.",
            "The treatment takes effect immediately and also applies to all POs and quotations issued before the date of the statement."
          ] },
          { h: "Points to note" },
          { list: [
            "The treatment covers POs and quotations issued in the ordinary course of business.",
            "According to the statement, a PO or quotation usually contains details such as type, quantity, specifications, price, and payment and delivery terms.",
            "Anyone unsure about the stamp duty treatment of a document is encouraged to seek guidance from HASiL (Hasil Contact Centre 03-8911 1000).",
            "HASiL says the measure also supports a smooth move to the stamp duty self-assessment system."
          ] },
          "The statement does not mention an amendment to the law or a gazette notification, and it gives no rates or penalty amounts. This is a summary of the HASiL statement, which is in Malay; please read the statement itself."
        ],
        zh: [
          "马来西亚内陆税收局（HASiL）在 2026 年 11 月 29 日发出媒体声明 HASiL/2026/11/29-57，回应商界对采购单（PO）和报价单印花税的担忧和混淆。",
          { h: "原则" },
          "HASiL 重申：一份文件要不要缴印花税，看的是它的内容和法律效力，不只是文件的名称或标题。",
          { h: "政府同意的处理方式" },
          { list: [
            "在一般业务往来中发出的所有 PO 和报价单，不须缴印花税。",
            "这些 PO 和报价单不须提交 HASiL 办理盖印或背书。",
            "即日生效，也适用于声明日期之前已经发出的所有 PO 和报价单。"
          ] },
          { h: "要留意的地方" },
          { list: [
            "范围是一般业务往来中发出的 PO 和报价单。",
            "声明说，PO 或报价单一般会列明种类、数量、规格、价格、付款条款和交货条款。",
            "对某份文件的印花税处理有疑问的，声明鼓励向 HASiL 寻求指引（Hasil Contact Centre 03-8911 1000）。",
            "HASiL 表示，这项措施也是为了顺利过渡到印花税自行评税制度。"
          ] },
          "声明没有提到修改法令或宪报，也没有写任何税率或罚款金额。本文只是 HASiL 声明的摘要，声明原文是马来文，请以原文为准。"
        ]
      },
      sources: [
        { label: { en: "HASiL media statement HASiL/2026/11/29-57, 29 November 2026 (PDF, in Malay)", zh: "HASiL 媒体声明 HASiL/2026/11/29-57，2026 年 11 月 29 日（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/20261129-Kenyataan-Media-HASiL-29-November-2026_Layanan-Duti-Setem-bagi-Purchase-Order-dan-Sebut-Harga.pdf" },
        { label: { en: "HASiL Media Release page for the statement", zh: "HASiL 官网该声明的媒体发布页" }, url: "https://www.hasil.gov.my/en/butiran-media/?item=a2VueWF0YWFuX21lZGlhfDIyNA==" }
      ]
    },
    /*
     * DRAFT written 2026-11-30 by the scheduled intake review. Image from the Drive intake folder
     * (2026-11-30_paternity-leave.jpg, made with Grok). Read on 2026-11-30: Employment Act 1955 updated
     * text (JTKSM PDF), Act A1651 (AGC PDF), P.U.(B) 394/2022 (JTKSM PDF) and the JTKSM FAQ PDF.
     * `published` is a placeholder: set it to the real date when the Owner says "publish".
     */
    {
      slug: "paternity-leave-section-60fa",
      topic: "guides",
      status: "published",
      published: "2026-12-13",
      reviewed: "2026-12-13",
      image: {
        src: "assets/img/knowledge/paternity-leave-s60fa.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: statutory paternity leave under section 60FA of the Employment Act 1955: seven consecutive days at the ordinary rate of pay for each confinement, up to five confinements, in force from 1 January 2023.",
          zh: "图解：《1955 年雇佣法令》第 60FA 条法定陪产假：每次分娩连续 7 天、按普通工资率支付、最多 5 次分娩，2023 年 1 月 1 日起生效。"
        }
      },
      title: {
        en: "Paternity leave for married male employees (Employment Act, section 60FA)",
        zh: "已婚男员工的法定陪产假（雇佣法令第 60FA 条）"
      },
      summary: {
        en: "Seven consecutive days of paid leave for each confinement, up to five confinements. In force since 1 January 2023, with conditions on length of service and notice.",
        zh: "每次分娩连续 7 天有薪假，最多 5 次分娩。2023 年 1 月 1 日起生效，须符合服务年资和通知的条件。"
      },
      body: {
        en: [
          "The Employment (Amendment) Act 2022 [Act A1651] inserted section 60FA into the Employment Act 1955, giving married male employees paid paternity leave. Under P.U.(B) 394/2022, the Amendment Act came into operation on 1 January 2023.",
          { h: "The entitlement" },
          { list: [
            "Seven consecutive days of paid paternity leave at the employee's ordinary rate of pay for each confinement.",
            "Restricted to five confinements, irrespective of the number of spouses."
          ] },
          { h: "Conditions" },
          { list: [
            "He has been employed by the same employer for at least twelve months immediately before the leave starts.",
            "He has notified his employer of his spouse's pregnancy at least thirty days from the expected confinement (the JTKSM FAQ says at least 30 days before the birth), or as early as possible after the birth."
          ] },
          { h: "What counts as a confinement" },
          "Section 2 defines confinement as birth after at least 22 weeks of pregnancy, whether the child is alive or dead. Where two or more children are born at one confinement, it counts as one.",
          { h: "According to the JTKSM FAQ" },
          "The Labour Department's FAQ says the leave starts on the date the wife gives birth and is given continuously for seven days, and that rest days and public holidays fall within the seven days. The FAQ states that it is for public reference only and is not a legal authority.",
          { h: "Who it applies to" },
          "The Employment Act 1955 applies in Peninsular Malaysia and has been extended to the Federal Territory of Labuan. Section 60FA is not among the provisions disapplied to employees earning more than RM4,000 a month, so it applies regardless of wages. It does not apply to domestic employees. Sabah and Sarawak have their own labour ordinances, which are not covered here.",
          { h: "Penalty" },
          "Section 60FA does not set its own penalty. Section 99A provides a general penalty, on conviction, of a fine not exceeding RM50,000 for contravening a provision of the Act for which no penalty is provided. This is a maximum set by the court, not an automatic charge.",
          "This is a summary. Please read the Act itself, or contact JTKSM about a specific case."
        ],
        zh: [
          "《2022 年雇佣（修订）法令》[Akta A1651] 在《1955 年雇佣法令》中新增第 60FA 条，让已婚男员工享有有薪陪产假。根据 P.U.(B) 394/2022，修订法令自 2023 年 1 月 1 日起生效。",
          { h: "可以放几天" },
          { list: [
            "每次分娩可获连续 7 天有薪陪产假，按普通工资率支付。",
            "最多 5 次分娩，不论配偶人数。"
          ] },
          { h: "条件" },
          { list: [
            "请假开始前，已受雇于同一雇主至少 12 个月。",
            "已把配偶怀孕的事通知雇主：预产期前至少 30 天（法令英文原文是 at least thirty days from the expected confinement，劳工局 FAQ 写的是分娩前至少 30 天），或分娩后尽早通知。"
          ] },
          { h: "怎样才算一次分娩" },
          "法令第 2 条：怀孕至少 22 周后分娩，不论活产或死产。同一胎生两个或以上孩子，算一次。",
          { h: "据劳工局（JTKSM）FAQ" },
          "劳工局 FAQ 说明，陪产假从妻子分娩当天开始，须连续给 7 天；休息日和公共假期计入这 7 天。FAQ 写明它只供公众参考，不是可作为法律依据的文件。",
          { h: "适用范围" },
          "《1955 年雇佣法令》适用于西马（半岛），并已延伸至纳闽联邦直辖区。月薪超过 RM4,000 的员工不适用的条文里没有第 60FA 条，所以不论工资多少都适用。家庭佣工不适用第 60FA 条。沙巴和砂拉越有各自的劳工法令，本文不涉及。",
          { h: "罚则" },
          "第 60FA 条本身没有另订罚则。第 99A 条规定，违反本法令而没有另订罚则的，定罪后罚款不超过 RM50,000。这是法院可判的最高罚款，不是自动罚款。",
          "本文只是摘要。具体情况请阅读法令原文，或向劳工局（JTKSM）查询。"
        ]
      },
      sources: [
        { label: { en: "JTKSM: Employment Act 1955 (Act 265), updated text as at 1 January 2023 (PDF)", zh: "劳工局：《1955 年雇佣法令》（Akta 265），截至 2023 年 1 月 1 日的更新文本（PDF）" }, url: "https://jtksm.gov.my/sites/default/files/2023-11/Akta%20Kerja%201955%20%28Akta%20265%29.pdf" },
        { label: { en: "AGC: Employment (Amendment) Act 2022 [Act A1651] (PDF)", zh: "总检察署：《2022 年雇佣（修订）法令》[Akta A1651]（PDF）" }, url: "https://lom.agc.gov.my/ilims/upload/portal/akta/outputaktap/1731234_BI/A1651%20BI.pdf" },
        { label: { en: "P.U.(B) 394/2022: commencement on 1 January 2023 (PDF on the JTKSM site)", zh: "P.U.(B) 394/2022：2023 年 1 月 1 日生效（劳工局网站 PDF）" }, url: "https://jtksm.mohr.gov.my/sites/default/files/2023-03/60.%20P.U.%20%28B%29%20394_2022%20PENETAPAN%20%20PEMBATALAN%20PENETAPAN%20TARIKH%20KUAT%20KUASA%20AKTA%20KERJA%20%28PINDAAN%29%202022.pdf" },
        { label: { en: "JTKSM: FAQ on the Employment Act 1955 (Amendment) 2022 (PDF, in Malay)", zh: "劳工局：《1955 年雇佣法令（2022 年修订）》常见问题（PDF，马来文）" }, url: "https://jtksm.mohr.gov.my/sites/default/files/2023-02/FAQ%20Public%20Akta%20265(Pindaan)2022.pdf" }
      ]
    },
    /*
     * DRAFT written 2026-11-30 by the scheduled intake review. Image from the Drive intake folder
     * (2026-11-28_perkeso-vacancy-notice.jpg, made with Grok). Read on 2026-11-30: Act A1796 (AGC PDF),
     * P.U.(B) 391/2026 (AGC gazette PDF) and the PERKESO media statement of 4 December 2025 (PDF).
     * First published 2026-12-13.
     * UPDATED 2026-12-31 (Owner said "publish"): PERKESO's FAQ on section 45F (PDF on myfuturejobs.gov.my, 45
     * questions) and PERKESO's media statement of 12 December 2026 were read in full. Added who must report,
     * which posts, when and how; replaced the "no guidance found" and "two-year moratorium" paragraphs. The
     * exemptions are from the FAQ and the statement: no gazetted exemption order was found. Image replaced with
     * the Drive intake image 2026-12-29_perkeso-45f-vacancy-reporting-faq-rev.jpg (old image kept in
     * reference/perkeso-s45f-vacancy-notice-old-2026-12-31.jpg).
     * UPDATED 2027-01-01 (Owner approved): verified P.U.(A) 446/2026, pp. 5–7. Retired the old FAQ-only image from display; original asset retained.
     */
    {
      slug: "perkeso-section-45f-vacancy-notice",
      topic: "payroll-statutory",
      status: "published",
      published: "2026-12-13",
      reviewed: "2027-01-01",
      title: {
        en: "From 2 January 2027: employers must notify PERKESO of job vacancies and new positions (section 45F)",
        zh: "2027 年 1 月 2 日起：雇主须书面通知 PERKESO 职位空缺与新职位（第 45F 条）"
      },
      summary: {
        en: "Section 45F takes effect on 2 January 2027. The gazetted exemption order P.U.(A) 446/2026 exempts smaller employers and specified kinds of vacancies from pre-hire notification, but generally not foreign hires. PERKESO explains the reporting process through MYFutureJobs.",
        zh: "第 45F 条自 2027 年 1 月 2 日生效。正式宪报 P.U.(A) 446/2026 豁免小型雇主及指定职位的聘用前通报义务，但一般不适用于聘请外籍员工。PERKESO 另有 MYFutureJobs 通报流程指引。"
      },
      body: {
        en: [
          "The Employment Insurance System (Amendment) Act 2026 [Act A1796] was gazetted on 15 September 2026. Section 11 of the Amendment Act inserts a new section 45F into the Employment Insurance System Act 2017. Under P.U.(B) 391/2026, section 11 comes into operation on 2 January 2027; the rest of the Amendment Act came into operation on 1 October 2026.",
          { h: "What section 45F says" },
          { list: [
            "Before hiring someone to fill a job vacancy or new position, notify PERKESO in writing about the vacancy or position (section 45F(1)).",
            "After the vacancy or position is filled, notify PERKESO in writing within seven days (section 45F(3))."
          ] },
          "The Act sets out the general duty. The Employment Insurance System and Employment Services (Exemption) Order 2026 [P.U.(A) 446/2026], published on 29 December 2026 and effective from 2 January 2027, expressly exempts specified employers and vacancies from section 45F(1). The Order concerns the pre-hire duty, not an express exemption from subsection (3). PERKESO's December 2026 FAQ explains the process; it is guidance, not the text of the Order.",
          { h: "Who is exempt under the gazetted Order" },
          { list: [
            "Manufacturing employers with fewer than 75 employees, and employers in other sectors with fewer than 30 employees (paragraph 2(1)(a)). Industry classification follows the latest official MSIC; the FAQ counts local, foreign and contract employees under a contract of service (Q10).",
            "For employers meeting those thresholds, vacancies in MASCO major groups 5–9 are exempt under paragraph 2(1)(b).",
            "Vacancies for domestic employees (as defined by paragraph 2(4)(a)), and short-term contracts of up to three months (paragraph 2(1)(c)–(d)).",
            "Important: paragraph 2(3) overrides these exemptions when hiring a foreign employee. The Order's definition excludes specified permanent residents and other specified identity-card holders (paragraph 2(4)(b)); check the exact definition if relevant."
          ] },
          { h: "PERKESO FAQ: practical guidance and points to check" },
          { list: [
            "The FAQ identifies MASCO groups 1–4 (managers, professionals, technicians and associate professionals, clerical support workers) and permanent or longer-term positions at employers meeting the headcount thresholds (Q8–10). The Order uses a three-month exemption, so do not treat three calendar months and 90 days as interchangeable.",
            "FAQ Q17 describes reportable MASCO 5–9 jobs requiring certain diplomas, degrees or skills qualifications. Paragraph 2(1)(b) of the Order does not state that qualification exception. For such cases, check the official MASCO category, read the Order and confirm PERKESO's current implementation guidance before hiring.",
            "The FAQ also describes industrial training, apprenticeships, graduate trainees, promotions, internal transfers and secondments (Q8, Q14, Q16). A permanent appointment after a gap of more than 30 days from an earlier contract is treated as a new hire (Q14).",
            "Public sector employers and statutory bodies are not required to report according to the FAQ, but are encouraged to; government-linked companies (GLCs and GLICs) must report where applicable (Q6, Q7). These are FAQ guidance, separate from the Order's express categories."
          ] },
          { h: "When and how to report" },
          { list: [
            "Report by advertising the vacancy on the MYFutureJobs portal, which the FAQ describes as the official channel for notifying PERKESO (Q18). It is free (Q27).",
            "The FAQ says to report at least 14 working days before hiring (Q4). Urgent hiring is not exempt: the vacancy must still be reported before hiring, even if fewer than 14 working days are left (Q13).",
            "If an outside candidate is hired, report before the offer letter is issued (Q15).",
            "After the post is filled, update the filling status in the MYFutureJobs employer account (Q31). The Act says within seven days (section 45F(3)); the FAQ's wording is \"at least seven working days after\" the post is filled. Where the two differ, the Act is the law.",
            "One advertisement can cover up to 999 vacancies for the same post at the same work location, and stays active for up to 30 days (Q22)."
          ] },
          { h: "Penalty" },
          "An employer who contravenes section 45F(1) commits an offence and, on conviction, is liable to a fine not exceeding RM1,000 for a first offence, RM3,000 for a second offence, and RM5,000 for a third or subsequent offence. These are maximums set by the court, not automatic charges. Section 45F(4) states a penalty only for subsection (1); the seven-day notice under subsection (3) is still a legal duty. The FAQ adds that the offence may be compounded under section 77(1) at not more than 50% of the maximum fine, and that each case is assessed on its facts (Q42, Q43).",
          { h: "Enforcement" },
          "PERKESO's statement of 12 December 2026 says that in the early stage its focus is to guide employers through reminders, advice and a reasonable period to adjust, and that enforcement action will be a last resort for repeated or continuing cases. It does not state how long this stage lasts. An earlier statement of 4 December 2025, issued while the amendment was still a bill, spoke of an enforcement moratorium of up to two years; the December 2026 statement does not repeat that figure. Either way, under P.U.(B) 391/2026 section 45F is law from 2 January 2027.",
          "This is a summary for general information. Please read the Act, the gazetted Order, PERKESO's FAQ and PERKESO's official announcements; the FAQ says further guidance will be published on the PERKESO website (Q5)."
        ],
        zh: [
          "《2026 年就业保险制度（修订）法令》[Akta A1796] 于 2026 年 9 月 15 日宪报。修订法令第 11 条在《2017 年就业保险制度法令》中新增第 45F 条。根据 P.U.(B) 391/2026，第 11 条自 2027 年 1 月 2 日起生效；修订法令的其他条文已于 2026 年 10 月 1 日生效。",
          { h: "第 45F 条怎么写" },
          { list: [
            "雇人填补职位空缺或新职位之前，须书面通知 PERKESO（第 45F(1) 条）。",
            "空缺或新职位填补后，须在七天内书面通知 PERKESO（第 45F(3) 条）。"
          ] },
          "法令规定一般通报义务。2026 年 12 月 29 日刊登的《2026 年就业保险制度及就业服务（豁免）命令》[P.U.(A) 446/2026] 自 2027 年 1 月 2 日生效，明确豁免指定雇主和职位的第 45F(1) 条义务。该命令针对聘用前通报，并未明文豁免第 (3) 款的填补后通知。PERKESO 2026 年 12 月的常见问答（FAQ）是执行指引，不等同宪报原文。",
          { h: "正式宪报：哪些情况豁免聘用前通报" },
          { list: [
            "制造业雇主少于 75 名员工、其他行业雇主少于 30 名员工（命令第 2(1)(a) 段）。行业依据最新官方 MSIC 分类；FAQ 第 10 题说明，人数包括所有有雇佣合约的本地、外籍及合约员工。",
            "达到上述人数门槛的雇主，MASCO 第 5 至 9 大类职缺可获豁免（第 2(1)(b) 段）。",
            "符合第 2(4)(a) 段定义的家庭佣工职位，以及不超过三个月的短期合约职位（第 2(1)(c) 至 (d) 段）。",
            "重要：聘请外籍员工时，第 2(3) 段规定上述豁免不适用。命令另在第 2(4)(b) 段将指定永久居民及其他指定身份证持有人排除于该外籍员工定义之外；涉及这类情况须核对原文。"
          ] },
          { h: "PERKESO 常见问答：执行指引及须核对的情况" },
          { list: [
            "FAQ 第 8 至 10 题列出达到人数门槛的雇主中，MASCO 第 1 至 4 类（经理、专业人员、技术员及助理专业人员、文书支援人员）的长期或较长合约职位。正式命令的短期合约豁免是三个月，不能直接把三个日历月等同 90 天。",
            "FAQ 第 17 题指出，第 5 至 9 类职位若要求指定文凭、学位或技能证书等资格，仍须通报；但命令第 2(1)(b) 段并未列出该学历例外。这类情况应先核对官方 MASCO 类别、宪报原文，并向 PERKESO 确认最新执行口径。",
            "FAQ 也说明工业实习、学徒、毕业生培训、现有员工升职、内部调动及借调的处理（第 8、14、16 题）。前一份合约结束后相隔超过 30 天才转为长期聘用，按新聘用处理（第 14 题）。",
            "根据 FAQ，公共部门雇主及法定机构不强制通报，但鼓励照做；政府关联公司（GLC、GLIC）符合条件仍须通报（第 6、7 题）。这些是 FAQ 指引，不等同命令明文列出的豁免类别。"
          ] },
          { h: "什么时候报、怎么报" },
          { list: [
            "在 MYFutureJobs 网站刊登职缺广告，常见问答说这就是通知 PERKESO 的正式渠道（第 18 题），不收费（第 27 题）。",
            "常见问答写的是录用前至少 14 个工作日报告（第 4 题）。急聘也不豁免：就算剩下不到 14 个工作日，也须在录用前先报告（第 13 题）。",
            "如果录用的是外部人选，须在发出录用信之前报告（第 15 题）。",
            "职位填补后，在 MYFutureJobs 雇主账户更新填补状态（第 31 题）。法令写的是七天内（第 45F(3) 条）；常见问答的写法是职位填补后「至少七个工作日」。两者不一样的地方，以法令为准。",
            "一则广告可以包括同一职位、同一工作地点最多 999 个空缺，最长刊登 30 天（第 22 题）。"
          ] },
          { h: "罚则" },
          "违反第 45F(1) 条，定罪后：第一次罚款不超过 RM1,000；第二次不超过 RM3,000；第三次或以后不超过 RM5,000。这是法院可判的最高罚款，不是自动罚款。第 45F(4) 条只为第 (1) 款订了罚则；第 (3) 款的七天通知仍是法定义务。常见问答补充：这项罪行可依第 77(1) 条以和解罚款（kompaun）处理，金额不超过最高罚款的 50%，每宗个案会按事实评估（第 42、43 题）。",
          { h: "执法安排" },
          "PERKESO 2026 年 12 月 12 日的声明说，初期的重点是以提醒、咨询辅导和合理的调适时间来引导雇主，执法行动只作为最后手段，用在重复或持续不遵守的个案。声明没有写明这个阶段多长。较早一份 2025 年 12 月 4 日的声明（当时修订还在法案阶段）提过最长两年的执法宽限期；2026 年 12 月的声明没有再提这个数字。无论如何，根据 P.U.(B) 391/2026，第 45F 条自 2027 年 1 月 2 日起就是法律。",
          "本文只是一般资讯的摘要，请以法令原文、正式豁免命令、PERKESO 常见问答和正式公告为准；常见问答也说，进一步的指引会放在 PERKESO 网站（第 5 题）。"
        ]
      },
      sources: [
        { label: { en: "AGC: P.U.(A) 446/2026, Employment Insurance System and Employment Services (Exemption) Order 2026 (Federal Gazette, 29 December 2026, pp. 5–7)", zh: "总检察署：P.U.(A) 446/2026 就业保险制度及就业服务（豁免）命令（2026 年 12 月 29 日联邦宪报，第 5–7 页）" }, url: "https://lom.agc.gov.my/act-view.php?a=dHlwZT1wdWEmbGFuZ3VhZ2U9Qkkmbm89UC5VLiAoQSkgNDQ2LzIwMjZ8NTc4YTM3MmYwODY4MWM1ZTcwZTE2MzY5NmM1ODE1MjJjZmExMGZiYTNiMjAwM2VmOWU0NWE2NWRmYzZiZWE4NQ%3D%3D" },
        { label: { en: "AGC: Employment Insurance System (Amendment) Act 2026 [Act A1796] (PDF)", zh: "总检察署：《2026 年就业保险制度（修订）法令》[Akta A1796]（PDF）" }, url: "https://lom.agc.gov.my/ilims/upload/portal/akta/outputaktap/3696918_BI/Act%20A1796%20-%20EMPLOYMENT%20INSURANCE%20SYSTEM%20%28AMENDMENT%29%20ACT%202026.pdf" },
        { label: { en: "AGC: P.U.(B) 391/2026, commencement dates (Federal Gazette PDF, 30 September 2026)", zh: "总检察署：P.U.(B) 391/2026 生效日期令（联邦宪报 PDF，2026 年 9 月 30 日）" }, url: "https://lom.agc.gov.my/ilims/upload/portal/akta/outputp/3740538/PUB%20391_2026.pdf" },
        { label: { en: "PERKESO / MYFutureJobs: FAQ on section 45F of Act 800, Soalan Lazim Seksyen 45F Akta 800 (PDF, in Malay)", zh: "PERKESO / MYFutureJobs：第 45F 条常见问答 Soalan Lazim Seksyen 45F Akta 800（PDF，马来文）" }, url: "https://myfuturejobs.gov.my/wp-content/uploads/2026/12/FAQ-SEKSYEN-45F-AKTA-800.pdf" },
        { label: { en: "PERKESO media statement, 12 December 2026 (PDF, in Malay)", zh: "PERKESO 媒体声明，2026 年 12 月 12 日（PDF，马来文）" }, url: "https://www.perkeso.gov.my/images/kenyataan_media/2026/121226%20-%20PR%20Seksyen%2045F%20Final.pdf" },
        { label: { en: "PERKESO media statement, 4 December 2025 (PDF, in Malay)", zh: "PERKESO 媒体声明，2025 年 12 月 4 日（PDF，马来文）" }, url: "https://www.perkeso.gov.my/images/kenyataan_media/2025/041225%20-%20PR%20VER%20TKESK%20MORATORIUM%20AKTA%20800.pdf" }
      ]
    },
    /*
     * DRAFT written 2026-11-24 by the scheduled intake review. Image from the Drive intake folder
     * (2026-11-24_sst-jadual-b-5-6-7.jpg, made with Grok). Every point was read in the RMCD guide PDF
     * (dated 20 November 2026) and on the MySST home and Specific Guides pages on 2026-11-24. The
     * gazette P.U.(A) 303/2026 itself was not opened; its dates come from paragraph 1.2 of the guide.
     * Not approved yet: the Owner must say "publish".
     */
    {
      slug: "sst-schedule-b-items-5-6-7-raw-materials-exemption",
      topic: "sst",
      status: "published",
      published: "2026-11-26",
      reviewed: "2026-11-26",
      image: {
        src: "assets/img/knowledge/sst-schedule-b-5-6-7-guide.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: RMCD guide dated 20 November 2026 on the sales tax exemption for raw materials used by animal feed, fertiliser and pesticide manufacturers under Items 5, 6 and 7, Schedule B.",
          zh: "图解：关税局 2026 年 11 月 20 日指南，附表 B 第 5、6、7 项动物饲料、肥料、农药制造商原料销售税豁免。"
        }
      },
      title: {
        en: "Animal feed, fertiliser and pesticide manufacturers: sales tax exemption on raw materials (Schedule B, Items 5, 6 and 7)",
        zh: "饲料、肥料、农药制造商：原料销售税豁免（附表 B 第 5、6、7 项）"
      },
      summary: {
        en: "In force since 1 September 2026. The Customs Department issued its guide on 20 November 2026: who qualifies, the certificate, and the reports to keep.",
        zh: "2026 年 9 月 1 日起生效。关税局于 2026 年 11 月 20 日发布指南：谁适用、豁免证书怎么用、要准备哪些报告。"
      },
      body: {
        en: [
          "The Royal Malaysian Customs Department (RMCD) has issued a guide on the sales tax exemption under Items 5, 6 and 7, Schedule B of the Sales Tax (Persons Exempted from Payment of Tax) Order 2018. The guide is dated 20 November 2026, and MySST lists it under 23 November 2026.",
          "According to the guide, the three items were added by the Sales Tax (Persons Exempted from Payment of Tax) (Amendment) (No. 2) Order 2026 [P.U.(A) 303/2026], gazetted on 28 August 2026 and in force from 1 September 2026.",
          { h: "Who this is for" },
          "Manufacturers of animal feed (Item 5), fertiliser (Item 6) or pesticide (Item 7), approved by the Director General of Customs. The exemption covers raw materials approved by the Minister of Finance and used solely to make those products. The raw materials may be imported, purchased from a registered manufacturer, or transported from a licensed warehouse (section 65, Customs Act 1967), a licensed manufacturing warehouse (section 65A) or a free zone.",
          "The guide lists 19 raw materials for animal feed, 10 for fertiliser and 10 for pesticide, each with a tariff code. If the description or tariff code does not match the list, the manufacturer is not eligible, and RMCD does not accept requests to add materials to the list.",
          "Businesses that do not manufacture these products are not affected.",
          { h: "The exemption certificate" },
          { list: [
            "From 1 September 2026, applications are made through the MySST portal.",
            "At the date of application, the manufacturer must hold a valid Manufacturing Licence (ML) or a confirmation letter of exemption from manufacturing licence issued by MIDA.",
            "A valid certificate must be generated before the import, transport or purchase. The exemption cannot be used before the certificate takes effect.",
            "The certificate is valid for one year from its effective date. After it expires, a new application is needed.",
            "The exemption covers only the goods and quantities in the certificate. Goods or quantities can be added through MySST while the certificate is valid.",
            "The certificate number must be stated on the import declaration and on invoices for goods bought from registered manufacturers.",
            "The certificate cannot be used by an appointed third party, at another premises or by another entity."
          ] },
          { h: "Records and reports" },
          { list: [
            "Keep records of goods imported, transported or purchased with the exemption, available for inspection at any time.",
            "Prepare a CJ(P) Jadual B-01 report every three months from the certificate's effective date. It is signed by an authorised company officer and kept on file, and produced when a senior sales tax officer or audit officer asks for it.",
            "Exempted goods must not be disposed of, sold or transferred without written approval from the controlling Customs station."
          ] },
          { h: "If a condition is not met" },
          "The guide states that if a condition is not complied with, the exempted sales tax becomes due and payable on the date of non-compliance. It may be declared and paid using Form SST-ADM, and payment does not stop RMCD from taking legal action. The guide does not state a penalty amount.",
          "Fire, natural disaster, theft or loss involving the goods must be reported in writing to the controlling Customs division within 14 days, with a fire department, police or insurer's report. A winding-up, the appointment of a liquidator or receiver, or a civil claim, bankruptcy or business closure must also be notified in writing within 14 days.",
          "This is a summary of a Customs guide, written in Malay. Manufacturers should read the guide itself and confirm details with their controlling Customs division."
        ],
        zh: [
          "皇家马来西亚关税局（JKDM）发布了《2018 年销售税（获豁免缴税人士）令》附表 B 第 5、6、7 项的销售税豁免指南。指南日期是 2026 年 11 月 20 日，MySST 公告列表的日期是 2026 年 11 月 23 日。",
          "据指南所述，这三项由《2026 年销售税（获豁免缴税人士）（修订）（第 2 号）令》[P.U.(A) 303/2026] 加入，2026 年 8 月 28 日宪报，2026 年 9 月 1 日起生效。",
          { h: "适用对象" },
          "经关税总监批准、制造动物饲料（第 5 项）、肥料（第 6 项）或农药（第 7 项）的制造商。豁免的是财政部批准、并且只用于制造上述产品的原料。原料可以是进口、向注册制造商采购，或从持照货仓（1967 年关税法第 65 条）、持照制造货仓（第 65A 条）或自由区运出。",
          "指南列出动物饲料原料 19 项、肥料原料 10 项、农药原料 10 项，都附有税号。货品名称或税号与清单不符的，不能申请；清单以外的原料，也不能向关税局申请加入。",
          "不从事这三类制造的企业不受影响。",
          { h: "豁免证书" },
          { list: [
            "2026 年 9 月 1 日起，通过 MySST 平台申请。",
            "申请当天须持有有效的制造执照（ML），或 MIDA 发出的制造执照豁免确认信。",
            "进口、运输或采购之前，须已生成有效证书。证书生效之前不能使用豁免。",
            "证书有效期为生效日起一年，过期后须重新申请。",
            "豁免只限证书列明的货品和数量；证书有效期内，可以在 MySST 追加货品或数量。",
            "证书号码须写在进口申报表，以及向注册制造商采购的发票上。",
            "不可委托他人用自己的证书进口或采购，也不能给其他处所或其他实体使用。"
          ] },
          { h: "记录与报告" },
          { list: [
            "保存用豁免进口、运输或采购的货品记录，随时供检查。",
            "从证书生效日起，每三个月准备一份 CJ(P) Jadual B-01 报告，由公司获授权人员签署后存档；销售税高级官员或审计官员要求时提交。",
            "豁免货品未经负责管辖的关税站书面批准，不可处置、出售或转让。"
          ] },
          { h: "不符合条件时" },
          "指南写明，不遵守任何一项条件，被豁免的销售税在不遵守当天即到期应缴，可用 SST-ADM 表格申报缴付；缴付后关税局仍可依法采取行动。指南没有写明罚款金额。",
          "涉及豁免货品的火灾、天灾、失窃或遗失，须在 14 天内书面通知负责管辖的关税部门，并附消防局、警方或保险公司的报告。公司清盘、委任清盘人或接管人，或涉及民事诉讼、破产、停业等，也须在 14 天内书面通知。",
          "本文只是关税局指南的摘要，指南原文是马来文。制造商应阅读指南原文，并向负责管辖的关税部门确认细节。"
        ]
      },
      sources: [
        { label: { en: "RMCD: Sales Tax Exemption Guide under Items 5, 6 and 7, Schedule B, 20 November 2026 (PDF, in Malay)", zh: "关税局：附表 B 第 5、6、7 项销售税豁免指南，2026 年 11 月 20 日（PDF，马来文）" }, url: "https://pub-359af8e1f79c472292a7e44ec60f3027.r2.dev/Specific%20Guides/MS/PANDUAN%20JADUAL%20B-5%2C6%2C7%20PCJ%20P%202018.pdf" },
        { label: { en: "MySST: Specific Guides (download link for the guide)", zh: "MySST：Specific Guides 专项指南列表（指南下载链接）" }, url: "https://mysst.customs.gov.my/ms/specific-guides/" },
        { label: { en: "MySST home page: Latest Announcements (listed 23/11/2026)", zh: "MySST 首页：最新公告（列表日期 2026 年 11 月 23 日）" }, url: "https://mysst.customs.gov.my/" }
      ]
    },
    /*
     * DRAFT written 2026-11-19 by the scheduled intake review. Image from the Drive intake folder
     * (2026-11-18_sst-58a.jpg, made with Grok). Every point was read in the two RMCD PDFs and the
     * MySST Specific Guides page on 2026-11-19. Not approved yet: the Owner must say "publish".
     */
    {
      slug: "sst-58a-bunkering-sales-tax-exemption-guide",
      topic: "sst",
      status: "published",
      published: "2026-11-26",
      reviewed: "2026-11-19",
      image: {
        src: "assets/img/knowledge/sst-58a-bunkering-guide.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: RMCD guide Version 2.0 on the sales tax exemption for marine bunkering under Item 58A, Schedule A, dated 6 November 2026.",
          zh: "图解：关税局附表 A 第 58A 项船用燃油供应销售税豁免指南第 2.0 版，指南日期 2026 年 11 月 6 日。"
        }
      },
      title: {
        en: "Marine bunkering: updated sales tax exemption guide (Item 58A, Version 2.0)",
        zh: "船用燃油供应：销售税豁免指南更新（第 58A 项，第 2.0 版）"
      },
      summary: {
        en: "The Customs Department’s guide for approved bunkering operators is now Version 2.0, dated 6 November 2026. What changed from the 2021 version.",
        zh: "关税局给获批船舶加油业者的指南已更新为第 2.0 版，日期是 2026 年 11 月 6 日。整理它和 2021 年版本的差别。"
      },
      body: {
        en: [
          "The Royal Malaysian Customs Department (RMCD) has issued Version 2.0 of its guide on the sales tax exemption under Item 58A, Schedule A of the Sales Tax (Persons Exempted from Payment of Tax) Order 2018. The guide is dated 6 November 2026, and MySST lists the same publication date. The earlier version is dated 17 August 2021. The points below come from comparing the two guides.",
          { h: "Who this is for" },
          "Item 58A applies only to persons approved to carry out bunkering services under the Petroleum Development Act 1974. Businesses that do not supply bunker fuel to vessels are not affected by this update.",
          "The guide states that exemption applications are still made manually, until applications through the MySST system are introduced. The documents are submitted to the controlling Customs station, which is determined by the postcode of the business premises.",
          { h: "What changed" },
          { list: [
            "Goods: B24 very low sulphur fuel oil (subheading 2710.20.00 00) has been added. In the list of subheadings for diesel fuel, liquefied natural gas, lubricating oil and greases, 2710.19.4300 no longer appears, and 2710.19.4500 and 2710.19.4600 have been added.",
            "Application documents: besides the application form and the PDA 2 permission, applicants now submit the KPDN retail licence for scheduled controlled goods (CSA) and a purchase order or pro forma invoice from the supplier. The Customs approval letter for vessel supply activities, required by the 2021 version, is no longer in the list.",
            "Notice before bunkering: the operator must notify the Customs division where the fuel will be obtained, by email or letter, before carrying out bunkering.",
            "Reporting: the 2021 version required a monthly CJ(P) Jadual A-58A report, sent on or before the 10th of the following month. Version 2.0 requires the report to be completed for each bunkering service and kept as a record, and submitted to the controlling Customs station for inspection when a senior sales tax officer asks for it."
          ] },
          { h: "Eligible vessels" },
          { list: [
            "Vessels sailing from a port in Malaysia to a port abroad.",
            "Foreign vessels on international voyages.",
            "International fishing boats.",
            "Passenger ferries, cruise ships and tourist boats that call at foreign ports."
          ] },
          "Other vessels do not qualify under Item 58A. One of the exemption conditions is that the goods must be shown to have been delivered directly to the vessel concerned.",
          { h: "If a condition is not met" },
          "The guide states that if the approved person does not comply with any condition, the sales tax becomes due and payable on the date the condition was not complied with. The guide does not state a penalty amount.",
          "This is a summary of a Customs guide, written in Malay. Operators should read the guide itself and confirm details with their controlling Customs station."
        ],
        zh: [
          "皇家马来西亚关税局（JKDM）已发布《2018 年销售税（获豁免缴税人士）令》附表 A 第 58A 项销售税豁免指南的第 2.0 版。指南日期是 2026 年 11 月 6 日，MySST 上列出的发布日期相同。上一版的日期是 2021 年 8 月 17 日。以下重点是对照新旧两版整理的。",
          { h: "适用对象" },
          "第 58A 项只适用于依《1974 年石油发展法》获批经营船舶加油（bunkering）服务的人士。不向船只供应燃油的企业，不受这次更新影响。",
          "指南说明，在 MySST 系统开放申请之前，豁免申请仍以人工办理。文件交到负责管辖的关税站，由营业地址的邮区编号决定是哪一个站。",
          { h: "这次改了什么" },
          { list: [
            "豁免货品：新增 B24 极低硫燃料油（税号 2710.20.00 00）。柴油、液化天然气、润滑油和润滑脂的税号清单里，2710.19.4300 已不在其中，新增了 2710.19.4500 和 2710.19.4600。",
            "申请文件：除了申请表格和 PDA 2 准证，现在还要提交 KPDN 的管制货品零售执照（CSA），以及供应商的订单或形式发票。2021 年版要求的关税局船舶供应活动批准信，已不在清单内。",
            "作业前通知：开始加油作业之前，须用电邮或信函通知取得燃油所在地的关税部门。",
            "报告：2021 年版要求每月准备一份 CJ(P) Jadual A-58A 报告，在下一个月的 10 日或之前提交。第 2.0 版改为每一次加油服务都要填写报告并存档；销售税高级官员要求时，再交到负责管辖的关税站检查。"
          ] },
          { h: "可享豁免的船只" },
          { list: [
            "从马来西亚港口驶往国外港口的船只。",
            "国际航行中的外国船只。",
            "国际渔船。",
            "会停靠国外港口的客运渡轮、游轮和观光船。"
          ] },
          "其他船只不符合第 58A 项的资格。豁免条件之一，是必须证明货品直接送到有关船只。",
          { h: "不符合条件时" },
          "指南写明，获批人士不遵守任何一项条件，销售税在不遵守条件的当天即到期应缴。指南没有写明罚款金额。",
          "本文只是关税局指南的摘要，指南原文是马来文。业者应阅读指南原文，并向负责管辖的关税站确认细节。"
        ]
      },
      sources: [
        { label: { en: "RMCD: Sales Tax Exemption Guide under Item 58A, Schedule A, Version 2.0, 6 November 2026 (PDF, in Malay)", zh: "关税局：附表 A 第 58A 项销售税豁免指南，第 2.0 版，2026 年 11 月 6 日（PDF，马来文）" }, url: "https://pub-359af8e1f79c472292a7e44ec60f3027.r2.dev/Specific%20Guides/MS/Panduan%20Pengecualian%20Cukai%20Jualan%20Butiran%2058A%20Jadual%20A.pdf" },
        { label: { en: "RMCD: earlier guide under Item 58A, 17 August 2021 (PDF, in Malay)", zh: "关税局：第 58A 项指南旧版，2021 年 8 月 17 日（PDF，马来文）" }, url: "https://pub-359af8e1f79c472292a7e44ec60f3027.r2.dev/Specific%20Guides/MS/Panduan%20Butiran%2058A%20Jadual%20A.pdf" },
        { label: { en: "MySST: Specific Guides (lists both versions and their publication dates)", zh: "MySST：Specific Guides 专项指南列表（列出新旧两版和发布日期）" }, url: "https://mysst.customs.gov.my/specific-guides/" }
      ]
    },
    /*
     * Infographic articles added 2026-11-13. Images supplied by the Owner (made with Grok),
     * checked against the sources listed. Approved for publication by the Owner on 2026-11-13.
     * `image` is optional: { src, width, height, alt: { en, zh } }.
     */
    {
      slug: "cp500-missed-instalment-travel",
      topic: "income-tax",
      status: "published",
      published: "2026-11-13",
      reviewed: "2026-11-18",
      image: {
        src: "assets/img/knowledge/cp500-travel-restriction.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: a missed CP500 instalment does not by itself trigger a travel ban, but a 10% increase still applies.",
          zh: "图解：CP500 分期没缴不会因此被禁出国，但仍会被加征 10%。"
        }
      },
      title: {
        en: "CP500: a missed instalment does not by itself mean a travel ban",
        zh: "CP500 分期没缴，不会因此被禁止出国"
      },
      summary: {
        en: "What the Deputy Finance Minister told Parliament on 11 November 2026, and the penalties that still apply.",
        zh: "副财长 2026 年 11 月 11 日在国会的答复，以及仍然适用的罚款。"
      },
      body: {
        en: [
          "On 11 November 2026, Deputy Finance Minister Liew Chin Tong told the Dewan Rakyat that failing to pay CP500 instalments does not result in an overseas travel ban, because CP500 is not a final tax assessment. This article is based on news reports of that answer and on LHDN’s published information. It is a clarification, not a change in the law.",
          { h: "Why a missed instalment is not a tax debt yet" },
          { list: [
            "CP500 is an instalment notice based on an estimate.",
            "The actual tax is worked out when the income tax return is filed, and CP500 instalments already paid are deducted.",
            "Only if a balance remains after that, and is not paid by the deadline, does it become outstanding tax."
          ] },
          { h: "When a travel restriction can arise" },
          "According to the report, travel restrictions are applied by LHDN together with the Immigration Department against individuals or company directors who have outstanding tax, under section 104 of the Income Tax Act 1967 and section 22 of the Real Property Gains Tax Act 1976.",
          { h: "Penalties still apply" },
          { list: [
            "Instalments: LHDN’s offences and penalties page lists a 10% increase on instalments paid more than 30 days after the due date, under section 107B(3).",
            "Final tax: the same page lists a 10% increase on tax paid after 30 April (non-business income) or 30 June (business income), under section 103(3)."
          ] },
          { h: "Penalty exemption for year of assessment 2026" },
          "LHDN told The Star on 4 June 2026 that eligible taxpayers will not be penalised for year of assessment 2026 for failing to pay CP500 instalments on schedule. This covers individuals who have both employment income and other income such as rent, interest or royalties. It does not cover taxpayers whose income is entirely business, rental or other non-salaried income.",
          "To see where you stand, check MyTax or ask your tax agent."
        ],
        zh: [
          "2026 年 11 月 11 日，副财政部长刘镇东在下议院答复说，没有缴付 CP500 分期，不会导致被限制出国，因为 CP500 不是最终的税额评定。本文根据有关这项答复的新闻报道，以及 LHDN 公布的资料整理。这是一项澄清，法律本身没有改变。",
          { h: "为什么分期没缴还不算欠税" },
          { list: [
            "CP500 是按预估数额发出的分期缴税通知。",
            "实际税额要等提交所得税报税表之后才计算，已缴的 CP500 分期会从中扣除。",
            "重算之后仍有余额，而且过了期限还没缴，才算是拖欠税款。"
          ] },
          { h: "什么情况下才会被限制出境" },
          "根据报道，LHDN 会联同移民局，对拖欠税款的个人或公司董事实施出境限制，依据是《1967 年所得税法》第 104 条和《1976 年产业盈利税法》第 22 条。",
          { h: "罚款照样有" },
          { list: [
            "分期：LHDN 的「违例、罚款与处罚」页面列明，分期在到期日 30 天之后才缴，按第 107B(3) 条加征 10%。",
            "最终税款：同一页面列明，税款在 4 月 30 日（非生意收入）或 6 月 30 日（生意收入）之后才缴，按第 103(3) 条加征 10%。"
          ] },
          { h: "2026 课税年的罚款豁免" },
          "LHDN 在 2026 年 6 月 4 日回复《The Star》时说明，符合条件的纳税人在 2026 课税年没有按时缴付 CP500 分期，不会被罚。适用对象是同时有薪金收入和其他收入（例如租金、利息或版税）的个人。收入全部来自生意、租金或其他非薪金来源的纳税人不适用。",
          "想知道自己的情况，可以到 MyTax 查看，或咨询您的税务代理。"
        ]
      },
      sources: [
        { label: { en: "Malay Mail, 11 November 2026: report of the Dewan Rakyat answer", zh: "Malay Mail，2026 年 11 月 11 日：下议院答复的报道" }, url: "https://www.malaymail.com/news/malaysia/2026/11/11/taxpayers-behind-on-cp500-wont-be-barred-from-flying-yet-says-deputy-finance-minister/242800" },
        { label: { en: "The Star, 4 June 2026: LHDN on the CP500 penalty exemption", zh: "The Star，2026 年 6 月 4 日：LHDN 说明 CP500 罚款豁免" }, url: "https://www.thestar.com.my/news/nation/2026/06/04/lhdn-sheds-more-light-oncp500-penalty-exemption" },
        { label: { en: "LHDN: Offences, Fines and Penalties (Malay page, updated 25 June 2026)", zh: "LHDN：违例、罚款与处罚（马来文页面，2026 年 6 月 25 日更新）" }, url: "https://www.hasil.gov.my/perundangan/kesalahan-denda-dan-penalti/" }
      ]
    },
    {
      slug: "ssm-shareholder-share-capital-lodgement",
      topic: "guides",
      status: "published",
      published: "2026-11-13",
      reviewed: "2026-11-13",
      image: {
        src: "assets/img/knowledge/ssm-pd-11-2026.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: SSM Practice Directive 11/2026, lodge shareholder and share capital information by 14 January 2027.",
          zh: "图解：SSM Practice Directive 11/2026，股东与股本资料须在 2027 年 1 月 14 日前补交。"
        }
      },
      title: {
        en: "SSM: lodge shareholder and share capital information by 14 January 2027",
        zh: "SSM：股东与股本资料须在 2027 年 1 月 14 日前补交"
      },
      summary: {
        en: "Under SSM Practice Directive 11/2026, certain companies must lodge their shareholders’ and share capital information over the counter by 14 January 2027.",
        zh: "根据 SSM Practice Directive 11/2026，部分公司须在 2027 年 1 月 14 日前，到柜台补交股东与股本资料。"
      },
      body: {
        en: [
          "With the move to its new Corporate Registry System (CRS), SSM requires certain companies to update and lodge their members’ and share capital information. The points below are taken from Practice Directive No. 11/2026, as revised on 6 November 2026.",
          { h: "Who must lodge" },
          { list: [
            "A company with one class of share, multiple shareholders and multiple considerations (cash and otherwise than cash).",
            "A company with multiple classes of shares and multiple shareholders.",
            "Foreign companies."
          ] },
          "The Practice Directive does not apply to local public listed companies.",
          { h: "By when" },
          "Companies have six months, from 14 July 2026 to 14 January 2027, to lodge the information. The Registrar may extend this period if he considers it necessary.",
          { h: "How" },
          { list: [
            "Local companies use the forms in Annexure B. Foreign companies use Annexure C.",
            "Lodge over the counter at SSM’s Head Office or any SSM State Office.",
            "No fee is charged for this lodgement."
          ] },
          { h: "Do this first" },
          "SSM advises companies to complete this lodgement before making other updates, such as changes to the register of members, allotments of shares or changes to share capital.",
          "This lodgement is normally handled by your company secretary."
        ],
        zh: [
          "随着 SSM 改用新的 Corporate Registry System（CRS），部分公司需要更新并提交股东和股本资料。以下重点取自 Practice Directive No. 11/2026（2026 年 11 月 6 日修订版）。",
          { h: "哪些公司要办理" },
          { list: [
            "只有一种股份、有多名股东，而且股款同时包含现金和非现金对价的公司。",
            "有多种股份和多名股东的公司。",
            "外国公司。"
          ] },
          "这项指令不适用于本地上市公司。",
          { h: "期限" },
          "公司有六个月时间办理，从 2026 年 7 月 14 日到 2027 年 1 月 14 日。注册官认为有需要时，可以延长这段期限。",
          { h: "怎么办理" },
          { list: [
            "本地公司使用 Annexure B 的表格，外国公司使用 Annexure C。",
            "到 SSM 总部或任何一间州办事处的柜台提交。",
            "这项提交不收费。"
          ] },
          { h: "先办这一项" },
          "SSM 建议公司先完成这项补交，再办理其他更新，例如股东名册变更、配股或股本变更。",
          "这项提交通常由公司秘书办理。"
        ]
      },
      sources: [
        { label: { en: "SSM: Practice Directive No. 11/2026 (revised 6 November 2026, PDF)", zh: "SSM：Practice Directive No. 11/2026（2026 年 11 月 6 日修订，PDF）" }, url: "https://www.ssm.com.my/Pages/Legal_Framework/Document/New%20PD%2011%202026%2031072026%20-%20updated%2005.08.2026.pdf" },
        { label: { en: "SSM: Corporate Registry System (CRS) page, with Annexure B and C", zh: "SSM：Corporate Registry System（CRS）页面，含 Annexure B 和 C" }, url: "https://www.ssm.com.my/Pages/Services/Other-Services/CRS.aspx" }
      ]
    },
    {
      slug: "monthly-employer-payments-15th",
      topic: "payroll-statutory",
      status: "published",
      published: "2026-11-13",
      reviewed: "2026-11-18",
      image: {
        src: "assets/img/knowledge/monthly-payments-15th.jpg", width: 1080, height: 1440,
        alt: {
          en: "Infographic: monthly employer payments due by the 15th of the following month: PCB, EPF, SOCSO, EIS and the HRD levy.",
          zh: "图解：雇主每月缴款须在次月 15 日前完成：PCB、EPF、SOCSO、EIS 和 HRDF 征费。"
        }
      },
      title: {
        en: "Monthly employer payments: due by the 15th",
        zh: "雇主每月缴款：次月 15 日前"
      },
      summary: {
        en: "PCB, EPF, SOCSO and EIS for each month’s wages are due by the 15th of the following month.",
        zh: "每个月薪金的 PCB、EPF、SOCSO 和 EIS，都要在下一个月的 15 日前缴付。"
      },
      body: {
        en: [
          "This is a standing monthly reminder, not a new rule. For each month’s wages, the payments below are due by the 15th of the following month.",
          { list: [
            "PCB (monthly tax deduction): LHDN requires employers to remit the amount deducted on or before the 15th day of the following month.",
            "EPF: contributions for a month’s wages must be paid on or before the 15th of the following month.",
            "SOCSO: PERKESO requires contributions for any month to be paid no later than the 15th day of the following month.",
            "EIS: paid to PERKESO on the same monthly schedule.",
            "HRD Corp levy: applies only to employers registered with HRD Corp. Its levy calculation guideline shows the same deadline, the 15th of the following month."
          ] },
          { h: "Example" },
          "For October wages, the payments above are due by 15 November.",
          { h: "If a payment is late" },
          "Each agency applies its own charge. The rules below are as published by the agencies. What is charged in a real case depends on how late the payment is and how much is outstanding.",
          { list: [
            "PCB: LHDN’s guideline GPHDN 1/2024 (paragraph 3.4) states that an employer who fails to comply with rule 10(1) of the MTD Rules commits an offence and, on conviction, can be fined between RM200 and RM20,000, imprisoned for up to six months, or both.",
            "EPF: a late payment charge at the lower of the Simpanan Konvensional and Simpanan Shariah dividend rates for that year, plus 1%. The minimum charge is RM10 and it is rounded up to the next ringgit. If the contribution is still unpaid after the month in which it was due, dividend is charged as well.",
            "EPF offences: failing to pay contributions by the 15th is an offence under section 43(2) of the EPF Act (up to three years’ imprisonment, a fine of up to RM10,000, or both). Deducting the employee’s share from wages and not paying it to EPF is a separate, heavier offence under section 48(3) (up to six years’ imprisonment, a fine of up to RM20,000, or both).",
            "SOCSO: interest at 6% a year for each day the contribution remains unpaid.",
            "EIS: interest at 6% a year for each day of delay. For each employee, interest of less than RM5 is charged as RM5 for each month or part of a month; above RM5 it is rounded up to the next multiple of RM5.",
            "HRD Corp levy: interest at 10% a year, calculated as arrears × 10% × days late ÷ 365, with a minimum of RM5."
          ] },
          { h: "If the 15th is a weekend or public holiday" },
          "KWSP states that when the 15th falls on a public holiday or weekend, an EPF payment made on the next working day is not charged the late payment charge. This is EPF’s rule. The pages of the other agencies listed below do not say the same, so the safe course is to pay before the 15th."
        ],
        zh: [
          "这是每个月固定的提醒，不是新规定。每个月薪金所涉及的以下缴款，都要在下一个月的 15 日前完成。",
          { list: [
            "PCB（每月预扣税）：LHDN 规定，雇主须在下一个月的 15 日或之前，把扣下的税款缴给 LHDN。",
            "EPF 公积金：每个月薪金的供款，须在下一个月的 15 日或之前缴付。",
            "SOCSO 社会保险：PERKESO 规定，每个月的供款最迟须在下一个月的 15 日缴付。",
            "EIS 就业保险：按同样的每月时间表缴给 PERKESO。",
            "HRD Corp 征费：只适用于已向 HRD Corp 注册的雇主。它的征费计算指南写明同样的期限：下一个月的 15 日或之前。"
          ] },
          { h: "例子" },
          "10 月份薪金的上述缴款，须在 11 月 15 日前完成。",
          { h: "迟交的后果" },
          "各机构有各自的收费方式。以下是各机构公布的规定，实际收多少，要看迟了多久、欠多少。",
          { list: [
            "PCB：LHDN 的指南 GPHDN 1/2024（第 3.4 段）写明，雇主不遵守《预扣税规则》第 10(1) 条属于违例，一经定罪，可被罚款 RM200 至 RM20,000，或监禁不超过六个月，或两者兼施。",
            "EPF：迟交收费的利率，是当年 Simpanan Konvensional 与 Simpanan Shariah 两者中较低的股息率，再加 1%。最低收 RM10，并进位到整数令吉。如果过了应缴的那个月仍未缴，还要另外补缴股息。",
            "EPF 的违例：没有在 15 日或之前缴供款，属于《公积金法令》第 43(2) 条的违例（监禁不超过三年，或罚款不超过 RM10,000，或两者兼施）。已从雇员薪金扣了雇员的份额却没有缴给 EPF，是另一项更重的违例，属于第 48(3) 条（监禁不超过六年，或罚款不超过 RM20,000，或两者兼施）。",
            "SOCSO：按年利率 6%，以未缴的天数逐日计息。",
            "EIS：按年利率 6%，以延迟的天数逐日计息。按每名雇员计算，利息不足 RM5 的，每个月（不足一个月也算一个月）收 RM5；超过 RM5 的，进位到 RM5 的倍数。",
            "HRD Corp 征费：按年利率 10% 计息，算法是欠款 × 10% × 迟交天数 ÷ 365，最低收 RM5。"
          ] },
          { h: "15 日适逢周末或公共假期" },
          "KWSP 说明，15 日适逢公共假期或周末时，在下一个工作日缴付的 EPF 供款不会被收迟交费。这是 EPF 的规定。下面列出的其他机构页面没有同样的说法，所以稳妥的做法仍是赶在 15 日前缴款。"
        ]
      },
      sources: [
        { label: { en: "LHDN: Employer’s Responsibilities (PCB / MTD)", zh: "LHDN：雇主的责任（PCB 预扣税）" }, url: "https://www.hasil.gov.my/en/majikan/tanggungjawab-majikan/" },
        { label: { en: "KWSP: Employer Mandatory Contribution", zh: "KWSP：雇主强制供款" }, url: "https://www.kwsp.gov.my/en/employer/responsibilities/mandatory-contribution" },
        { label: { en: "PERKESO: Contribution Payment", zh: "PERKESO：供款缴付" }, url: "https://www.perkeso.gov.my/en/contribution-payment.html" },
        { label: { en: "LHDN: GPHDN 1/2024, Monthly Tax Deduction under the MTD Rules, paragraph 3.4 (PDF, in Malay)", zh: "LHDN：GPHDN 1/2024《预扣税规则下的每月预扣税》第 3.4 段（PDF，马来文）" }, url: "https://www.hasil.gov.my/wp-content/uploads/20240102-gpo-1-2024-potongan-cukai-bulanan-di-bawah-kaedah-kaedah-cukai-pendapatan-potongan-daripada-saraan-1994.pdf" },
        { label: { en: "KWSP: Compliance & Enforcement (sections 43(2) and 48(3))", zh: "KWSP：合规与执法（第 43(2) 和 48(3) 条）" }, url: "https://www.kwsp.gov.my/en/employer/responsibilities/compliance" },
        { label: { en: "KWSP: Contribution Payment Channels, FAQ (15th on a holiday or weekend; dividend on arrears)", zh: "KWSP：供款缴付渠道的常见问答（15 日适逢假期或周末；欠款的股息）" }, url: "https://www.kwsp.gov.my/en/employer/responsibilities/payments" },
        { label: { en: "HRD Corp Support Centre: Levy Payment (interest on arrears)", zh: "HRD Corp 支援中心：征费缴付（欠款利息）" }, url: "https://supportcentre.hrdcorp.gov.my/portal/en/kb/articles/hrd-levy-payment" },
        { label: { en: "Employment Insurance System (Registration and Contribution) Regulations 2017, P.U.(A) 452, regulations 9(1) and 10 (PDF on PERKESO’s site)", zh: "《2017 年就业保险制度（注册与缴款）条例》P.U.(A) 452 第 9(1) 和第 10 条（PERKESO 网站上的 PDF）" }, url: "https://www.perkeso.gov.my/images/akta/ACT%20800/P.U(A)/P.U.%20(A)%20452%20-%20PP%20SIP%20(Pendaftaran%20dan%20Caruman)%202017_PERATURAN-PERATURAN%20SISTEM%20INSURANS%20PEKERJAAN%20(PENDAFTARAN%20DAN%20CARUMAN)%202017.pdf" },
        { label: { en: "HRD Corp Support Centre: Levy Calculation Guideline", zh: "HRD Corp 支援中心：征费计算指南" }, url: "https://supportcentre.hrdcorp.gov.my/portal/en/kb/articles/hrd-levy" }
      ]
    },
    /*
     * Written 2026-11-13 from the official pages listed in each `sources`.
     * Approved for publication by the Owner on 2026-11-13.
     * When the rules change: re-read the sources, update the text and the `reviewed` date.
     */
    {
      slug: "e-invoice-timeline-and-exemption",
      topic: "e-invoice",
      status: "published",
      published: "2026-11-13",
      reviewed: "2026-11-13",
      title: {
        en: "e-Invoice: who must start, and when",
        zh: "e-Invoice 电子发票：谁需要实施，什么时候开始"
      },
      summary: {
        en: "LHDN’s phased timeline for mandatory e-Invoicing, the RM3 million exemption and the cases where it does not apply.",
        zh: "LHDN 分阶段强制实施电子发票的时间表、RM300 万豁免线，以及不能享有豁免的情况。"
      },
      body: {
        en: [
          "Malaysia is moving businesses to e-Invoicing in phases. Which phase a business falls into depends on its annual turnover or revenue. The points below are taken from LHDN’s e-Invoice Guideline (Version 4.8, published 30 August 2026) and its implementation timeline page.",
          { h: "The timeline" },
          { list: [
            "Annual turnover or revenue of more than RM100 million: from 1 August 2024.",
            "More than RM25 million and up to RM100 million: from 1 January 2025.",
            "More than RM5 million and up to RM25 million: from 1 July 2025.",
            "Up to RM5 million: from 1 January 2026."
          ] },
          "Read together with the exemption below, the last band covers businesses from RM3 million up to RM5 million.",
          { h: "How turnover is measured" },
          { list: [
            "With audited financial statements: the turnover or revenue in the audited statements for financial year 2022.",
            "Without audited financial statements: the revenue reported in the tax return for year of assessment 2022.",
            "Once the implementation date has been determined this way, later changes in turnover do not change it."
          ] },
          { h: "Who is exempted" },
          "Taxpayers with an annual turnover or revenue of less than RM3,000,000 are exempted from issuing e-Invoices. The Guideline says this applies to all categories of taxpayers, such as individuals, partnerships, companies and co-operatives.",
          "The exemption does not apply where the taxpayer:",
          { list: [
            "has a non-individual shareholder (or equivalent) with annual turnover or revenue of at least RM3,000,000; or",
            "is a subsidiary of a holding company with annual turnover or revenue of at least RM3,000,000; or",
            "has a related company or joint venture with annual turnover or revenue of at least RM3,000,000."
          ] },
          "Suppliers who sell to an exempted business still issue e-Invoices according to their own implementation date. LHDN also states that the exemptions will be reviewed from time to time.",
          { h: "New businesses" },
          { list: [
            "Started between 2023 and 2025, with annual turnover or revenue of at least RM3,000,000: from 1 July 2026.",
            "Starting from 2026 onwards: from 1 July 2026, or from the date operations start.",
            "If first-year turnover is expected to be below RM3,000,000: from 1 January of the second year after the year in which annual turnover reaches RM3,000,000."
          ] },
          { h: "What a business can do now" },
          { list: [
            "Compare last year’s turnover with the bands above.",
            "If you are within scope, ask your accounting software provider how it works with LHDN’s MyInvois Portal.",
            "Keep sales and customer records tidy, since e-Invoices are issued from them.",
            "Invoices issued before your implementation date do not need to be converted into e-Invoices. A business may also start earlier voluntarily."
          ] }
        ],
        zh: [
          "马来西亚正分阶段让企业改用电子发票（e-Invoice）。企业属于哪个阶段，取决于全年营业额或收入。以下内容取自 LHDN 的《e-Invoice Guideline》（第 4.8 版，2026 年 8 月 30 日发布）和实施时间表网页。",
          { h: "实施时间表" },
          { list: [
            "全年营业额或收入超过 RM1 亿：2024 年 8 月 1 日起。",
            "超过 RM2,500 万至 RM1 亿：2025 年 1 月 1 日起。",
            "超过 RM500 万至 RM2,500 万：2025 年 7 月 1 日起。",
            "RM500 万或以下：2026 年 1 月 1 日起。"
          ] },
          "结合下面的豁免规定来看，最后一级适用于营业额 RM300 万至 RM500 万的企业。",
          { h: "营业额怎么计算" },
          { list: [
            "有审计财务报表的：以 2022 财政年度审计报表上的营业额或收入为准。",
            "没有审计财务报表的：以 2022 课税年报税表上申报的收入为准。",
            "实施日期按这个方法确定之后，往后营业额的变动不会改变它。"
          ] },
          { h: "谁可以豁免" },
          "全年营业额或收入低于 RM3,000,000 的纳税人，豁免开具电子发票。指南说明，这项豁免适用于所有类别的纳税人，例如个人、合伙、公司和合作社。",
          "但有以下情况的纳税人不能享有豁免：",
          { list: [
            "有非个人股东（或同等身份者），而该股东的全年营业额或收入达到 RM3,000,000 或以上；或",
            "是某控股公司的子公司，而该控股公司的全年营业额或收入达到 RM3,000,000 或以上；或",
            "有关联公司或联营项目，其全年营业额或收入达到 RM3,000,000 或以上。"
          ] },
          "向获豁免的企业供货的供应商，仍须按照自己的实施日期开具电子发票。LHDN 也说明，豁免规定会不时检讨。",
          { h: "新成立的企业" },
          { list: [
            "2023 至 2025 年开业，全年营业额或收入达到 RM3,000,000 或以上：2026 年 7 月 1 日起。",
            "2026 年起开业：2026 年 7 月 1 日起，或自开始营运之日起。",
            "如果预计第一年营业额低于 RM3,000,000：从全年营业额达到 RM3,000,000 那一年之后的第二年 1 月 1 日起。"
          ] },
          { h: "企业现在可以做什么" },
          { list: [
            "把去年的营业额对照上面的级距。",
            "如果在实施范围内，向会计软件供应商了解软件如何配合 LHDN 的 MyInvois Portal。",
            "把销售和客户记录整理好，因为电子发票是根据这些记录开出的。",
            "实施日期之前开出的发票，不需要转换成电子发票。企业也可以自愿提前实施。"
          ] }
        ]
      },
      sources: [
        { label: { en: "LHDN: e-Invoice Guideline, Version 4.8 (30 August 2026), sections 1.5 and 1.6 (PDF)", zh: "LHDN：《e-Invoice Guideline》第 4.8 版（2026 年 8 月 30 日），第 1.5 和 1.6 节（PDF）" }, url: "https://www.hasil.gov.my/wp-content/uploads/IRBM-e-Invoice-Guideline.pdf" },
        { label: { en: "LHDN: e-Invoice Implementation Timeline (last updated 30 August 2026)", zh: "LHDN：e-Invoice 实施时间表（最后更新 2026 年 8 月 30 日）" }, url: "https://www.hasil.gov.my/en/e-invois/pelaksanaan-e-invois-di-malaysia/garis-masa-pelaksanaan-e-invois/" },
        { label: { en: "LHDN: MyInvois Portal", zh: "LHDN：MyInvois Portal" }, url: "https://myinvois.hasil.gov.my/" }
      ]
    },
    {
      slug: "epf-non-malaysian-employees",
      topic: "payroll-statutory",
      status: "published",
      published: "2026-11-13",
      reviewed: "2026-11-13",
      title: {
        en: "EPF contributions for non-Malaysian employees",
        zh: "外籍员工的 EPF 公积金缴纳"
      },
      summary: {
        en: "Since October 2025 wages, employers and their non-Malaysian employees each contribute 2% to the EPF. What employers need to know.",
        zh: "从 2025 年 10 月的薪金起，雇主和外籍员工各缴 2% 公积金。雇主需要知道的重点。"
      },
      body: {
        en: [
          "Since the October 2025 salary month, EPF contributions are mandatory for non-Malaysian citizen employees. The points below are taken from the EPF’s (KWSP) guidance for employers and its announcement of 1 October 2025.",
          { h: "Who is covered" },
          { list: [
            "Non-Malaysian citizen employees below 75 years of age who hold a valid passport and work pass.",
            "Domestic servants are excluded. The EPF gives maids, cooks, gardeners, cleaners, babysitters and drivers as examples.",
            "Permanent residents are not part of this 2% arrangement. The EPF explains that they already contribute at the same rates as Malaysian citizens."
          ] },
          { h: "How much" },
          { list: [
            "Employer’s share: 2% of monthly wages.",
            "Employee’s share: 2% of monthly wages. The employer may deduct this from the employee’s salary.",
            "For contribution purposes, the amount must be calculated on at least the minimum wage rate under the current Minimum Wages Order."
          ] },
          { h: "When to pay" },
          "Contributions for a month’s wages must be paid on or before the 15th of the following month. The employer pays both shares to the EPF, in whole ringgit with no sen.",
          { h: "Registration" },
          { list: [
            "Employers who are not yet registered with the EPF need to register.",
            "Holders of a Visitor’s Pass (Temporary Employment) or an Employment Pass are registered as EPF members automatically. Employers can check the registration in i-Akaun (Employer).",
            "Holders of other passes are registered at an EPF office."
          ] }
        ],
        zh: [
          "从 2025 年 10 月的薪金起，非马来西亚公民员工必须缴纳 EPF 公积金。以下重点取自 EPF（KWSP）给雇主的说明，以及它在 2025 年 10 月 1 日发布的文告。",
          { h: "适用对象" },
          { list: [
            "75 岁以下、持有有效护照和工作准证的非马来西亚公民员工。",
            "家庭佣工不包括在内。EPF 举的例子有女佣、厨师、园丁、清洁工、保姆和司机。",
            "永久居民不适用这项 2% 的安排。EPF 说明，他们本来就按照与马来西亚公民相同的缴纳率供款。"
          ] },
          { h: "缴纳率" },
          { list: [
            "雇主部分：月薪的 2%。",
            "雇员部分：月薪的 2%，雇主可以从雇员薪金中扣除。",
            "计算供款时，金额至少要以现行最低薪金令规定的最低薪金为基础。"
          ] },
          { h: "缴纳期限" },
          "每个月薪金的供款，必须在下一个月的 15 日或之前缴付。雇主要把雇主和雇员两部分一并缴给 EPF，金额以整数令吉计算，不带仙。",
          { h: "登记" },
          { list: [
            "还没有向 EPF 登记的雇主，需要先办理登记。",
            "持有 Visitor’s Pass (Temporary Employment) 或 Employment Pass 的员工，会自动登记为 EPF 会员。雇主可以在 i-Akaun (Employer) 查看登记情况。",
            "持有其他准证的员工，需要到 EPF 办事处办理登记。"
          ] }
        ]
      },
      sources: [
        { label: { en: "KWSP: Contribution for Non-Malaysian Citizen Employees", zh: "KWSP：非马来西亚公民员工的供款说明" }, url: "https://www.kwsp.gov.my/en/employer/responsibilities/non-malaysian-citizen-employees" },
        { label: { en: "KWSP announcement, 1 October 2025", zh: "KWSP 文告，2025 年 10 月 1 日" }, url: "https://www.kwsp.gov.my/en/w/news/epf-begins-mandatory-contributions-for-non-malaysian-citizen-employees-effective-october-2025" }
      ]
    },
    {
      slug: "sst-changes-july-2025",
      topic: "sst",
      status: "published",
      published: "2026-11-13",
      reviewed: "2026-11-13",
      title: {
        en: "SST changes since 1 July 2025: a summary",
        zh: "2025 年 7 月 1 日起的 SST 调整：重点整理"
      },
      summary: {
        en: "Sales Tax rates were revised and Service Tax was extended to more services from 1 July 2025. A summary of the Ministry of Finance announcements.",
        zh: "2025 年 7 月 1 日起，销售税税率调整，服务税扩大到更多服务。以下整理财政部的两份文告。"
      },
      body: {
        en: [
          "From 1 July 2025 the Government revised Sales Tax rates and widened the scope of Service Tax. This summary is based on the Ministry of Finance’s press releases of 9 June and 27 June 2025. Detailed rules have been amended several times since, so treat it as a starting point only.",
          { h: "Sales Tax" },
          { list: [
            "Essential goods: the rate is unchanged.",
            "Discretionary and non-essential goods: 5% or 10%.",
            "Imported apples, oranges, mandarin oranges and dates were exempted."
          ] },
          { h: "Service Tax: services added" },
          { list: [
            "Leasing or rental.",
            "Construction.",
            "Financial services.",
            "Private healthcare.",
            "Education."
          ] },
          "Beauty services were in the first announcement but were dropped before the changes took effect. The Ministry also said the expansion comes with targeted exemptions, including for certain essential services used by Malaysian citizens.",
          { h: "Rates and thresholds in the announcements" },
          { list: [
            "Leasing or rental: 8%, with a registration threshold of RM1 million.",
            "Financial services: 8% on fee or commission based services, with a registration threshold of RM1 million."
          ] },
          "The figures for construction, private healthcare and education are in the appendix to the announcement and in the Customs Department’s guides. They are not repeated here.",
          { h: "Transition period" },
          "For businesses taking steps to comply, the Ministry said no prosecution or penalties would be imposed until 31 December 2025. That period has ended.",
          { h: "Later changes" },
          "The Customs Department has continued to issue amendments, including service tax policies and an amended guide on construction work services published in November 2026. Check MySST for the current position before acting."
        ],
        zh: [
          "从 2025 年 7 月 1 日起，政府调整了销售税税率，并扩大服务税的征税范围。本文根据财政部 2025 年 6 月 9 日和 6 月 27 日的两份文告整理。之后细则又经过多次修订，本文只能作为入门参考。",
          { h: "销售税（Sales Tax）" },
          { list: [
            "基本必需品：税率不变。",
            "非必需品：5% 或 10%。",
            "进口苹果、橙、柑和椰枣获得豁免。"
          ] },
          { h: "服务税（Service Tax）：新增的服务" },
          { list: [
            "租赁或出租。",
            "建筑。",
            "金融服务。",
            "私人医疗保健。",
            "教育。"
          ] },
          "美容服务原本列在第一份文告里，但在措施生效前已被取消。财政部也说明，这次扩大范围附带针对性的豁免，包括马来西亚公民使用的某些基本服务。",
          { h: "文告中列出的税率和门槛" },
          { list: [
            "租赁或出租：8%，注册门槛为 RM100 万。",
            "金融服务：对收取费用或佣金的服务征收 8%，注册门槛为 RM100 万。"
          ] },
          "建筑、私人医疗保健和教育的具体数字，载于文告的附录和关税局的指南，本文不重复列出。",
          { h: "过渡期" },
          "财政部当时表示，对于已着手遵守规定的企业，在 2025 年 12 月 31 日之前不会提控或罚款。这段过渡期已经结束。",
          { h: "之后的修订" },
          "关税局之后陆续发布修订，包括多项服务税政策，以及 2026 年 11 月发布的建筑工程服务指南修订版。采取行动前，请到 MySST 查看最新规定。"
        ]
      },
      sources: [
        { label: { en: "Ministry of Finance press release, 9 June 2025", zh: "财政部文告，2025 年 6 月 9 日" }, url: "https://www.mof.gov.my/portal/en/news/press-release/targeted-revision-of-sales-tax-rate-and-expansion-of-service-tax-scope-effective-1-july-2025" },
        { label: { en: "Ministry of Finance press release, 27 June 2025", zh: "财政部文告，2025 年 6 月 27 日" }, url: "https://www.mof.gov.my/portal/en/news/press-release/revision-to-the-expanded-sales-tax-and-service-tax-take-into-account-public-and-industry-feedback" },
        { label: { en: "MySST (Royal Malaysian Customs Department): latest announcements", zh: "MySST（马来西亚皇家关税局）：最新公告" }, url: "https://mysst.customs.gov.my/" }
      ]
    },
    {
      slug: "monthly-bookkeeping-checklist",
      topic: "guides",
      status: "published",
      published: "2026-11-13",
      reviewed: "2026-11-13",
      title: {
        en: "What to prepare for monthly bookkeeping",
        zh: "每月做账，需要准备哪些资料"
      },
      summary: {
        en: "A simple checklist of the records to gather each month so your books can be kept up to date.",
        zh: "一份简单的清单，列出每个月要收集的记录，让账目能及时更新。"
      },
      body: {
        en: [
          "Monthly bookkeeping goes smoothly when the same set of records arrives at the same time each month. This checklist covers what is usually needed. Your own list may be shorter or longer, depending on how your business runs.",
          { h: "Records to gather" },
          { list: [
            "Bank statements for every business account, covering the full month.",
            "Sales invoices issued, with a note of which ones have been paid.",
            "Supplier invoices, bills and receipts for the month’s purchases and expenses.",
            "Payroll records: salaries, allowances and statutory contributions paid.",
            "Statements for loans, hire purchase and credit cards used for the business.",
            "Petty cash records and receipts."
          ] },
          { h: "Before you send" },
          { list: [
            "Check that each bank statement runs from the first to the last day of the month.",
            "Name files clearly, for example by month and document type.",
            "Point out anything unusual, such as a personal expense paid from the business account."
          ] },
          { h: "Sending records safely" },
          "These records contain sensitive information. Send them only through the private channel agreed with SBSES, never through a public form or a first enquiry message."
        ],
        zh: [
          "每个月在固定时间交齐同一批记录，做账就会顺利得多。这份清单列出通常需要的资料；实际清单会按您公司的运作方式增减。",
          { h: "要收集的记录" },
          { list: [
            "每一个公司银行户口的月结单，涵盖整个月份。",
            "当月开出的销售发票，并注明哪些已经收款。",
            "当月采购和开销的供应商发票、账单和收据。",
            "薪资记录：薪金、津贴，以及已缴的法定供款。",
            "公司贷款、分期付款和信用卡的结单。",
            "零用金的记录和收据。"
          ] },
          { h: "发送之前" },
          { list: [
            "确认每份银行月结单都从当月第一天到最后一天。",
            "文件名称写清楚，例如按月份和文件类型命名。",
            "有特别情况请注明，例如用公司户口支付了私人开销。"
          ] },
          { h: "安全地传送资料" },
          "这些记录含有敏感资料。请只通过与 SBSES 约定的私人渠道传送，不要通过公开表单或首次询问的讯息发送。"
        ]
      },
      sources: []
    }
  ]
};
