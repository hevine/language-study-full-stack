import type { ArticlePayload } from '../domain/types';

/**
 * 内置精读库 · 生成篇（scripts/batch/genLibraryArticles.ts 产出，勿手改）。
 * 与 library.<lang>.ts / .extra.ts 合并后按天轮换，仅作为无模型时的回退内容。
 */

export const EN_LIBRARY_GEN: ArticlePayload[] = [
  {
    "title": "The Economics of Second-Hand Markets",
    "body": "Second-hand markets, in which goods are resold after their first purchaser has finished with them, were long dismissed by economists as a marginal curiosity. That view has become untenable. Globally, the trade in used cars, clothing, electronics and furniture is now estimated to be worth well over a trillion dollars a year, and platforms such as eBay, Vinted and Xianyu have turned fragmented, local exchanges into highly liquid global markets. The economic significance of resale is not merely its size. A functioning second-hand market changes the calculus of first purchase: if a buyer expects to recover a substantial fraction of the price later, the effective cost of ownership falls, and demand for new goods may rise. Resale therefore does not simply redistribute existing objects; it alters the terms on which new ones are produced and consumed.\n\nThe central analytical problem is that a used good is not a new good. Sellers know far more about an item's history — how hard the car was driven, whether the laptop was dropped — than buyers can discover before purchase. George Akerlof's celebrated 1970 analysis of the market for lemons showed that when quality is unobservable, buyers rationally discount every offer to the average quality on the market. Owners of genuinely good items then withdraw, unwilling to accept a price that undervalues them, and the average quality of what remains falls further. In the extreme, the market unravels entirely. This is adverse selection, and it explains why so many second-hand transactions historically occurred between acquaintances, within families, or through dealers who staked their reputations on inspection.\n\nDigital platforms have partly dissolved this constraint by manufacturing trust at scale. Seller ratings, transaction histories, photographs, return windows, escrow payments and platform-level guarantees all serve to convert unobservable quality into observable signals. The effect is that the lemons discount narrows: buyers pay more, sellers of good goods stay in the market, and volume expands. Yet the solution is imperfect. Ratings can be gamed, and platforms often bear little liability for misdescription. Economists therefore distinguish between reputation systems that are costly to fake, such as verified identity and escrow, and those that are cheap, such as anonymous star ratings. The former genuinely expand trade; the latter mainly redistribute it.\n\nEnvironmental arguments have moved second-hand markets from the margins to the centre of policy debate. Manufacturing a garment, a smartphone or a refrigerator consumes energy and materials and generates emissions that resale avoids. Extending a product's useful life therefore looks like a straightforward gain. The complication is the rebound effect: money saved by buying used is spent elsewhere, potentially on carbon-intensive goods, so the net environmental benefit is smaller than a naive accounting suggests. Resale can also cannibalise new sales, reducing manufacturers' revenue and their incentive to invest in durability. Whether second-hand trade is genuinely green depends on what is displaced, and by how much — a question that requires empirical estimation rather than assumption.\n\nThe distributional consequences are equally contested. On one view, resale markets are levelling: they give lower-income households access to durable goods they could not otherwise afford, and they let casual sellers convert idle assets into cash. On another, the gains are captured disproportionately by organised intermediaries — professional resellers, refurbishers and logistics firms — while platforms collect fees on every transaction. Resale value also feeds back into pricing power: manufacturers of durable, high-retention products can charge more, because buyers anticipate recovering part of the outlay. Tax authorities, meanwhile, struggle to apply value-added tax consistently to transactions that often leave no formal record. The second-hand economy is thus not a footnote to the mainstream economy but a distinct market with its own failures, its own intermediaries and its own policy dilemmas.",
    "translation": "二手市场指的是商品在第一位买家使用完毕后被再次转售的市场。长期以来，经济学家把它当作无关紧要的边缘现象而不予重视。这种看法如今已站不住脚。从全球看，二手车、服装、电子产品和家具的交易额每年估计远超一万亿美元，而eBay、Vinted、闲鱼等平台已把分散的地方性交易变成了流动性极高的全球市场。转售的经济意义不仅在于规模。一个运转良好的二手市场会改变首次购买的算计：如果买家预期日后能收回相当一部分价格，持有商品的实际成本就会下降，对新品的需求也可能上升。因此，转售并不只是重新分配已有的物品；它还改变了新物品被生产和消费的条件。\n\n核心的分析难题在于：二手货不是新货。关于一件物品的来历——车开得多狠、笔记本电脑是否摔过——卖方知道的远多于买方在购买前所能查明的。乔治·阿克洛夫1970年那篇著名的“柠檬市场”分析表明，当质量不可观测时，买方会理性地把所有报价压到市场平均质量的水平。于是真正好货的持有者退出市场，不愿接受低估自己的价格，而留在市场上的商品平均质量进一步下降。极端情况下，市场会彻底瓦解。这就是逆向选择，它也解释了为什么历史上大量二手交易发生在熟人之间、家庭内部，或通过以检验信誉作担保的经销商完成。\n\n数字平台通过大规模制造信任，部分消解了这一约束。卖家评分、交易记录、实物照片、退货窗口、第三方托管付款以及平台层面的保障，都在把不可观测的质量转化为可观测的信号。其效果是“柠檬折价”收窄：买方愿意多付，好货卖家留在市场，成交量扩大。然而这一解决方案并不完美。评分可以被操纵，平台对虚假描述往往责任有限。因此经济学家区分两类机制：一类是造假成本很高的信誉系统，如实名认证与资金托管；另一类是造假成本很低的，如匿名星级评分。前者真正扩大了交易，后者主要只是重新分配了交易。\n\n环保方面的论据已把二手市场从边缘推到了政策辩论的中心。生产一件衣服、一部智能手机或一台冰箱要消耗能源与材料并产生排放，而转售则避免了这些排放。因此延长产品的使用寿命看起来是稳赚不赔的。麻烦在于反弹效应：买二手省下的钱会被花到别处，可能用于碳密集型商品，于是净环境收益比朴素算法所显示的要小。转售还可能蚕食新品销量，减少制造商的收入，也削弱其投资耐用性的动力。二手交易是否真的绿色，取决于它替代了什么、替代了多少——这是一个需要实证估算而非想当然的问题。\n\n分配层面的后果同样存在争议。一种观点认为，二手市场具有拉平作用：它让低收入家庭买得起原本负担不起的耐用品，也让普通卖家把闲置资产变现。另一种观点认为，收益被有组织的中间商——职业转售商、翻新商和物流企业——不成比例地攫取，而平台对每笔交易抽成。转售价值还会反过来影响定价能力：生产耐用、保值产品的制造商可以要价更高，因为买家预期能收回部分支出。与此同时，税务部门难以对往往不留正式记录的交易一致地征收增值税。因此，二手经济不是主流经济的脚注，而是一个有着自身市场失灵、自身中间商和自身政策困境的独立市场。",
    "vocab": [
      {
        "term": "marginal",
        "reading": "/ˈmɑːdʒɪnəl/",
        "pos": "adj.",
        "meaning": "边缘的；微不足道的",
        "example": "Resale was long treated as a marginal activity of little macroeconomic interest."
      },
      {
        "term": "liquidity",
        "reading": "/lɪˈkwɪdəti/",
        "pos": "n.",
        "meaning": "流动性（资产易于变现的程度）",
        "example": "Online platforms have injected liquidity into markets that were once local and thin."
      },
      {
        "term": "asymmetry",
        "reading": "/eɪˈsɪmətri/",
        "pos": "n.",
        "meaning": "不对称；信息不对称",
        "example": "Information asymmetry between seller and buyer is the defining feature of used-goods trade."
      },
      {
        "term": "unravel",
        "reading": "/ʌnˈrævl/",
        "pos": "v.",
        "meaning": "瓦解，崩溃；散架",
        "example": "Without credible quality signals, the market may unravel altogether."
      },
      {
        "term": "escrow",
        "reading": "/ˈeskrəʊ/",
        "pos": "n.",
        "meaning": "第三方托管（款项由中立方暂存）",
        "example": "The platform holds the payment in escrow until the buyer confirms delivery."
      },
      {
        "term": "cannibalise",
        "reading": "/ˈkænɪbəlaɪz/",
        "pos": "v.",
        "meaning": "蚕食，挤占（自身原有产品的销量）",
        "example": "Cheap resale options may cannibalise sales of new products."
      },
      {
        "term": "rebound",
        "reading": "/rɪˈbaʊnd/",
        "pos": "n.",
        "meaning": "反弹（效应）；回升",
        "example": "The rebound effect erodes part of the expected environmental gain."
      },
      {
        "term": "durability",
        "reading": "/ˌdjʊərəˈbɪləti/",
        "pos": "n.",
        "meaning": "耐用性，耐久度",
        "example": "Resale markets reward durability, because well-built goods retain value."
      },
      {
        "term": "outlay",
        "reading": "/ˈaʊtleɪ/",
        "pos": "n.",
        "meaning": "支出，费用",
        "example": "Buyers who expect to recover part of the outlay are willing to pay more up front."
      },
      {
        "term": "intermediary",
        "reading": "/ˌɪntəˈmiːdiəri/",
        "pos": "n.",
        "meaning": "中间商，中介机构",
        "example": "Professional resellers and refurbishers have emerged as powerful intermediaries."
      }
    ],
    "questions": [
      {
        "prompt": "According to the second paragraph, why do owners of high-quality used goods often withdraw from the market?",
        "options": [
          "They are unable to find any buyers at any price.",
          "Buyers' offers reflect average market quality, which undervalues their goods.",
          "Platforms charge them disproportionately high listing fees.",
          "Government regulations discourage them from reselling."
        ],
        "answer": 1,
        "explain": "原文依据为第二段“buyers rationally discount every offer to the average quality on the market. Owners of genuinely good items then withdraw, unwilling to accept a price that undervalues them”。买方按平均质量压价，好货持有者因被低估而退出，故选 B。A 与“不愿接受价格”不符，C、D 属无中生有。"
      },
      {
        "prompt": "Which of the following best captures the author's view of platform reputation systems in the third paragraph?",
        "options": [
          "They have completely eliminated information problems in resale.",
          "They work equally well whether or not they are costly to fake.",
          "Those that are hard to fake genuinely expand trade, while cheap ones mostly shift it.",
          "They mainly benefit sellers of low-quality goods."
        ],
        "answer": 2,
        "explain": "第三段先承认平台“partly dissolved this constraint”，随后指出“Yet the solution is imperfect”，并区分 costly to fake（如实名认证、托管）与 cheap（如匿名星级）两类机制，结论是“The former genuinely expand trade; the latter mainly redistribute it”。故 C 正确；A 与 partly、imperfect 矛盾，B 与作者的区分相悖，D 无依据。"
      },
      {
        "prompt": "The 'rebound effect' is mentioned in the fourth paragraph in order to",
        "options": [
          "prove that resale always reduces total carbon emissions.",
          "explain why the environmental gains from resale may be smaller than they appear.",
          "show that consumers behave irrationally when buying used goods.",
          "argue that manufacturers should stop producing durable goods."
        ],
        "answer": 1,
        "explain": "原文依据为第四段“money saved by buying used is spent elsewhere… so the net environmental benefit is smaller than a naive accounting suggests”。反弹效应正是用来说明环境收益被高估，故选 B。A 与文意相反，C、D 均为过度推断。"
      },
      {
        "prompt": "Which statement best summarises the passage as a whole?",
        "options": [
          "Second-hand markets are a trivial segment of modern economies.",
          "Second-hand markets are efficient and therefore require no regulation.",
          "Second-hand markets are a substantial economic institution shaped by information problems, environmental trade-offs and distributional conflict.",
          "Second-hand markets mainly harm low-income households."
        ],
        "answer": 2,
        "explain": "全文五段依次论述二手市场的规模与意义、信息不对称与逆向选择、平台的信任机制、环境权衡、分配与政策困境，结尾句“not a footnote… but a distinct market with its own failures, its own intermediaries and its own policy dilemmas”为总括，故选 C。A 与首段反驳的观点相同，B、D 均与原文不符。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "Second-hand markets, in which goods are resold after their first purchaser has finished with them, were long dismissed by economists as a marginal curiosity. That view has become untenable. Globally, the trade in used cars, clothing, electronics and furniture is now estimated to be worth well over a trillion dollars a year, and platforms such as eBay, Vinted and Xianyu have turned fragmented, local exchanges into highly liquid global markets. The economic significance of resale is not merely its size. A functioning second-hand market changes the calculus of first purchase: if a buyer expects to recover a substantial fraction of the price later, the effective cost of ownership falls, and demand for new goods may rise. Resale therefore does not simply redistribute existing objects; it alters the terms on which new ones are produced and consumed.",
          "translation": "二手市场指的是商品在第一位买家使用完毕后被再次转售的市场。长期以来，经济学家把它当作无关紧要的边缘现象而不予重视。这种看法如今已站不住脚。从全球看，二手车、服装、电子产品和家具的交易额每年估计远超一万亿美元，而eBay、Vinted、闲鱼等平台已把分散的地方性交易变成了流动性极高的全球市场。转售的经济意义不仅在于规模。一个运转良好的二手市场会改变首次购买的算计：如果买家预期日后能收回相当一部分价格，持有商品的实际成本就会下降，对新品的需求也可能上升。因此，转售并不只是重新分配已有的物品；它还改变了新物品被生产和消费的条件。",
          "tips": [
            "长难句：'if a buyer expects to recover a substantial fraction of the price later, the effective cost of ownership falls' 是条件状语从句＋主句，核心逻辑是“预期回收→实际成本下降”。",
            "论证结构：本段先破（long dismissed… untenable）后立（not merely its size… alters the terms），最后一句是全文的总论点句。"
          ]
        },
        {
          "text": "The central analytical problem is that a used good is not a new good. Sellers know far more about an item's history — how hard the car was driven, whether the laptop was dropped — than buyers can discover before purchase. George Akerlof's celebrated 1970 analysis of the market for lemons showed that when quality is unobservable, buyers rationally discount every offer to the average quality on the market. Owners of genuinely good items then withdraw, unwilling to accept a price that undervalues them, and the average quality of what remains falls further. In the extreme, the market unravels entirely. This is adverse selection, and it explains why so many second-hand transactions historically occurred between acquaintances, within families, or through dealers who staked their reputations on inspection.",
          "translation": "核心的分析难题在于：二手货不是新货。关于一件物品的来历——车开得多狠、笔记本电脑是否摔过——卖方知道的远多于买方在购买前所能查明的。乔治·阿克洛夫1970年那篇著名的“柠檬市场”分析表明，当质量不可观测时，买方会理性地把所有报价压到市场平均质量的水平。于是真正好货的持有者退出市场，不愿接受低估自己的价格，而留在市场上的商品平均质量进一步下降。极端情况下，市场会彻底瓦解。这就是逆向选择，它也解释了为什么历史上大量二手交易发生在熟人之间、家庭内部，或通过以检验信誉作担保的经销商完成。",
          "tips": [
            "因果链梳理：质量不可观测→买方按平均质量出价→好货退出→平均质量再降→市场瓦解（unravel），这是典型的“逆向选择”螺旋。",
            "'a price that undervalues them' 中 that 引导定语从句修饰 price，them 指代好货的持有者。"
          ]
        },
        {
          "text": "Digital platforms have partly dissolved this constraint by manufacturing trust at scale. Seller ratings, transaction histories, photographs, return windows, escrow payments and platform-level guarantees all serve to convert unobservable quality into observable signals. The effect is that the lemons discount narrows: buyers pay more, sellers of good goods stay in the market, and volume expands. Yet the solution is imperfect. Ratings can be gamed, and platforms often bear little liability for misdescription. Economists therefore distinguish between reputation systems that are costly to fake, such as verified identity and escrow, and those that are cheap, such as anonymous star ratings. The former genuinely expand trade; the latter mainly redistribute it.",
          "translation": "数字平台通过大规模制造信任，部分消解了这一约束。卖家评分、交易记录、实物照片、退货窗口、第三方托管付款以及平台层面的保障，都在把不可观测的质量转化为可观测的信号。其效果是“柠檬折价”收窄：买方愿意多付，好货卖家留在市场，成交量扩大。然而这一解决方案并不完美。评分可以被操纵，平台对虚假描述往往责任有限。因此经济学家区分两类机制：一类是造假成本很高的信誉系统，如实名认证与资金托管；另一类是造假成本很低的，如匿名星级评分。前者真正扩大了交易，后者主要只是重新分配了交易。",
          "tips": [
            "指代题：'The former genuinely expand trade; the latter mainly redistribute it.' 中 former/latter 分别指代上一句的 costly to fake 与 cheap 两类信誉机制，it 指 trade。",
            "注意 'partly dissolved' 中的 partly 是限定词，说明作者认为平台只解决了部分问题，为后文转折埋下伏笔。"
          ]
        },
        {
          "text": "Environmental arguments have moved second-hand markets from the margins to the centre of policy debate. Manufacturing a garment, a smartphone or a refrigerator consumes energy and materials and generates emissions that resale avoids. Extending a product's useful life therefore looks like a straightforward gain. The complication is the rebound effect: money saved by buying used is spent elsewhere, potentially on carbon-intensive goods, so the net environmental benefit is smaller than a naive accounting suggests. Resale can also cannibalise new sales, reducing manufacturers' revenue and their incentive to invest in durability. Whether second-hand trade is genuinely green depends on what is displaced, and by how much — a question that requires empirical estimation rather than assumption.",
          "translation": "环保方面的论据已把二手市场从边缘推到了政策辩论的中心。生产一件衣服、一部智能手机或一台冰箱要消耗能源与材料并产生排放，而转售则避免了这些排放。因此延长产品的使用寿命看起来是稳赚不赔的。麻烦在于反弹效应：买二手省下的钱会被花到别处，可能用于碳密集型商品，于是净环境收益比朴素算法所显示的要小。转售还可能蚕食新品销量，减少制造商的收入，也削弱其投资耐用性的动力。二手交易是否真的绿色，取决于它替代了什么、替代了多少——这是一个需要实证估算而非想当然的问题。",
          "tips": [
            "术语：rebound effect（反弹效应）指节约下来的钱被改花到别处，从而抵消部分环境收益。",
            "比较结构：'smaller than a naive accounting suggests' 用 than 引出比较对象，suggests 后省略了宾语从句的内容。"
          ]
        },
        {
          "text": "The distributional consequences are equally contested. On one view, resale markets are levelling: they give lower-income households access to durable goods they could not otherwise afford, and they let casual sellers convert idle assets into cash. On another, the gains are captured disproportionately by organised intermediaries — professional resellers, refurbishers and logistics firms — while platforms collect fees on every transaction. Resale value also feeds back into pricing power: manufacturers of durable, high-retention products can charge more, because buyers anticipate recovering part of the outlay. Tax authorities, meanwhile, struggle to apply value-added tax consistently to transactions that often leave no formal record. The second-hand economy is thus not a footnote to the mainstream economy but a distinct market with its own failures, its own intermediaries and its own policy dilemmas.",
          "translation": "分配层面的后果同样存在争议。一种观点认为，二手市场具有拉平作用：它让低收入家庭买得起原本负担不起的耐用品，也让普通卖家把闲置资产变现。另一种观点认为，收益被有组织的中间商——职业转售商、翻新商和物流企业——不成比例地攫取，而平台对每笔交易抽成。转售价值还会反过来影响定价能力：生产耐用、保值产品的制造商可以要价更高，因为买家预期能收回部分支出。与此同时，税务部门难以对往往不留正式记录的交易一致地征收增值税。因此，二手经济不是主流经济的脚注，而是一个有着自身市场失灵、自身中间商和自身政策困境的独立市场。",
          "tips": [
            "论证结构：On one view… On another… 呈现对立双方，随后以 meanwhile 补充第三方（税务）视角，最后一句用 not A but B 收束全文。",
            "'a question that requires empirical estimation rather than assumption' 用 rather than 强调方法上的取舍，是典型的学术评价性表达。"
          ]
        }
      ]
    }
  },
  {
    "title": "How Cities Adapt to Extreme Heat",
    "body": "Extreme heat is no longer an occasional anomaly but a recurring urban emergency. As global temperatures climb, dense cities often experience temperatures several degrees higher than surrounding countryside—a phenomenon known as the urban heat island effect. Dark asphalt, concrete, and limited vegetation absorb solar radiation during the day and release it slowly at night, preventing streets from cooling. The result is a compound threat: heatwaves last longer, nighttime temperatures stay elevated, and residents face increased risks of dehydration, heatstroke, and cardiovascular strain. Cities therefore cannot treat heat as a purely meteorological issue; they must adapt their built environment, public services, and social systems to protect human health and maintain economic productivity.\n\nPhysical adaptation begins with modifying the surfaces that trap heat. Cool roofs coated with reflective paint increase albedo—the proportion of sunlight reflected back to space—and can lower indoor temperatures without relying solely on air conditioning. Green roofs, planted with drought-resistant species, provide insulation and evaporative cooling. At street level, expanding tree canopy and shade structures reduces direct solar exposure and improves thermal comfort. Some cities have replaced conventional asphalt with permeable pavements that allow water to evaporate after rain, while others mandate light-colored materials for new developments. These interventions are most effective when coordinated: a single cool roof helps one building, but a district-wide strategy of reflective surfaces, vegetation, and shaded corridors can reduce ambient temperatures across entire neighborhoods.\n\nBlue infrastructure complements green design by using water to absorb and dissipate heat. Urban ponds, fountains, and misting stations offer localized cooling, while restored streams and wetlands provide broader evaporative benefits. However, water-based solutions require careful management in drought-prone regions, where competing demands may limit their feasibility. Many cities also operate cooling centers—air-conditioned public facilities such as libraries and community halls—that serve as emergency refuges during heatwaves. Effective heat adaptation is therefore not a single technology but a portfolio: shade and reflective materials reduce heat gain, vegetation and water enhance cooling, and social infrastructure ensures that residents can escape dangerous temperatures when home environments become unbearable.\n\nGovernance and planning determine whether these technical measures reach the people who need them. Heat action plans typically combine early-warning systems, public communication campaigns, and targeted outreach to vulnerable groups such as older adults, outdoor workers, and people experiencing homelessness. Vulnerability mapping—layering demographic data with temperature and housing-quality indicators—helps officials prioritize neighborhoods for tree planting, retrofits, and cooling-center access. Building codes and zoning rules can embed adaptation into long-term development: requiring reflective roofs, minimum green space, and shading in new projects prevents future heat risks. Yet implementation often falters without dedicated budgets, interagency coordination, and accountability. Adaptation is thus as much an institutional challenge as an engineering one.\n\nEquity is central to successful heat adaptation. Low-income households may lack air conditioning or cannot afford to run it, while renters have limited control over building upgrades. Heat also intersects with other vulnerabilities, including age, chronic illness, and social isolation. Cities that treat adaptation as a public good—investing in free, accessible cooling spaces and retrofitting affordable housing—can reduce health disparities. Looking ahead, adaptation must be iterative: as heatwaves intensify, cities need to monitor outcomes, update risk maps, and adjust strategies based on evidence. The most resilient cities will be those that combine physical redesign with social protection, recognizing that extreme heat is not only a climate problem but also a question of urban justice.",
    "translation": "极端高温不再只是偶发异常，而是反复出现的城市紧急状况。随着全球气温攀升，人口密集的城市常常比周边乡村高出好几度——这就是所谓的城市热岛效应。深色沥青、混凝土以及有限的植被在白天吸收太阳辐射，夜间缓慢释放，使街道无法降温。其结果是一种复合威胁：热浪持续时间更长，夜间温度居高不下，居民面临脱水、中暑和心血管负担加重的更高风险。因此，城市不能把高温仅仅当作气象问题；它们必须调整建成环境、公共服务和社会系统，以保护人类健康并维持经济生产力。\n\n物理层面的适应始于改造那些蓄积热量的表面。涂有反射涂料的凉屋顶能提高反照率——即反射回太空的阳光比例——并能在不完全依赖空调的情况下降低室内温度。种植耐旱物种的绿色屋顶则提供隔热和蒸发冷却。在街道层面，扩大树冠和遮阳结构可减少直接日晒并改善热舒适度。一些城市用可渗透铺装替换传统沥青，使雨水过后水分能够蒸发；另一些城市则要求新开发项目使用浅色材料。这些干预措施在协同实施时最为有效：单个凉屋顶只惠及一栋建筑，但覆盖全区的反射表面、植被和遮阴廊道策略可以降低整个社区的环境温度。\n\n蓝色基础设施通过利用水体吸收和消散热量来补充绿色设计。城市池塘、喷泉和喷雾站提供局部降温，而修复的溪流和湿地则带来更广泛的蒸发效益。然而，在干旱易发地区，基于水的解决方案需要谨慎管理，因为相互竞争的需求可能限制其可行性。许多城市还运营降温中心——如图书馆和社区礼堂等有空调的公共设施——在热浪期间充当紧急避难所。因此，有效的高温适应不是单一技术，而是一套组合策略：遮阴和反射材料减少热量吸收，植被和水体增强冷却，社会基础设施则确保居民在家庭环境变得难以忍受时能够逃离危险高温。\n\n治理和规划决定这些技术措施能否惠及真正需要它们的人。高温行动计划通常结合早期预警系统、公共宣传运动，以及针对老年人、户外工作者和无家可归者等脆弱群体的定向外展。脆弱性地图绘制——将人口数据与温度及住房质量指标叠加——有助于官员优先考虑在哪些社区植树、改造建筑和提供降温中心接入。建筑规范和分区规则可以把适应措施嵌入长期发展：要求新项目采用反射屋顶、最低绿地标准和遮阴设计，从而预防未来的高温风险。然而，如果没有专项预算、跨部门协调和问责机制，实施往往会受阻。因此，适应既是一项工程挑战，也是一项制度挑战。\n\n公平性是成功适应高温的核心。低收入家庭可能没有空调，或负担不起空调运行费用，而租户对建筑升级的控制权有限。高温还与其他脆弱性交织，包括年龄、慢性疾病和社会隔离。将适应视为公共物品的城市——投资免费、易达的降温空间并改造经济适用房——可以缩小健康差距。展望未来，适应必须是迭代式的：随着热浪加剧，城市需要监测结果、更新风险地图，并根据证据调整策略。最具韧性的城市将是那些把物理改造与社会保护结合起来的城市，因为它们认识到极端高温不仅是气候问题，也是城市正义问题。",
    "vocab": [
      {
        "term": "urban heat island",
        "reading": "/ˈɜːbən hiːt ˈaɪlənd/",
        "pos": "noun phrase",
        "meaning": "城市热岛",
        "example": "The city's urban heat island effect makes summer nights especially uncomfortable."
      },
      {
        "term": "albedo",
        "reading": "/ælˈbiːdəʊ/",
        "pos": "noun",
        "meaning": "反照率；反射率",
        "example": "Painting roofs white can increase albedo and reduce heat absorption."
      },
      {
        "term": "canopy",
        "reading": "/ˈkænəpi/",
        "pos": "noun",
        "meaning": "树冠；遮篷",
        "example": "Expanding the tree canopy provides shade and lowers street-level temperatures."
      },
      {
        "term": "permeable",
        "reading": "/ˈpɜːmiəbl/",
        "pos": "adjective",
        "meaning": "可渗透的",
        "example": "Permeable pavements allow rainwater to soak into the ground and evaporate."
      },
      {
        "term": "dissipate",
        "reading": "/dɪˈsɪpeɪt/",
        "pos": "verb",
        "meaning": "消散；驱散",
        "example": "Urban ponds help dissipate heat through evaporation."
      },
      {
        "term": "mitigate",
        "reading": "/ˈmɪtɪɡeɪt/",
        "pos": "verb",
        "meaning": "缓解；减轻",
        "example": "Planting trees can mitigate the harmful effects of extreme heat."
      },
      {
        "term": "vulnerability",
        "reading": "/ˌvʌlnərəˈbɪləti/",
        "pos": "noun",
        "meaning": "脆弱性；易受伤害性",
        "example": "Vulnerability mapping identifies neighborhoods that need cooling centers most urgently."
      },
      {
        "term": "retrofit",
        "reading": "/ˈretrəʊfɪt/",
        "pos": "verb / noun",
        "meaning": "改造；翻新",
        "example": "The city plans to retrofit older apartment buildings with better insulation."
      },
      {
        "term": "iterative",
        "reading": "/ˈɪtərətɪv/",
        "pos": "adjective",
        "meaning": "迭代的；反复调整的",
        "example": "Heat adaptation is an iterative process of monitoring, evaluating, and revising plans."
      },
      {
        "term": "equitable",
        "reading": "/ˈekwɪtəbl/",
        "pos": "adjective",
        "meaning": "公平的；公正的",
        "example": "Equitable adaptation ensures that low-income residents also have access to cooling spaces."
      }
    ],
    "questions": [
      {
        "prompt": "What is the passage mainly about?",
        "options": [
          "How cities can adapt to extreme heat through physical, infrastructural, and social measures.",
          "Why urban heat islands are caused solely by global climate change.",
          "Why air conditioning is the most effective solution to urban heat.",
          "How to eliminate heatwaves completely through city planning."
        ],
        "answer": 0,
        "explain": "文章从城市热岛效应入手，分别讨论物理改造、蓝色基础设施、治理规划和公平性，中心是城市如何多层面适应极端高温，因此 A 正确。B 错在 solely；C 与原文“不能只依赖空调”相反；D 过于绝对，原文强调适应而非消除热浪。"
      },
      {
        "prompt": "According to the passage, cool roofs primarily help by ______.",
        "options": [
          "increasing albedo and reflecting sunlight back to space",
          "providing evaporative cooling through drought-resistant plants",
          "allowing rainwater to evaporate after storms",
          "offering emergency shelter during heatwaves"
        ],
        "answer": 0,
        "explain": "第二段明确说 cool roofs coated with reflective paint increase albedo—the proportion of sunlight reflected back to space，因此 A 正确。B 描述的是绿色屋顶；C 描述的是可渗透铺装；D 描述的是降温中心。"
      },
      {
        "prompt": "Why does the author mention drought-prone regions in paragraph 3?",
        "options": [
          "To argue that water-based cooling is completely useless.",
          "To highlight a limitation of blue infrastructure.",
          "To compare water features with green roofs.",
          "To prove that cooling centers are unnecessary."
        ],
        "answer": 1,
        "explain": "第三段先说水体可降温，随后用 However 指出在干旱易发地区，基于水的方案需要谨慎管理，竞争性用水需求可能限制其可行性，因此提到干旱地区是为了说明蓝色基础设施的局限，B 正确。"
      },
      {
        "prompt": "The word \"portfolio\" in paragraph 3 most nearly means ______.",
        "options": [
          "a set of combined strategies",
          "a financial investment account",
          "a government planning document",
          "a type of building design"
        ],
        "answer": 0,
        "explain": "原文说有效的高温适应不是单一技术，而是一套 portfolio，冒号后列出遮阴、反射材料、植被、水体和社交基础设施等组合措施，因此这里指“一套组合策略”，A 正确。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "Extreme heat is no longer an occasional anomaly but a recurring urban emergency. As global temperatures climb, dense cities often experience temperatures several degrees higher than surrounding countryside—a phenomenon known as the urban heat island effect. Dark asphalt, concrete, and limited vegetation absorb solar radiation during the day and release it slowly at night, preventing streets from cooling. The result is a compound threat: heatwaves last longer, nighttime temperatures stay elevated, and residents face increased risks of dehydration, heatstroke, and cardiovascular strain. Cities therefore cannot treat heat as a purely meteorological issue; they must adapt their built environment, public services, and social systems to protect human health and maintain economic productivity.",
          "translation": "极端高温不再只是偶发异常，而是反复出现的城市紧急状况。随着全球气温攀升，人口密集的城市常常比周边乡村高出好几度——这就是所谓的城市热岛效应。深色沥青、混凝土以及有限的植被在白天吸收太阳辐射，夜间缓慢释放，使街道无法降温。其结果是一种复合威胁：热浪持续时间更长，夜间温度居高不下，居民面临脱水、中暑和心血管负担加重的更高风险。因此，城市不能把高温仅仅当作气象问题；它们必须调整建成环境、公共服务和社会系统，以保护人类健康并维持经济生产力。",
          "tips": [
            "长难句解析：\"Dark asphalt, concrete, and limited vegetation absorb solar radiation during the day and release it slowly at night, preventing streets from cooling.\" 主干为三个并列主语 + absorb and release；现在分词短语 preventing... 作结果状语。",
            "论证结构：本段先提出城市热岛概念，再解释成因，最后落到“城市必须适应”的中心论点，属于“现象—机制—对策”的引入结构。"
          ]
        },
        {
          "text": "Physical adaptation begins with modifying the surfaces that trap heat. Cool roofs coated with reflective paint increase albedo—the proportion of sunlight reflected back to space—and can lower indoor temperatures without relying solely on air conditioning. Green roofs, planted with drought-resistant species, provide insulation and evaporative cooling. At street level, expanding tree canopy and shade structures reduces direct solar exposure and improves thermal comfort. Some cities have replaced conventional asphalt with permeable pavements that allow water to evaporate after rain, while others mandate light-colored materials for new developments. These interventions are most effective when coordinated: a single cool roof helps one building, but a district-wide strategy of reflective surfaces, vegetation, and shaded corridors can reduce ambient temperatures across entire neighborhoods.",
          "translation": "物理层面的适应始于改造那些蓄积热量的表面。涂有反射涂料的凉屋顶能提高反照率——即反射回太空的阳光比例——并能在不完全依赖空调的情况下降低室内温度。种植耐旱物种的绿色屋顶则提供隔热和蒸发冷却。在街道层面，扩大树冠和遮阳结构可减少直接日晒并改善热舒适度。一些城市用可渗透铺装替换传统沥青，使雨水过后水分能够蒸发；另一些城市则要求新开发项目使用浅色材料。这些干预措施在协同实施时最为有效：单个凉屋顶只惠及一栋建筑，但覆盖全区的反射表面、植被和遮阴廊道策略可以降低整个社区的环境温度。",
          "tips": [
            "长难句解析：\"Some cities have replaced conventional asphalt with permeable pavements that allow water to evaporate after rain, while others mandate light-colored materials for new developments.\" 由 while 连接两个分句，前一分句含 that 定语从句修饰 permeable pavements。",
            "论证结构：本段从建筑表面、屋顶、街道到区域尺度层层推进，最后用“单个屋顶”与“全区策略”的对比强调协同规划的重要性。"
          ]
        },
        {
          "text": "Blue infrastructure complements green design by using water to absorb and dissipate heat. Urban ponds, fountains, and misting stations offer localized cooling, while restored streams and wetlands provide broader evaporative benefits. However, water-based solutions require careful management in drought-prone regions, where competing demands may limit their feasibility. Many cities also operate cooling centers—air-conditioned public facilities such as libraries and community halls—that serve as emergency refuges during heatwaves. Effective heat adaptation is therefore not a single technology but a portfolio: shade and reflective materials reduce heat gain, vegetation and water enhance cooling, and social infrastructure ensures that residents can escape dangerous temperatures when home environments become unbearable.",
          "translation": "蓝色基础设施通过利用水体吸收和消散热量来补充绿色设计。城市池塘、喷泉和喷雾站提供局部降温，而修复的溪流和湿地则带来更广泛的蒸发效益。然而，在干旱易发地区，基于水的解决方案需要谨慎管理，因为相互竞争的需求可能限制其可行性。许多城市还运营降温中心——如图书馆和社区礼堂等有空调的公共设施——在热浪期间充当紧急避难所。因此，有效的高温适应不是单一技术，而是一套组合策略：遮阴和反射材料减少热量吸收，植被和水体增强冷却，社会基础设施则确保居民在家庭环境变得难以忍受时能够逃离危险高温。",
          "tips": [
            "长难句解析：\"Effective heat adaptation is therefore not a single technology but a portfolio: shade and reflective materials reduce heat gain, vegetation and water enhance cooling, and social infrastructure ensures that residents can escape dangerous temperatures when home environments become unbearable.\" 冒号后是三个并列分句，解释 portfolio 的具体内容；最后一个分句含 that 宾语从句和 when 时间状语从句。",
            "论证结构：本段先讲蓝色基础设施的冷却作用，再用 However 指出干旱地区的限制，最后以“组合策略”收束，体现“优势—局限—综合”的论证链条。"
          ]
        },
        {
          "text": "Governance and planning determine whether these technical measures reach the people who need them. Heat action plans typically combine early-warning systems, public communication campaigns, and targeted outreach to vulnerable groups such as older adults, outdoor workers, and people experiencing homelessness. Vulnerability mapping—layering demographic data with temperature and housing-quality indicators—helps officials prioritize neighborhoods for tree planting, retrofits, and cooling-center access. Building codes and zoning rules can embed adaptation into long-term development: requiring reflective roofs, minimum green space, and shading in new projects prevents future heat risks. Yet implementation often falters without dedicated budgets, interagency coordination, and accountability. Adaptation is thus as much an institutional challenge as an engineering one.",
          "translation": "治理和规划决定这些技术措施能否惠及真正需要它们的人。高温行动计划通常结合早期预警系统、公共宣传运动，以及针对老年人、户外工作者和无家可归者等脆弱群体的定向外展。脆弱性地图绘制——将人口数据与温度及住房质量指标叠加——有助于官员优先考虑在哪些社区植树、改造建筑和提供降温中心接入。建筑规范和分区规则可以把适应措施嵌入长期发展：要求新项目采用反射屋顶、最低绿地标准和遮阴设计，从而预防未来的高温风险。然而，如果没有专项预算、跨部门协调和问责机制，实施往往会受阻。因此，适应既是一项工程挑战，也是一项制度挑战。",
          "tips": [
            "长难句解析：\"Vulnerability mapping—layering demographic data with temperature and housing-quality indicators—helps officials prioritize neighborhoods for tree planting, retrofits, and cooling-center access.\" 两个破折号之间是插入语，解释 vulnerability mapping 的具体做法；主干为 Vulnerability mapping helps officials prioritize...。",
            "论证结构：本段围绕“治理与规划”展开，先列行动计划要素，再讲脆弱性地图和建筑规范，最后用 Yet 转折指出实施条件，并以“制度挑战”呼应开头。"
          ]
        },
        {
          "text": "Equity is central to successful heat adaptation. Low-income households may lack air conditioning or cannot afford to run it, while renters have limited control over building upgrades. Heat also intersects with other vulnerabilities, including age, chronic illness, and social isolation. Cities that treat adaptation as a public good—investing in free, accessible cooling spaces and retrofitting affordable housing—can reduce health disparities. Looking ahead, adaptation must be iterative: as heatwaves intensify, cities need to monitor outcomes, update risk maps, and adjust strategies based on evidence. The most resilient cities will be those that combine physical redesign with social protection, recognizing that extreme heat is not only a climate problem but also a question of urban justice.",
          "translation": "公平性是成功适应高温的核心。低收入家庭可能没有空调，或负担不起空调运行费用，而租户对建筑升级的控制权有限。高温还与其他脆弱性交织，包括年龄、慢性疾病和社会隔离。将适应视为公共物品的城市——投资免费、易达的降温空间并改造经济适用房——可以缩小健康差距。展望未来，适应必须是迭代式的：随着热浪加剧，城市需要监测结果、更新风险地图，并根据证据调整策略。最具韧性的城市将是那些把物理改造与社会保护结合起来的城市，因为它们认识到极端高温不仅是气候问题，也是城市正义问题。",
          "tips": [
            "长难句解析：\"The most resilient cities will be those that combine physical redesign with social protection, recognizing that extreme heat is not only a climate problem but also a question of urban justice.\" 主干为 The most resilient cities will be those；that 定语从句修饰 those；recognizing 分词短语作伴随状语，其中含 not only... but also... 结构。",
            "论证结构：本段从公平性切入，分述收入、租住权、年龄与健康等多重脆弱性，最后提出“物理改造 + 社会保护”的综合路径，并以“城市正义”提升论点。"
          ]
        }
      ]
    }
  },
  {
    "title": "The Science of Habit Formation",
    "body": "Habit formation is the process by which a behavior becomes increasingly automatic through repeated performance in a stable context. Researchers often describe habits as learned associations between a cue and a response: when the cue appears, the behavior is triggered with little conscious deliberation. This does not mean that habits are mindless in every respect; rather, control gradually shifts from effortful decision-making to neural systems that support efficient action. The basal ganglia, a set of deep brain structures, are thought to play a central role in this shift, helping to chunk sequences of action into routines that can be executed with minimal attention. Because automaticity conserves cognitive resources, it is adaptive in ordinary life, but it also explains why unwanted habits can persist even when people sincerely intend to change.\n\nA widely used model divides habit into cue, routine, and reward, with craving as the motivational force that links them. In this account, a cue does not merely signal an opportunity; it generates a felt urge to obtain the reward that has followed the routine in the past. Dopamine is often misunderstood as a pleasure chemical, yet much evidence suggests that it contributes more to learning about rewards and to the anticipation of them than to enjoyment itself. This distinction matters because it clarifies why habit formation depends on reinforcement: behaviors that are followed by satisfying outcomes become more likely to recur, and over time the anticipated reward can motivate action before any benefit is actually experienced. The loop is therefore not a simple mechanical sequence but a learned prediction about what will feel worthwhile.\n\nPsychologists distinguish between goal-directed action and habitual action. Goal-directed behavior is flexible: it is guided by an expectation about outcomes and is sensitive to changes in value, so people can stop doing something when it no longer pays off. Habitual behavior, by contrast, is more strongly controlled by context and repetition, and it can persist even after the original goal has become less relevant. Repetition alone, however, is not sufficient; stable contextual cues and satisfying reinforcement make the difference. This is why chunking—combining smaller actions into a larger routine—can make a habit easier to perform but also harder to interrupt. It also explains why environmental design is often more effective than sheer willpower: reducing friction for desired behaviors and increasing it for undesired ones changes the likelihood that a cue will lead to a given response.\n\nPopular advice often claims that a habit can be formed in 21 days, but research indicates that the timeline varies widely across people and behaviors. A widely cited study found that automaticity increased most rapidly at first and then leveled off, with some participants taking many months to reach a stable plateau. The practical lesson is not that habit formation is hopelessly unpredictable, but that people should expect uneven progress and avoid treating a lapse as evidence of failure. Implementation intentions—specific plans of the form 'when situation X arises, I will perform response Y'—can help because they pre-commit behavior to a concrete cue. Such plans are especially useful when stress or fatigue weakens deliberate control, since they allow the intended response to be activated with less conscious effort.\n\nEffective habit change usually combines several strategies rather than relying on motivation alone. First, people can identify and modify the cues that trigger unwanted routines, for example by keeping tempting snacks out of sight or by placing exercise clothes beside the bed. Second, they can replace an old routine with a more desirable response that meets a similar need, rather than merely trying to suppress it. Third, they can make the new behavior rewarding in the short term, because distant health benefits are often too weak to compete with immediate comfort. Finally, self-monitoring and social support can provide feedback that helps sustain repetition. Taken together, these findings suggest that habits are best understood not as isolated acts of will but as products of learning, context, and reinforcement—systems that can be redesigned with patience and evidence.",
    "translation": "习惯形成是指行为在稳定情境中经过反复执行而变得越来越自动化的过程。研究者常把习惯描述为线索与反应之间习得的联结：当线索出现时，行为几乎无需有意识斟酌便被触发。这并不意味着习惯在各方面都是无意识的；更确切地说，控制权逐渐从费力的决策转向支持高效行动的神经系统。基底神经节——一组深部脑结构——被认为在这一转变中起核心作用，帮助把动作序列组块化为只需极少注意力即可执行的常规。由于自动化能节省认知资源，它在日常生活中具有适应性，但这也解释了为什么即使人们真心想改变，不想要的习惯仍会持续。\n\n一个广泛使用的模型把习惯分为线索、常规和奖励，并以渴望作为连接它们的动机力量。按此解释，线索不仅标示机会，还会产生一种想要获得过去随常规而来的奖励的迫切感。多巴胺常被误解为“快乐化学物质”，但大量证据表明，它更多参与对奖励的学习与预期，而非快乐本身。这一区分很重要，因为它说明习惯形成为何依赖强化：随后带来满足结果的行为更可能再次发生，而随着时间推移，预期中的奖励会在实际获益之前就驱动行动。因此，这个回路并非简单机械的序列，而是关于“什么值得”的习得性预测。\n\n心理学家区分目标导向行动与习惯性行动。目标导向行为具有灵活性：它由对结果的预期引导，并对价值变化敏感，因此人们可以在某事物不再值得时停止做它。相比之下，习惯性行为更受情境与重复的控制，即使最初目标已不那么相关，它仍可能持续。然而，仅有重复并不够；稳定的情境线索与令人满意的强化才是关键。这就是为什么组块化——把较小动作组合成更大的常规——能让习惯更易执行，却也更难被打断。它也解释了为什么环境设计往往比单纯意志力更有效：降低期望行为的阻力、提高不期望行为的阻力，会改变某一线索导致某一反应的可能性。\n\n流行建议常声称习惯可在21天内形成，但研究表明时间线因人、因行为而异，差异很大。一项被广泛引用的研究发现，自动化程度最初上升最快，随后趋于平稳，有些参与者需要数月才达到稳定平台期。实际启示不是习惯形成完全不可预测，而是人们应预期进展不均，并避免把一次失误当作失败的证据。执行意图——即“当情境X出现时，我将执行反应Y”的具体计划——会有帮助，因为它们把行为预先绑定到具体线索上。当压力或疲劳削弱有意控制时，这类计划尤其有用，因为它们让预期反应以更少意识努力被激活。\n\n有效改变习惯通常需要组合多种策略，而非只依赖动机。第一，人们可以识别并修改触发不想要常规的线索，例如把诱人的零食放在看不见的地方，或把运动服放在床边。第二，可以用更理想的反应替代旧常规，以满足相似需要，而不是仅仅试图压抑它。第三，可以让新行为在短期内有回报，因为遥远的健康益处往往太弱，难以与即时舒适竞争。最后，自我监控与社会支持能提供有助于维持重复的反馈。总体而言，这些发现表明，最好把习惯理解为学习、情境与强化的产物，而非孤立的意志行为——而这些系统可以通过耐心与证据被重新设计。",
    "vocab": [
      {
        "term": "automaticity",
        "reading": "/ˌɔːtəməˈtɪsəti/",
        "pos": "n.",
        "meaning": "自动化程度；无意识状态",
        "example": "Automaticity allows a familiar routine to run with minimal attention."
      },
      {
        "term": "basal ganglia",
        "reading": "/ˈbeɪsl ˈɡæŋɡliə/",
        "pos": "n.",
        "meaning": "基底神经节（复数）",
        "example": "The basal ganglia are involved in selecting and chunking action sequences."
      },
      {
        "term": "cue",
        "reading": "/kjuː/",
        "pos": "n.",
        "meaning": "提示；线索",
        "example": "A morning coffee can become a cue for checking email."
      },
      {
        "term": "reinforcement",
        "reading": "/ˌriːɪnˈfɔːrsmənt/",
        "pos": "n.",
        "meaning": "强化",
        "example": "Intermittent reinforcement can make a habit especially resistant to extinction."
      },
      {
        "term": "dopamine",
        "reading": "/ˈdoʊpəmiːn/",
        "pos": "n.",
        "meaning": "多巴胺",
        "example": "Dopamine signals prediction errors that help the brain learn which cues predict reward."
      },
      {
        "term": "chunking",
        "reading": "/ˈtʃʌŋkɪŋ/",
        "pos": "n.",
        "meaning": "组块化",
        "example": "Chunking turns a series of separate actions into a single routine."
      },
      {
        "term": "goal-directed",
        "reading": "/ɡoʊl dəˈrektɪd/",
        "pos": "adj.",
        "meaning": "目标导向的",
        "example": "Goal-directed choices are sensitive to changes in the value of the outcome."
      },
      {
        "term": "implementation intention",
        "reading": "/ˌɪmplɪmenˈteɪʃn ɪnˈtenʃn/",
        "pos": "n.",
        "meaning": "执行意图",
        "example": "An implementation intention links a specific cue to a planned response."
      },
      {
        "term": "friction",
        "reading": "/ˈfrɪkʃn/",
        "pos": "n.",
        "meaning": "阻力；摩擦",
        "example": "Adding friction, such as logging out of a social media app, can reduce unwanted use."
      },
      {
        "term": "lapse",
        "reading": "/læps/",
        "pos": "n.",
        "meaning": "失误；短暂倒退",
        "example": "A lapse is a temporary return to an old behavior, not necessarily a permanent failure."
      }
    ],
    "questions": [
      {
        "prompt": "Which of the following best states the main idea of the passage?",
        "options": [
          "Habits are learned associations shaped by cues, repetition, and reinforcement, and they can be changed by redesigning those conditions.",
          "Habits are purely unconscious behaviors that cannot be altered once formed.",
          "Willpower is the only reliable factor in breaking unwanted habits.",
          "Habit formation always takes exactly 21 days."
        ],
        "answer": 0,
        "explain": "主旨题。文章依次讨论习惯的线索—反应联结、强化与多巴胺、目标导向与习惯系统的区别、21天迷思及环境设计策略，核心是习惯由线索、重复和强化塑造，并可通过改变条件来调整。第一个选项概括全面；其余选项与原文相反或过于绝对。"
      },
      {
        "prompt": "According to the passage, why can an unwanted habit persist even when a person wants to change?",
        "options": [
          "Because the basal ganglia prevent people from forming goals.",
          "Because contextual cues can trigger a learned routine with little conscious deliberation.",
          "Because dopamine directly produces pleasure and therefore overrides reason.",
          "Because implementation intentions make behavior automatic too quickly."
        ],
        "answer": 1,
        "explain": "细节题。第一段指出习惯是线索与反应之间的联结，线索出现时行为几乎无需有意识斟酌便被触发；第二段又说明线索会产生获取奖励的冲动。因此，即使人想改变，情境线索仍可自动触发旧常规。正确选项为第二个。第一项曲解基底神经节作用；第三项把多巴胺说成直接产生快乐，与原文“更多参与学习与预期”不符；第四项无中生有。"
      },
      {
        "prompt": "The author discusses the 21-day claim mainly to",
        "options": [
          "prove that all habits require months to form",
          "emphasize that automaticity develops at an identical pace for everyone",
          "challenge a fixed timeline and recommend expecting uneven progress",
          "argue that lapses should be treated as failures"
        ],
        "answer": 2,
        "explain": "作者提到21天说法是为了指出其过于固定。第四段说研究显示时间线因人因行为差异很大，自动化先快后趋平，有人需数月；随后建议预期进展不均，不要把失误当失败。因此正确选项为第三个。第一项“所有习惯都需数月”过于绝对；第二项“每个人节奏相同”与原文相反；第四项“失误应视为失败”与原文相反。"
      },
      {
        "prompt": "Which strategy would the passage most likely recommend for replacing an unwanted habit?",
        "options": [
          "Suppressing the habit through sheer willpower while ignoring environmental cues.",
          "Identifying triggering cues and making the desired alternative easier and more rewarding.",
          "Avoiding all feedback and social support so that the habit changes naturally.",
          "Waiting until motivation is strong enough to eliminate the old routine completely."
        ],
        "answer": 1,
        "explain": "推理/建议题。第五段建议识别并修改触发线索、用满足相似需要的替代反应取代旧常规，并让新行为短期有回报；第三段也强调降低期望行为阻力、提高不期望行为阻力。第二个选项综合这些建议。第一项只靠意志且忽视线索，与原文相反；第三项避免反馈与支持，与原文相反；第四项等待动机，不符合“组合策略”和“环境设计”的建议。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "Habit formation is the process by which a behavior becomes increasingly automatic through repeated performance in a stable context. Researchers often describe habits as learned associations between a cue and a response: when the cue appears, the behavior is triggered with little conscious deliberation. This does not mean that habits are mindless in every respect; rather, control gradually shifts from effortful decision-making to neural systems that support efficient action. The basal ganglia, a set of deep brain structures, are thought to play a central role in this shift, helping to chunk sequences of action into routines that can be executed with minimal attention. Because automaticity conserves cognitive resources, it is adaptive in ordinary life, but it also explains why unwanted habits can persist even when people sincerely intend to change.",
          "translation": "习惯形成是指行为在稳定情境中经过反复执行而变得越来越自动化的过程。研究者常把习惯描述为线索与反应之间习得的联结：当线索出现时，行为几乎无需有意识斟酌便被触发。这并不意味着习惯在各方面都是无意识的；更确切地说，控制权逐渐从费力的决策转向支持高效行动的神经系统。基底神经节——一组深部脑结构——被认为在这一转变中起核心作用，帮助把动作序列组块化为只需极少注意力即可执行的常规。由于自动化能节省认知资源，它在日常生活中具有适应性，但这也解释了为什么即使人们真心想改变，不想要的习惯仍会持续。",
          "tips": [
            "开篇用定义法：先给 habit formation 下定义，再解释 cue-response association 和 basal ganglia 的作用，最后用 Because... 句说明自动化的适应性与副作用。",
            "长难句：Because automaticity conserves cognitive resources, it is adaptive in ordinary life, but it also explains why unwanted habits can persist... 主干为 it is adaptive..., but it also explains...；because 引导原因状语。"
          ]
        },
        {
          "text": "A widely used model divides habit into cue, routine, and reward, with craving as the motivational force that links them. In this account, a cue does not merely signal an opportunity; it generates a felt urge to obtain the reward that has followed the routine in the past. Dopamine is often misunderstood as a pleasure chemical, yet much evidence suggests that it contributes more to learning about rewards and to the anticipation of them than to enjoyment itself. This distinction matters because it clarifies why habit formation depends on reinforcement: behaviors that are followed by satisfying outcomes become more likely to recur, and over time the anticipated reward can motivate action before any benefit is actually experienced. The loop is therefore not a simple mechanical sequence but a learned prediction about what will feel worthwhile.",
          "translation": "一个广泛使用的模型把习惯分为线索、常规和奖励，并以渴望作为连接它们的动机力量。按此解释，线索不仅标示机会，还会产生一种想要获得过去随常规而来的奖励的迫切感。多巴胺常被误解为“快乐化学物质”，但大量证据表明，它更多参与对奖励的学习与预期，而非快乐本身。这一区分很重要，因为它说明习惯形成为何依赖强化：随后带来满足结果的行为更可能再次发生，而随着时间推移，预期中的奖励会在实际获益之前就驱动行动。因此，这个回路并非简单机械的序列，而是关于“什么值得”的习得性预测。",
          "tips": [
            "本段先提出 cue-routine-reward 模型，再澄清 dopamine 的常见误解，最后用 This distinction matters because... 推进论证，属于“提出模型—纠正误解—说明意义”的结构。",
            "注意 not merely... but... 与 more... than... 的对比，它们帮助区分 cue 的信号作用与动机作用。"
          ]
        },
        {
          "text": "Psychologists distinguish between goal-directed action and habitual action. Goal-directed behavior is flexible: it is guided by an expectation about outcomes and is sensitive to changes in value, so people can stop doing something when it no longer pays off. Habitual behavior, by contrast, is more strongly controlled by context and repetition, and it can persist even after the original goal has become less relevant. Repetition alone, however, is not sufficient; stable contextual cues and satisfying reinforcement make the difference. This is why chunking—combining smaller actions into a larger routine—can make a habit easier to perform but also harder to interrupt. It also explains why environmental design is often more effective than sheer willpower: reducing friction for desired behaviors and increasing it for undesired ones changes the likelihood that a cue will lead to a given response.",
          "translation": "心理学家区分目标导向行动与习惯性行动。目标导向行为具有灵活性：它由对结果的预期引导，并对价值变化敏感，因此人们可以在某事物不再值得时停止做它。相比之下，习惯性行为更受情境与重复的控制，即使最初目标已不那么相关，它仍可能持续。然而，仅有重复并不够；稳定的情境线索与令人满意的强化才是关键。这就是为什么组块化——把较小动作组合成更大的常规——能让习惯更易执行，却也更难被打断。它也解释了为什么环境设计往往比单纯意志力更有效：降低期望行为的阻力、提高不期望行为的阻力，会改变某一线索导致某一反应的可能性。",
          "tips": [
            "全段以 goal-directed action 与 habitual action 的对比展开，随后用 Repetition alone, however, is not sufficient 转折，强调情境线索与强化的重要性。",
            "长句：This is why chunking—combining smaller actions into a larger routine—can make a habit easier to perform but also harder to interrupt. 破折号内为解释，but also 连接两个并列结果。"
          ]
        },
        {
          "text": "Popular advice often claims that a habit can be formed in 21 days, but research indicates that the timeline varies widely across people and behaviors. A widely cited study found that automaticity increased most rapidly at first and then leveled off, with some participants taking many months to reach a stable plateau. The practical lesson is not that habit formation is hopelessly unpredictable, but that people should expect uneven progress and avoid treating a lapse as evidence of failure. Implementation intentions—specific plans of the form 'when situation X arises, I will perform response Y'—can help because they pre-commit behavior to a concrete cue. Such plans are especially useful when stress or fatigue weakens deliberate control, since they allow the intended response to be activated with less conscious effort.",
          "translation": "流行建议常声称习惯可在21天内形成，但研究表明时间线因人、因行为而异，差异很大。一项被广泛引用的研究发现，自动化程度最初上升最快，随后趋于平稳，有些参与者需要数月才达到稳定平台期。实际启示不是习惯形成完全不可预测，而是人们应预期进展不均，并避免把一次失误当作失败的证据。执行意图——即“当情境X出现时，我将执行反应Y”的具体计划——会有帮助，因为它们把行为预先绑定到具体线索上。当压力或疲劳削弱有意控制时，这类计划尤其有用，因为它们让预期反应以更少意识努力被激活。",
          "tips": [
            "本段先破除 21 天迷思，再给出 practical lesson，最后介绍 implementation intentions，论证从“纠正常见说法”转向“可操作建议”。",
            "avoid treating a lapse as evidence of failure 中 avoid 后接动名词；a lapse 指短暂失误，不是最终失败。"
          ]
        },
        {
          "text": "Effective habit change usually combines several strategies rather than relying on motivation alone. First, people can identify and modify the cues that trigger unwanted routines, for example by keeping tempting snacks out of sight or by placing exercise clothes beside the bed. Second, they can replace an old routine with a more desirable response that meets a similar need, rather than merely trying to suppress it. Third, they can make the new behavior rewarding in the short term, because distant health benefits are often too weak to compete with immediate comfort. Finally, self-monitoring and social support can provide feedback that helps sustain repetition. Taken together, these findings suggest that habits are best understood not as isolated acts of will but as products of learning, context, and reinforcement—systems that can be redesigned with patience and evidence.",
          "translation": "有效改变习惯通常需要组合多种策略，而非只依赖动机。第一，人们可以识别并修改触发不想要常规的线索，例如把诱人的零食放在看不见的地方，或把运动服放在床边。第二，可以用更理想的反应替代旧常规，以满足相似需要，而不是仅仅试图压抑它。第三，可以让新行为在短期内有回报，因为遥远的健康益处往往太弱，难以与即时舒适竞争。最后，自我监控与社会支持能提供有助于维持重复的反馈。总体而言，这些发现表明，最好把习惯理解为学习、情境与强化的产物，而非孤立的意志行为——而这些系统可以通过耐心与证据被重新设计。",
          "tips": [
            "本段用 First, Second, Third, Finally 列举策略，最后以 Taken together 总结，是典型的“并列建议—归纳结论”结构。",
            "not as isolated acts of will but as products of learning, context, and reinforcement 使用 not as... but as... 对比，强调习惯的多因素本质。"
          ]
        }
      ]
    }
  },
  {
    "title": "Deep-Sea Exploration and New Species",
    "body": "The deep ocean remains one of the least understood environments on Earth. Beyond the sunlit surface, abyssal plains stretch across vast areas under crushing pressure, near-freezing temperatures, and complete darkness. For decades, biologists assumed that such conditions supported only sparse life, yet systematic exploration has repeatedly overturned that assumption. Modern submersibles and remotely operated vehicles now allow researchers to observe animals in situ, from delicate sea pens to scavenging amphipods, without immediately disturbing their habitats. Each expedition tends to return with unfamiliar forms, and some are eventually described as species new to science. This pattern is not merely a curiosity of extreme environments; it indicates that deep-sea biodiversity has been substantially underestimated in global inventories. Consequently, exploration is no longer framed as a quest for spectacle alone but as a fundamental step toward understanding how marine ecosystems function and how much biological variety the planet sustains.\n\nScientific progress in the deep sea depends heavily on technology. Multibeam sonar maps seafloor topography, while high-definition cameras and baited traps capture evidence of elusive animals. Sediment cores preserve microscopic organisms and genetic material, and remotely collected water samples can be filtered for environmental DNA, a method that detects species without capturing them. Hydrothermal vent fields, where chemical energy replaces sunlight as the basis of food webs, have yielded especially striking discoveries, including endemic snails, tubeworms, and microbes adapted to toxic fluids. Nevertheless, access remains uneven: research vessels are expensive, weather can ruin carefully planned dives, and many specimens deteriorate before they can be properly preserved. These constraints mean that deep-sea biology advances through collaboration among geologists, engineers, geneticists, and taxonomists, whose combined expertise transforms isolated observations into reliable evidence.\n\nOne of the most conspicuous adaptations in the deep sea is bioluminescence. Many organisms produce light through chemical reactions, using it to attract prey, confuse predators, signal mates, or illuminate the water immediately around them. Such displays are difficult to study because artificial light may alter behavior and because fragile tissues often collapse when brought to the surface. Researchers therefore rely increasingly on non-invasive imaging and careful handling. The ethical dimension of exploration is also gaining attention: a single sample may represent a population that is slow-growing, geographically restricted, or dependent on a stable chemical environment. Scientists argue that curiosity must be paired with precaution, especially when habitats are vulnerable to mining, bottom trawling, and climate-driven changes. In this sense, deep-sea research tests not only technical capability but also the responsibility that accompanies unprecedented access to remote ecosystems.\n\nDescribing a new species is a more rigorous process than many people imagine. Taxonomists compare anatomy, development, and genetic sequences, often discovering that what appears to be one widespread animal is actually a complex of cryptic species. Molecular markers can reveal reproductive isolation that morphology alone obscures, while museum collections provide essential historical baselines. Yet the pace of discovery creates a dilemma: specimens may be rare, damaged, or collected only once, and naming species without adequate evidence can generate confusion for decades. Some researchers therefore advocate integrative taxonomy, which combines multiple lines of evidence rather than relying on a single diagnostic feature. The result is a more stable classification and a clearer picture of evolutionary relationships. Even so, the backlog of undescribed material in laboratories and archives is enormous, and limited funding means that many newly collected organisms wait years before receiving formal scientific attention.\n\nDeep-sea exploration matters beyond the satisfaction of discovery. Because deep ecosystems respond slowly to disturbance and recover gradually, accurate species inventories are essential for assessing environmental risk. Plans to mine polymetallic nodules or expand industrial fishing require reliable baselines, yet these often depend on data from a handful of expeditions. International cooperation, open data sharing, and protected reference areas can reduce the chance that unique communities are damaged before they are even known. Public engagement also matters, since support for expensive research depends on understanding why remote organisms are worth studying. Ultimately, every new species is more than a name added to a catalogue; it is evidence of ecological complexity and a reminder that responsible exploration must balance curiosity with conservation. The challenge is to document life in the deep ocean before human activities transform it.",
    "translation": "深海仍然是地球上最不为人所了解的环境之一。在阳光无法到达的海面之下，深渊平原在巨大的压力、接近冰点的温度和完全黑暗之中绵延广阔区域。数十年来，生物学家一直认为这样的条件只能维持稀少生命，但系统性的探索已反复推翻这一假设。现代潜水器和遥控载具如今使研究人员能够原位观察动物，从精致的海笔到食腐的端足类，而不必立即扰乱其栖息地。每次考察往往都会带回陌生形态，其中一些最终被描述为科学新种。这一模式并不仅仅是极端环境中的奇趣现象；它表明，全球清单中深海生物多样性一直被严重低估。因此，探索不再仅仅被框定为追求奇观，而是被看作理解海洋生态系统如何运作以及地球维持多少生物多样性的基础步骤。\n\n深海科学进展在很大程度上依赖技术。多波束声呐绘制海底地形，而高清相机和诱捕器则捕捉难以发现的动物证据。沉积物岩芯保存微生物和遗传物质，远程采集的水样可被过滤以检测环境DNA，这是一种无需捕获即可发现物种的方法。热液喷口区以化学能取代阳光作为食物网基础，已产生尤其引人注目的发现，包括特有的蜗牛、管虫以及适应有毒流体的微生物。然而，进入深海的机会仍不均衡：科考船昂贵，天气可能毁掉精心计划的下潜，许多标本在得到妥善保存之前就变质。这些限制意味着深海生物学通过地质学家、工程师、遗传学家和分类学家的合作而推进，他们的综合专长将孤立观察转化为可靠证据。\n\n深海中最显著的适应特征之一是生物发光。许多生物通过化学反应产生光，用其吸引猎物、迷惑捕食者、向配偶发出信号或照亮周围水体。这类展示难以研究，因为人造光可能改变行为，而且脆弱组织被带到水面时常常塌陷。因此，研究人员越来越依赖非侵入式成像和谨慎处理。探索的伦理维度也日益受到关注：单个样本可能代表一个生长缓慢、地理分布受限或依赖稳定化学环境的种群。科学家认为，好奇心必须与预防措施相伴，尤其是当栖息地易受采矿、底拖网和气候变化影响时。从这个意义上说，深海研究不仅检验技术能力，也检验伴随前所未有的偏远生态系统进入机会而来的责任。\n\n描述一个新物种比许多人想象的更为严谨。分类学家比较解剖结构、发育过程和基因序列，常常发现看似一种广泛分布的动物实际上是由隐蔽种组成的复合体。分子标记能够揭示仅凭形态学所掩盖的生殖隔离，而博物馆藏品提供了必要的历史基线。然而，发现速度造成两难：标本可能稀有、受损或仅被采集一次，而在证据不足时命名物种可能造成数十年的混乱。因此，一些研究者主张整合分类学，即结合多条证据，而不是依赖单一鉴别特征。其结果是更稳定的分类和更清晰的演化关系图景。即便如此，实验室和档案中未描述材料的积压仍然巨大，有限的经费意味着许多新采集生物要等待多年才获得正式科学关注。\n\n深海探索的意义不止于发现带来的满足感。由于深海生态系统对干扰反应缓慢、恢复渐进，准确的物种清单对于评估环境风险至关重要。开采多金属结核或扩大工业捕捞的计划需要可靠基线，而这些基线往往依赖少数几次考察的数据。国际合作、开放数据共享和受保护的参照区可以减少独特群落尚未被认识便遭破坏的可能性。公众参与也很重要，因为对昂贵研究的支持取决于人们是否理解偏远的生物为何值得研究。归根结底，每个新物种都不只是添加到目录中的名字；它是生态复杂性的证据，也提醒人们负责任的探索必须平衡好奇心与保护。挑战在于，在人类活动改变深海之前记录其中的生命。",
    "vocab": [
      {
        "term": "abyssal",
        "reading": "/əˈbɪsəl/",
        "pos": "adj.",
        "meaning": "深海的；深渊的",
        "example": "Abyssal plains cover much of the ocean floor."
      },
      {
        "term": "biodiversity",
        "reading": "/ˌbaɪoʊdaɪˈvɜːrsəti/",
        "pos": "n.",
        "meaning": "生物多样性",
        "example": "Deep-sea biodiversity may be far richer than once believed."
      },
      {
        "term": "submersible",
        "reading": "/səbˈmɜːrsəbəl/",
        "pos": "n.",
        "meaning": "潜水器；可潜航装置",
        "example": "The submersible descended to a depth of four thousand meters."
      },
      {
        "term": "sediment",
        "reading": "/ˈsedɪmənt/",
        "pos": "n.",
        "meaning": "沉积物",
        "example": "Sediment cores contain traces of ancient and microscopic life."
      },
      {
        "term": "hydrothermal",
        "reading": "/ˌhaɪdrəˈθɜːrməl/",
        "pos": "adj.",
        "meaning": "热液的",
        "example": "Hydrothermal vents support food webs based on chemical energy."
      },
      {
        "term": "endemic",
        "reading": "/enˈdemɪk/",
        "pos": "adj.",
        "meaning": "特有的；地方性的",
        "example": "Some vent snails are endemic to a single ridge system."
      },
      {
        "term": "bioluminescence",
        "reading": "/ˌbaɪoʊˌluːmɪˈnesəns/",
        "pos": "n.",
        "meaning": "生物发光",
        "example": "Bioluminescence can help animals attract prey or avoid predators."
      },
      {
        "term": "cryptic",
        "reading": "/ˈkrɪptɪk/",
        "pos": "adj.",
        "meaning": "隐蔽的；难以区分的",
        "example": "Cryptic species look alike but are reproductively isolated."
      },
      {
        "term": "taxonomy",
        "reading": "/tækˈsɒnəmi/",
        "pos": "n.",
        "meaning": "分类学",
        "example": "Integrative taxonomy combines genetic and anatomical evidence."
      },
      {
        "term": "unprecedented",
        "reading": "/ʌnˈpresɪdentɪd/",
        "pos": "adj.",
        "meaning": "史无前例的；前所未有的",
        "example": "New technology offers unprecedented access to remote ecosystems."
      }
    ],
    "questions": [
      {
        "prompt": "What does the passage suggest about early assumptions concerning deep-sea life?",
        "options": [
          "They were confirmed by systematic exploration.",
          "They underestimated the variety of deep-sea life.",
          "They focused mainly on hydrothermal vents.",
          "They were based on extensive genetic evidence."
        ],
        "answer": 1,
        "explain": "第一段指出，生物学家曾以为深海条件只能维持稀少生命，但系统探索反复推翻这一假设，并说明深海生物多样性被严重低估，因此选第二项。"
      },
      {
        "prompt": "According to paragraph 2, environmental DNA is valuable because it can",
        "options": [
          "map seafloor topography in detail.",
          "detect species without capturing them.",
          "preserve specimens for museums.",
          "replace the work of taxonomists."
        ],
        "answer": 1,
        "explain": "第二段明确说 environmental DNA 是一种 detects species without capturing them 的方法，故第二项正确；声呐才用于绘制地形。"
      },
      {
        "prompt": "The author mentions bioluminescence mainly to",
        "options": [
          "argue that deep-sea animals are easy to observe.",
          "illustrate both adaptation and research difficulty.",
          "criticize the use of non-invasive imaging.",
          "explain how hydrothermal food webs operate."
        ],
        "answer": 1,
        "explain": "第三段先说明生物发光在吸引猎物、迷惑捕食者等方面的适应功能，随后指出人造光和组织脆弱使研究困难，因此它用来说明适应与研究困难。"
      },
      {
        "prompt": "Which statement best reflects the author's view of naming new species?",
        "options": [
          "It should rely on a single diagnostic feature.",
          "It should be completed quickly regardless of evidence.",
          "It requires multiple evidence and has conservation implications.",
          "It is unnecessary for protecting deep-sea habitats."
        ],
        "answer": 2,
        "explain": "第四段主张 integrative taxonomy，结合多条证据而非单一特征；第五段又指出准确物种清单对评估环境风险至关重要，故第三项最全面。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "The deep ocean remains one of the least understood environments on Earth. Beyond the sunlit surface, abyssal plains stretch across vast areas under crushing pressure, near-freezing temperatures, and complete darkness. For decades, biologists assumed that such conditions supported only sparse life, yet systematic exploration has repeatedly overturned that assumption. Modern submersibles and remotely operated vehicles now allow researchers to observe animals in situ, from delicate sea pens to scavenging amphipods, without immediately disturbing their habitats. Each expedition tends to return with unfamiliar forms, and some are eventually described as species new to science. This pattern is not merely a curiosity of extreme environments; it indicates that deep-sea biodiversity has been substantially underestimated in global inventories. Consequently, exploration is no longer framed as a quest for spectacle alone but as a fundamental step toward understanding how marine ecosystems function and how much biological variety the planet sustains.",
          "translation": "深海仍然是地球上最不为人所了解的环境之一。在阳光无法到达的海面之下，深渊平原在巨大的压力、接近冰点的温度和完全黑暗之中绵延广阔区域。数十年来，生物学家一直认为这样的条件只能维持稀少生命，但系统性的探索已反复推翻这一假设。现代潜水器和遥控载具如今使研究人员能够原位观察动物，从精致的海笔到食腐的端足类，而不必立即扰乱其栖息地。每次考察往往都会带回陌生形态，其中一些最终被描述为科学新种。这一模式并不仅仅是极端环境中的奇趣现象；它表明，全球清单中深海生物多样性一直被严重低估。因此，探索不再仅仅被框定为追求奇观，而是被看作理解海洋生态系统如何运作以及地球维持多少生物多样性的基础步骤。",
          "tips": [
            "长难句：For decades, biologists assumed that such conditions supported only sparse life, yet systematic exploration has repeatedly overturned that assumption. 该句由 yet 连接两个分句，前一分句含 that 引导的宾语从句，后一分句用现在完成时强调反复发生的推翻。",
            "论证结构：本段先提出旧假设，再以探索发现反驳，最后提升到全球生物多样性评估，属于“设靶—反驳—升华”的结构。"
          ]
        },
        {
          "text": "Scientific progress in the deep sea depends heavily on technology. Multibeam sonar maps seafloor topography, while high-definition cameras and baited traps capture evidence of elusive animals. Sediment cores preserve microscopic organisms and genetic material, and remotely collected water samples can be filtered for environmental DNA, a method that detects species without capturing them. Hydrothermal vent fields, where chemical energy replaces sunlight as the basis of food webs, have yielded especially striking discoveries, including endemic snails, tubeworms, and microbes adapted to toxic fluids. Nevertheless, access remains uneven: research vessels are expensive, weather can ruin carefully planned dives, and many specimens deteriorate before they can be properly preserved. These constraints mean that deep-sea biology advances through collaboration among geologists, engineers, geneticists, and taxonomists, whose combined expertise transforms isolated observations into reliable evidence.",
          "translation": "深海科学进展在很大程度上依赖技术。多波束声呐绘制海底地形，而高清相机和诱捕器则捕捉难以发现的动物证据。沉积物岩芯保存微生物和遗传物质，远程采集的水样可被过滤以检测环境DNA，这是一种无需捕获即可发现物种的方法。热液喷口区以化学能取代阳光作为食物网基础，已产生尤其引人注目的发现，包括特有的蜗牛、管虫以及适应有毒流体的微生物。然而，进入深海的机会仍不均衡：科考船昂贵，天气可能毁掉精心计划的下潜，许多标本在得到妥善保存之前就变质。这些限制意味着深海生物学通过地质学家、工程师、遗传学家和分类学家的合作而推进，他们的综合专长将孤立观察转化为可靠证据。",
          "tips": [
            "长难句：Hydrothermal vent fields, where chemical energy replaces sunlight as the basis of food webs, have yielded especially striking discoveries... 其中 where 引导非限制性定语从句，修饰 vent fields；主句谓语是 have yielded。",
            "结构：本段按“技术手段—典型发现—现实限制—合作必要性”展开，层次清晰。"
          ]
        },
        {
          "text": "One of the most conspicuous adaptations in the deep sea is bioluminescence. Many organisms produce light through chemical reactions, using it to attract prey, confuse predators, signal mates, or illuminate the water immediately around them. Such displays are difficult to study because artificial light may alter behavior and because fragile tissues often collapse when brought to the surface. Researchers therefore rely increasingly on non-invasive imaging and careful handling. The ethical dimension of exploration is also gaining attention: a single sample may represent a population that is slow-growing, geographically restricted, or dependent on a stable chemical environment. Scientists argue that curiosity must be paired with precaution, especially when habitats are vulnerable to mining, bottom trawling, and climate-driven changes. In this sense, deep-sea research tests not only technical capability but also the responsibility that accompanies unprecedented access to remote ecosystems.",
          "translation": "深海中最显著的适应特征之一是生物发光。许多生物通过化学反应产生光，用其吸引猎物、迷惑捕食者、向配偶发出信号或照亮周围水体。这类展示难以研究，因为人造光可能改变行为，而且脆弱组织被带到水面时常常塌陷。因此，研究人员越来越依赖非侵入式成像和谨慎处理。探索的伦理维度也日益受到关注：单个样本可能代表一个生长缓慢、地理分布受限或依赖稳定化学环境的种群。科学家认为，好奇心必须与预防措施相伴，尤其是当栖息地易受采矿、底拖网和气候变化影响时。从这个意义上说，深海研究不仅检验技术能力，也检验伴随前所未有的偏远生态系统进入机会而来的责任。",
          "tips": [
            "长难句：Such displays are difficult to study because artificial light may alter behavior and because fragile tissues often collapse when brought to the surface. 两个 because 从句并列说明困难原因，when brought... 是省略式状语。",
            "结构：本段从适应功能写到研究困难，再转向伦理责任，最后以“技术能力与责任”作结。"
          ]
        },
        {
          "text": "Describing a new species is a more rigorous process than many people imagine. Taxonomists compare anatomy, development, and genetic sequences, often discovering that what appears to be one widespread animal is actually a complex of cryptic species. Molecular markers can reveal reproductive isolation that morphology alone obscures, while museum collections provide essential historical baselines. Yet the pace of discovery creates a dilemma: specimens may be rare, damaged, or collected only once, and naming species without adequate evidence can generate confusion for decades. Some researchers therefore advocate integrative taxonomy, which combines multiple lines of evidence rather than relying on a single diagnostic feature. The result is a more stable classification and a clearer picture of evolutionary relationships. Even so, the backlog of undescribed material in laboratories and archives is enormous, and limited funding means that many newly collected organisms wait years before receiving formal scientific attention.",
          "translation": "描述一个新物种比许多人想象的更为严谨。分类学家比较解剖结构、发育过程和基因序列，常常发现看似一种广泛分布的动物实际上是由隐蔽种组成的复合体。分子标记能够揭示仅凭形态学所掩盖的生殖隔离，而博物馆藏品提供了必要的历史基线。然而，发现速度造成两难：标本可能稀有、受损或仅被采集一次，而在证据不足时命名物种可能造成数十年的混乱。因此，一些研究者主张整合分类学，即结合多条证据，而不是依赖单一鉴别特征。其结果是更稳定的分类和更清晰的演化关系图景。即便如此，实验室和档案中未描述材料的积压仍然巨大，有限的经费意味着许多新采集生物要等待多年才获得正式科学关注。",
          "tips": [
            "长难句：Taxonomists compare anatomy, development, and genetic sequences, often discovering that what appears to be one widespread animal is actually a complex of cryptic species. 现在分词 discovering 作结果状语，that 从句中 what 引导主语从句。",
            "结构：本段按“分类流程—分子证据—整合分类—积压问题”推进，突出科学严谨性与现实限制。"
          ]
        },
        {
          "text": "Deep-sea exploration matters beyond the satisfaction of discovery. Because deep ecosystems respond slowly to disturbance and recover gradually, accurate species inventories are essential for assessing environmental risk. Plans to mine polymetallic nodules or expand industrial fishing require reliable baselines, yet these often depend on data from a handful of expeditions. International cooperation, open data sharing, and protected reference areas can reduce the chance that unique communities are damaged before they are even known. Public engagement also matters, since support for expensive research depends on understanding why remote organisms are worth studying. Ultimately, every new species is more than a name added to a catalogue; it is evidence of ecological complexity and a reminder that responsible exploration must balance curiosity with conservation. The challenge is to document life in the deep ocean before human activities transform it.",
          "translation": "深海探索的意义不止于发现带来的满足感。由于深海生态系统对干扰反应缓慢、恢复渐进，准确的物种清单对于评估环境风险至关重要。开采多金属结核或扩大工业捕捞的计划需要可靠基线，而这些基线往往依赖少数几次考察的数据。国际合作、开放数据共享和受保护的参照区可以减少独特群落尚未被认识便遭破坏的可能性。公众参与也很重要，因为对昂贵研究的支持取决于人们是否理解偏远的生物为何值得研究。归根结底，每个新物种都不只是添加到目录中的名字；它是生态复杂性的证据，也提醒人们负责任的探索必须平衡好奇心与保护。挑战在于，在人类活动改变深海之前记录其中的生命。",
          "tips": [
            "长难句：International cooperation, open data sharing, and protected reference areas can reduce the chance that unique communities are damaged before they are even known. that 从句修饰 chance，before 从句说明时间关系。",
            "结构：本段从科学发现转向环境风险、合作与保护，结尾以“记录生命与人类改变”的紧迫性收束全文。"
          ]
        }
      ]
    }
  },
  {
    "title": "From Clay to Cloud: A History of Paper and Knowledge Storage",
    "body": "Every civilisation confronts the same problem: knowledge that is never recorded dies with the people who carry it in memory. The earliest solutions were heavy, local and expensive. Mesopotamian scribes pressed wedge-shaped strokes into wet clay, producing tablets that survived fire and burial but were awkward to store and impossible to skim. Egyptian workshops sliced river reeds into thin strips, pressed them into sheets and rolled them into scrolls; papyrus was light and portable, yet it cracked in dry air and rotted in damp. Parchment, made from stretched animal skin, was far more durable, but a single large Bible could consume the skins of an entire herd. In each case the medium quietly decided what would be copied, what would be discarded and what would reach later generations.\n\nThe decisive breakthrough came in China. Tradition credits the court official Cai Lun with standardising the process around 105 CE, though archaeological finds show that paper-like sheets existed earlier. The recipe was unglamorous: mulberry bark, hemp waste, old rags and worn fishing nets were beaten into a pulp, spread on a screen, pressed and dried. The result was cheap, light, absorbent and easy to produce almost anywhere. Paper travelled east to Korea and Japan and westward along trade routes; according to a widely repeated account, Chinese papermakers captured after the Battle of Talas in 751 carried the craft to Samarkand. By the tenth century it had reached Baghdad, Cairo and Fez, and by the thirteenth it was being made in Fabriano, Italy, where water-powered stamping mills and animal gelatin sizing turned a coarse import into a fine European product.\n\nCheap paper rearranged European intellectual life. Because writing material now cost a fraction of what parchment had, merchants kept ledgers, lawyers kept registers, universities multiplied manuscripts and scribes experimented with vernacular languages rather than Latin alone. When Gutenberg's movable-type press appeared in the 1450s, the two technologies reinforced each other: print created an insatiable demand for sheets, and paper made print affordable. Cheap pamphlets fuelled the Reformation; cheap journals made the scientific revolution cumulative rather than episodic, because a result printed in 1665 could still be read and challenged in 1700. Yet the system had a bottleneck. Paper was made from linen and cotton rags, and rags were a scarce agricultural by-product, so prices rose whenever the book trade expanded.\n\nIndustrial chemistry removed that ceiling. In the 1840s a German weaver, Friedrich Gottlob Keller, and others developed methods for grinding wood into pulp, and sulphite and sulphate processes soon produced paper from trees rather than textiles. The consequences were immediate: the penny press, the dime novel, mass-circulation newspapers and cheap schoolbooks. But wood pulp carries lignin and residual acids, and paper made from it slowly yellows and crumbles. Librarians later called this decay “slow fires”; whole runs of nineteenth-century newspapers are now too brittle to be handled. Microfilming, adopted as a rescue technology in the twentieth century, preserved the text but discarded the artefact and, with it, bindings, marginalia and paper quality that historians would later want to examine.\n\nDigital storage appears to escape the trade-off altogether, and in one respect it does: a text can now be copied indefinitely at almost no cost and reached from anywhere. Yet abundance has introduced a subtler fragility. Files depend on hardware, software and file formats that are replaced every few years; links rot; magnetic and optical media degrade faster than good parchment; and commercial platforms can withdraw material overnight or quietly alter it. Archivists describe the risk as a “digital dark age”, and their response — migration, redundant copies, open formats, documented metadata — is expensive and constant. The lesson of five thousand years is not that one medium is best, but that every storage technology silently trades durability against accessibility, and that societies notice which trade they made only when the knowledge is already gone.",
    "translation": "每一种文明都面临同一个问题：未被记录的知识会随承载它的记忆者一同消亡。最早的解决方案笨重、局限于本地且昂贵。美索不达米亚的抄写员把楔形笔画压进湿黏土，制成的泥板经得起火烧与掩埋，却难以存放，也无法快速浏览。埃及作坊把河里的芦苇切成细条，压成纸页卷成卷轴；莎草纸轻便易携，但在干燥空气中易裂，在潮湿处则腐烂。以撑开的兽皮制成的羊皮纸耐久得多，然而一部大型《圣经》可能耗掉整整一群牲畜的皮。在每一种情况下，媒介都在悄悄决定什么会被抄写、什么会被丢弃、什么能传到后人手中。\n\n决定性的突破出现在中国。传统上把约公元105年标准化造纸工艺的功劳归于朝廷官员蔡伦，不过考古发现表明更早就有类纸薄片存在。配方并不光鲜：桑树皮、麻头、破布和旧渔网被捣成浆，摊在筛网上，压榨后晾干。成品廉价、轻便、吸水，几乎在任何地方都能生产。纸向东传到朝鲜和日本，也沿贸易路线向西流传；按一种被广泛引述的说法，751年怛罗斯之战后被俘的中国造纸工匠把这项手艺带到了撒马尔罕。到十世纪，纸已到达巴格达、开罗和菲斯；到十三世纪，意大利法布里亚诺也开始造纸，那里的水力捣浆机和动物明胶施胶工艺把一种粗糙的进口货变成了精细的欧洲产品。\n\n廉价的纸重塑了欧洲的知识生活。由于书写材料的花费只是羊皮纸的零头，商人开始记账，律师保存登记簿，大学里手抄本数量激增，抄写员也开始尝试用方言而不仅用拉丁文写作。15世纪50年代古腾堡的活字印刷机出现后，两种技术相互强化：印刷制造了对纸张无休止的需求，而纸又让印刷变得可负担。廉价小册子推动了宗教改革；廉价期刊使科学革命成为累积的过程而非零散的插曲，因为1665年印出的结果到1700年仍可被读到、被质疑。然而这个体系有一个瓶颈。纸由亚麻和棉破布制成，而破布是稀缺的农业副产品，因此每当图书贸易扩张，纸价就上涨。\n\n工业化学打破了这一上限。19世纪40年代，德国织工弗里德里希·戈特洛布·凯勒等人研发出把木材磨成浆的方法，随后亚硫酸盐法和硫酸盐法很快使纸不再取自纺织品而取自树木。后果立竿见影：便士报、廉价小说、大众发行报纸和廉价教科书。但木浆含有木质素和残留酸，用它制成的纸会慢慢变黄、碎裂。图书馆员后来把这种劣化称为“缓慢的火”；整批整批的十九世纪报纸如今已脆得无法翻动。二十世纪作为抢救技术被采用的缩微胶卷保存了文本，却丢弃了实物，也随之丢弃了装帧、页边批注和纸张质地——而这些正是后来的史学家想要考察的。\n\n数字存储看似完全摆脱了这一取舍，在某个意义上确实如此：文本如今几乎零成本地无限复制，并可从任何地方获取。然而充裕带来了更隐蔽的脆弱。文件依赖每隔几年就被更换的硬件、软件和文件格式；链接会失效；磁性与光学介质的老化速度比优质羊皮纸还快；商业平台可以一夜之间下架材料，或悄悄改动内容。档案工作者把这种风险称为“数字黑暗时代”，他们的应对之策——迁移、冗余副本、开放格式、记录元数据——昂贵且永无止境。五千年历史给我们的教训并不是某种媒介最好，而是每一种存储技术都在悄悄地用耐久性交换可获取性，而社会往往要等到知识已经消失，才意识到自己做了哪一笔交易。",
    "vocab": [
      {
        "term": "scribe",
        "reading": "/skraɪb/",
        "pos": "n.",
        "meaning": "（印刷术普及前的）抄写员，书记员",
        "example": "A medieval scribe could copy only a few pages of a manuscript in a single day."
      },
      {
        "term": "parchment",
        "reading": "/ˈpɑːtʃmənt/",
        "pos": "n.",
        "meaning": "羊皮纸；羊皮纸文稿",
        "example": "The charter was written on parchment, which has survived six centuries of handling."
      },
      {
        "term": "pulp",
        "reading": "/pʌlp/",
        "pos": "n.",
        "meaning": "纸浆；浆状物",
        "example": "The rags were beaten into a pulp before being spread on a screen to dry."
      },
      {
        "term": "absorbent",
        "reading": "/əbˈzɔːbənt/",
        "pos": "adj.",
        "meaning": "吸水的，有吸收性的",
        "example": "Paper is cheap partly because it is absorbent and takes ink readily."
      },
      {
        "term": "vernacular",
        "reading": "/vəˈnækjələ(r)/",
        "pos": "n./adj.",
        "meaning": "方言，本国本地语言；用方言写的",
        "example": "Printers discovered a large market for Bibles translated into the vernacular."
      },
      {
        "term": "insatiable",
        "reading": "/ɪnˈseɪʃəbl/",
        "pos": "adj.",
        "meaning": "无法满足的，贪得无厌的",
        "example": "The new presses generated an insatiable demand for cheap sheets of paper."
      },
      {
        "term": "cumulative",
        "reading": "/ˈkjuːmjələtɪv/",
        "pos": "adj.",
        "meaning": "累积的，渐增的",
        "example": "Because journals circulated widely, scientific progress became cumulative rather than sporadic."
      },
      {
        "term": "brittle",
        "reading": "/ˈbrɪtl/",
        "pos": "adj.",
        "meaning": "脆的，易碎的",
        "example": "Nineteenth-century newspapers are now so brittle that they cannot be photocopied."
      },
      {
        "term": "marginalia",
        "reading": "/ˌmɑːdʒɪˈneɪliə/",
        "pos": "n.",
        "meaning": "（书页空白处的）批注，旁注",
        "example": "Scholars value the marginalia in old books as evidence of how readers actually thought."
      },
      {
        "term": "obsolescence",
        "reading": "/ˌɒbsəˈlesns/",
        "pos": "n.",
        "meaning": "过时，淘汰；废弃",
        "example": "Digital archives must be migrated regularly to survive software obsolescence."
      }
    ],
    "questions": [
      {
        "prompt": "According to the first paragraph, the main drawback of parchment was that",
        "options": [
          "it cracked in dry air and rotted in damp conditions",
          "it could not be rolled into a scroll like papyrus",
          "producing it required the skins of many animals",
          "it was too heavy for a single scribe to lift"
        ],
        "answer": 2,
        "explain": "第一段写羊皮纸“was far more durable, but a single large Bible could consume the skins of an entire herd”，可见其问题在于原料成本极高、需大量牲畜皮。选项A是莎草纸（papyrus）的缺点，属张冠李戴；B、D原文均未提及。"
      },
      {
        "prompt": "The author suggests that the printing press and papermaking reinforced each other mainly because",
        "options": [
          "printers considered paper aesthetically superior to parchment",
          "printing generated huge demand for a material already far cheaper than parchment",
          "the Church required liturgical books to be printed on rag paper",
          "paper mills were usually built next to printing houses"
        ],
        "answer": 1,
        "explain": "第三段明确给出因果：“print created an insatiable demand for sheets, and paper made print affordable”，即印刷创造海量需求、纸又让印刷可负担。原文未涉及审美偏好、教会规定或厂址邻近，B是对该句的同义概括。"
      },
      {
        "prompt": "The phrase “slow fires” in paragraph 4 refers to",
        "options": [
          "accidental library fires caused by early paper machinery",
          "the gradual chemical self-destruction of wood-pulp paper",
          "the practice of burning brittle newspapers after microfilming",
          "the rapid spread of mass-circulation newspapers"
        ],
        "answer": 1,
        "explain": "第四段先说木浆纸“carries lignin and residual acids, and paper made from it slowly yellows and crumbles”，紧接“Librarians later called this decay ‘slow fires’”，可见该比喻指酸性纸缓慢自毁。A、C、D均与this decay的指代对象不符。"
      },
      {
        "prompt": "Which statement best captures the author's conclusion?",
        "options": [
          "Digital storage has finally solved the problem of preserving knowledge.",
          "Parchment remains the most reliable medium ever devised.",
          "Every storage technology trades durability against accessibility, and the trade is often recognised too late.",
          "Papermaking spread from China to Europe faster than printing did."
        ],
        "answer": 2,
        "explain": "末段主旨句“every storage technology silently trades durability against accessibility, and that societies notice which trade they made only when the knowledge is already gone”正是C的改写。A与Yet之后的“subtler fragility”相反；B、D或为极端化或为细节，均非结论。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "Every civilisation confronts the same problem: knowledge that is never recorded dies with the people who carry it in memory. The earliest solutions were heavy, local and expensive. Mesopotamian scribes pressed wedge-shaped strokes into wet clay, producing tablets that survived fire and burial but were awkward to store and impossible to skim. Egyptian workshops sliced river reeds into thin strips, pressed them into sheets and rolled them into scrolls; papyrus was light and portable, yet it cracked in dry air and rotted in damp. Parchment, made from stretched animal skin, was far more durable, but a single large Bible could consume the skins of an entire herd. In each case the medium quietly decided what would be copied, what would be discarded and what would reach later generations.",
          "translation": "每一种文明都面临同一个问题：未被记录的知识会随承载它的记忆者一同消亡。最早的解决方案笨重、局限于本地且昂贵。美索不达米亚的抄写员把楔形笔画压进湿黏土，制成的泥板经得起火烧与掩埋，却难以存放，也无法快速浏览。埃及作坊把河里的芦苇切成细条，压成纸页卷成卷轴；莎草纸轻便易携，但在干燥空气中易裂，在潮湿处则腐烂。以撑开的兽皮制成的羊皮纸耐久得多，然而一部大型《圣经》可能耗掉整整一群牲畜的皮。在每一种情况下，媒介都在悄悄决定什么会被抄写、什么会被丢弃、什么能传到后人手中。",
          "tips": [
            "长难句：Parchment, made from stretched animal skin, was far more durable, but a single large Bible could consume the skins of an entire herd. 其中 made from... 是过去分词短语作后置定语，but 引出的转折构成“耐久但极昂贵”的对照，作者用具体数量（an entire herd）把成本写得可感。",
            "论证结构：本段先立总论点（媒介决定知识的命运），再连举黏土板、莎草纸、羊皮纸三例，每例都写成“优点+缺点”的两面式描述，末句回扣主题，属于典型的“总—分—总”铺垫段。"
          ]
        },
        {
          "text": "The decisive breakthrough came in China. Tradition credits the court official Cai Lun with standardising the process around 105 CE, though archaeological finds show that paper-like sheets existed earlier. The recipe was unglamorous: mulberry bark, hemp waste, old rags and worn fishing nets were beaten into a pulp, spread on a screen, pressed and dried. The result was cheap, light, absorbent and easy to produce almost anywhere. Paper travelled east to Korea and Japan and westward along trade routes; according to a widely repeated account, Chinese papermakers captured after the Battle of Talas in 751 carried the craft to Samarkand. By the tenth century it had reached Baghdad, Cairo and Fez, and by the thirteenth it was being made in Fabriano, Italy, where water-powered stamping mills and animal gelatin sizing turned a coarse import into a fine European product.",
          "translation": "决定性的突破出现在中国。传统上把约公元105年标准化造纸工艺的功劳归于朝廷官员蔡伦，不过考古发现表明更早就有类纸薄片存在。配方并不光鲜：桑树皮、麻头、破布和旧渔网被捣成浆，摊在筛网上，压榨后晾干。成品廉价、轻便、吸水，几乎在任何地方都能生产。纸向东传到朝鲜和日本，也沿贸易路线向西流传；按一种被广泛引述的说法，751年怛罗斯之战后被俘的中国造纸工匠把这项手艺带到了撒马尔罕。到十世纪，纸已到达巴格达、开罗和菲斯；到十三世纪，意大利法布里亚诺也开始造纸，那里的水力捣浆机和动物明胶施胶工艺把一种粗糙的进口货变成了精细的欧洲产品。",
          "tips": [
            "长难句：By the tenth century it had reached Baghdad... and by the thirteenth it was being made in Fabriano, Italy, where water-powered stamping mills and animal gelatin sizing turned a coarse import into a fine European product. 两个 by 时间状语并用过去完成时与过去进行时表先后；where 引导非限制性定语从句，turn A into B 是“把A变成B”。",
            "结构提示：本段按“技术起源—原料与工序—传播路线—工艺升级”推进，时间与地名标记密集，是典型的说明文按时间和地点顺序展开的写法。"
          ]
        },
        {
          "text": "Cheap paper rearranged European intellectual life. Because writing material now cost a fraction of what parchment had, merchants kept ledgers, lawyers kept registers, universities multiplied manuscripts and scribes experimented with vernacular languages rather than Latin alone. When Gutenberg's movable-type press appeared in the 1450s, the two technologies reinforced each other: print created an insatiable demand for sheets, and paper made print affordable. Cheap pamphlets fuelled the Reformation; cheap journals made the scientific revolution cumulative rather than episodic, because a result printed in 1665 could still be read and challenged in 1700. Yet the system had a bottleneck. Paper was made from linen and cotton rags, and rags were a scarce agricultural by-product, so prices rose whenever the book trade expanded.",
          "translation": "廉价的纸重塑了欧洲的知识生活。由于书写材料的花费只是羊皮纸的零头，商人开始记账，律师保存登记簿，大学里手抄本数量激增，抄写员也开始尝试用方言而不仅用拉丁文写作。15世纪50年代古腾堡的活字印刷机出现后，两种技术相互强化：印刷制造了对纸张无休止的需求，而纸又让印刷变得可负担。廉价小册子推动了宗教改革；廉价期刊使科学革命成为累积的过程而非零散的插曲，因为1665年印出的结果到1700年仍可被读到、被质疑。然而这个体系有一个瓶颈。纸由亚麻和棉破布制成，而破布是稀缺的农业副产品，因此每当图书贸易扩张，纸价就上涨。",
          "tips": [
            "长难句：cheap journals made the scientific revolution cumulative rather than episodic, because a result printed in 1665 could still be read and challenged in 1700. 其中 rather than 表对比取舍；because 从句用两个具体年份把“累积”这一抽象判断落实为可验证的传播事实，是很好的例证式论证。",
            "结构提示：末句 Yet 是全文的“代价”转折点，把论述从“纸带来繁荣”转向“纸的供给瓶颈”，为第四段工业造纸的出现作铺垫，注意这一承上启下的功能。"
          ]
        },
        {
          "text": "Industrial chemistry removed that ceiling. In the 1840s a German weaver, Friedrich Gottlob Keller, and others developed methods for grinding wood into pulp, and sulphite and sulphate processes soon produced paper from trees rather than textiles. The consequences were immediate: the penny press, the dime novel, mass-circulation newspapers and cheap schoolbooks. But wood pulp carries lignin and residual acids, and paper made from it slowly yellows and crumbles. Librarians later called this decay “slow fires”; whole runs of nineteenth-century newspapers are now too brittle to be handled. Microfilming, adopted as a rescue technology in the twentieth century, preserved the text but discarded the artefact and, with it, bindings, marginalia and paper quality that historians would later want to examine.",
          "translation": "工业化学打破了这一上限。19世纪40年代，德国织工弗里德里希·戈特洛布·凯勒等人研发出把木材磨成浆的方法，随后亚硫酸盐法和硫酸盐法很快使纸不再取自纺织品而取自树木。后果立竿见影：便士报、廉价小说、大众发行报纸和廉价教科书。但木浆含有木质素和残留酸，用它制成的纸会慢慢变黄、碎裂。图书馆员后来把这种劣化称为“缓慢的火”；整批整批的十九世纪报纸如今已脆得无法翻动。二十世纪作为抢救技术被采用的缩微胶卷保存了文本，却丢弃了实物，也随之丢弃了装帧、页边批注和纸张质地——而这些正是后来的史学家想要考察的。",
          "tips": [
            "长难句：Microfilming, adopted as a rescue technology in the twentieth century, preserved the text but discarded the artefact and, with it, bindings, marginalia and paper quality that historians would later want to examine. adopted... 为过去分词插入语；with it 是方式状语；that 引导的定语从句同时修饰 bindings, marginalia and paper quality 三项并列。",
            "论证结构：本段重复全文的核心模式——先讲一项新技术的收益（廉价木浆纸带来大众阅读），再讲它的隐性代价（酸性纸自毁、缩微复制丢失实物信息），阅读时要抓住 But 之后的重心。"
          ]
        },
        {
          "text": "Digital storage appears to escape the trade-off altogether, and in one respect it does: a text can now be copied indefinitely at almost no cost and reached from anywhere. Yet abundance has introduced a subtler fragility. Files depend on hardware, software and file formats that are replaced every few years; links rot; magnetic and optical media degrade faster than good parchment; and commercial platforms can withdraw material overnight or quietly alter it. Archivists describe the risk as a “digital dark age”, and their response — migration, redundant copies, open formats, documented metadata — is expensive and constant. The lesson of five thousand years is not that one medium is best, but that every storage technology silently trades durability against accessibility, and that societies notice which trade they made only when the knowledge is already gone.",
          "translation": "数字存储看似完全摆脱了这一取舍，在某个意义上确实如此：文本如今几乎零成本地无限复制，并可从任何地方获取。然而充裕带来了更隐蔽的脆弱。文件依赖每隔几年就被更换的硬件、软件和文件格式；链接会失效；磁性与光学介质的老化速度比优质羊皮纸还快；商业平台可以一夜之间下架材料，或悄悄改动内容。档案工作者把这种风险称为“数字黑暗时代”，他们的应对之策——迁移、冗余副本、开放格式、记录元数据——昂贵且永无止境。五千年历史给我们的教训并不是某种媒介最好，而是每一种存储技术都在悄悄地用耐久性交换可获取性，而社会往往要等到知识已经消失，才意识到自己做了哪一笔交易。",
          "tips": [
            "长难句（结论句）：The lesson of five thousand years is not that one medium is best, but that every storage technology silently trades durability against accessibility, and that societies notice which trade they made only when the knowledge is already gone. 其中 not that... but that... 并列两个表语从句，第三个 that 从句与第二个并列；trade A against B 意为“以A换取B”。",
            "论证结构：本段先让步（appears to escape... and in one respect it does），再用 Yet 转折，最后以 The lesson... 收束全文，是典型的“让步—反驳—总结”三段式，主旨句落在最后一句。"
          ]
        }
      ]
    }
  },
  {
    "title": "Why Some Languages Disappear",
    "body": "Language disappearance is rarely a sudden event. A community does not wake one morning to find its speech gone; instead, fluency erodes across generations as children increasingly use a dominant language at school, in the labor market, and in mass media. Roughly 7,000 languages are spoken today, but many have small and aging speaker populations. Linguists often describe a language as endangered when it is no longer being learned by children at home, because intergenerational transmission is the most reliable mechanism of survival. Once that chain weakens, a language may persist for decades in ceremonial or archival form while ceasing to function as an everyday vernacular. The process is therefore both demographic and social: it involves numbers of speakers, but also the contexts in which a language is used and the value attached to it.\n\nEconomic and political pressures are among the most powerful drivers. States often promote a single official language to reduce administrative costs and foster national cohesion, and standardized education rewards children who master that language. Families facing unequal labor markets may reasonably conclude that transmitting a minority language imposes a burden rather than confers an advantage. This is not simple ignorance or shame; it can be a calculated response to incentives. Yet individually rational choices can produce a collective loss. Urbanization and migration further weaken local networks, because speakers disperse and marry across linguistic boundaries. In such conditions, the minority language loses domains one by one—first public administration, then schooling, then commerce—until it is confined to intimate settings where its future is precarious.\n\nColonial and postcolonial histories have intensified these pressures. In many regions, schools once punished children for speaking indigenous or regional languages, while legal systems and employers treated those languages as barriers to modernity. Such policies did not merely remove a language from public life; they also attached stigma to it and prestige to its replacement. Even after formal prohibitions disappear, the hierarchy can remain embedded in everyday expectations: parents may believe that a language associated with rural poverty cannot help their children succeed. Language shift is thus not a neutral competition between equal codes. It is shaped by power, institutional memory, and the uneven distribution of opportunities.\n\nGlobalization adds a further layer. Digital communication, entertainment, and remote work reward fluency in a few large languages, and online platforms offer limited support for smaller ones. A language may be absent from keyboards, spell-checkers, speech recognition, and search results, making it harder to use in contemporary life. This is sometimes called the digital divide in language, and it can accelerate shift among young people who spend much of their time online. The effect is not inevitable, however. When communities gain access to translation tools, digital archives, and media production, they can create new domains for their languages. Revitalization efforts—immersion schools, adult classes, broadcasting, and official recognition—can reverse decline, though success usually requires sustained resources and community control.\n\nThe disappearance of a language is more than the loss of a communication tool. Each language carries knowledge about local ecologies, medicines, histories, and social relationships, much of which is difficult to translate without remainder. When a language dies, descendants may lose access to ancestors' categories and stories, and researchers lose evidence about human cognition and cultural adaptation. Yet endangerment is not destiny. Languages can survive if families continue to use them, if institutions share power with speakers, and if broader societies treat linguistic diversity as a public good rather than a problem to be solved. The central question is not whether small languages can be modern; it is whether modern institutions will make room for them.",
    "translation": "语言消失很少是突发事件。一个社群不会某天早上醒来发现自己的语言消失了；相反，流利程度会随着世代更替而逐渐侵蚀，因为儿童在学校、劳动力市场和大众媒体中越来越多地使用主导语言。如今大约有7000种语言在使用，但许多语言的说话者群体规模小且人口老龄化。语言学家通常将一种语言描述为濒危，当它不再由儿童在家里学习时，因为代际传承是最可靠的生存机制。一旦这一链条减弱，一种语言可能以仪式或档案形式存续数十年，却不再作为日常白话发挥作用。因此，这一过程既是人口的也是社会的：它涉及说话者数量，也涉及语言使用的语境以及附加于其上的价值。\n\n经济和政治压力是最强大的驱动因素之一。国家常常推广单一官方语言，以降低行政成本并促进国家凝聚力，标准化教育则奖励掌握该语言的儿童。面对不平等劳动力市场的家庭可能会合理地断定，传承少数语言是一种负担而非优势。这并非单纯的愚昧或羞耻；它可能是对激励因素的精打细算的回应。然而，个体理性的选择可能造成集体损失。城市化和迁移进一步削弱地方网络，因为说话者分散开来，并跨越语言边界通婚。在这种条件下，少数语言会一个接一个地失去使用领域——先是公共行政，然后是学校教育，再是商业——直到它被限制在亲密场合，而其未来岌岌可危。\n\n殖民和后殖民历史加剧了这些压力。在许多地区，学校曾因儿童说土著语言或地区语言而惩罚他们，法律体系和雇主则将这些语言视为现代化的障碍。此类政策不仅把一种语言从公共生活中移除；它们还给它附加污名，并给其替代语言附加声望。即使正式禁令消失，等级结构仍可能嵌入日常期待之中：父母可能认为，一种与农村贫困联系在一起的语言无法帮助孩子成功。因此，语言转用不是平等代码之间的中性竞争。它由权力、制度记忆和机会的不平等分配所塑造。\n\n全球化增加了又一层因素。数字通信、娱乐和远程工作奖励对少数大语言的流利掌握，而在线平台对较小语言的支持有限。一种语言可能不会出现在键盘、拼写检查器、语音识别和搜索结果中，使其在当代生活中更难使用。这有时被称为语言领域的数字鸿沟，它可能加速把大量时间花在网上的年轻人的语言转用。然而，这种影响并非不可避免。当社群获得翻译工具、数字档案和媒体制作能力时，他们可以为自己的语言创造新的使用领域。复兴努力——沉浸式学校、成人课程、广播和官方认可——可以扭转衰落，但成功通常需要持续资源和社群控制。\n\n一种语言的消失不仅仅是交流工具的丧失。每种语言都承载着关于地方生态、医药、历史和社会关系的知识，其中许多内容难以毫无剩余地翻译。当一种语言消亡时，后代可能失去接触祖先范畴和故事的机会，研究者则失去关于人类认知和文化适应的证据。然而，濒危并非宿命。如果家庭继续使用这些语言，如果制度与说话者分享权力，如果更广泛的社会将语言多样性视为公共善而非需要解决的问题，语言就能存续。核心问题不是小语言能否现代；而是现代制度是否会为它们留出空间。",
    "vocab": [
      {
        "term": "erode",
        "reading": "/ɪˈroʊd/",
        "pos": "v.",
        "meaning": "逐渐侵蚀；削弱",
        "example": "Repeated exposure to majority-language media can erode everyday fluency in a minority tongue."
      },
      {
        "term": "intergenerational",
        "reading": "/ˌɪntərˌdʒenəˈreɪʃənl/",
        "pos": "adj.",
        "meaning": "代际的；世代之间的",
        "example": "Intergenerational transmission is decisive because children are the next generation of fluent speakers."
      },
      {
        "term": "cohesion",
        "reading": "/koʊˈhiːʒən/",
        "pos": "n.",
        "meaning": "凝聚力；团结",
        "example": "Governments sometimes promote a single language in the name of national cohesion."
      },
      {
        "term": "domain",
        "reading": "/dəˈmeɪn/",
        "pos": "n.",
        "meaning": "领域；使用范围",
        "example": "A language that loses the domain of schooling may soon lose the home as well."
      },
      {
        "term": "precarious",
        "reading": "/prɪˈkeriəs/",
        "pos": "adj.",
        "meaning": "不稳固的；岌岌可危的",
        "example": "Without young speakers, the language's future remains precarious."
      },
      {
        "term": "indigenous",
        "reading": "/ɪnˈdɪdʒənəs/",
        "pos": "adj.",
        "meaning": "土著的；本土的",
        "example": "Indigenous communities often hold detailed ecological knowledge encoded in their languages."
      },
      {
        "term": "stigma",
        "reading": "/ˈstɪɡmə/",
        "pos": "n.",
        "meaning": "污名；耻辱",
        "example": "The stigma attached to a regional dialect can persist long after formal bans end."
      },
      {
        "term": "prestige",
        "reading": "/preˈstiːʒ/",
        "pos": "n.",
        "meaning": "声望；威信",
        "example": "Official recognition can raise the prestige of a language in public life."
      },
      {
        "term": "vernacular",
        "reading": "/vərˈnækjələr/",
        "pos": "n.",
        "meaning": "白话；本地话；日常用语",
        "example": "The vernacular survives in casual conversation even when official documents use another language."
      },
      {
        "term": "revitalization",
        "reading": "/ˌriːˌvaɪtələˈzeɪʃən/",
        "pos": "n.",
        "meaning": "复兴；振兴",
        "example": "Revitalization depends on sustained funding, teacher training, and community leadership."
      }
    ],
    "questions": [
      {
        "prompt": "According to the passage, what is the most reliable indicator that a language is endangered?",
        "options": [
          "It has no official status in government.",
          "Children no longer learn it at home.",
          "It lacks a writing system.",
          "Its speakers move to cities."
        ],
        "answer": 1,
        "explain": "第一段明确指出，语言学家通常在儿童不再于家中学习该语言时将其视为濒危，因为代际传承是最可靠的生存机制。因此依据为 children no longer learn it at home。"
      },
      {
        "prompt": "Why does the author reject the idea that abandoning a minority language is mere ignorance?",
        "options": [
          "Because parents are always forced by law to abandon it.",
          "Because minority languages are inherently harder to learn.",
          "Because families respond to unequal economic and social incentives.",
          "Because schools no longer teach any language at all."
        ],
        "answer": 2,
        "explain": "第二段指出，面对不平等劳动力市场的家庭可能认为传承少数语言是负担而非优势，这是对激励因素的精打细算的回应，并非单纯愚昧或羞耻。依据为 families respond to unequal incentives。"
      },
      {
        "prompt": "What role does digital technology play in language shift according to the passage?",
        "options": [
          "It inevitably destroys all small languages.",
          "It only serves to archive dying languages.",
          "It can accelerate shift but also create new domains for revitalization.",
          "It has no measurable effect on language use."
        ],
        "answer": 2,
        "explain": "第四段先说明数字鸿沟可能加速年轻人的语言转用，随后用 however 转折，指出翻译工具、数字档案和媒体制作可为语言创造新领域。因此技术既可能加速转用，也可支持复兴。"
      },
      {
        "prompt": "Which statement best captures the main argument of the passage?",
        "options": [
          "Small languages disappear mainly because they are unsuitable for modern life.",
          "Language loss is a natural process that cannot be influenced by policy.",
          "The main cause of language loss is the lack of dictionaries and archives.",
          "Language loss is shaped by institutional power and unequal opportunities, and it can be resisted through community and policy action."
        ],
        "answer": 3,
        "explain": "全文从代际传承、经济政治压力、殖民历史、全球化与技术等层面说明语言消失由社会制度和权力关系塑造，并在最后两段强调濒危并非宿命，可通过家庭使用、制度分权和社群行动加以抵抗。因此选项四最全面。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "Language disappearance is rarely a sudden event. A community does not wake one morning to find its speech gone; instead, fluency erodes across generations as children increasingly use a dominant language at school, in the labor market, and in mass media. Roughly 7,000 languages are spoken today, but many have small and aging speaker populations. Linguists often describe a language as endangered when it is no longer being learned by children at home, because intergenerational transmission is the most reliable mechanism of survival. Once that chain weakens, a language may persist for decades in ceremonial or archival form while ceasing to function as an everyday vernacular. The process is therefore both demographic and social: it involves numbers of speakers, but also the contexts in which a language is used and the value attached to it.",
          "translation": "语言消失很少是突发事件。一个社群不会某天早上醒来发现自己的语言消失了；相反，流利程度会随着世代更替而逐渐侵蚀，因为儿童在学校、劳动力市场和大众媒体中越来越多地使用主导语言。如今大约有7000种语言在使用，但许多语言的说话者群体规模小且人口老龄化。语言学家通常将一种语言描述为濒危，当它不再由儿童在家里学习时，因为代际传承是最可靠的生存机制。一旦这一链条减弱，一种语言可能以仪式或档案形式存续数十年，却不再作为日常白话发挥作用。因此，这一过程既是人口的也是社会的：它涉及说话者数量，也涉及语言使用的语境以及附加于其上的价值。",
          "tips": [
            "长难句：Once that chain weakens, a language may persist for decades in ceremonial or archival form while ceasing to function as an everyday vernacular. 其中 Once 引导时间状语从句，主句谓语为 may persist，while ceasing 作伴随状语。",
            "论证结构：先否定突变式消失，提出渐进过程，再给出判定标准（代际传承），最后归纳为人口与社会双重维度。"
          ]
        },
        {
          "text": "Economic and political pressures are among the most powerful drivers. States often promote a single official language to reduce administrative costs and foster national cohesion, and standardized education rewards children who master that language. Families facing unequal labor markets may reasonably conclude that transmitting a minority language imposes a burden rather than confers an advantage. This is not simple ignorance or shame; it can be a calculated response to incentives. Yet individually rational choices can produce a collective loss. Urbanization and migration further weaken local networks, because speakers disperse and marry across linguistic boundaries. In such conditions, the minority language loses domains one by one—first public administration, then schooling, then commerce—until it is confined to intimate settings where its future is precarious.",
          "translation": "经济和政治压力是最强大的驱动因素之一。国家常常推广单一官方语言，以降低行政成本并促进国家凝聚力，标准化教育则奖励掌握该语言的儿童。面对不平等劳动力市场的家庭可能会合理地断定，传承少数语言是一种负担而非优势。这并非单纯的愚昧或羞耻；它可能是对激励因素的精打细算的回应。然而，个体理性的选择可能造成集体损失。城市化和迁移进一步削弱地方网络，因为说话者分散开来，并跨越语言边界通婚。在这种条件下，少数语言会一个接一个地失去使用领域——先是公共行政，然后是学校教育，再是商业——直到它被限制在亲密场合，而其未来岌岌可危。",
          "tips": [
            "长难句：Families facing unequal labor markets may reasonably conclude that transmitting a minority language imposes a burden rather than confers an advantage. 其中 facing 为现在分词短语作后置定语，that 引导宾语从句，rather than 连接两个动词短语。",
            "论证结构：先列经济政治压力，再区分个体理性与集体损失，最后用领域丧失说明语言转用的具体机制。"
          ]
        },
        {
          "text": "Colonial and postcolonial histories have intensified these pressures. In many regions, schools once punished children for speaking indigenous or regional languages, while legal systems and employers treated those languages as barriers to modernity. Such policies did not merely remove a language from public life; they also attached stigma to it and prestige to its replacement. Even after formal prohibitions disappear, the hierarchy can remain embedded in everyday expectations: parents may believe that a language associated with rural poverty cannot help their children succeed. Language shift is thus not a neutral competition between equal codes. It is shaped by power, institutional memory, and the uneven distribution of opportunities.",
          "translation": "殖民和后殖民历史加剧了这些压力。在许多地区，学校曾因儿童说土著语言或地区语言而惩罚他们，法律体系和雇主则将这些语言视为现代化的障碍。此类政策不仅把一种语言从公共生活中移除；它们还给它附加污名，并给其替代语言附加声望。即使正式禁令消失，等级结构仍可能嵌入日常期待之中：父母可能认为，一种与农村贫困联系在一起的语言无法帮助孩子成功。因此，语言转用不是平等代码之间的中性竞争。它由权力、制度记忆和机会的不平等分配所塑造。",
          "tips": [
            "Not merely... but also... 强调政策的两重作用；冒号后的句子解释等级结构如何在日常期待中延续。",
            "论证结构：历史制度压力→污名与声望转移→禁令解除后的延续，最后点明语言转用并非中性竞争。"
          ]
        },
        {
          "text": "Globalization adds a further layer. Digital communication, entertainment, and remote work reward fluency in a few large languages, and online platforms offer limited support for smaller ones. A language may be absent from keyboards, spell-checkers, speech recognition, and search results, making it harder to use in contemporary life. This is sometimes called the digital divide in language, and it can accelerate shift among young people who spend much of their time online. The effect is not inevitable, however. When communities gain access to translation tools, digital archives, and media production, they can create new domains for their languages. Revitalization efforts—immersion schools, adult classes, broadcasting, and official recognition—can reverse decline, though success usually requires sustained resources and community control.",
          "translation": "全球化增加了又一层因素。数字通信、娱乐和远程工作奖励对少数大语言的流利掌握，而在线平台对较小语言的支持有限。一种语言可能不会出现在键盘、拼写检查器、语音识别和搜索结果中，使其在当代生活中更难使用。这有时被称为语言领域的数字鸿沟，它可能加速把大量时间花在网上的年轻人的语言转用。然而，这种影响并非不可避免。当社群获得翻译工具、数字档案和媒体制作能力时，他们可以为自己的语言创造新的使用领域。复兴努力——沉浸式学校、成人课程、广播和官方认可——可以扭转衰落，但成功通常需要持续资源和社群控制。",
          "tips": [
            "长难句：This is sometimes called the digital divide in language, and it can accelerate shift among young people who spend much of their time online. 其中 who 引导定语从句修饰 young people。",
            "论证结构：先讲全球化与数字劣势，再用 however 转折，说明技术也可用于复兴，最后列出成功条件。"
          ]
        },
        {
          "text": "The disappearance of a language is more than the loss of a communication tool. Each language carries knowledge about local ecologies, medicines, histories, and social relationships, much of which is difficult to translate without remainder. When a language dies, descendants may lose access to ancestors' categories and stories, and researchers lose evidence about human cognition and cultural adaptation. Yet endangerment is not destiny. Languages can survive if families continue to use them, if institutions share power with speakers, and if broader societies treat linguistic diversity as a public good rather than a problem to be solved. The central question is not whether small languages can be modern; it is whether modern institutions will make room for them.",
          "translation": "一种语言的消失不仅仅是交流工具的丧失。每种语言都承载着关于地方生态、医药、历史和社会关系的知识，其中许多内容难以毫无剩余地翻译。当一种语言消亡时，后代可能失去接触祖先范畴和故事的机会，研究者则失去关于人类认知和文化适应的证据。然而，濒危并非宿命。如果家庭继续使用这些语言，如果制度与说话者分享权力，如果更广泛的社会将语言多样性视为公共善而非需要解决的问题，语言就能存续。核心问题不是小语言能否现代；而是现代制度是否会为它们留出空间。",
          "tips": [
            "长难句：When a language dies, descendants may lose access to ancestors' categories and stories, and researchers lose evidence about human cognition and cultural adaptation. 主句含两个并列谓语 may lose 和 lose；much of which 引导定语从句。",
            "论证结构：从工具损失转向知识损失，再以 Yet endangerment is not destiny 转折提出存续条件，最后用 not whether... but whether... 收束论点。"
          ]
        }
      ]
    }
  },
  {
    "title": "Microbial Life in the Human Gut",
    "body": "The human gastrointestinal tract is colonized by a dense and diverse microbial community, collectively termed the gut microbiota. Although bacteria dominate numerically, archaea, fungi, and viruses are also present. Microbial density increases from the stomach to the colon, where anaerobic conditions favor fermentative taxa. These microorganisms are not passive passengers. They help degrade dietary fibers that human enzymes cannot digest, produce short-chain fatty acids, synthesize certain vitamins, transform bile acids, and educate the immune system. In return, the host supplies nutrients and a relatively stable habitat. This reciprocal relationship has led researchers to describe the microbiota as a metabolic organ, yet its functions are distributed across hundreds of species rather than confined to a single tissue. Consequently, the composition of the community can vary widely without necessarily implying a loss of core ecological functions.\n\nAt the broad taxonomic level, adult gut communities are often dominated by Bacteroidetes and Firmicutes, but this generalization conceals substantial interindividual variation. Two healthy adults may share fewer than half of their bacterial species, and strain-level differences can be even greater. Early life, delivery mode, breastfeeding, diet, geography, medication, and repeated antibiotic exposure all shape the developing microbiota. Researchers traditionally used 16S ribosomal RNA gene sequencing to describe community composition, while shotgun metagenomics now provides information about functional genes and metabolic pathways. A key concept is functional redundancy: different species can perform similar roles, so taxonomic shifts do not automatically translate into functional harm. Conversely, a seemingly modest change in a keystone species may disrupt host-microbe signaling. For this reason, studies increasingly combine taxonomic profiles with metabolites, immune markers, and clinical outcomes.\n\nMicrobial metabolism exerts profound effects on host physiology. In the colon, bacteria ferment indigestible carbohydrates into short-chain fatty acids, especially acetate, propionate, and butyrate. Butyrate is a major energy source for colonocytes and helps maintain the intestinal barrier; it also influences regulatory T cells and inflammatory signaling. Propionate participates in hepatic gluconeogenesis and lipid metabolism, whereas acetate serves as a substrate for several host tissues. Beyond carbohydrates, gut microbes deconjugate and modify bile acids, generating secondary bile acids that act on host receptors involved in metabolism and immunity. They can also produce trimethylamine from dietary precursors, which the liver converts to trimethylamine N-oxide, a metabolite associated with cardiovascular risk. These examples illustrate that microbial products can be beneficial, neutral, or harmful depending on context, dose, and host genotype.\n\nThe microbiota is also deeply involved in immune education and host defense. Early microbial exposure helps train immune tolerance while preserving the capacity to respond to pathogens. Secretory immunoglobulin A, antimicrobial peptides, and mucus form a layered barrier that limits microbial encroachment without eliminating commensals. Disturbances in this relationship, often described as dysbiosis, have been associated with inflammatory bowel disease, metabolic disorders, allergies, and certain infections. However, association is not causation. The gut-brain axis further complicates interpretation: microbial metabolites, vagal signaling, and endocrine pathways can influence mood, stress responses, and behavior, but human evidence remains heterogeneous. Many claims about probiotics or microbiome-based therapies outpace the evidence. Rigorous trials must account for baseline microbiota, diet, disease status, and strain specificity before clinical recommendations can be justified.\n\nTranslating microbiome science into medicine therefore requires cautious, mechanism-oriented research. Fecal microbiota transplantation is highly effective for recurrent Clostridioides difficile infection and has become a benchmark for causal microbial therapy. Yet extending the approach to other conditions raises safety and regulatory questions. Probiotics and prebiotics show promise in selected contexts, but effects are strain- and host-dependent. Large longitudinal cohorts, multi-omics, and controlled interventions are needed to distinguish causal pathways from incidental correlations. For individuals, dietary diversity and adequate fiber intake remain reasonable strategies supported by broader nutritional evidence. The central lesson is neither to worship nor to dismiss the gut microbiota. It is a dynamic ecosystem whose health implications depend on ecology, context, and the quality of the evidence used to interpret it.",
    "translation": "人类胃肠道定植着密集而多样的微生物群落，统称为肠道微生物群。尽管细菌在数量上占主导，古菌、真菌和病毒也存在。微生物密度从胃到结肠逐渐增加，因为结肠的厌氧条件有利于发酵型类群。这些微生物并非被动乘客。它们帮助降解人体酶无法消化的膳食纤维，产生短链脂肪酸，合成某些维生素，转化胆汁酸，并教育免疫系统。作为回报，宿主提供营养和相对稳定的栖息环境。这种互惠关系使研究者把微生物群描述为一个代谢器官，但其功能分布在数百个物种中，而非局限于某一组织。因此，群落组成可能差异很大，却不一定意味着核心生态功能的丧失。\n\n在较宽的分类水平上，成人肠道群落常以拟杆菌门和厚壁菌门为主，但这种概括掩盖了显著的个体间差异。两个健康成年人共享的细菌物种可能不到一半，而菌株层面的差异甚至更大。生命早期、分娩方式、母乳喂养、饮食、地理环境、药物以及反复使用抗生素都会塑造发育中的微生物群。研究者传统上使用16S核糖体RNA基因测序来描述群落组成，而鸟枪法宏基因组学现在可提供功能基因和代谢通路的信息。一个关键概念是功能冗余：不同物种可以执行相似角色，因此分类学变化并不自动转化为功能损害。相反，关键物种看似不大的变化也可能扰乱宿主—微生物信号传导。因此，研究越来越把分类学图谱与代谢物、免疫标志物和临床结局结合起来。\n\n微生物代谢对宿主生理产生深远影响。在结肠中，细菌将不可消化的碳水化合物发酵为短链脂肪酸，尤其是乙酸、丙酸和丁酸。丁酸是结肠细胞的主要能量来源，并有助于维持肠道屏障；它还影响调节性T细胞和炎症信号。丙酸参与肝脏糖异生和脂质代谢，而乙酸则作为多种宿主组织的底物。除碳水化合物外，肠道微生物还会解结合并修饰胆汁酸，生成次级胆汁酸，后者作用于参与代谢和免疫的宿主受体。它们还能由膳食前体产生三甲胺，肝脏将其转化为三甲胺氧化物，这是一种与心血管风险相关的代谢物。这些例子表明，微生物产物可能有益、中性或有害，取决于背景、剂量和宿主基因型。\n\n微生物群还深度参与免疫教育和宿主防御。早期微生物暴露有助于训练免疫耐受，同时保留对病原体作出反应的能力。分泌型免疫球蛋白A、抗菌肽和黏液形成分层屏障，限制微生物侵入，却不消除共生菌。这种关系的紊乱常被称为菌群失调，已被与炎症性肠病、代谢紊乱、过敏和某些感染联系起来。然而，关联并不等于因果。肠脑轴进一步使解释复杂化：微生物代谢物、迷走神经信号和内分泌通路可以影响情绪、应激反应和行为，但人类证据仍然异质。许多关于益生菌或微生物组疗法的说法超出了证据。严谨的试验必须考虑基线微生物群、饮食、疾病状态和菌株特异性，才能证明临床建议合理。\n\n因此，把微生物组科学转化为医学需要谨慎的、以机制为导向的研究。粪菌移植对复发性艰难梭菌感染高度有效，已成为因果性微生物治疗的基准。然而，将该方法扩展到其他疾病会带来安全性和监管问题。益生菌和益生元在特定情境中显示出前景，但效果取决于菌株和宿主。需要大型纵向队列、多组学和对照干预来区分因果通路与偶然相关。对个人而言，饮食多样化和充足纤维摄入仍是更广泛营养证据支持合理策略。核心教训既不是崇拜也不是否定肠道微生物群。它是一个动态生态系统，其健康意义取决于生态、情境以及用于解释它的证据质量。",
    "vocab": [
      {
        "term": "microbiota",
        "reading": "/ˌmaɪkroʊbaɪˈoʊtə/",
        "pos": "n.",
        "meaning": "微生物群；微生物区系",
        "example": "The gut microbiota influences nutrient metabolism and immune development."
      },
      {
        "term": "commensal",
        "reading": "/kəˈmensəl/",
        "pos": "adj. / n.",
        "meaning": "共生的；共生微生物",
        "example": "Commensal bacteria can limit the growth of harmful pathogens."
      },
      {
        "term": "fermentation",
        "reading": "/ˌfɜːrmenˈteɪʃən/",
        "pos": "n.",
        "meaning": "发酵",
        "example": "Fermentation of dietary fiber produces short-chain fatty acids."
      },
      {
        "term": "short-chain fatty acid",
        "reading": "/ˌʃɔːrt tʃeɪn ˈfæti ˈæsɪd/",
        "pos": "n.",
        "meaning": "短链脂肪酸",
        "example": "Butyrate is a short-chain fatty acid that nourishes colon cells."
      },
      {
        "term": "colonocyte",
        "reading": "/ˈkoʊlənəsaɪt/",
        "pos": "n.",
        "meaning": "结肠上皮细胞",
        "example": "Colonocytes obtain much of their energy from butyrate."
      },
      {
        "term": "dysbiosis",
        "reading": "/ˌdɪsbaɪˈoʊsɪs/",
        "pos": "n.",
        "meaning": "菌群失调",
        "example": "Dysbiosis has been associated with inflammatory bowel disease."
      },
      {
        "term": "metagenomics",
        "reading": "/ˌmetədʒəˈnoʊmɪks/",
        "pos": "n.",
        "meaning": "宏基因组学",
        "example": "Shotgun metagenomics reveals the functional potential of gut microbes."
      },
      {
        "term": "immune tolerance",
        "reading": "/ɪˈmjuːn ˈtɑːlərəns/",
        "pos": "n.",
        "meaning": "免疫耐受",
        "example": "Early microbial exposure helps establish immune tolerance."
      },
      {
        "term": "gut-brain axis",
        "reading": "/ɡʌt breɪn ˈæksɪs/",
        "pos": "n.",
        "meaning": "肠脑轴",
        "example": "The gut-brain axis links microbial signals with neural and endocrine pathways."
      },
      {
        "term": "probiotic",
        "reading": "/ˌproʊbaɪˈɑːtɪk/",
        "pos": "n. / adj.",
        "meaning": "益生菌；益生菌的",
        "example": "The effects of a probiotic depend on the specific strain used."
      }
    ],
    "questions": [
      {
        "prompt": "Which statement best captures the main argument of the passage?",
        "options": [
          "The gut microbiota is a functionally important ecosystem whose effects must be interpreted with attention to context and evidence.",
          "Most gut bacteria are harmful and should be eliminated through antibiotics.",
          "Probiotics are proven to cure most microbiome-related diseases.",
          "Microbial composition is identical in all healthy adults."
        ],
        "answer": 0,
        "explain": "首段指出微生物群承担多种代谢和免疫功能，末段强调其健康意义取决于生态、情境和证据质量。B、C、D均与原文的“个体差异大”“证据需谨慎”相悖。"
      },
      {
        "prompt": "According to paragraph 3, why is butyrate important to the colon?",
        "options": [
          "It is converted by the liver into trimethylamine N-oxide.",
          "It prevents all bacterial species from colonizing the gut.",
          "It is a major energy source for colonocytes and supports barrier function.",
          "It is an antibiotic produced by Bacteroidetes."
        ],
        "answer": 2,
        "explain": "第三段明确说 Butyrate is a major energy source for colonocytes and helps maintain the intestinal barrier。A把三甲胺与TMAO混淆；B、D原文未提且不符合事实。"
      },
      {
        "prompt": "Why does the author caution against strong claims about the gut-brain axis?",
        "options": [
          "The vagus nerve does not connect the gut and brain.",
          "Human evidence is heterogeneous and causal pathways remain difficult to establish.",
          "Microbial metabolites cannot cross the intestinal barrier.",
          "Animal studies are never relevant to human physiology."
        ],
        "answer": 1,
        "explain": "第四段指出 microbial metabolites, vagal signaling, and endocrine pathways can influence mood... but human evidence remains heterogeneous，并强调 association is not causation。A与原文相反；C、D表述绝对化。"
      },
      {
        "prompt": "Which of the following is supported by the passage?",
        "options": [
          "All probiotics have identical effects regardless of strain or host.",
          "Taxonomic composition is a perfect predictor of microbial function.",
          "Dietary fiber has no role in gut health.",
          "Fecal microbiota transplantation is effective for recurrent C. difficile infection but needs caution when extended to other conditions."
        ],
        "answer": 3,
        "explain": "第五段说粪菌移植对复发性艰难梭菌感染高度有效，但扩展到其他疾病会带来安全性和监管问题。A与 strain- and host-dependent 矛盾；B与 functional redundancy 矛盾；C与末段纤维建议矛盾。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "The human gastrointestinal tract is colonized by a dense and diverse microbial community, collectively termed the gut microbiota. Although bacteria dominate numerically, archaea, fungi, and viruses are also present. Microbial density increases from the stomach to the colon, where anaerobic conditions favor fermentative taxa. These microorganisms are not passive passengers. They help degrade dietary fibers that human enzymes cannot digest, produce short-chain fatty acids, synthesize certain vitamins, transform bile acids, and educate the immune system. In return, the host supplies nutrients and a relatively stable habitat. This reciprocal relationship has led researchers to describe the microbiota as a metabolic organ, yet its functions are distributed across hundreds of species rather than confined to a single tissue. Consequently, the composition of the community can vary widely without necessarily implying a loss of core ecological functions.",
          "translation": "人类胃肠道定植着密集而多样的微生物群落，统称为肠道微生物群。尽管细菌在数量上占主导，古菌、真菌和病毒也存在。微生物密度从胃到结肠逐渐增加，因为结肠的厌氧条件有利于发酵型类群。这些微生物并非被动乘客。它们帮助降解人体酶无法消化的膳食纤维，产生短链脂肪酸，合成某些维生素，转化胆汁酸，并教育免疫系统。作为回报，宿主提供营养和相对稳定的栖息环境。这种互惠关系使研究者把微生物群描述为一个代谢器官，但其功能分布在数百个物种中，而非局限于某一组织。因此，群落组成可能差异很大，却不一定意味着核心生态功能的丧失。",
          "tips": [
            "长难句解析：第一句主干为 The human gastrointestinal tract is colonized by a dense and diverse microbial community，collectively termed... 为过去分词短语作后置定语，补充说明 gut microbiota。",
            "论证结构：本段先界定对象，再列举微生物对宿主的多重功能，最后以“功能分布在多个物种中”引出组成与功能不必然对应的观点。"
          ]
        },
        {
          "text": "At the broad taxonomic level, adult gut communities are often dominated by Bacteroidetes and Firmicutes, but this generalization conceals substantial interindividual variation. Two healthy adults may share fewer than half of their bacterial species, and strain-level differences can be even greater. Early life, delivery mode, breastfeeding, diet, geography, medication, and repeated antibiotic exposure all shape the developing microbiota. Researchers traditionally used 16S ribosomal RNA gene sequencing to describe community composition, while shotgun metagenomics now provides information about functional genes and metabolic pathways. A key concept is functional redundancy: different species can perform similar roles, so taxonomic shifts do not automatically translate into functional harm. Conversely, a seemingly modest change in a keystone species may disrupt host-microbe signaling. For this reason, studies increasingly combine taxonomic profiles with metabolites, immune markers, and clinical outcomes.",
          "translation": "在较宽的分类水平上，成人肠道群落常以拟杆菌门和厚壁菌门为主，但这种概括掩盖了显著的个体间差异。两个健康成年人共享的细菌物种可能不到一半，而菌株层面的差异甚至更大。生命早期、分娩方式、母乳喂养、饮食、地理环境、药物以及反复使用抗生素都会塑造发育中的微生物群。研究者传统上使用16S核糖体RNA基因测序来描述群落组成，而鸟枪法宏基因组学现在可提供功能基因和代谢通路的信息。一个关键概念是功能冗余：不同物种可以执行相似角色，因此分类学变化并不自动转化为功能损害。相反，关键物种看似不大的变化也可能扰乱宿主—微生物信号传导。因此，研究越来越把分类学图谱与代谢物、免疫标志物和临床结局结合起来。",
          "tips": [
            "长难句解析：while shotgun metagenomics now provides... 与前半句构成对比，说明传统16S测序侧重“组成”，宏基因组学侧重“功能”。",
            "论证结构：本段先承认常见分类概括，再用个体差异和研究方法说明为何不能仅凭物种组成判断健康与否。"
          ]
        },
        {
          "text": "Microbial metabolism exerts profound effects on host physiology. In the colon, bacteria ferment indigestible carbohydrates into short-chain fatty acids, especially acetate, propionate, and butyrate. Butyrate is a major energy source for colonocytes and helps maintain the intestinal barrier; it also influences regulatory T cells and inflammatory signaling. Propionate participates in hepatic gluconeogenesis and lipid metabolism, whereas acetate serves as a substrate for several host tissues. Beyond carbohydrates, gut microbes deconjugate and modify bile acids, generating secondary bile acids that act on host receptors involved in metabolism and immunity. They can also produce trimethylamine from dietary precursors, which the liver converts to trimethylamine N-oxide, a metabolite associated with cardiovascular risk. These examples illustrate that microbial products can be beneficial, neutral, or harmful depending on context, dose, and host genotype.",
          "translation": "微生物代谢对宿主生理产生深远影响。在结肠中，细菌将不可消化的碳水化合物发酵为短链脂肪酸，尤其是乙酸、丙酸和丁酸。丁酸是结肠细胞的主要能量来源，并有助于维持肠道屏障；它还影响调节性T细胞和炎症信号。丙酸参与肝脏糖异生和脂质代谢，而乙酸则作为多种宿主组织的底物。除碳水化合物外，肠道微生物还会解结合并修饰胆汁酸，生成次级胆汁酸，后者作用于参与代谢和免疫的宿主受体。它们还能由膳食前体产生三甲胺，肝脏将其转化为三甲胺氧化物，这是一种与心血管风险相关的代谢物。这些例子表明，微生物产物可能有益、中性或有害，取决于背景、剂量和宿主基因型。",
          "tips": [
            "长难句解析：which the liver converts to trimethylamine N-oxide 为非限制性定语从句，修饰 trimethylamine；a metabolite associated with... 进一步解释 TMAO。",
            "论证结构：本段以短链脂肪酸、胆汁酸和 TMAO 为例，最后归纳“微生物产物效应取决于情境”，避免简单好坏二分。"
          ]
        },
        {
          "text": "The microbiota is also deeply involved in immune education and host defense. Early microbial exposure helps train immune tolerance while preserving the capacity to respond to pathogens. Secretory immunoglobulin A, antimicrobial peptides, and mucus form a layered barrier that limits microbial encroachment without eliminating commensals. Disturbances in this relationship, often described as dysbiosis, have been associated with inflammatory bowel disease, metabolic disorders, allergies, and certain infections. However, association is not causation. The gut-brain axis further complicates interpretation: microbial metabolites, vagal signaling, and endocrine pathways can influence mood, stress responses, and behavior, but human evidence remains heterogeneous. Many claims about probiotics or microbiome-based therapies outpace the evidence. Rigorous trials must account for baseline microbiota, diet, disease status, and strain specificity before clinical recommendations can be justified.",
          "translation": "微生物群还深度参与免疫教育和宿主防御。早期微生物暴露有助于训练免疫耐受，同时保留对病原体作出反应的能力。分泌型免疫球蛋白A、抗菌肽和黏液形成分层屏障，限制微生物侵入，却不消除共生菌。这种关系的紊乱常被称为菌群失调，已被与炎症性肠病、代谢紊乱、过敏和某些感染联系起来。然而，关联并不等于因果。肠脑轴进一步使解释复杂化：微生物代谢物、迷走神经信号和内分泌通路可以影响情绪、应激反应和行为，但人类证据仍然异质。许多关于益生菌或微生物组疗法的说法超出了证据。严谨的试验必须考虑基线微生物群、饮食、疾病状态和菌株特异性，才能证明临床建议合理。",
          "tips": [
            "长难句解析：that limits microbial encroachment without eliminating commensals 为定语从句修饰 a layered barrier，其中 without eliminating 表示“在不消除……的情况下”。",
            "论证结构：本段先说明免疫教育作用，再以“association is not causation”转折，提醒读者区分相关性与因果性。"
          ]
        },
        {
          "text": "Translating microbiome science into medicine therefore requires cautious, mechanism-oriented research. Fecal microbiota transplantation is highly effective for recurrent Clostridioides difficile infection and has become a benchmark for causal microbial therapy. Yet extending the approach to other conditions raises safety and regulatory questions. Probiotics and prebiotics show promise in selected contexts, but effects are strain- and host-dependent. Large longitudinal cohorts, multi-omics, and controlled interventions are needed to distinguish causal pathways from incidental correlations. For individuals, dietary diversity and adequate fiber intake remain reasonable strategies supported by broader nutritional evidence. The central lesson is neither to worship nor to dismiss the gut microbiota. It is a dynamic ecosystem whose health implications depend on ecology, context, and the quality of the evidence used to interpret it.",
          "translation": "因此，把微生物组科学转化为医学需要谨慎的、以机制为导向的研究。粪菌移植对复发性艰难梭菌感染高度有效，已成为因果性微生物治疗的基准。然而，将该方法扩展到其他疾病会带来安全性和监管问题。益生菌和益生元在特定情境中显示出前景，但效果取决于菌株和宿主。需要大型纵向队列、多组学和对照干预来区分因果通路与偶然相关。对个人而言，饮食多样化和充足纤维摄入仍是更广泛营养证据支持合理策略。核心教训既不是崇拜也不是否定肠道微生物群。它是一个动态生态系统，其健康意义取决于生态、情境以及用于解释它的证据质量。",
          "tips": [
            "长难句解析：whose health implications depend on... 为定语从句修饰 a dynamic ecosystem，三个并列宾语 ecology, context, and the quality... 表明结论的多因素性。",
            "论证结构：本段以粪菌移植为强证据案例，再转向益生菌和个体建议，最后用“既不……也不……”收束全文，强调证据分级。"
          ]
        }
      ]
    }
  },
  {
    "title": "Remote Work and the Future of Urban Design",
    "body": "Remote work was once treated as a marginal perk, but the pandemic transformed it into a large-scale urban experiment. Employees who had long organized their lives around fixed commutes discovered that many knowledge tasks could be performed from home, at least part of the week. This shift did not merely alter individual schedules; it exposed how deeply cities had been designed around the daily migration of workers into central business districts. Office towers, lunchtime economies, transit systems, and tax bases all depended on predictable flows of commuters. As hybrid arrangements persist, planners face a difficult question: whether remote work will hollow out downtowns or encourage more distributed, resilient, and socially balanced urban forms. The answer will vary by city, but the design assumptions of the twentieth century can no longer be taken for granted.\n\nOne immediate consequence is the reassessment of office space. Many firms are reducing square footage, adopting hot-desking, and postponing expansion, while older buildings struggle to meet modern environmental and technological standards. Rather than demolishing vacant towers, cities are experimenting with adaptive reuse: converting offices into apartments, schools, studios, and community facilities. Such projects are expensive and technically complex, yet they can revitalize districts that lose daytime populations. The broader planning principle is mixed use—combining housing, employment, retail, and public services within walking distance. This idea underpins the so-called fifteen-minute city, in which residents can meet most daily needs without long journeys. If implemented carefully, mixed-use neighborhoods can reduce car dependence, support local businesses, and make urban life less vulnerable to sudden changes in work patterns.\n\nRemote work also changes the calculus of transportation. Fewer commuters during peak hours may ease congestion, but the effect is uneven: essential workers, delivery vehicles, and service traffic still rely on roads, and public transit agencies may face falling fare revenue even as they are expected to maintain service. Planners therefore need to rethink mobility not as a system for moving people to offices but as a network that supports dispersed, unpredictable journeys. Wider sidewalks, protected bike lanes, flexible curb space, and reliable bus corridors can serve multiple purposes. At the same time, investment must be guided by equity, because low-income residents are less likely to telecommute and more likely to depend on public transport. A city that responds to remote work only by catering to affluent home workers risks deepening existing inequalities.\n\nHousing and neighborhood design are equally central. Remote workers need quiet rooms, reliable internet, and comfortable alternatives to the office, such as libraries, cafés, and co-working spaces. These third places matter socially as well as economically: they allow people to encounter neighbors and maintain weak ties that formal workplaces once provided. Yet the search for larger homes and flexible space can intensify gentrification in attractive neighborhoods, pushing lower-income residents farther from jobs and services. Cities should therefore pair remote-work friendly policies with inclusionary housing, tenant protections, and investment in public spaces that remain open to everyone. The goal is not to freeze neighborhoods in place but to manage change so that the benefits of flexibility are widely shared rather than captured by a narrow group of mobile professionals.\n\nFinally, remote work challenges urban governance. If employment is distributed across many locations, cities must coordinate transportation, housing, taxation, and digital infrastructure across municipal boundaries. Data can help planners understand changing demand, but surveillance must be limited by privacy rules and public accountability. The most resilient approach is likely to be experimental: pilot projects, temporary street closures, and regular evaluation can reveal what works before costly commitments are made. Remote work will not make cities obsolete; it will test whether they can become more adaptable, equitable, and humane. The future of urban design may depend less on predicting the exact mix of home and office work than on building places that can support many ways of living and working at once.",
    "translation": "远程工作曾被视为一种边缘福利，但疫情把它变成了一场大规模的城市实验。长期以来围绕固定通勤来安排生活的员工发现，许多知识型任务至少可以在一周中的部分时间居家完成。这一转变不仅改变了个人的时间安排，还暴露出城市在设计上有多深地依赖劳动者每日向中央商务区迁移。写字楼、午间经济、交通系统和税基都依赖可预测的通勤人流。随着混合办公安排持续存在，规划者面临一个难题：远程工作究竟会掏空市中心，还是会促成更分散、更有韧性且社会更均衡的城市形态。答案会因城市而异，但20世纪的设计假设已不能再被想当然地接受。\n\n一个直接后果是对办公空间的重新评估。许多公司在缩减面积、采用共享工位并推迟扩张，而较老的建筑则难以满足现代环境和技术标准。城市没有拆除空置高楼，而是在试验适应性再利用：把办公室改造成公寓、学校、工作室和社区设施。这类项目昂贵且技术复杂，却能振兴那些失去日间人口的城区。更广泛的规划原则是混合用途——在步行距离内把住房、就业、零售和公共服务结合起来。这一理念支撑着所谓的“十五分钟城市”，居民无需长途出行即可满足大多数日常需求。如果实施得当，混合用途社区可以减少汽车依赖、支持本地商业，并使城市生活不那么容易受到工作模式突变的影响。\n\n远程工作也改变了交通方面的权衡。高峰时段通勤者减少可能缓解拥堵，但影响并不均衡：必要岗位工作者、配送车辆和服务交通仍然依赖道路，而公共交通机构即便被期望维持服务，也可能面临票款收入下降。因此，规划者需要重新思考出行，不应把它视为把人运往办公室的系统，而应视为支持分散、不可预测旅程的网络。更宽的人行道、受保护自行车道、灵活的路缘空间和可靠的公交走廊可以服务多重目的。与此同时，投资必须以公平为导向，因为低收入居民更不可能远程办公，也更可能依赖公共交通。一个只通过迎合富裕居家办公者来回应远程工作的城市，可能会加深既有不平等。\n\n住房和社区设计同样处于核心位置。远程工作者需要安静的房间、可靠的互联网，以及办公室之外的舒适替代空间，例如图书馆、咖啡馆和共享办公空间。这些“第三空间”在社会和经济上都很重要：它们让人们能够遇见邻居，并维持正式工作场所曾经提供的弱联系。然而，对更大住房和灵活空间的追求，可能加剧有吸引力社区的绅士化，把低收入居民推向离工作和服务更远的地方。因此，城市应把有利于远程工作的政策与包容性住房、租户保护和面向所有人开放的公共空间投资结合起来。目标不是把社区冻结在原地，而是管理变化，使灵活性带来的好处被广泛分享，而不是被少数流动的专业人士占有。\n\n最后，远程工作挑战城市治理。如果就业分散在多个地点，城市就必须跨市政边界协调交通、住房、税收和数字基础设施。数据可以帮助规划者理解需求变化，但监控必须受到隐私规则和公共问责的约束。最有韧性的方法很可能是实验性的：试点项目、临时封街和定期评估可以在作出昂贵承诺之前揭示哪些做法有效。远程工作不会让城市过时；它将检验城市能否变得更具适应性、更公平、更有人情味。城市设计的未来可能较少取决于预测居家办公与办公室办公的精确比例，而更多取决于建设能够同时支持多种生活和工作方式的地方。",
    "vocab": [
      {
        "term": "remote work",
        "reading": "/rɪˈmoʊt wɜːrk/",
        "pos": "noun phrase",
        "meaning": "远程工作；远程办公",
        "example": "Remote work has changed how employees use urban space."
      },
      {
        "term": "marginal",
        "reading": "/ˈmɑːrdʒɪnəl/",
        "pos": "adjective",
        "meaning": "边缘的；微小的；不重要的",
        "example": "The policy was once seen as a marginal benefit for a few employees."
      },
      {
        "term": "commute",
        "reading": "/kəˈmjuːt/",
        "pos": "noun",
        "meaning": "通勤；上下班路程",
        "example": "Long commutes were once a defining feature of metropolitan life."
      },
      {
        "term": "adaptive reuse",
        "reading": "/əˈdæptɪv riːˈjuːz/",
        "pos": "noun phrase",
        "meaning": "适应性再利用；改造再利用",
        "example": "Adaptive reuse can turn empty offices into housing."
      },
      {
        "term": "mixed use",
        "reading": "/ˌmɪkst ˈjuːs/",
        "pos": "noun phrase",
        "meaning": "混合用途；功能混合",
        "example": "Mixed use is intended to bring homes, shops, and services closer together."
      },
      {
        "term": "mobility",
        "reading": "/moʊˈbɪləti/",
        "pos": "noun",
        "meaning": "出行；流动性；移动能力",
        "example": "Planners are redesigning mobility around dispersed rather than fixed journeys."
      },
      {
        "term": "equity",
        "reading": "/ˈekwəti/",
        "pos": "noun",
        "meaning": "公平；公正",
        "example": "Transport investment should be guided by equity as well as efficiency."
      },
      {
        "term": "gentrification",
        "reading": "/ˌdʒentrɪfɪˈkeɪʃn/",
        "pos": "noun",
        "meaning": "绅士化；中产阶层化",
        "example": "Gentrification can push lower-income residents away from improving neighborhoods."
      },
      {
        "term": "surveillance",
        "reading": "/sərˈveɪləns/",
        "pos": "noun",
        "meaning": "监控；监视",
        "example": "Surveillance must be limited by privacy rules and public accountability."
      },
      {
        "term": "resilient",
        "reading": "/rɪˈzɪliənt/",
        "pos": "adjective",
        "meaning": "有韧性的；能恢复的；适应力强的",
        "example": "A resilient city can adapt when work and travel patterns change."
      }
    ],
    "questions": [
      {
        "prompt": "According to paragraph 1, what did the pandemic reveal about cities?",
        "options": [
          "Most knowledge work cannot be done remotely.",
          "Urban systems had been organized around predictable commuter flows.",
          "Downtown tax bases were independent of office employment.",
          "Remote work affected only individual schedules."
        ],
        "answer": 1,
        "explain": "第一段指出，疫情暴露了城市有多深地围绕劳动者每日进入中央商务区来设计，并列举写字楼、午间经济、交通系统和税基都依赖可预测通勤人流。因此B项有原文依据。A与“many knowledge tasks could be performed from home”相反；C与“tax bases all depended on predictable flows”相反；D忽略了“did not merely alter individual schedules”。"
      },
      {
        "prompt": "The author suggests that adaptive reuse of vacant office buildings is ______.",
        "options": [
          "inexpensive and technically simple",
          "a way to avoid demolition while revitalizing districts",
          "less effective than building new towers",
          "likely to reduce mixed-use development"
        ],
        "answer": 1,
        "explain": "第二段提到城市没有拆除空置高楼，而是试验适应性再利用，并指出这类项目虽昂贵复杂，却能振兴失去日间人口的城区。B项概括准确。A与“expensive and technically complex”相反；C未提及且与作者态度不符；D与混合用途原则相悖。"
      },
      {
        "prompt": "Why does the author argue that transportation investment must be guided by equity?",
        "options": [
          "Remote workers do not use public transit.",
          "Low-income residents are less likely to telecommute and more likely to rely on public transport.",
          "Essential workers have stopped using roads.",
          "Peak-hour congestion has disappeared."
        ],
        "answer": 1,
        "explain": "第三段明确说“investment must be guided by equity, because low-income residents are less likely to telecommute and more likely to depend on public transport”。B项直接对应原文因果。A绝对化且无依据；C与“essential workers... still rely on roads”相反；D与“may ease congestion”不符，且原文未说拥堵消失。"
      },
      {
        "prompt": "What is the main point of the final paragraph?",
        "options": [
          "Remote work will make cities obsolete.",
          "Data collection should be unlimited to improve planning.",
          "Urban governance should become experimental and coordinated across boundaries.",
          "Cities should predict exact future work patterns before acting."
        ],
        "answer": 2,
        "explain": "最后一段强调城市需跨市政边界协调交通、住房、税收和数字基础设施，并提出最有韧性的方法是实验性的试点与评估。C项概括准确。A与“will not make cities obsolete”相反；B与“surveillance must be limited by privacy rules”相反；D与“depend less on predicting the exact mix”相反。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "Remote work was once treated as a marginal perk, but the pandemic transformed it into a large-scale urban experiment. Employees who had long organized their lives around fixed commutes discovered that many knowledge tasks could be performed from home, at least part of the week. This shift did not merely alter individual schedules; it exposed how deeply cities had been designed around the daily migration of workers into central business districts. Office towers, lunchtime economies, transit systems, and tax bases all depended on predictable flows of commuters. As hybrid arrangements persist, planners face a difficult question: whether remote work will hollow out downtowns or encourage more distributed, resilient, and socially balanced urban forms. The answer will vary by city, but the design assumptions of the twentieth century can no longer be taken for granted.",
          "translation": "远程工作曾被视为一种边缘福利，但疫情把它变成了一场大规模的城市实验。长期以来围绕固定通勤来安排生活的员工发现，许多知识型任务至少可以在一周中的部分时间居家完成。这一转变不仅改变了个人的时间安排，还暴露出城市在设计上有多深地依赖劳动者每日向中央商务区迁移。写字楼、午间经济、交通系统和税基都依赖可预测的通勤人流。随着混合办公安排持续存在，规划者面临一个难题：远程工作究竟会掏空市中心，还是会促成更分散、更有韧性且社会更均衡的城市形态。答案会因城市而异，但20世纪的设计假设已不能再被想当然地接受。",
          "tips": [
            "长难句：Employees who had long organized their lives around fixed commutes discovered that... 主干为 Employees discovered that...；who 引导定语从句修饰 Employees，that 引导宾语从句。",
            "论证结构：本段先提出远程工作从边缘福利变为城市实验，再说明其暴露城市对通勤流的依赖，最后提出规划者必须重新审视旧假设。"
          ]
        },
        {
          "text": "One immediate consequence is the reassessment of office space. Many firms are reducing square footage, adopting hot-desking, and postponing expansion, while older buildings struggle to meet modern environmental and technological standards. Rather than demolishing vacant towers, cities are experimenting with adaptive reuse: converting offices into apartments, schools, studios, and community facilities. Such projects are expensive and technically complex, yet they can revitalize districts that lose daytime populations. The broader planning principle is mixed use—combining housing, employment, retail, and public services within walking distance. This idea underpins the so-called fifteen-minute city, in which residents can meet most daily needs without long journeys. If implemented carefully, mixed-use neighborhoods can reduce car dependence, support local businesses, and make urban life less vulnerable to sudden changes in work patterns.",
          "translation": "一个直接后果是对办公空间的重新评估。许多公司在缩减面积、采用共享工位并推迟扩张，而较老的建筑则难以满足现代环境和技术标准。城市没有拆除空置高楼，而是在试验适应性再利用：把办公室改造成公寓、学校、工作室和社区设施。这类项目昂贵且技术复杂，却能振兴那些失去日间人口的城区。更广泛的规划原则是混合用途——在步行距离内把住房、就业、零售和公共服务结合起来。这一理念支撑着所谓的“十五分钟城市”，居民无需长途出行即可满足大多数日常需求。如果实施得当，混合用途社区可以减少汽车依赖、支持本地商业，并使城市生活不那么容易受到工作模式突变的影响。",
          "tips": [
            "Rather than demolishing vacant towers, cities are experimenting with adaptive reuse... 句首 Rather than 表示“而不是”，其后接动名词，主句主语为 cities。",
            "论证结构：先指出办公空间需求下降，再提出“适应性再利用”的解决方案，最后上升到混合用途与十五分钟城市的规划原则。"
          ]
        },
        {
          "text": "Remote work also changes the calculus of transportation. Fewer commuters during peak hours may ease congestion, but the effect is uneven: essential workers, delivery vehicles, and service traffic still rely on roads, and public transit agencies may face falling fare revenue even as they are expected to maintain service. Planners therefore need to rethink mobility not as a system for moving people to offices but as a network that supports dispersed, unpredictable journeys. Wider sidewalks, protected bike lanes, flexible curb space, and reliable bus corridors can serve multiple purposes. At the same time, investment must be guided by equity, because low-income residents are less likely to telecommute and more likely to depend on public transport. A city that responds to remote work only by catering to affluent home workers risks deepening existing inequalities.",
          "translation": "远程工作也改变了交通方面的权衡。高峰时段通勤者减少可能缓解拥堵，但影响并不均衡：必要岗位工作者、配送车辆和服务交通仍然依赖道路，而公共交通机构即便被期望维持服务，也可能面临票款收入下降。因此，规划者需要重新思考出行，不应把它视为把人运往办公室的系统，而应视为支持分散、不可预测旅程的网络。更宽的人行道、受保护自行车道、灵活的路缘空间和可靠的公交走廊可以服务多重目的。与此同时，投资必须以公平为导向，因为低收入居民更不可能远程办公，也更可能依赖公共交通。一个只通过迎合富裕居家办公者来回应远程工作的城市，可能会加深既有不平等。",
          "tips": [
            "not as a system... but as a network... 是 not...but... 的对比结构，强调交通系统功能定位的转变。",
            "论证结构：本段先承认通勤减少可能缓解拥堵，再用 but 和 therefore 转向交通影响的不均衡与公平问题。"
          ]
        },
        {
          "text": "Housing and neighborhood design are equally central. Remote workers need quiet rooms, reliable internet, and comfortable alternatives to the office, such as libraries, cafés, and co-working spaces. These third places matter socially as well as economically: they allow people to encounter neighbors and maintain weak ties that formal workplaces once provided. Yet the search for larger homes and flexible space can intensify gentrification in attractive neighborhoods, pushing lower-income residents farther from jobs and services. Cities should therefore pair remote-work friendly policies with inclusionary housing, tenant protections, and investment in public spaces that remain open to everyone. The goal is not to freeze neighborhoods in place but to manage change so that the benefits of flexibility are widely shared rather than captured by a narrow group of mobile professionals.",
          "translation": "住房和社区设计同样处于核心位置。远程工作者需要安静的房间、可靠的互联网，以及办公室之外的舒适替代空间，例如图书馆、咖啡馆和共享办公空间。这些“第三空间”在社会和经济上都很重要：它们让人们能够遇见邻居，并维持正式工作场所曾经提供的弱联系。然而，对更大住房和灵活空间的追求，可能加剧有吸引力社区的绅士化，把低收入居民推向离工作和服务更远的地方。因此，城市应把有利于远程工作的政策与包容性住房、租户保护和面向所有人开放的公共空间投资结合起来。目标不是把社区冻结在原地，而是管理变化，使灵活性带来的好处被广泛分享，而不是被少数流动的专业人士占有。",
          "tips": [
            "These third places matter socially as well as economically 中 as well as 表示“以及、不仅……而且”，说明第三空间具有社会与经济双重意义。",
            "The goal is not to freeze... but to manage... 是 not...but... 结构，明确政策目标不是阻止变化，而是公平地管理变化。"
          ]
        },
        {
          "text": "Finally, remote work challenges urban governance. If employment is distributed across many locations, cities must coordinate transportation, housing, taxation, and digital infrastructure across municipal boundaries. Data can help planners understand changing demand, but surveillance must be limited by privacy rules and public accountability. The most resilient approach is likely to be experimental: pilot projects, temporary street closures, and regular evaluation can reveal what works before costly commitments are made. Remote work will not make cities obsolete; it will test whether they can become more adaptable, equitable, and humane. The future of urban design may depend less on predicting the exact mix of home and office work than on building places that can support many ways of living and working at once.",
          "translation": "最后，远程工作挑战城市治理。如果就业分散在多个地点，城市就必须跨市政边界协调交通、住房、税收和数字基础设施。数据可以帮助规划者理解需求变化，但监控必须受到隐私规则和公共问责的约束。最有韧性的方法很可能是实验性的：试点项目、临时封街和定期评估可以在作出昂贵承诺之前揭示哪些做法有效。远程工作不会让城市过时；它将检验城市能否变得更具适应性、更公平、更有人情味。城市设计的未来可能较少取决于预测居家办公与办公室办公的精确比例，而更多取决于建设能够同时支持多种生活和工作方式的地方。",
          "tips": [
            "If employment is distributed... cities must coordinate... 是条件句，说明就业分散化对跨区域治理提出的要求。",
            "depend less on... than on... 表示“与其说取决于……不如说取决于……”，强调建设多功能场所比精确预测更重要。"
          ]
        }
      ]
    }
  }
];

export const JA_LIBRARY_GEN: ArticlePayload[] = [
  {
    "title": "コンビニ文化と地域社会――利便性の社会的基盤を問う",
    "body": "コンビニエンスストアは、単に商品を販売する小売店ではなく、二十四時間の営業、均質なサービス、密集した店舗網によって人々の生活時間と空間を再編してきた。本稿では、こうした特徴を「コンビニ文化」と呼び、それが地域社会に対してどのような機能を果たし、同時にどのような緊張を生み出しているかを検討する。利便性の追求が公共性を補完する一方で、地域の固有性を弱める可能性もあるからだ。\n\n日本では一九七〇年代以降、コンビニは急速に店舗数を増やし、フランチャイズ方式と情報システムを組み合わせて拡大した。本部が商品開発や物流を標準化し、店舗がPOSデータを蓄積することで、消費者の需要は細かく把握される。その結果、買い物の利便性は高まったが、地域の商店街との競争や、画一的な店舗景観への懸念も生じた。コンビニは生活基盤となったからこそ、地域経済の構造を左右する存在にもなっている。また、店舗網は災害時や深夜の移動などにおける安心感を提供し、都市と地方の生活格差を緩和する面もあった。\n\n現在のコンビニは、災害時の物資供給、高齢者の見守り、行政手続き、金融サービスなど、公共的な役割も担う。特に過疎地域では、店舗が唯一の買い物先や交流の場となることがある。しかし、こうした機能への依存が強まると、採算性の低い店舗の閉鎖が地域生活の脆弱性を直接高める。便利さが社会的安全網の一部となるほど、その撤退の影響は大きくなる。見守りは、日常的な挨拶や店員との会話を通じて行われるため、制度として明示されにくい。\n\n一方で、コンビニ文化には深刻な課題もある。慢性的な人手不足により、二十四時間営業の維持は難しくなり、フランチャイズ加盟店と本部の契約をめぐる対立も表面化した。食品廃棄や過剰包装、低賃金労働への批判も強まっている。さらに、効率性を重視する経営は、地域ごとの多様なニーズを拾いにくい。成長モデルの転換が求められているのである。こうした問題は、消費者が安さと便利さを当然視する限り、店舗だけに責任を負わせることはできない。\n\n今後必要なのは、店舗数を増やす拡大戦略ではなく、地域との共生を軸にした再設計であろう。地域産品の販売、移動販売、高齢者支援、防災拠点化などを、自治体や住民と協働して進める余地は大きい。二十四時間・均質性という原則を柔軟に見直し、地域ごとの事情に合わせることも不可欠だ。コンビニ文化の成熟とは、利便性を保ちながら、地域社会の持続可能性に寄与する形を探ることにある。その意味で、コンビニは地域社会の鏡であり、私たちの生活様式を問い返す装置でもある。",
    "translation": "便利店并非单纯销售商品的零售店，它通过24小时营业、均质化服务和密集的店铺网络，重新组织了人们的生活时间与空间。本文将这些特征称为“便利店文化”，考察它对地域社会发挥何种功能，同时又产生何种紧张关系。因为对便利性的追求在补充公共性的同时，也可能削弱地域的固有性。\n\n在日本，自20世纪70年代以来，便利店迅速增加店铺数量，将特许经营方式与信息系统结合而扩张。总部将商品开发和物流标准化，店铺积累POS数据，从而细致把握消费者需求。其结果是购物便利性提高，但也产生了与地域商店街的竞争以及对划一店铺景观的担忧。正因为便利店成为生活基础，它也成了左右地域经济结构的存在。此外，店铺网络在灾害时和深夜移动等场景中提供安心感，也具有缓和城乡生活差距的一面。\n\n如今的便利店也承担灾害时物资供应、高龄者守望、行政手续、金融服务等公共性角色。尤其在人口过疏地区，店铺有时会成为唯一的购物地点或交流场所。然而，当对这些功能的依赖增强时，低收益店铺的关闭会直接提高地域生活的脆弱性。便利性越是成为社会安全网的一部分，其撤退的影响就越大。守望往往通过日常问候和与店员的交谈进行，因此很难作为制度被明确化。\n\n另一方面，便利店文化也有深刻课题。慢性人手不足使维持24小时营业变得困难，围绕特许加盟店与总部合同的矛盾也表面化。对食品废弃、过度包装、低工资劳动的批评也在增强。进一步说，重视效率的经营难以捕捉各地多样的需求。因而要求转换增长模式。只要消费者把便宜和便利视为理所当然，就不能只让店铺承担责任。\n\n今后需要的不是增加店铺的扩张战略，而是以与地域共生为轴的再设计。销售地域产品、移动售卖、高龄者支援、防灾据点化等，与自治体和居民协作推进的余地很大。灵活重新审视24小时与均质性原则，并适应各地情况也不可或缺。便利店文化的成熟，在于一边保持便利性，一边探索贡献于地域社会可持续性的形态。在这个意义上，便利店是地域社会的一面镜子，也是反观我们生活方式的装置。",
    "vocab": [
      {
        "term": "均質",
        "reading": "きんしつ",
        "pos": "名詞・形容動詞",
        "meaning": "均质、同质",
        "example": "コンビニは均質なサービスを提供することで知られている。"
      },
      {
        "term": "再編",
        "reading": "さいへん",
        "pos": "名詞・サ変動詞",
        "meaning": "重新编组、重组",
        "example": "二十四時間営業は人々の生活時間を再編してきた。"
      },
      {
        "term": "フランチャイズ",
        "reading": "フランチャイズ",
        "pos": "名詞",
        "meaning": "特许经营",
        "example": "フランチャイズ方式によって店舗網が急速に広がった。"
      },
      {
        "term": "画一",
        "reading": "かくいつ",
        "pos": "名詞・形容動詞",
        "meaning": "划一、统一化",
        "example": "画一的な店舗景観は地域の個性を弱めるおそれがある。"
      },
      {
        "term": "見守り",
        "reading": "みまもり",
        "pos": "名詞",
        "meaning": "守望、看护、关注",
        "example": "店員との会話が高齢者の見守りにつながる。"
      },
      {
        "term": "過疎",
        "reading": "かそ",
        "pos": "名詞",
        "meaning": "人口过疏",
        "example": "過疎地域では店舗の閉鎖が生活に大きな影響を与える。"
      },
      {
        "term": "脆弱",
        "reading": "ぜいじゃく",
        "pos": "形容動詞",
        "meaning": "脆弱",
        "example": "店舗への依存は地域生活の脆弱性を高めうる。"
      },
      {
        "term": "廃棄",
        "reading": "はいき",
        "pos": "名詞・サ変動詞",
        "meaning": "废弃、扔掉",
        "example": "食品廃棄を減らすための工夫が求められている。"
      },
      {
        "term": "共生",
        "reading": "きょうせい",
        "pos": "名詞・サ変動詞",
        "meaning": "共生",
        "example": "今後は地域との共生を軸にした経営が必要だ。"
      },
      {
        "term": "柔軟",
        "reading": "じゅうなん",
        "pos": "形容動詞",
        "meaning": "灵活、柔软",
        "example": "地域の事情に合わせて営業時間を柔軟に見直すべきだ。"
      }
    ],
    "questions": [
      {
        "prompt": "筆者によれば、コンビニ文化の特徴として最も適切なものはどれか。",
        "options": [
          "二十四時間営業や均質なサービス、密集した店舗網によって生活を再編してきたこと",
          "商品開発をすべて地域住民に委ねていること",
          "店舗数を減らし地域の商店街を保護してきたこと",
          "行政手続きを完全に代替する公的機関となったこと"
        ],
        "answer": 0,
        "explain": "第一段开头指出便利店通过24小时营业、均质服务和密集店铺网络重新组织生活时间与空间，故选项0正确。其他选项与原文相反或过度。依据：「二十四時間の営業、均質なサービス、密集した店舗網によって人々の生活時間と空間を再編してきた」。"
      },
      {
        "prompt": "コンビニの拡大が地域経済に与えた影響として、本文に合うものはどれか。",
        "options": [
          "地域商店街との競争はまったく生じなかった",
          "地域商店街との競争や画一的な景観への懸念が生じた",
          "POSデータの利用で需要把握は不可能になった",
          "フランチャイズ方式をやめて直営店だけになった"
        ],
        "answer": 1,
        "explain": "第二段明确说便利性提高的同时，产生了与地域商店街的竞争和对划一店铺景观的担忧。依据：「地域の商店街との競争や、画一的な店舗景観への懸念も生じた」。选项1最符合。"
      },
      {
        "prompt": "過疎地域におけるコンビニの役割について、筆者が述べていることはどれか。",
        "options": [
          "店舗は採算性が高いため閉鎖の心配はない",
          "店舗は行政手続きを一切扱わない",
          "店舗が唯一の買い物先や交流の場になることがあり、閉鎖は脆弱性を高める",
          "店舗の閉鎖は地域生活に影響しない"
        ],
        "answer": 2,
        "explain": "第三段指出过疏地区店铺有时成为唯一购物地点或交流场所，而低收益店铺关闭会直接提高地域生活脆弱性。依据：「店舗が唯一の買い物先や交流の場となることがある」「閉鎖が地域生活の脆弱性を直接高める」。选项2正确。"
      },
      {
        "prompt": "今後のコンビニに必要な方策として、筆者の主張に最も近いものはどれか。",
        "options": [
          "二十四時間・均質性を絶対原則として維持し、店舗数を増やす",
          "効率性だけを追求し、地域との協働を避ける",
          "食品廃棄や過剰包装を増やして売上を優先する",
          "地域との共生を軸に、自治体や住民と協働し、原則を柔軟に見直す"
        ],
        "answer": 3,
        "explain": "最后一段主张不是扩张战略，而是以地域共生为轴再设计，与自治体、居民协作，并灵活重审24小时与均质性原则。依据：「地域との共生を軸にした再設計」「自治体や住民と協働」「原則を柔軟に見直し」。选项3正确。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "コンビニエンスストアは、単に商品を販売する小売店ではなく、二十四時間の営業、均質なサービス、密集した店舗網によって人々の生活時間と空間を再編してきた。本稿では、こうした特徴を「コンビニ文化」と呼び、それが地域社会に対してどのような機能を果たし、同時にどのような緊張を生み出しているかを検討する。利便性の追求が公共性を補完する一方で、地域の固有性を弱める可能性もあるからだ。",
          "translation": "便利店并非单纯销售商品的零售店，它通过24小时营业、均质化服务和密集的店铺网络，重新组织了人们的生活时间与空间。本文将这些特征称为“便利店文化”，考察它对地域社会发挥何种功能，同时又产生何种紧张关系。因为对便利性的追求在补充公共性的同时，也可能削弱地域的固有性。",
          "tips": [
            "第一句为长定语结构，主干是「コンビニは…小売店ではなく…再編してきた」。注意「単に…ではなく」的对比框架。",
            "本段先提出定义，再提出双重问题意识：功能与紧张。后文围绕这两条线展开。"
          ]
        },
        {
          "text": "日本では一九七〇年代以降、コンビニは急速に店舗数を増やし、フランチャイズ方式と情報システムを組み合わせて拡大した。本部が商品開発や物流を標準化し、店舗がPOSデータを蓄積することで、消費者の需要は細かく把握される。その結果、買い物の利便性は高まったが、地域の商店街との競争や、画一的な店舗景観への懸念も生じた。コンビニは生活基盤となったからこそ、地域経済の構造を左右する存在にもなっている。また、店舗網は災害時や深夜の移動などにおける安心感を提供し、都市と地方の生活格差を緩和する面もあった。",
          "translation": "在日本，自20世纪70年代以来，便利店迅速增加店铺数量，将特许经营方式与信息系统结合而扩张。总部将商品开发和物流标准化，店铺积累POS数据，从而细致把握消费者需求。其结果是购物便利性提高，但也产生了与地域商店街的竞争以及对划一店铺景观的担忧。正因为便利店成为生活基础，它也成了左右地域经济结构的存在。此外，店铺网络在灾害时和深夜移动等场景中提供安心感，也具有缓和城乡生活差距的一面。",
          "tips": [
            "「〜することで」表示手段与结果；「その結果…が、…も生じた」形成“便利性提高—矛盾产生”的论证转折。",
            "「生活基盤となったからこそ」用「からこそ」强调因果，说明便利店影响力增大的原因。"
          ]
        },
        {
          "text": "現在のコンビニは、災害時の物資供給、高齢者の見守り、行政手続き、金融サービスなど、公共的な役割も担う。特に過疎地域では、店舗が唯一の買い物先や交流の場となることがある。しかし、こうした機能への依存が強まると、採算性の低い店舗の閉鎖が地域生活の脆弱性を直接高める。便利さが社会的安全網の一部となるほど、その撤退の影響は大きくなる。見守りは、日常的な挨拶や店員との会話を通じて行われるため、制度として明示されにくい。",
          "translation": "如今的便利店也承担灾害时物资供应、高龄者守望、行政手续、金融服务等公共性角色。尤其在人口过疏地区，店铺有时会成为唯一的购物地点或交流场所。然而，当对这些功能的依赖增强时，低收益店铺的关闭会直接提高地域生活的脆弱性。便利性越是成为社会安全网的一部分，其撤退的影响就越大。守望往往通过日常问候和与店员的交谈进行，因此很难作为制度被明确化。",
          "tips": [
            "「〜ほど…なる」表示比例递进：便利性越成为安全网，撤退影响越大。",
            "本段先列公共功能，再以「しかし」转入依赖风险，构成“功能—脆弱性”的辩证论证。"
          ]
        },
        {
          "text": "一方で、コンビニ文化には深刻な課題もある。慢性的な人手不足により、二十四時間営業の維持は難しくなり、フランチャイズ加盟店と本部の契約をめぐる対立も表面化した。食品廃棄や過剰包装、低賃金労働への批判も強まっている。さらに、効率性を重視する経営は、地域ごとの多様なニーズを拾いにくい。成長モデルの転換が求められているのである。こうした問題は、消費者が安さと便利さを当然視する限り、店舗だけに責任を負わせることはできない。",
          "translation": "另一方面，便利店文化也有深刻课题。慢性人手不足使维持24小时营业变得困难，围绕特许加盟店与总部合同的矛盾也表面化。对食品废弃、过度包装、低工资劳动的批评也在增强。进一步说，重视效率的经营难以捕捉各地多样的需求。因而要求转换增长模式。只要消费者把便宜和便利视为理所当然，就不能只让店铺承担责任。",
          "tips": [
            "「一方で」标示转折，承接上段公共功能，转入问题群。",
            "「〜をめぐる」表示围绕某事的争议；「〜限り…できない」表示条件性判断。"
          ]
        },
        {
          "text": "今後必要なのは、店舗数を増やす拡大戦略ではなく、地域との共生を軸にした再設計であろう。地域産品の販売、移動販売、高齢者支援、防災拠点化などを、自治体や住民と協働して進める余地は大きい。二十四時間・均質性という原則を柔軟に見直し、地域ごとの事情に合わせることも不可欠だ。コンビニ文化の成熟とは、利便性を保ちながら、地域社会の持続可能性に寄与する形を探ることにある。その意味で、コンビニは地域社会の鏡であり、私たちの生活様式を問い返す装置でもある。",
          "translation": "今后需要的不是增加店铺的扩张战略，而是以与地域共生为轴的再设计。销售地域产品、移动售卖、高龄者支援、防灾据点化等，与自治体和居民协作推进的余地很大。灵活重新审视24小时与均质性原则，并适应各地情况也不可或缺。便利店文化的成熟，在于一边保持便利性，一边探索贡献于地域社会可持续性的形态。在这个意义上，便利店是地域社会的一面镜子，也是反观我们生活方式的装置。",
          "tips": [
            "「必要なのは…ではなく…であろう」是主张句，明确否定扩张战略、提出共生型再设计。",
            "「〜とは…ことにある」用于定义/本质说明；结尾将便利店提升为反思生活方式的装置。"
          ]
        }
      ]
    }
  },
  {
    "title": "鉄道と通勤時間の変化",
    "body": "「通勤」は、居住地と勤務地を日常的に往復する行為を指すが、そのあり方は近代交通、とりわけ鉄道の普及によって大きく変容した。鉄道が登場する以前、多くの人々は職住接近の生活を送り、移動距離は徒歩で通える範囲に限られていた。大量輸送が可能な鉄道の出現は、都市の雇用と郊外の住宅を結びつけ、通勤という日常的な移動を社会制度として定着させたのである。さらに、時間帯ごとに輸送力を配分する運行技術の発達は、通勤を「毎日繰り返される規則的な移動」へと変えた。\n\n19世紀の欧州では、蒸気鉄道の開業に伴って郊外住宅地が形成され、都心への定時通勤が可能になった。事業者は鉄道沿線に住宅を分譲し、鉄道会社は運賃収入を得るという相互依存の関係が生まれた。このモデルは、都市の拡大と鉄道網の整備を同時に進める原動力となり、通勤時間は労働時間とは別の「移動コスト」として意識されるようになった。やがて通勤は、住宅選択や賃金水準とも結びつく社会的な要因となっていった。\n\n日本では、高度経済成長期に大都市への人口集中が進み、国鉄・私鉄による大量輸送が通勤を支えた。朝夕のラッシュ時には輸送力が需要に追いつかず、いわゆる「通勤地獄」が社会問題化した。これに対し、各社は車両の大型化や運行本数の増加、乗降の効率化を進め、定時性の高いダイヤを維持することで、長時間通勤を許容する社会基盤を築いた。定期券制度や会社による通勤手当も、こうした通勤形態を経済的に支える仕組みとして普及した。\n\n通勤時間の長さは、交通速度の向上によってどこまで短縮されたのだろうか。興味深いことに、都市交通の研究では、通勤の所要時間は時代や都市を超えておおむね一定の範囲に収まるという「通勤時間予算」仮説が知られている。移動速度が上がれば居住地はより遠方へ広がり、結果として通勤時間そのものは大幅には減らないのである。鉄道の高速化は通勤圏を拡大したが、通勤時間の短縮には直結しなかった点に注意が必要である。\n\n近年、在宅勤務の普及は通勤の意味を再考させる契機となった。通勤時間を労働時間に振り向ける動きがある一方、対面業務や社交の機会を失う懸念も指摘される。鉄道事業者は、定期券の柔軟化やオフピーク料金の導入によって需要の平準化を図り、通勤輸送から生活輸送へと需要構造を転換しようとしている。また、沿線に職場や商業施設を誘致し、通勤距離そのものを短くする都市計画も模索されている。\n\n総じて、鉄道は通勤を可能にし、その時間をめぐる社会的な慣行を形作ってきた。速度向上が通勤時間をゼロに近づけるのではなく、都市構造と住宅立地を再編する点に、鉄道の影響力は現れる。今後の課題は、通勤時間を単に短縮するだけでなく、労働・生活・地域のバランスをどのように設計するかにあるといえよう。",
    "translation": "“通勤”指日常往返居住地与工作地的行为，但其形态因近代交通、尤其是铁路的普及而大幅改变。铁路出现以前，许多人过着职住接近的生活，移动距离仅限于步行可达的范围。能够大量运输的铁路的出现，把城市就业与郊外住宅连接起来，使通勤这一日常移动作为社会制度固定下来。此外，按时段分配运输能力的运行技术的发展，使通勤变成了“每天重复的规律性移动”。\n\n19世纪的欧洲，随着蒸汽铁路开通，郊外住宅区得以形成，按时到市中心通勤成为可能。开发商沿铁路线出售住宅，铁路公司获得运费收入，由此产生了相互依存的关系。这一模式成为同时推进城市扩张与铁路网建设的动力，通勤时间开始被视为与劳动时间不同的“移动成本”。不久，通勤又与住宅选择、工资水平等联系起来，成为社会性因素。\n\n在日本，经济高速增长期人口向大城市集中，国铁和私铁的大量运输支撑了通勤。早晚高峰运输能力跟不上需求，所谓“通勤地狱”成为社会问题。对此，各公司推进车辆大型化、增加班次、提高上下车效率，并维持高准点率的运行图，从而构筑了容忍长时间通勤的社会基础。月票制度和公司发放的通勤补贴，也作为从经济上支撑这种通勤形态的机制而普及。\n\n通勤时间长度究竟因交通速度提高而缩短了多少呢？有趣的是，在城市交通研究中，有一个已知的“通勤时间预算”假说：通勤所需时间跨时代、跨城市大体保持在一定范围内。移动速度提高，居住地便向更远处扩展，结果通勤时间本身并不会大幅减少。铁路高速化扩大了通勤圈，但并未直接带来通勤时间的缩短，这一点需要注意。\n\n近年来，居家办公的普及成为重新思考通勤意义的契机。一方面有将通勤时间转用于工作的动向，另一方面也有人指出会失去面对面业务和社交机会的担忧。铁路运营商通过月票灵活化和错峰票价来谋求需求平准化，试图将需求结构从通勤运输转向生活运输。此外，也在探索在沿线吸引职场和商业设施、直接缩短通勤距离的城市规划。\n\n总体而言，铁路使通勤成为可能，并塑造了围绕通勤时间的社会惯例。铁路的影响力体现在：速度提高并非使通勤时间趋近于零，而是重新编组城市结构和住宅区位。今后的课题可以说不仅在于单纯缩短通勤时间，还在于如何设计劳动、生活与区域之间的平衡。",
    "vocab": [
      {
        "term": "通勤",
        "reading": "つうきん",
        "pos": "名詞・サ変",
        "meaning": "通勤；上下班",
        "example": "毎朝、鉄道で都心へ通勤している。"
      },
      {
        "term": "変容",
        "reading": "へんよう",
        "pos": "名詞・サ変",
        "meaning": "变貌；改变",
        "example": "鉄道の普及は都市の姿を大きく変容させた。"
      },
      {
        "term": "郊外",
        "reading": "こうがい",
        "pos": "名詞",
        "meaning": "郊外",
        "example": "郊外に住み、都心の会社へ通う人が増えた。"
      },
      {
        "term": "輸送力",
        "reading": "ゆそうりょく",
        "pos": "名詞",
        "meaning": "运输能力",
        "example": "ラッシュ時の輸送力を高めるために車両を増やした。"
      },
      {
        "term": "定時性",
        "reading": "ていじせい",
        "pos": "名詞",
        "meaning": "准点性",
        "example": "日本の鉄道は定時性が高いことで知られている。"
      },
      {
        "term": "通勤圏",
        "reading": "つうきんけん",
        "pos": "名詞",
        "meaning": "通勤圈",
        "example": "高速鉄道の開通によって通勤圏が広がった。"
      },
      {
        "term": "需要",
        "reading": "じゅよう",
        "pos": "名詞",
        "meaning": "需求",
        "example": "オフピーク料金の導入で需要を平準化する。"
      },
      {
        "term": "平準化",
        "reading": "へいじゅんか",
        "pos": "名詞・サ変",
        "meaning": "平均化；平准化",
        "example": "交通量の平準化を図る施策が進められている。"
      },
      {
        "term": "在宅勤務",
        "reading": "ざいたくきんむ",
        "pos": "名詞",
        "meaning": "居家办公",
        "example": "在宅勤務の普及で通勤回数が減った。"
      },
      {
        "term": "誘致",
        "reading": "ゆうち",
        "pos": "名詞・サ変",
        "meaning": "招引；吸引",
        "example": "沿線に企業を誘致して雇用を増やす。"
      }
    ],
    "questions": [
      {
        "prompt": "鉄道の普及が通勤にもたらした変化として、本文に合うものはどれか。",
        "options": [
          "職住接近の生活を拡大し、徒歩通勤を一般化させた。",
          "都市の雇用と郊外の住宅を結び、通勤を社会制度として定着させた。",
          "通勤時間を完全に短縮し、移動コストをなくした。",
          "鉄道会社の運賃収入を減少させ、郊外住宅地を衰退させた。"
        ],
        "answer": 1,
        "explain": "第一段「大量輸送が可能な鉄道の出現は、都市の雇用と郊外の住宅を結びつけ、通勤という日常的な移動を社会制度として定着させた」直接对应选项1。选项0与铁路出现前“职住接近”的情况相反；选项2“完全に短縮”过度；选项3与第二段“相互依存”相反。"
      },
      {
        "prompt": "19世紀欧州の郊外開発について、本文が述べていることとして最も適切なものはどれか。",
        "options": [
          "鉄道会社と住宅事業者が競合し、沿線開発は停滞した。",
          "定時通勤が可能になり、鉄道と住宅開発の相互依存関係が生まれた。",
          "通勤時間が労働時間に吸収され、移動コストとして意識されなくなった。",
          "蒸気鉄道は都心の雇用を郊外へ移し、職住一致を実現した。"
        ],
        "answer": 1,
        "explain": "第二段「蒸気鉄道の開業に伴って郊外住宅地が形成され、都心への定時通勤が可能になった」「事業者は…分譲し、鉄道会社は…得るという相互依存の関係」对应选项1。选项0“競合・停滞”、选项2“意識されなくなった”、选项3“職住一致”均与原文不符。"
      },
      {
        "prompt": "「通勤時間予算」仮説の説明として正しいものはどれか。",
        "options": [
          "交通速度が上がるほど通勤時間は必ず短くなる。",
          "通勤時間は時代や都市を超えておおむね一定の範囲に収まる。",
          "通勤時間は住宅価格と無関係に決まる。",
          "鉄道の高速化は通勤圏を縮小させる。"
        ],
        "answer": 1,
        "explain": "第四段「通勤の所要時間は時代や都市を超えておおむね一定の範囲に収まるという『通勤時間予算』仮説」对应选项1。选项0“必ず短くなる”与「大幅には減らない」矛盾；选项2“無関係”未述；选项3“縮小”与「通勤圏を拡大した」相反。"
      },
      {
        "prompt": "近年の在宅勤務の普及に対する鉄道事業者の対応として、本文に合うものはどれか。",
        "options": [
          "定期券を廃止し、通勤輸送への依存を強めた。",
          "需要の平準化を図り、生活輸送への転換を試みている。",
          "ラッシュ時の輸送力をさらに集中させた。",
          "沿線の住宅開発を中止し、通勤距離を長くした。"
        ],
        "answer": 1,
        "explain": "第五段「定期券の柔軟化やオフピーク料金の導入によって需要の平準化を図り、通勤輸送から生活輸送へと需要構造を転換しようとしている」对应选项1。选项0“廃止・依存強化”、选项2“集中”、选项3“中止・長距離化”均与原文相反。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "「通勤」は、居住地と勤務地を日常的に往復する行為を指すが、そのあり方は近代交通、とりわけ鉄道の普及によって大きく変容した。鉄道が登場する以前、多くの人々は職住接近の生活を送り、移動距離は徒歩で通える範囲に限られていた。大量輸送が可能な鉄道の出現は、都市の雇用と郊外の住宅を結びつけ、通勤という日常的な移動を社会制度として定着させたのである。さらに、時間帯ごとに輸送力を配分する運行技術の発達は、通勤を「毎日繰り返される規則的な移動」へと変えた。",
          "translation": "“通勤”指日常往返居住地与工作地的行为，但其形态因近代交通、尤其是铁路的普及而大幅改变。铁路出现以前，许多人过着职住接近的生活，移动距离仅限于步行可达的范围。能够大量运输的铁路的出现，把城市就业与郊外住宅连接起来，使通勤这一日常移动作为社会制度固定下来。此外，按时段分配运输能力的运行技术的发展，使通勤变成了“每天重复的规律性移动”。",
          "tips": [
            "第一句主干是「そのあり方は…変容した」；「とりわけ」为插入语，强调铁路这一因素。",
            "末句「…出現は…結びつけ、…定着させた」为并列谓语，注意「定着させた」是使役表达。"
          ]
        },
        {
          "text": "19世紀の欧州では、蒸気鉄道の開業に伴って郊外住宅地が形成され、都心への定時通勤が可能になった。事業者は鉄道沿線に住宅を分譲し、鉄道会社は運賃収入を得るという相互依存の関係が生まれた。このモデルは、都市の拡大と鉄道網の整備を同時に進める原動力となり、通勤時間は労働時間とは別の「移動コスト」として意識されるようになった。やがて通勤は、住宅選択や賃金水準とも結びつく社会的な要因となっていった。",
          "translation": "19世纪的欧洲，随着蒸汽铁路开通，郊外住宅区得以形成，按时到市中心通勤成为可能。开发商沿铁路线出售住宅，铁路公司获得运费收入，由此产生了相互依存的关系。这一模式成为同时推进城市扩张与铁路网建设的动力，通勤时间开始被视为与劳动时间不同的“移动成本”。不久，通勤又与住宅选择、工资水平等联系起来，成为社会性因素。",
          "tips": [
            "「事業者は…分譲し、鉄道会社は…得るという相互依存の関係」：注意「という」前是并列内容，整体作「関係」的定语。",
            "论证结构：先述现象，再以「このモデルは…原動力となり」总结影响。"
          ]
        },
        {
          "text": "日本では、高度経済成長期に大都市への人口集中が進み、国鉄・私鉄による大量輸送が通勤を支えた。朝夕のラッシュ時には輸送力が需要に追いつかず、いわゆる「通勤地獄」が社会問題化した。これに対し、各社は車両の大型化や運行本数の増加、乗降の効率化を進め、定時性の高いダイヤを維持することで、長時間通勤を許容する社会基盤を築いた。定期券制度や会社による通勤手当も、こうした通勤形態を経済的に支える仕組みとして普及した。",
          "translation": "在日本，经济高速增长期人口向大城市集中，国铁和私铁的大量运输支撑了通勤。早晚高峰运输能力跟不上需求，所谓“通勤地狱”成为社会问题。对此，各公司推进车辆大型化、增加班次、提高上下车效率，并维持高准点率的运行图，从而构筑了容忍长时间通勤的社会基础。月票制度和公司发放的通勤补贴，也作为从经济上支撑这种通勤形态的机制而普及。",
          "tips": [
            "「これに対し…進め、…維持することで、…築いた」：方式手段「ことで」引出结果，注意多层并列。",
            "「定期券制度や…も…仕組みとして普及した」补充说明制度层面，属于并列论据。"
          ]
        },
        {
          "text": "通勤時間の長さは、交通速度の向上によってどこまで短縮されたのだろうか。興味深いことに、都市交通の研究では、通勤の所要時間は時代や都市を超えておおむね一定の範囲に収まるという「通勤時間予算」仮説が知られている。移動速度が上がれば居住地はより遠方へ広がり、結果として通勤時間そのものは大幅には減らないのである。鉄道の高速化は通勤圏を拡大したが、通勤時間の短縮には直結しなかった点に注意が必要である。",
          "translation": "通勤时间长度究竟因交通速度提高而缩短了多少呢？有趣的是，在城市交通研究中，有一个已知的“通勤时间预算”假说：通勤所需时间跨时代、跨城市大体保持在一定范围内。移动速度提高，居住地便向更远处扩展，结果通勤时间本身并不会大幅减少。铁路高速化扩大了通勤圈，但并未直接带来通勤时间的缩短，这一点需要注意。",
          "tips": [
            "首句「どこまで短縮されたのだろうか」为设问，后文用研究假说回答，形成“提问—解释”结构。",
            "「移動速度が上がれば…広がり、結果として…減らない」为条件—结果链，注意「結果として」标示结论。"
          ]
        },
        {
          "text": "近年、在宅勤務の普及は通勤の意味を再考させる契機となった。通勤時間を労働時間に振り向ける動きがある一方、対面業務や社交の機会を失う懸念も指摘される。鉄道事業者は、定期券の柔軟化やオフピーク料金の導入によって需要の平準化を図り、通勤輸送から生活輸送へと需要構造を転換しようとしている。また、沿線に職場や商業施設を誘致し、通勤距離そのものを短くする都市計画も模索されている。",
          "translation": "近年来，居家办公的普及成为重新思考通勤意义的契机。一方面有将通勤时间转用于工作的动向，另一方面也有人指出会失去面对面业务和社交机会的担忧。铁路运营商通过月票灵活化和错峰票价来谋求需求平准化，试图将需求结构从通勤运输转向生活运输。此外，也在探索在沿线吸引职场和商业设施、直接缩短通勤距离的城市规划。",
          "tips": [
            "「…動きがある一方、…懸念も指摘される」：对比结构，概括正反两方面。",
            "「定期券の柔軟化や…導入によって…図り、…転換しようとしている」：手段—目的链，注意「～ようとしている」表示正在尝试。"
          ]
        },
        {
          "text": "総じて、鉄道は通勤を可能にし、その時間をめぐる社会的な慣行を形作ってきた。速度向上が通勤時間をゼロに近づけるのではなく、都市構造と住宅立地を再編する点に、鉄道の影響力は現れる。今後の課題は、通勤時間を単に短縮するだけでなく、労働・生活・地域のバランスをどのように設計するかにあるといえよう。",
          "translation": "总体而言，铁路使通勤成为可能，并塑造了围绕通勤时间的社会惯例。铁路的影响力体现在：速度提高并非使通勤时间趋近于零，而是重新编组城市结构和住宅区位。今后的课题可以说不仅在于单纯缩短通勤时间，还在于如何设计劳动、生活与区域之间的平衡。",
          "tips": [
            "「速度向上が…のではなく、…点に、…現れる」：否定前项、肯定后项的对比句式。",
            "末句「…だけでなく、…かにある」为结论句，注意「課題は…にある」的框架。"
          ]
        }
      ]
    }
  },
  {
    "title": "花粉症と森林管理――なぜ今、森を見直すのか",
    "body": "スギ花粉症は、今や日本の国民病とも呼ばれる。環境省の調査によれば、スギ花粉症の有病率はこの10年でおよそ2倍に上昇し、国民の4割近くが何らかの花粉症に悩まされているという。くしゃみや鼻水といった症状は日常生活の質を低下させるだけでなく、労働生産性の損失という形で社会全体に波及する。この問題を「医療」や「個人の体質」の枠内で捉える限り、根本的な解決は望めない。花粉の発生源そのもの、すなわち国土の約2割を占めるスギ人工林のあり方が問われているのである。\n\n戦後の日本は、住宅建材としての木材需要の急増に応えるため、拡大造林政策を推し進めた。1960年代には、成長が早くまっすぐ伸びるスギやヒノキが、全国の山地に一斉に植えられた。当時、燃料革命によって薪炭林の需要が消え、放置された広葉樹林を転換する形で植栽が行われた地域も多い。こうした人工林は、植栽から50年余りを経た今日、伐採期を迎えている。だが、安価な外国産材との競争にさらされた国産材の価格は低迷し、適切な管理が行われないまま山に残された森林が増えてしまった。\n\nスギは樹齢とともに花粉の生産量を増す。特に30年を超えた成熟木は、若い木に比べて桁違いに多くの花粉を飛散させる。加えて、間伐が遅れた森林では樹冠が閉鎖し、日光を求めて木々が細長く徒長する。こうした森林は花粉を大量に生産するだけでなく、土砂災害への脆弱性という別の問題も抱え込む。つまり花粉症の激化は、林業の停滞と森林の質の劣化という、より広い文脈の中で理解されるべき現象なのである。\n\n対策の柱の一つは、花粉を多くつける木を減らすことである。伐採して少花粉スギの苗木に植え替える、あるいは広葉樹の混交林へと誘導する試みが各地で始まっている。しかし、伐採から再造林、そして下刈りや間伐を経て森林が機能を発揮するまでには、数十年という歳月を要する。加えて、所有面積が細分化された小規模林では、境界の確定や合意形成だけでも大きな負担となる。さらに、林業の担い手不足と採算性の悪さが、こうした取り組みの速度を著しく制限している。\n\nしたがって、森林管理だけですべてを解決しようとするのは現実的ではない。発生源対策と並行して、飛散量の予測情報の提供、飛散の多い日における外出の抑制、マスクや眼鏡による曝露の低減、そして抗アレルギー薬による症状のコントロールといった、多層的な対応が必要となる。重要なのは、それぞれの対策が効果を発揮する時間軸が異なるという点だ。薬物療法は即効性があるが対症療法にとどまり、森林の転換は根本的だが効果が現れるまでに世代を超える時間を要する。\n\n森林は、木材の供給だけでなく、水源涵養、土砂災害の防止、生物多様性の保全といった多面的機能を担っている。花粉症対策を理由に伐採を急げば、こうした機能が損なわれる恐れもある。求められているのは、花粉の削減を単独の目標として掲げるのではなく、地域の林業振興、災害対策、そして住民の健康を一体的に設計する視点である。森を管理するとは、遠い将来の受益者に配慮することにほかならない。",
    "translation": "杉树花粉症如今被称为日本的国民病。据环境省调查，杉树花粉症的患病率在过去十年间上升了约一倍，近四成国民受到某种花粉症的困扰。打喷嚏、流鼻涕等症状不仅降低日常生活的质量，还会以劳动生产力损失的形式波及整个社会。只要把这个问题局限在“医疗”或“个人体质”的框架内，就无法指望根本性的解决。真正受到追问的是花粉的发生源本身，也就是占国土约两成的杉树人工林的存在方式。\n\n战后的日本为应对住宅建材木材需求的激增，推进了扩大造林政策。20世纪60年代，生长快、树干笔直的杉树和扁柏在全国山地被成片种植。当时燃料革命使薪炭林的需求消失，不少地区是以改造被弃置的阔叶林的方式完成造林的。这些人工林在种植五十余年后的今天，正迎来采伐期。然而，国产木材在廉价进口木材的竞争下价格低迷，未得到适当管理而留在山上的森林不断增多。\n\n杉树的花粉产量随树龄增长而增加。尤其是超过三十年的成熟木，其飞散的花粉量远非幼树可比。此外，在间伐滞后的森林里，树冠闭合，树木为争夺阳光而细长徒长。这样的森林不仅生产大量花粉，还背负着易受地质灾害破坏这另一重问题。也就是说，花粉症的加剧，是应当在林业停滞与森林质量退化这一更广阔脉络中加以理解的现象。\n\n对策的支柱之一，是减少产生大量花粉的树木。采伐后改植少花粉杉苗，或诱导其转变为阔叶混交林的尝试已在各地开始。然而，从采伐到重新造林，再经过除草、间伐，直到森林发挥功能，需要数十年的岁月。加之在所有权面积被细分化的小规模林地里，仅确定边界、形成共识就是很大的负担。再者，林业人手不足与收益性差，显著限制了这些举措的速度。\n\n因此，只靠森林管理来解决一切并不现实。与发生源对策并行，还需要提供飞散量预测信息、在飞散严重的日子减少外出、通过口罩和眼镜降低暴露、以及用抗过敏药物控制症状等多层次应对。重要的是，各项对策发挥效果的时间轴各不相同。药物治疗见效快但仅止于对症疗法，而森林转换虽属根本之策，却需要跨越世代的时间才能显现效果。\n\n森林不仅供给木材，还承担着水源涵养、防止地质灾害、保全生物多样性等多重功能。若以花粉症对策为由急于采伐，这些功能也有受损之虞。所需要的，不是把减少花粉作为单一目标高高挂起，而是把地区林业振兴、灾害对策与居民健康进行一体化设计的视角。所谓管理森林，不外乎是顾及遥远未来的受益者。",
    "vocab": [
      {
        "term": "有病率",
        "reading": "ゆうびょうりつ",
        "pos": "名詞",
        "meaning": "患病率",
        "example": "スギ花粉症の有病率は10年で約2倍に上昇した。"
      },
      {
        "term": "拡大造林",
        "reading": "かくだいぞうりん",
        "pos": "名詞",
        "meaning": "扩大造林（战后日本为增产木材而大规模营造人工林的政策）",
        "example": "戦後の拡大造林によって、山地にはスギの人工林が広がった。"
      },
      {
        "term": "間伐",
        "reading": "かんばつ",
        "pos": "名詞・サ変動詞",
        "meaning": "间伐，疏伐",
        "example": "間伐が遅れると、森林の樹冠が閉鎖してしまう。"
      },
      {
        "term": "徒長",
        "reading": "とちょう",
        "pos": "名詞・サ変動詞",
        "meaning": "徒长（植物因光照不足而茎叶细长软弱地生长）",
        "example": "日光を求めて木々が細長く徒長する。"
      },
      {
        "term": "混交林",
        "reading": "こんこうりん",
        "pos": "名詞",
        "meaning": "混交林",
        "example": "スギ林を広葉樹の混交林へと誘導する試みが始まっている。"
      },
      {
        "term": "水源涵養",
        "reading": "すいげんかんよう",
        "pos": "名詞",
        "meaning": "水源涵养",
        "example": "森林には水源涵養という重要な機能がある。"
      },
      {
        "term": "曝露",
        "reading": "ばくろ",
        "pos": "名詞・サ変動詞",
        "meaning": "暴露，接触（此处指接触花粉）",
        "example": "マスクや眼鏡で花粉への曝露を減らすことができる。"
      },
      {
        "term": "対症療法",
        "reading": "たいしょうりょうほう",
        "pos": "名詞",
        "meaning": "对症疗法",
        "example": "薬物療法は即効性はあるが、対症療法にとどまる。"
      },
      {
        "term": "担い手",
        "reading": "にないて",
        "pos": "名詞",
        "meaning": "承担者，担纲者（此处指林业从业者）",
        "example": "林業の担い手不足が対策の速度を制限している。"
      },
      {
        "term": "多面的機能",
        "reading": "ためんてききのう",
        "pos": "名詞",
        "meaning": "多功能性",
        "example": "森林の多面的機能を損なわないように伐採を進める必要がある。"
      }
    ],
    "questions": [
      {
        "prompt": "筆者によれば、花粉症問題を「医療」や「個人の体質」の枠内だけで捉えることの問題点は何か。",
        "options": [
          "根本的な解決にはつながらないこと",
          "医療費が増大してしまうこと",
          "患者の自覚が不足してしまうこと",
          "森林の多面的機能が損なわれること"
        ],
        "answer": 0,
        "explain": "第一段末句「この問題を『医療』や『個人の体質』の枠内で捉える限り、根本的な解決は望めない」直接给出答案。选项2、3都是文中别处提到的内容（医疗费、多面功能），属于张冠李戴。"
      },
      {
        "prompt": "戦後の拡大造林について、本文の説明として正しいものはどれか。",
        "options": [
          "薪炭林の需要の増加に対応するために行われた",
          "放置された広葉樹林を転換する形で植栽が行われた地域も多い",
          "安価な外国産材との競争を見越して計画された",
          "当初から花粉症対策を目的として進められた"
        ],
        "answer": 1,
        "explain": "第二段「放置された広葉樹林を転換する形で植栽が行われた地域も多い」为原文依据。选项1与原文相反：燃料革命で薪炭林の需要は「消えた」。选项3的外国产材竞争是后来的结果，并非当时计划。选项4文中无据，花粉症对策是后世的课题。"
      },
      {
        "prompt": "間伐が遅れた森林について、本文が述べていることとして最も適切なものはどれか。",
        "options": [
          "花粉の生産量が若い木よりも少なくなる",
          "樹冠が閉鎖して木が徒長し、土砂災害への脆弱性も高まる",
          "下刈りのコストが下がり、管理が容易になる",
          "広葉樹との混交が自動的に進み、花粉が減る"
        ],
        "answer": 1,
        "explain": "第三段「間伐が遅れた森林では樹冠が閉鎖し、日光を求めて木々が細長く徒長する」「土砂災害への脆弱性という別の問題も抱え込む」两处合并即为答案。选项1与「花粉の生産量を増す」相反，选项3、4文中均未提及。"
      },
      {
        "prompt": "筆者の主張に最も近いものはどれか。",
        "options": [
          "伐採を急いで花粉の発生源をなくすべきだ",
          "薬物療法だけで十分であり、森林対策は不要だ",
          "時間軸の異なる複数の対策を組み合わせ、林業・防災・健康を一体的に設計すべきだ",
          "森林の管理よりも都市部の飛散対策を優先すべきだ"
        ],
        "answer": 2,
        "explain": "第五段指出「それぞれの対策が効果を発揮する時間軸が異なる」，末段提出「地域の林業振興、災害対策、そして住民の健康を一体的に設計する視点」，二者合起来即为作者主张。选项1被末段「伐採を急げば…機能が損なわれる恐れ」否定；选项2被「森林管理だけでは…現実的ではない」及「対症療法にとどまり」否定；选项4文中并未主张二者择一。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "スギ花粉症は、今や日本の国民病とも呼ばれる。環境省の調査によれば、スギ花粉症の有病率はこの10年でおよそ2倍に上昇し、国民の4割近くが何らかの花粉症に悩まされているという。くしゃみや鼻水といった症状は日常生活の質を低下させるだけでなく、労働生産性の損失という形で社会全体に波及する。この問題を「医療」や「個人の体質」の枠内で捉える限り、根本的な解決は望めない。花粉の発生源そのもの、すなわち国土の約2割を占めるスギ人工林のあり方が問われているのである。",
          "translation": "杉树花粉症如今被称为日本的国民病。据环境省调查，杉树花粉症的患病率在过去十年间上升了约一倍，近四成国民受到某种花粉症的困扰。打喷嚏、流鼻涕等症状不仅降低日常生活的质量，还会以劳动生产力损失的形式波及整个社会。只要把这个问题局限在“医疗”或“个人体质”的框架内，就无法指望根本性的解决。真正受到追问的是花粉的发生源本身，也就是占国土约两成的杉树人工林的存在方式。",
          "tips": [
            "「～だけでなく、～という形で」是典型的递进结构：先说个人层面的影响，再扩展到社会层面，为下文“不能只看医疗”做铺垫。",
            "末句「問われているのである」用被动+「のである」收束，是说明文常见的“提出论点”句式，提示本段的核心主张是森林本身的问题。"
          ]
        },
        {
          "text": "戦後の日本は、住宅建材としての木材需要の急増に応えるため、拡大造林政策を推し進めた。1960年代には、成長が早くまっすぐ伸びるスギやヒノキが、全国の山地に一斉に植えられた。当時、燃料革命によって薪炭林の需要が消え、放置された広葉樹林を転換する形で植栽が行われた地域も多い。こうした人工林は、植栽から50年余りを経た今日、伐採期を迎えている。だが、安価な外国産材との競争にさらされた国産材の価格は低迷し、適切な管理が行われないまま山に残された森林が増えてしまった。",
          "translation": "战后的日本为应对住宅建材木材需求的激增，推进了扩大造林政策。20世纪60年代，生长快、树干笔直的杉树和扁柏在全国山地被成片种植。当时燃料革命使薪炭林的需求消失，不少地区是以改造被弃置的阔叶林的方式完成造林的。这些人工林在种植五十余年后的今天，正迎来采伐期。然而，国产木材在廉价进口木材的竞争下价格低迷，未得到适当管理而留在山上的森林不断增多。",
          "tips": [
            "本段是典型的历史因果链：需求→政策→植栽→（50年后）伐采期→价格低迷→管理缺失，阅读时抓住这条时间轴即可把握全段。",
            "「～にさらされた」「～まま山に残された」两个被动/状态表达，暗示“并非林主不想管，而是被外部条件所迫”，语气上是为后文的同情性论述埋伏笔。"
          ]
        },
        {
          "text": "スギは樹齢とともに花粉の生産量を増す。特に30年を超えた成熟木は、若い木に比べて桁違いに多くの花粉を飛散させる。加えて、間伐が遅れた森林では樹冠が閉鎖し、日光を求めて木々が細長く徒長する。こうした森林は花粉を大量に生産するだけでなく、土砂災害への脆弱性という別の問題も抱え込む。つまり花粉症の激化は、林業の停滞と森林の質の劣化という、より広い文脈の中で理解されるべき現象なのである。",
          "translation": "杉树的花粉产量随树龄增长而增加。尤其是超过三十年的成熟木，其飞散的花粉量远非幼树可比。此外，在间伐滞后的森林里，树冠闭合，树木为争夺阳光而细长徒长。这样的森林不仅生产大量花粉，还背负着易受地质灾害破坏这另一重问题。也就是说，花粉症的加剧，是应当在林业停滞与森林质量退化这一更广阔脉络中加以理解的现象。",
          "tips": [
            "「～だけでなく、～も」再次出现，把“花粉多”和“易受灾”并列为同一森林状态的两个后果，是本文由“健康问题”转向“森林问题”的关键衔接。",
            "「つまり～なのである」是总结句标志：前面是并列的事实，后面才是作者要下的判断，做题时常在此处设问“笔者想说什么”。"
          ]
        },
        {
          "text": "対策の柱の一つは、花粉を多くつける木を減らすことである。伐採して少花粉スギの苗木に植え替える、あるいは広葉樹の混交林へと誘導する試みが各地で始まっている。しかし、伐採から再造林、そして下刈りや間伐を経て森林が機能を発揮するまでには、数十年という歳月を要する。加えて、所有面積が細分化された小規模林では、境界の確定や合意形成だけでも大きな負担となる。さらに、林業の担い手不足と採算性の悪さが、こうした取り組みの速度を著しく制限している。",
          "translation": "对策的支柱之一，是减少产生大量花粉的树木。采伐后改植少花粉杉苗，或诱导其转变为阔叶混交林的尝试已在各地开始。然而，从采伐到重新造林，再经过除草、间伐，直到森林发挥功能，需要数十年的岁月。加之在所有权面积被细分化的小规模林地里，仅确定边界、形成共识就是很大的负担。再者，林业人手不足与收益性差，显著限制了这些举措的速度。",
          "tips": [
            "「しかし」「加えて」「さらに」三层递进，构成“虽有方案—但耗时—且成本高—更缺人手”的让步反驳结构，是典型的“指出困难”段落。",
            "注意「～までには、～を要する」这一时间跨度表达，它是后文“时间轴不同”论述的依据，也是选择题常考细节。"
          ]
        },
        {
          "text": "したがって、森林管理だけですべてを解決しようとするのは現実的ではない。発生源対策と並行して、飛散量の予測情報の提供、飛散の多い日における外出の抑制、マスクや眼鏡による曝露の低減、そして抗アレルギー薬による症状のコントロールといった、多層的な対応が必要となる。重要なのは、それぞれの対策が効果を発揮する時間軸が異なるという点だ。薬物療法は即効性があるが対症療法にとどまり、森林の転換は根本的だが効果が現れるまでに世代を超える時間を要する。",
          "translation": "因此，只靠森林管理来解决一切并不现实。与发生源对策并行，还需要提供飞散量预测信息、在飞散严重的日子减少外出、通过口罩和眼镜降低暴露、以及用抗过敏药物控制症状等多层次应对。重要的是，各项对策发挥效果的时间轴各不相同。药物治疗见效快但仅止于对症疗法，而森林转换虽属根本之策，却需要跨越世代的时间才能显现效果。",
          "tips": [
            "「したがって」承接上段的困难，得出“不能只靠森林管理”的结论，这是全文论证的转折点。",
            "「Aは～が、Bは～」的对比句式把药物疗法与森林转换放在同一坐标上比较“速度”与“根本性”，是本文最核心的对照关系。"
          ]
        },
        {
          "text": "森林は、木材の供給だけでなく、水源涵養、土砂災害の防止、生物多様性の保全といった多面的機能を担っている。花粉症対策を理由に伐採を急げば、こうした機能が損なわれる恐れもある。求められているのは、花粉の削減を単独の目標として掲げるのではなく、地域の林業振興、災害対策、そして住民の健康を一体的に設計する視点である。森を管理するとは、遠い将来の受益者に配慮することにほかならない。",
          "translation": "森林不仅供给木材，还承担着水源涵养、防止地质灾害、保全生物多样性等多重功能。若以花粉症对策为由急于采伐，这些功能也有受损之虞。所需要的，不是把减少花粉作为单一目标高高挂起，而是把地区林业振兴、灾害对策与居民健康进行一体化设计的视角。所谓管理森林，不外乎是顾及遥远未来的受益者。",
          "tips": [
            "末段先承认森林的多面功能（让步），再提出“一体化设计”的主张，属于“让步—主张”式结论，作者立场在最后两句。",
            "「～にほかならない」是强调限定表达，意为“正是……”，常用于下定义或收束全文，往往是主旨题的答案所在。"
          ]
        }
      ]
    }
  },
  {
    "title": "和食が世界遺産になった理由",
    "body": "2013年12月、国連教育科学文化機関（ユネスコ）は「和食；日本人の伝統的な食文化」を無形文化遺産に登録した。無形文化遺産は建物や遺跡ではなく、共同体が世代を超えて受け継ぐ知識や技能、慣習を対象とする。和食が評価されたのは、単に料理がおいしいからではなく、食材の選び方、調理法、食べ方、季節や行事との結びつきが一体となった文化的な営みとして捉えられたからである。\n\n登録の理由としてユネスコは四つの特徴を挙げている。第一に、多様で新鮮な食材とその持ち味の尊重である。日本列島は南北に長く、暖流と寒流が交わる海域に囲まれ、山間部から離島まで多様な環境がある。そのため、米や野菜、魚介、海藻など、地域ごとに異なる食材が利用されてきた。また、昆布や鰹節、味噌、醤油、酢などの発酵調味料が、素材の味を引き出す技術として発達した。\n\n第二に、健康的な食生活を支える栄養バランスである。ご飯を中心に、汁物とおかずを組み合わせる「一汁三菜」は、炭水化物、たんぱく質、脂質、ビタミン、ミネラルを偏りなく摂取しやすい形として知られる。戦後、欧米型の食生活が広がるなかでも、和食は肥満や生活習慣病の予防に寄与するとして国際的に注目された。ユネスコの評価は、味覚だけでなく、公衆衛生上の利点も含んでいたのである。\n\n第三に、自然の美しさと季節感の表現である。和食では、旬の食材を選び、器や盛り付けによって季節を表す。正月の鏡餅、春の桜餅、秋の栗ご飯のように、料理はその時々の自然を映す媒体となる。食卓に季節を持ち込むことは、自然への感謝や畏敬の念を育むことにもつながる。第四に、年中行事との密接な関わりである。田植えや収穫、結婚や葬儀などの場で、地域の共同体が食べ物を分かち合い、結びつきを強めてきた。\n\nこれらの理由は相互に独立しているわけではない。旬の食材を共同体で分かち合う行事食は、栄養バランスと季節感を同時に満たす。発酵技術は保存性を高め、地域の気候に適した食文化を形づくった。つまり、和食の価値は個々の料理にあるのではなく、食材の生産から調理、共食、行事への参加までを含む循環的なシステムにある。ユネスコはこの点を「自然の尊重」と「社会的な慣習」の融合として評価したのである。\n\nただし、登録は文化を凍結させることを意味しない。和食をめぐっては、家庭での調理機会の減少、後継者不足、地域差の縮小、観光資源化による画一化といった課題が指摘されている。一方で、学校給食や地域の料理教室、海外の日本食レストランなどを通じて、和食を次世代へ継承する動きも広がる。重要なのは、登録を「ブランド化」の道具にするのではなく、日々の食卓と地域の営みを支える仕組みとして活用することであろう。",
    "translation": "2013年12月，联合国教育科学文化组织（UNESCO）将“和食；日本人的传统饮食文化”列入非物质文化遗产。非物质文化遗产并非建筑或遗迹，而是以共同体跨越世代传承的知识、技能和习俗为对象。和食受到评价，并非单纯因为料理美味，而是因为食材选择、烹饪方法、进食方式以及与季节、节庆活动的结合被视为一体化的文化实践。\n\n作为列入理由，UNESCO列举了四个特征。第一是多样而新鲜的食材以及对其原有风味的尊重。日本列岛南北狭长，被暖流与寒流交汇的海域环绕，从山地到离岛拥有多样环境。因此，大米、蔬菜、鱼贝类、海藻等各地不同的食材被加以利用。此外，昆布、鲣节、味噌、酱油、醋等发酵调味料作为引出食材味道的技术而发展起来。\n\n第二是支撑健康饮食生活的营养均衡。以米饭为中心，搭配汤菜和菜肴的“一汤三菜”，作为容易均衡摄入碳水化合物、蛋白质、脂质、维生素和矿物质的形式而广为人知。战后，在欧美式饮食生活扩大的情况下，和食仍因有助于预防肥胖和生活习惯病而受到国际关注。UNESCO的评价不仅包含味觉，也包含公共卫生上的优点。\n\n第三是自然之美与季节感的表现。在和食中，人们选择时令食材，并通过器皿和摆盘表现季节。就像正月的镜饼、春天的樱饼、秋天的栗子饭一样，料理成为映照彼时自然的媒介。把季节带入餐桌，也有助于培养对自然的感谢与敬畏之心。第四是与全年例行节庆活动的密切关联。在插秧、收获、婚礼和葬礼等场合，地域共同体分享食物，并强化彼此纽带。\n\n这些理由并非相互独立。共同体分享时令食材的节庆饮食，同时满足营养均衡与季节感。发酵技术提高了保存性，塑造了适应当地气候的饮食文化。也就是说，和食的价值不在于个别料理，而在于从食材生产到烹饪、共食、参与节庆活动在内的循环系统。UNESCO正是将这一点作为“对自然的尊重”与“社会习俗”的融合来评价的。\n\n不过，列入并不意味着使文化冻结。围绕和食，有人指出家庭烹饪机会减少、后继者不足、地域差异缩小、因观光资源化而趋于同质化等课题。另一方面，通过学校供餐、地域烹饪教室、海外日本料理店等渠道，将和食传承给下一代的动向也在扩大。重要的不是把列入当作“品牌化”的工具，而是将其作为支撑日常餐桌与地域生活的机制加以活用。",
    "vocab": [
      {
        "term": "無形文化遺産",
        "reading": "むけいぶんかいさん",
        "pos": "名詞",
        "meaning": "非物质文化遗产",
        "example": "和食は2013年にユネスコの無形文化遺産に登録された。"
      },
      {
        "term": "登録",
        "reading": "とうろく",
        "pos": "名詞・サ変動詞",
        "meaning": "登记，列入",
        "example": "ユネスコはその伝統行事を無形文化遺産に登録した。"
      },
      {
        "term": "持ち味",
        "reading": "もちあじ",
        "pos": "名詞",
        "meaning": "原有风味，特色",
        "example": "この料理は野菜の持ち味を生かしている。"
      },
      {
        "term": "発酵",
        "reading": "はっこう",
        "pos": "名詞・サ変動詞",
        "meaning": "发酵",
        "example": "味噌や醤油は発酵によって作られる調味料だ。"
      },
      {
        "term": "栄養バランス",
        "reading": "えいようバランス",
        "pos": "名詞",
        "meaning": "营养均衡",
        "example": "一汁三菜は栄養バランスに優れた食事の形とされる。"
      },
      {
        "term": "旬",
        "reading": "しゅん",
        "pos": "名詞",
        "meaning": "时令，旺季",
        "example": "旬の魚を刺身で味わうのは和食の楽しみの一つだ。"
      },
      {
        "term": "年中行事",
        "reading": "ねんじゅうぎょうじ",
        "pos": "名詞",
        "meaning": "全年例行节庆活动",
        "example": "正月や七夕などの年中行事には特別な料理が用意される。"
      },
      {
        "term": "継承",
        "reading": "けいしょう",
        "pos": "名詞・サ変動詞",
        "meaning": "继承，传承",
        "example": "地域の食文化を次世代に継承することが求められている。"
      },
      {
        "term": "多様",
        "reading": "たよう",
        "pos": "形容動詞",
        "meaning": "多样",
        "example": "日本列島は気候が異なり、多様な食材に恵まれている。"
      },
      {
        "term": "共同体",
        "reading": "きょうどうたい",
        "pos": "名詞",
        "meaning": "共同体",
        "example": "祭りでは地域の共同体が協力して食事を準備する。"
      }
    ],
    "questions": [
      {
        "prompt": "本文によれば、和食がユネスコの無形文化遺産に登録された理由として最も適切なものはどれか。",
        "options": [
          "食材の多様性や栄養バランス、季節感、年中行事との関わりが一体となった文化的営みとして評価されたから。",
          "日本料理が世界的に人気となり、レストランの数が増加したから。",
          "戦後の欧米型食生活によって、伝統的な調理法が失われたから。",
          "建物や遺跡など有形の文化財としての価値が認められたから。"
        ],
        "answer": 0,
        "explain": "第一段指出，和食并非仅因美味，而是食材选择、烹饪法、进食方式与季节、节庆结合成的文化实践受到评价；第二至四段具体列举四个特征。选项1、2、3均无原文依据，且第一段明确非物质文化遗产不是建筑或遗迹。"
      },
      {
        "prompt": "本文中の「一汁三菜」の説明として正しいものはどれか。",
        "options": [
          "ご飯に汁物と三品のおかずを組み合わせ、栄養を偏りなく摂りやすい食事の形。",
          "発酵調味料を一切使わない、素材の味だけを生かす料理法。",
          "正月や田植えなど、特定の行事のときだけ食べられる特別食。",
          "器の美しさだけを重視し、栄養バランスを犠牲にした食事。"
        ],
        "answer": 0,
        "explain": "第三段明确说“以米饭为中心，搭配汤菜和菜肴的‘一汤三菜’，作为容易均衡摄入碳水化合物、蛋白质、脂质、维生素和矿物质的形式而广为人知”。选项1与文中发酵调味料发达相矛盾；2、3分别混淆了节庆食与器皿表现。"
      },
      {
        "prompt": "本文によれば、和食と年中行事の関係について述べたものとして適切なものはどれか。",
        "options": [
          "行事の場で共同体が食べ物を分かち合い、結びつきを強めてきた。",
          "年中行事は栄養バランスを崩す原因として避けられてきた。",
          "行事食は地域差をなくすために全国で統一されている。",
          "行事食は旬の食材を無視して作られることが多い。"
        ],
        "answer": 0,
        "explain": "第四段末尾指出，在插秧、收获、婚礼和葬礼等场合，地域共同体分享食物并强化纽带。选项1与文中营养均衡的正面评价相反；2与地域差缩小的课题表述不符；3与选择时令食材的说明矛盾。"
      },
      {
        "prompt": "本文が指摘する登録後の課題として適切なものはどれか。",
        "options": [
          "家庭での調理機会の減少や観光資源化による画一化など、文化が変容する懸念。",
          "和食が海外で全く食べられなくなったこと。",
          "発酵調味料の製造が法律で禁止されたこと。",
          "ユネスコが登録を取り消す方針を示したこと。"
        ],
        "answer": 0,
        "explain": "第五段明确列举家庭烹饪机会减少、后继者不足、地域差异缩小、观光资源化导致同质化等课题。选项1、2、3均未在文中出现，属于过度推断或无中生有。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "2013年12月、国連教育科学文化機関（ユネスコ）は「和食；日本人の伝統的な食文化」を無形文化遺産に登録した。無形文化遺産は建物や遺跡ではなく、共同体が世代を超えて受け継ぐ知識や技能、慣習を対象とする。和食が評価されたのは、単に料理がおいしいからではなく、食材の選び方、調理法、食べ方、季節や行事との結びつきが一体となった文化的な営みとして捉えられたからである。",
          "translation": "2013年12月，联合国教育科学文化组织（UNESCO）将“和食；日本人的传统饮食文化”列入非物质文化遗产。非物质文化遗产并非建筑或遗迹，而是以共同体跨越世代传承的知识、技能和习俗为对象。和食受到评价，并非单纯因为料理美味，而是因为食材选择、烹饪方法、进食方式以及与季节、节庆活动的结合被视为一体化的文化实践。",
          "tips": [
            "长句「和食が評価されたのは…からである」为强调句式，主干是「評価されたのは…からだ」，可译为“和食受到评价，是因为……”。",
            "「単に…ではなく…」表示“不仅是……而是……”，注意后项才是作者强调的重点。"
          ]
        },
        {
          "text": "登録の理由としてユネスコは四つの特徴を挙げている。第一に、多様で新鮮な食材とその持ち味の尊重である。日本列島は南北に長く、暖流と寒流が交わる海域に囲まれ、山間部から離島まで多様な環境がある。そのため、米や野菜、魚介、海藻など、地域ごとに異なる食材が利用されてきた。また、昆布や鰹節、味噌、醤油、酢などの発酵調味料が、素材の味を引き出す技術として発達した。",
          "translation": "作为列入理由，UNESCO列举了四个特征。第一是多样而新鲜的食材以及对其原有风味的尊重。日本列岛南北狭长，被暖流与寒流交汇的海域环绕，从山地到离岛拥有多样环境。因此，大米、蔬菜、鱼贝类、海藻等各地不同的食材被加以利用。此外，昆布、鲣节、味噌、酱油、醋等发酵调味料作为引出食材味道的技术而发展起来。",
          "tips": [
            "「南北に長く」修饰「日本列島」，说明国土形状；「山間部から離島まで」用「から…まで」表示范围之广。",
            "本段采用“总—分”结构：先提出四个特征，再展开第一点，阅读时注意「第一に」的信号作用。"
          ]
        },
        {
          "text": "第二に、健康的な食生活を支える栄養バランスである。ご飯を中心に、汁物とおかずを組み合わせる「一汁三菜」は、炭水化物、たんぱく質、脂質、ビタミン、ミネラルを偏りなく摂取しやすい形として知られる。戦後、欧米型の食生活が広がるなかでも、和食は肥満や生活習慣病の予防に寄与するとして国際的に注目された。ユネスコの評価は、味覚だけでなく、公衆衛生上の利点も含んでいたのである。",
          "translation": "第二是支撑健康饮食生活的营养均衡。以米饭为中心，搭配汤菜和菜肴的“一汤三菜”，作为容易均衡摄入碳水化合物、蛋白质、脂质、维生素和矿物质的形式而广为人知。战后，在欧美式饮食生活扩大的情况下，和食仍因有助于预防肥胖和生活习惯病而受到国际关注。UNESCO的评价不仅包含味觉，也包含公共卫生上的优点。",
          "tips": [
            "「偏りなく摂取しやすい形として知られる」中「偏りなく」修饰「摂取」，「～しやすい」表示“容易……”。",
            "「味覚だけでなく…も含んでいた」为“不仅……也……”结构，强调评价标准的多维性。"
          ]
        },
        {
          "text": "第三に、自然の美しさと季節感の表現である。和食では、旬の食材を選び、器や盛り付けによって季節を表す。正月の鏡餅、春の桜餅、秋の栗ご飯のように、料理はその時々の自然を映す媒体となる。食卓に季節を持ち込むことは、自然への感謝や畏敬の念を育むことにもつながる。第四に、年中行事との密接な関わりである。田植えや収穫、結婚や葬儀などの場で、地域の共同体が食べ物を分かち合い、結びつきを強めてきた。",
          "translation": "第三是自然之美与季节感的表现。在和食中，人们选择时令食材，并通过器皿和摆盘表现季节。就像正月的镜饼、春天的樱饼、秋天的栗子饭一样，料理成为映照彼时自然的媒介。把季节带入餐桌，也有助于培养对自然的感谢与敬畏之心。第四是与全年例行节庆活动的密切关联。在插秧、收获、婚礼和葬礼等场合，地域共同体分享食物，并强化彼此纽带。",
          "tips": [
            "「正月の鏡餅、春の桜餅、秋の栗ご飯のように」为举例表达，说明料理如何“映照自然”。",
            "「食卓に季節を持ち込むことは…ことにもつながる」中「～ことにつながる」表示“关系到……、有助于……”。"
          ]
        },
        {
          "text": "これらの理由は相互に独立しているわけではない。旬の食材を共同体で分かち合う行事食は、栄養バランスと季節感を同時に満たす。発酵技術は保存性を高め、地域の気候に適した食文化を形づくった。つまり、和食の価値は個々の料理にあるのではなく、食材の生産から調理、共食、行事への参加までを含む循環的なシステムにある。ユネスコはこの点を「自然の尊重」と「社会的な慣習」の融合として評価したのである。",
          "translation": "这些理由并非相互独立。共同体分享时令食材的节庆饮食，同时满足营养均衡与季节感。发酵技术提高了保存性，塑造了适应当地气候的饮食文化。也就是说，和食的价值不在于个别料理，而在于从食材生产到烹饪、共食、参与节庆活动在内的循环系统。UNESCO正是将这一点作为“对自然的尊重”与“社会习俗”的融合来评价的。",
          "tips": [
            "「…にあるのではなく、…にある」是“不在于……而在于……”的对比句式，本段核心论点即在此。",
            "「生産から調理、共食、行事への参加まで」用「から…まで」概括整个循环系统，注意信息层次。"
          ]
        },
        {
          "text": "ただし、登録は文化を凍結させることを意味しない。和食をめぐっては、家庭での調理機会の減少、後継者不足、地域差の縮小、観光資源化による画一化といった課題が指摘されている。一方で、学校給食や地域の料理教室、海外の日本食レストランなどを通じて、和食を次世代へ継承する動きも広がる。重要なのは、登録を「ブランド化」の道具にするのではなく、日々の食卓と地域の営みを支える仕組みとして活用することであろう。",
          "translation": "不过，列入并不意味着使文化冻结。围绕和食，有人指出家庭烹饪机会减少、后继者不足、地域差异缩小、因观光资源化而趋于同质化等课题。另一方面，通过学校供餐、地域烹饪教室、海外日本料理店等渠道，将和食传承给下一代的动向也在扩大。重要的不是把列入当作“品牌化”的工具，而是将其作为支撑日常餐桌与地域生活的机制加以活用。",
          "tips": [
            "「登録は文化を凍結させることを意味しない」是段落主旨句，后面以“课题—对策”结构展开。",
            "「Aにするのではなく、Bとして活用する」表示取舍：不应把列入当作A，而应作为B利用。"
          ]
        }
      ]
    }
  },
  {
    "title": "少子化と地方創生――人口減少時代の地域戦略",
    "body": "日本の少子化は、単なる出生数の減少にとどまらず、人口構造と地域社会の持続可能性を根本から揺るがす問題である。合計特殊出生率は長く人口置換水準を下回り、若年層の東京圏への一極集中が地方の自然減と社会減を同時に加速させてきた。地方創生政策は、こうした人口減少を「地域の危機」として捉え、雇用・子育て・生活基盤の一体改善を通じて定住人口を確保しようとする試みである。しかし、出生率の回復と地域間格差の是正は時間軸も政策手段も異なり、両者を同一の枠組みで論じることには慎重さが求められる。\n\n少子化の背景には、雇用の不安定化や子育て費用の上昇、家庭内の性別役割分業の根強さなど、全国共通の要因がある。他方、地方では若者の就業機会が限られ、結婚・出産を希望しても実現しにくい環境が存在する。とりわけ女性の流出が続く地域では、結婚可能人口の偏りが出生数をさらに押し下げるという悪循環が生じやすい。したがって地方創生を出生率向上だけに還元するのではなく、若者が地域で安定した生活設計を描けるかという視点から再検討する必要がある。\n\n具体的な政策としては、地域産業の高付加価値化による雇用創出、保育・医療・交通などの生活サービス確保、移住・定住支援、テレワークを活用した仕事の地方移転などが挙げられる。近年は、自治体単独ではなく広域連携で行政サービスを維持する発想も重要になっている。ただし、補助金依存の企業誘致や一時的な移住促進は、支援終了後の流出を招きやすい。雇用の質と生活の見通しを伴わない人口増加策は、長期的な定住には結びつきにくい。\n\n政策評価においては、短期的な移住者数や出生数だけで成果を判断するのではなく、子育て世帯の継続的就業、生活満足度、地域への愛着、関係人口の広がりなども指標に含めるべきである。人口減少を直ちに反転させることは容易ではないが、生活の質を維持しながら緩やかな減少に適応する道も排除できない。重要なのは、地域ごとの人口動態や産業構造を踏まえ、処方箋を画一化しないことである。少子化対策と地方創生は重なる部分を持つが、それぞれの目標を明確にした上で連携させる必要がある。\n\n結局のところ、少子化と地方創生を同時に進めるには、結婚や出産を個人の選択に委ねるだけでなく、その選択を支える社会的基盤を整えることが不可欠である。地域間の競争を煽るのではなく、都市と地方が役割を分担し、人的資本への投資を継続する枠組みが求められる。人口減少を「克服すべき敵」とだけ見なすのではなく、制度と意識を更新しながら持続可能な地域社会を設計する姿勢が、これからの政策には必要である。",
    "translation": "日本的少子化不止是出生人数减少，更是从根本上动摇人口结构与地区社会可持续性的问题。总和生育率长期低于人口更替水平，年轻人口向东京圈的单极集中同时加速了地方的自然减少与社会减少。地方创生政策把这种人口减少视为“地区危机”，试图通过就业、育儿和生活基础的一体化改善来确保定居人口。然而，出生率回升与地区间差距纠正的时间轴和政策手段不同，将二者放在同一框架中讨论需要谨慎。\n\n少子化的背景包括就业不稳定、育儿费用上升、家庭内性别分工根深蒂固等全国性因素。另一方面，地方年轻人的就业机会有限，存在即使希望结婚生育也难以实现的环境。尤其是在女性持续流出的地区，容易产生可婚人口失衡进一步压低出生数的恶性循环。因此，不应把地方创生简单归结为提升出生率，而需要从年轻人能否在地区描绘稳定生活规划这一视角重新审视。\n\n具体政策可列举：通过地区产业高附加值化创造就业、确保保育医疗交通等生活服务、移居定居支援、利用远程办公把工作转移到地方等。近年来，不由单一自治体而通过广域合作维持行政服务的思路也变得重要。不过，依赖补贴的招商和临时性移居促进容易导致支援结束后人口流出。缺乏就业质量与生活预期的增加人口政策，难以带来长期定居。\n\n在政策评价中，不应仅以短期移居者数和出生数判断成果，还应把育儿家庭的持续就业、生活满意度、对地区的依恋、关系人口的扩大等纳入指标。立刻扭转人口减少并不容易，但也不能排除在维持生活质量的同时适应缓慢减少的道路。重要的是依据各地区人口动态和产业结构，不把处方统一化。少子化对策与地方创生有重叠部分，但需明确各自目标后再加以联动。\n\n归根结底，要同时推进少子化对策与地方创生，不能只把结婚生育交给个人选择，而必须整备支撑这些选择的社会基础。需要的不是煽动地区间竞争，而是城市与地方分担角色、持续投资人力资本的框架。今后的政策需要这样一种姿态：不把人口减少只视为“应克服的敌人”，而是在更新制度与意识的同时设计可持续的地区社会。",
    "vocab": [
      {
        "term": "少子化",
        "reading": "しょうしか",
        "pos": "名詞",
        "meaning": "少子化，出生率下降、儿童数量减少的现象",
        "example": "少子化が進む地域では学校の統廃合が課題となる。"
      },
      {
        "term": "地方創生",
        "reading": "ちほうそうせい",
        "pos": "名詞",
        "meaning": "地方创生，旨在振兴地方、遏制人口流失的政策理念",
        "example": "地方創生には雇用と生活基盤の一体整備が欠かせない。"
      },
      {
        "term": "合計特殊出生率",
        "reading": "ごうけいとくしゅしゅっしょうりつ",
        "pos": "名詞",
        "meaning": "总和生育率，反映一名女性一生平均生育子女数的指标",
        "example": "合計特殊出生率は長く人口置換水準を下回っている。"
      },
      {
        "term": "人口置換水準",
        "reading": "じんこうちかんすいじゅん",
        "pos": "名詞",
        "meaning": "人口更替水平，维持人口规模所需的出生率水平",
        "example": "人口を維持するには人口置換水準を上回る出生率が必要だ。"
      },
      {
        "term": "一極集中",
        "reading": "いっきょくしゅうちゅう",
        "pos": "名詞",
        "meaning": "单极集中，人口或资源过度集中于某一地区",
        "example": "東京圏への一極集中が地方の人口流出を加速させた。"
      },
      {
        "term": "自然減",
        "reading": "しぜんげん",
        "pos": "名詞",
        "meaning": "自然减少，死亡人数超过出生人数的人口减少",
        "example": "死亡数が出生数を上回る状態を自然減という。"
      },
      {
        "term": "社会減",
        "reading": "しゃかいげん",
        "pos": "名詞",
        "meaning": "社会减少，迁出人数超过迁入人数的人口减少",
        "example": "転出が転入を上回る社会減も地方の人口減少に影響する。"
      },
      {
        "term": "定住人口",
        "reading": "ていじゅうじんこう",
        "pos": "名詞",
        "meaning": "定居人口，长期居住在某地区的人口",
        "example": "定住人口を増やすには安定した雇用が不可欠である。"
      },
      {
        "term": "悪循環",
        "reading": "あくじゅんかん",
        "pos": "名詞",
        "meaning": "恶性循环，不利因素相互强化、使情况不断恶化的循环",
        "example": "若者の流出が地域経済の縮小を招く悪循環が生じている。"
      },
      {
        "term": "広域連携",
        "reading": "こういきれんけい",
        "pos": "名詞",
        "meaning": "广域合作，多个自治体跨区域协作",
        "example": "広域連携によって医療や交通サービスを維持する自治体が増えている。"
      }
    ],
    "questions": [
      {
        "prompt": "筆者によれば、出生率の回復と地域間格差の是正を同一の枠組みで論じる際に必要な姿勢はどれか。",
        "options": [
          "時間軸も政策手段も異なるため、慎重に論じる必要がある。",
          "出生率だけを見れば地域間格差は自動的に解消する。",
          "地方創生は出生数の増加だけを目的とすべきである。",
          "東京圏への集中を放置すれば自然減だけが問題になる。"
        ],
        "answer": 0,
        "explain": "第一段末尾指出「出生率の回復と地域間格差の是正は時間軸も政策手段も異なり、両者を同一の枠組みで論じることには慎重さが求められる」，因此选0。其余选项均与原文相反或原文未提。"
      },
      {
        "prompt": "地方で少子化が深刻化しやすい要因として本文が挙げているものはどれか。",
        "options": [
          "女性の流出による結婚可能人口の偏り",
          "全国一律の子育て費用の低下",
          "地方における雇用機会の過剰",
          "家庭内の性別役割分業の完全な解消"
        ],
        "answer": 0,
        "explain": "第二段明确提到「とりわけ女性の流出が続く地域では、結婚可能人口の偏りが出生数をさらに押し下げるという悪循環が生じやすい」。因此选0。1、3与原文事实相反，2原文说地方就业机会有限。"
      },
      {
        "prompt": "本文が長期的な定住に結びつきにくいと述べている政策はどれか。",
        "options": [
          "地域産業の高付加価値化による雇用創出",
          "補助金依存の企業誘致や一時的な移住促進",
          "広域連携による行政サービスの維持",
          "テレワークを活用した仕事の地方移転"
        ],
        "answer": 1,
        "explain": "第三段指出「補助金依存の企業誘致や一時的な移住促進は、支援終了後の流出を招きやすい」，并说「雇用の質と生活の見通しを伴わない人口増加策は、長期的な定住には結びつきにくい」。因此选1。0、2、3均为文中列举的重视方向。"
      },
      {
        "prompt": "政策評価について、筆者の主張に最も合うものはどれか。",
        "options": [
          "短期的な移住者数と出生数のみで成果を判断すべきだ。",
          "人口減少の反転を唯一の成功指標とすべきだ。",
          "生活満足度や関係人口なども含め、地域ごとに処方箋を変えるべきだ。",
          "全国一律の政策を徹底し、自治体間の競争を促すべきだ。"
        ],
        "answer": 2,
        "explain": "第四段主张评价应包含「生活満足度、地域への愛着、関係人口の広がりなど」并强调「地域ごとの人口動態や産業構造を踏まえ、処方箋を画一化しないこと」。因此选2。0、1把指标单一化，3与“不画一化”和“不煽动地区间竞争”相悖。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "日本の少子化は、単なる出生数の減少にとどまらず、人口構造と地域社会の持続可能性を根本から揺るがす問題である。合計特殊出生率は長く人口置換水準を下回り、若年層の東京圏への一極集中が地方の自然減と社会減を同時に加速させてきた。地方創生政策は、こうした人口減少を「地域の危機」として捉え、雇用・子育て・生活基盤の一体改善を通じて定住人口を確保しようとする試みである。しかし、出生率の回復と地域間格差の是正は時間軸も政策手段も異なり、両者を同一の枠組みで論じることには慎重さが求められる。",
          "translation": "日本的少子化不止是出生人数减少，更是从根本上动摇人口结构与地区社会可持续性的问题。总和生育率长期低于人口更替水平，年轻人口向东京圈的单极集中同时加速了地方的自然减少与社会减少。地方创生政策把这种人口减少视为“地区危机”，试图通过就业、育儿和生活基础的一体化改善来确保定居人口。然而，出生率回升与地区间差距纠正的时间轴和政策手段不同，将二者放在同一框架中讨论需要谨慎。",
          "tips": [
            "长句解析：第一句「単なる…にとどまらず、…を根本から揺るがす」是“不仅限于……而且从根本上动摇……”的递进结构。",
            "概念区分：自然减是死亡多于出生，社会减是迁出多于迁入；第二句将二者并列为地方人口减少的两个渠道。"
          ]
        },
        {
          "text": "少子化の背景には、雇用の不安定化や子育て費用の上昇、家庭内の性別役割分業の根強さなど、全国共通の要因がある。他方、地方では若者の就業機会が限られ、結婚・出産を希望しても実現しにくい環境が存在する。とりわけ女性の流出が続く地域では、結婚可能人口の偏りが出生数をさらに押し下げるという悪循環が生じやすい。したがって地方創生を出生率向上だけに還元するのではなく、若者が地域で安定した生活設計を描けるかという視点から再検討する必要がある。",
          "translation": "少子化的背景包括就业不稳定、育儿费用上升、家庭内性别分工根深蒂固等全国性因素。另一方面，地方年轻人的就业机会有限，存在即使希望结婚生育也难以实现的环境。尤其是在女性持续流出的地区，容易产生可婚人口失衡进一步压低出生数的恶性循环。因此，不应把地方创生简单归结为提升出生率，而需要从年轻人能否在地区描绘稳定生活规划这一视角重新审视。",
          "tips": [
            "论证结构：先列全国共通因素，再转向地方特有因素，最后提出政策视角的转换。",
            "长句解析：「とりわけ…では、…という悪循環が生じやすい」中「とりわけ」强调最突出的地区类型，「という」概括前文机制。"
          ]
        },
        {
          "text": "具体的な政策としては、地域産業の高付加価値化による雇用創出、保育・医療・交通などの生活サービス確保、移住・定住支援、テレワークを活用した仕事の地方移転などが挙げられる。近年は、自治体単独ではなく広域連携で行政サービスを維持する発想も重要になっている。ただし、補助金依存の企業誘致や一時的な移住促進は、支援終了後の流出を招きやすい。雇用の質と生活の見通しを伴わない人口増加策は、長期的な定住には結びつきにくい。",
          "translation": "具体政策可列举：通过地区产业高附加值化创造就业、确保保育医疗交通等生活服务、移居定居支援、利用远程办公把工作转移到地方等。近年来，不由单一自治体而通过广域合作维持行政服务的思路也变得重要。不过，依赖补贴的招商和临时性移居促进容易导致支援结束后人口流出。缺乏就业质量与生活预期的增加人口政策，难以带来长期定居。",
          "tips": [
            "列举结构：「…などが挙げられる」后接「近年は…」再以「ただし」转折，形成“政策选项—新思路—限制条件”的层次。",
            "关键词：「〜を伴わない」意为“不伴随……”，本句强调仅有数量增加而无就业和生活保障是不够的。"
          ]
        },
        {
          "text": "政策評価においては、短期的な移住者数や出生数だけで成果を判断するのではなく、子育て世帯の継続的就業、生活満足度、地域への愛着、関係人口の広がりなども指標に含めるべきである。人口減少を直ちに反転させることは容易ではないが、生活の質を維持しながら緩やかな減少に適応する道も排除できない。重要なのは、地域ごとの人口動態や産業構造を踏まえ、処方箋を画一化しないことである。少子化対策と地方創生は重なる部分を持つが、それぞれの目標を明確にした上で連携させる必要がある。",
          "translation": "在政策评价中，不应仅以短期移居者数和出生数判断成果，还应把育儿家庭的持续就业、生活满意度、对地区的依恋、关系人口的扩大等纳入指标。立刻扭转人口减少并不容易，但也不能排除在维持生活质量的同时适应缓慢减少的道路。重要的是依据各地区人口动态和产业结构，不把处方统一化。少子化对策与地方创生有重叠部分，但需明确各自目标后再加以联动。",
          "tips": [
            "句式：「…だけでなく、…も指標に含めるべきである」表示评价指标应从单一数量扩展到生活质量与关系人口。",
            "论点：最后两句区分“少子化对策”和“地方创生”的目标，又主张二者联携，体现分层论证。"
          ]
        },
        {
          "text": "結局のところ、少子化と地方創生を同時に進めるには、結婚や出産を個人の選択に委ねるだけでなく、その選択を支える社会的基盤を整えることが不可欠である。地域間の競争を煽るのではなく、都市と地方が役割を分担し、人的資本への投資を継続する枠組みが求められる。人口減少を「克服すべき敵」とだけ見なすのではなく、制度と意識を更新しながら持続可能な地域社会を設計する姿勢が、これからの政策には必要である。",
          "translation": "归根结底，要同时推进少子化对策与地方创生，不能只把结婚生育交给个人选择，而必须整备支撑这些选择的社会基础。需要的不是煽动地区间竞争，而是城市与地方分担角色、持续投资人力资本的框架。今后的政策需要这样一种姿态：不把人口减少只视为“应克服的敌人”，而是在更新制度与意识的同时设计可持续的地区社会。",
          "tips": [
            "结论结构：「結局のところ」引出总括，随后用「…だけでなく…ことが不可欠」「…のではなく…が求められる」连续提出规范主张。",
            "关键表达：「〜とだけ見なすのではなく」意为“不要只视为……”，强调政策目标不应局限于数量反轉。"
          ]
        }
      ]
    }
  },
  {
    "title": "ロボット介護の現状と課題",
    "body": "日本は世界でも類を見ない速さで高齢化が進み、介護を必要とする人の増加と介護人材の不足が同時に深刻化している。こうした中で、介護現場の負担軽減や業務効率化を目的として、介護ロボットへの期待が高まっている。介護ロボットとは、移乗や移動、排泄、見守り、コミュニケーションなどを支援する機器の総称であり、必ずしも人型である必要はない。国は介護保険制度の改定や補助金を通じて導入を後押ししてきたが、現場への普及は一部の施設にとどまり、その効果や課題についてはなお検証が必要である。\n\n介護ロボットは用途別に、移乗支援、移動支援、排泄支援、見守り・コミュニケーション、入浴支援などに分類される。移乗支援では、利用者を抱え上げる動作を機械が補助し、介護者の腰への負担を減らす。見守り分野では、ベッド下のセンサーやカメラ、AIによる行動推定を用いて、転倒や離床のリスクを早期に把握する。近年は、複数の機器をネットワークでつなぎ、介護記録や申し送りを自動化する取り組みも始まっている。ただし、現場の業務は施設ごとに異なるため、汎用的な設計だけでは十分に対応できないという指摘もある。\n\n導入の現状を見ると、介護保険制度における福祉用具貸与の対象品目に移乗支援や排泄支援の機器が加わり、自治体独自の補助事業も広がっている。大規模施設ではリフトや見守りシステムの導入が進む一方、小規模事業所では初期費用や設置スペース、操作研修の負担が障壁となっている。導入効果については、介護者の身体的負担の軽減や記録業務の短縮が報告されることが多い。しかし、利用者の状態や職員の習熟度によって効果に差があり、導入したものの活用されない「置き薬」状態も課題とされる。\n\n最大の課題は、費用対効果の可視化と評価指標の標準化である。機器の価格だけでなく、研修時間、保守管理、システム連携の費用を含めた総コストで評価する必要がある。また、介護の質を測る指標が統一されていないため、導入前後の比較が難しい。さらに、カメラやセンサーによる見守りは、プライバシー保護やデータ管理の面で慎重な設計が求められる。介護職員が機器に不信感を抱いたり、操作を負担に感じたりすれば、導入は定着しない。人を代替するのではなく、人と協働する道具として位置づけることが不可欠である。\n\n今後は、介護業務の再設計と機器導入を一体で進めることが重要である。まず現場の業務を可視化し、どの工程を機械が担い、どの部分を人が担うかを明確にする。その上で、介護記録やセンサー情報を他のシステムと連携させ、個別ケアの計画に生かす仕組みが望まれる。国や自治体には、効果検証の枠組みと研修支援を整え、小規模事業所でも導入しやすい環境を整えることが求められる。介護ロボットは万能ではないが、使い方と評価を伴って初めて現場の負担軽減に結びつくのである。",
    "translation": "日本以世界罕见的速度进入老龄化，需要护理的人增加与护理人才不足同时严重。在此背景下，以减轻护理现场负担和提高业务效率为目的，对护理机器人的期待高涨。护理机器人是支援移乘、移动、排泄、看护、交流等设备的总称，未必需要人型。国家通过护理保险制度改革和补贴推动导入，但现场普及仅限部分设施，其效果和课题仍需验证。\n\n护理机器人按用途分为移乘支援、移动支援、排泄支援、看护与交流、入浴支援等。移乘支援中，机械辅助抱起使用者的动作，减轻护理者腰部负担。看护领域利用床下传感器、摄像头和AI行为推定，尽早把握跌倒和离床风险。近年来，也开始尝试将多台设备联网，自动生成护理记录和交接信息。不过也有人指出，现场业务因设施而异，仅靠通用设计无法充分应对。\n\n从导入现状看，护理保险制度中福祉用具租赁的对象品目增加了移乘支援和排泄支援设备，地方政府独自的补贴项目也在扩大。大型设施中升降设备和看护系统的导入不断推进，而小型事务所则面临初期费用、设置空间和操作培训负担等障碍。关于导入效果，多报告护理者身体负担减轻和记录业务缩短。然而，效果因使用者状态和职员熟练度而异，导入后未被活用的“置药”状态也成为课题。\n\n最大课题是成本效益的可视化和评价指标的标准化。不仅要以设备价格，还要以包含培训时间、维护管理、系统联动费用的总成本来评价。此外，由于衡量护理质量的指标尚未统一，导入前后的比较很困难。再者，利用摄像头和传感器进行看护，在隐私保护和数据管理方面需要慎重设计。如果护理职员对设备抱有不信感，或感到操作有负担，导入就无法固定下来。不是替代人，而是将其定位为与人协作的工具，这一点不可或缺。\n\n今后重要的是将护理业务再设计与设备导入一体化推进。首先要可视化现场业务，明确哪些工序由机械承担、哪些部分由人承担。在此基础上，理想的是建立将护理记录和传感器信息与其他系统联动、用于个别化护理计划的机制。国家和地方政府需要完善效果验证框架和培训支援，营造小型事务所也易于导入的环境。护理机器人并非万能，但只有伴随使用方法和评价，才能真正与减轻现场负担相联系。",
    "vocab": [
      {
        "term": "介護",
        "reading": "かいご",
        "pos": "名詞",
        "meaning": "护理，看护",
        "example": "介護人材の不足が深刻になっている。"
      },
      {
        "term": "導入",
        "reading": "どうにゅう",
        "pos": "名詞・動詞",
        "meaning": "引进，导入",
        "example": "施設に見守りシステムを導入した。"
      },
      {
        "term": "移乗",
        "reading": "いじょう",
        "pos": "名詞",
        "meaning": "移乘，帮助使用者从床到轮椅等移动",
        "example": "移乗支援ロボットが介護者の腰の負担を減らす。"
      },
      {
        "term": "見守り",
        "reading": "みまもり",
        "pos": "名詞",
        "meaning": "看护，守望，监视",
        "example": "センサーによる見守りで転倒リスクを把握する。"
      },
      {
        "term": "省力化",
        "reading": "しょうりょくか",
        "pos": "名詞",
        "meaning": "省力化",
        "example": "介護現場の省力化が期待されている。"
      },
      {
        "term": "補助金",
        "reading": "ほじょきん",
        "pos": "名詞",
        "meaning": "补贴，补助金",
        "example": "自治体の補助金を利用して機器を購入した。"
      },
      {
        "term": "費用対効果",
        "reading": "ひようたいこうか",
        "pos": "名詞",
        "meaning": "成本效益",
        "example": "費用対効果を可視化する必要がある。"
      },
      {
        "term": "倫理",
        "reading": "りんり",
        "pos": "名詞",
        "meaning": "伦理",
        "example": "見守りデータの扱いには倫理的な配慮が求められる。"
      },
      {
        "term": "受容",
        "reading": "じゅよう",
        "pos": "名詞・動詞",
        "meaning": "接受，接纳",
        "example": "介護職員の機器受容を高める研修が重要だ。"
      },
      {
        "term": "標準化",
        "reading": "ひょうじゅんか",
        "pos": "名詞",
        "meaning": "标准化",
        "example": "評価指標の標準化が進んでいない。"
      }
    ],
    "questions": [
      {
        "prompt": "本文によると、介護ロボットへの期待が高まっている主な背景は何か。",
        "options": [
          "介護を必要とする人の増加と介護人材の不足",
          "ロボットの価格が大幅に下落したこと",
          "高齢者がロボットを好むようになったこと",
          "介護ロボットの導入が法律で義務づけられたこと"
        ],
        "answer": 0,
        "explain": "第1段开头指出「介護を必要とする人の増加と介護人材の不足が同時に深刻化している」，并紧接着说在此背景下对护理机器人的期待高涨。因此依据是护理需求增加与人才不足，而不是价格、偏好或法律义务。"
      },
      {
        "prompt": "本文の分類に合うものはどれか。",
        "options": [
          "移乗支援、移動支援、排泄支援、見守りなど",
          "医療手術、創薬、診断、リハビリのみ",
          "人型ロボットだけを介護ロボットと呼ぶ",
          "交流支援だけが国の補助対象である"
        ],
        "answer": 0,
        "explain": "第2段明确列出「移乗支援、移動支援、排泄支援、見守り・コミュニケーション、入浴支援などに分類される」。第1段也指出护理机器人未必需要人型，因此选项0符合原文，其余选项均无依据。"
      },
      {
        "prompt": "導入が進まない要因として本文が挙げていないものはどれか。",
        "options": [
          "初期費用や設置スペースの負担",
          "操作研修や評価方法の未整備",
          "プライバシーとデータ管理への配慮",
          "介護職員の給与水準が高すぎること"
        ],
        "answer": 3,
        "explain": "第3段提到小规模事业所面临「初期費用や設置スペース、操作研修の負担」，第4段提到评价指标未标准化以及「プライバシー保護やデータ管理」的慎重设计。文中没有把护理职员给水準过高列为导入障碍，因此选3。"
      },
      {
        "prompt": "筆者の主張に最も近いものはどれか。",
        "options": [
          "介護ロボットは人を完全に代替すべきだ",
          "業務再設計と効果検証を伴って人と協働させるべきだ",
          "導入費用はすべて利用者が負担すべきだ",
          "効果測定は不要で、導入台数を増やすべきだ"
        ],
        "answer": 1,
        "explain": "第5段主张「介護業務の再設計と機器導入を一体で進めることが重要」并强调「使い方と評価を伴って初めて現場の負担軽減に結びつく」。第4段也明确说「人を代替するのではなく、人と協働する道具として位置づけることが不可欠」。因此选项1最接近作者主张。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "日本は世界でも類を見ない速さで高齢化が進み、介護を必要とする人の増加と介護人材の不足が同時に深刻化している。こうした中で、介護現場の負担軽減や業務効率化を目的として、介護ロボットへの期待が高まっている。介護ロボットとは、移乗や移動、排泄、見守り、コミュニケーションなどを支援する機器の総称であり、必ずしも人型である必要はない。国は介護保険制度の改定や補助金を通じて導入を後押ししてきたが、現場への普及は一部の施設にとどまり、その効果や課題についてはなお検証が必要である。",
          "translation": "日本以世界罕见的速度进入老龄化，需要护理的人增加与护理人才不足同时严重。在此背景下，以减轻护理现场负担和提高业务效率为目的，对护理机器人的期待高涨。护理机器人是支援移乘、移动、排泄、看护、交流等设备的总称，未必需要人型。国家通过护理保险制度改革和补贴推动导入，但现场普及仅限部分设施，其效果和课题仍需验证。",
          "tips": [
            "长句解析：第一句以「～が進み、～が同時に深刻化している」并列两个社会变化，第二句用「～を目的として」说明期待高涨的目的，阅读时应区分背景事实与政策目的。",
            "论证结构：本段先提出老龄化与人才不足的背景，再给出护理机器人的定义，最后以「普及は一部にとどまり」转入问题意识，为后文展开课题作铺垫。"
          ]
        },
        {
          "text": "介護ロボットは用途別に、移乗支援、移動支援、排泄支援、見守り・コミュニケーション、入浴支援などに分類される。移乗支援では、利用者を抱え上げる動作を機械が補助し、介護者の腰への負担を減らす。見守り分野では、ベッド下のセンサーやカメラ、AIによる行動推定を用いて、転倒や離床のリスクを早期に把握する。近年は、複数の機器をネットワークでつなぎ、介護記録や申し送りを自動化する取り組みも始まっている。ただし、現場の業務は施設ごとに異なるため、汎用的な設計だけでは十分に対応できないという指摘もある。",
          "translation": "护理机器人按用途分为移乘支援、移动支援、排泄支援、看护与交流、入浴支援等。移乘支援中，机械辅助抱起使用者的动作，减轻护理者腰部负担。看护领域利用床下传感器、摄像头和AI行为推定，尽早把握跌倒和离床风险。近年来，也开始尝试将多台设备联网，自动生成护理记录和交接信息。不过也有人指出，现场业务因设施而异，仅靠通用设计无法充分应对。",
          "tips": [
            "分类列举结构：本段以「～に分類される」总起，随后分别说明移乗支援、見守り、ネットワーク連携，最后用「ただし」转折，指出通用设计的局限。",
            "「～という指摘もある」是客观引述表达，说明作者并未把通用设计不足当作定论，而是提示现场差异这一现实问题。"
          ]
        },
        {
          "text": "導入の現状を見ると、介護保険制度における福祉用具貸与の対象品目に移乗支援や排泄支援の機器が加わり、自治体独自の補助事業も広がっている。大規模施設ではリフトや見守りシステムの導入が進む一方、小規模事業所では初期費用や設置スペース、操作研修の負担が障壁となっている。導入効果については、介護者の身体的負担の軽減や記録業務の短縮が報告されることが多い。しかし、利用者の状態や職員の習熟度によって効果に差があり、導入したものの活用されない「置き薬」状態も課題とされる。",
          "translation": "从导入现状看，护理保险制度中福祉用具租赁的对象品目增加了移乘支援和排泄支援设备，地方政府独自的补贴项目也在扩大。大型设施中升降设备和看护系统的导入不断推进，而小型事务所则面临初期费用、设置空间和操作培训负担等障碍。关于导入效果，多报告护理者身体负担减轻和记录业务缩短。然而，效果因使用者状态和职员熟练度而异，导入后未被活用的“置药”状态也成为课题。",
          "tips": [
            "对比论证：本段用「大規模施設では～一方、小規模事業所では～」形成对照，突出导入条件的不均衡。",
            "「置き薬」是比喻表达，指设备虽已配备却未被实际使用；理解该比喻有助于把握本段从“导入”转向“活用”的问题。"
          ]
        },
        {
          "text": "最大の課題は、費用対効果の可視化と評価指標の標準化である。機器の価格だけでなく、研修時間、保守管理、システム連携の費用を含めた総コストで評価する必要がある。また、介護の質を測る指標が統一されていないため、導入前後の比較が難しい。さらに、カメラやセンサーによる見守りは、プライバシー保護やデータ管理の面で慎重な設計が求められる。介護職員が機器に不信感を抱いたり、操作を負担に感じたりすれば、導入は定着しない。人を代替するのではなく、人と協働する道具として位置づけることが不可欠である。",
          "translation": "最大课题是成本效益的可视化和评价指标的标准化。不仅要以设备价格，还要以包含培训时间、维护管理、系统联动费用的总成本来评价。此外，由于衡量护理质量的指标尚未统一，导入前后的比较很困难。再者，利用摄像头和传感器进行看护，在隐私保护和数据管理方面需要慎重设计。如果护理职员对设备抱有不信感，或感到操作有负担，导入就无法固定下来。不是替代人，而是将其定位为与人协作的工具，这一点不可或缺。",
          "tips": [
            "课题并列结构：本段以「最大の課題は～」提出核心问题，再用「また」「さらに」叠加评价指标、隐私伦理、职员接受度等子课题，层次清晰。",
            "「～だけでなく…も」强调总成本评价的范围；「～なければ…ない」表达必要条件，说明接受度是导入定着的关键。"
          ]
        },
        {
          "text": "今後は、介護業務の再設計と機器導入を一体で進めることが重要である。まず現場の業務を可視化し、どの工程を機械が担い、どの部分を人が担うかを明確にする。その上で、介護記録やセンサー情報を他のシステムと連携させ、個別ケアの計画に生かす仕組みが望まれる。国や自治体には、効果検証の枠組みと研修支援を整え、小規模事業所でも導入しやすい環境を整えることが求められる。介護ロボットは万能ではないが、使い方と評価を伴って初めて現場の負担軽減に結びつくのである。",
          "translation": "今后重要的是将护理业务再设计与设备导入一体化推进。首先要可视化现场业务，明确哪些工序由机械承担、哪些部分由人承担。在此基础上，理想的是建立将护理记录和传感器信息与其他系统联动、用于个别化护理计划的机制。国家和地方政府需要完善效果验证框架和培训支援，营造小型事务所也易于导入的环境。护理机器人并非万能，但只有伴随使用方法和评价，才能真正与减轻现场负担相联系。",
          "tips": [
            "结论结构：本段先提出“业务再设计与导入一体化”的主张，再按“可视化—分工—数据联动—制度支援”的顺序展开，最后以「～て初めて…」收束，强调条件性。",
            "「～ことが重要である」「～が望まれる」「～が求められる」语气逐层变化，分别表达作者主张、理想状态和制度要求，可作为学术说明文结论段的典型写法。"
          ]
        }
      ]
    }
  },
  {
    "title": "敬語とSNSの言葉づかい：変化するコミュニケーション文化",
    "body": "日本語の敬語は、単なる言葉の飾りではなく、社会における人間関係の構築や維持を支える重要な機能を果たしています。特にビジネスシーンや公的な場面においては、相手への敬意を表現し、円滑なコミュニケーションを促進するための不可欠なツールとして機能してきました。しかし、近年のインターネット社会の発展に伴い、SNSを中心とした新しい言語環境が形成され、従来の敬語体系に変革が迫られています。この変化は、言葉の使い方だけでなく、人々のコミュニケーションスタイルや対人関係の認識にも深い影響を与えています。例えば、以前は絶対的なルールであった「丁寧語」の使用が、ネット上の匿名性や即時性を求める環境下では、柔軟に解釈されがちになっています。このような背景から、現代社会における敬語の役割やその変遷について考察する必要があります。\n\nSNS上の言葉遣いにおいて顕著な特徴は、敬語の「断捨離」が進んでいる点です。従来の日本語では、相手との関係性やシチュエーションに応じて、丁寧語や尊敬語、謙譲語を使い分けることが基本とされてきました。しかし、TwitterやInstagramなどのプラットフォームでは、読者の数や反応のスピードを優先するあまり、文末の助詞や助動詞が省略されたり、日常会話に近い口語的な表現が溢れたりしています。例えば、「行きます」や「あります」を単に「行く」「ある」とするだけでなく、絵文字やスタンプを用いて感情を補完するケースが増えています。これは、文字によるコミュニケーション特有の「非言語的要素の欠落」を埋めるための戦略的な手段でもあります。\n\nこのような言語の変化がもたらす影響は、単なる表現の簡略化にとどまりません。SNS上の親しみやすさは、人々の心理的な距離感を一時的に縮める効果を生んでいます。しかし、同時に相手への敬意が希薄化し、コミュニケーションにおける「マナー」が軽視されるリスクも孕んでいます。特に若者層を中心に見られる「フランクな言葉遣い」やネットスラングの使用は、親密度の高い間柄でのみ成立するものであり、それらを無造作に公の場で使用することは、誤解を招いたり、相手を不快感を与えたりする原因となり得ます。敬語は、人間関係の境界線を示す重要な機能を持っているため、その機能の低下は社会的な摩擦を増大させる可能性があります。\n\n敬語の変化は、世代間の意識の乖離を浮き彫りにしています。高齢者や、伝統的な教育を受けた層からは、SNS上の無礼な発言に対する批判が絶えません。一方で、デジタルネイティブである若者たちは、SNSの環境に適応した新しい言語規範を自然に受け入れています。彼らにとって、SNS上の「無礼」は、個人の主張や親密さの表れであり、敬意を表す手段ではありません。このように、価値観の相違が言語の使用法に直接反映される現象は、社会全体の変化を象徴するものであり、若い世代と高齢世代の間での「言葉の壁」が、ますます高まっていることを示唆しています。\n\nまた、SNS上の言葉遣いが、現実社会のビジネスシーンに影響を与え始めています。企業の広報担当者や、公的な発言をする人々が、SNS特有の表現をそのまま公式の発信に使うケースが見られます。これは情報発信のスピードを重視する側面もありますが、相手との距離感を正しく測定できていないリスクも抱えています。適切な敬語を使うことは、相手を尊重し、信頼関係を築くための基本です。SNSの便利さに頼りすぎて、言葉選びの大切さを忘れてしまうことは、長期的には組織の評判を損なうことにつながる恐れがあります。したがって、デジタル空間とリアル空間の間で、適切な言語モードの切り替え能力が求められています。\n\n結論として、SNSの普及に伴う敬語の変化は、単なる流行ではなく、日本語のコミュニケーション文化が進化している過程の一端と言えます。しかし、この進化がもたらす敬意の欠如や、社会摩擦の増大は警鐘を鳴らすべき課題です。私たちは、デジタル空間での自由な表現と、現実社会における礼儀正しさのバランスをどう保つか、常に自問自答する必要があります。言葉は社会の縮図であり、その変化を理解し、適応していくことが、現代社会で円滑にコミュニケーションを図るための重要なスキルとなります。",
    "translation": "日语的敬语不仅仅是语言的装饰，更是支撑社会中人际关系构建与维护的重要功能。特别是在商务场景和公共场合，它作为表达对他人敬意、促进顺畅沟通的不可或缺的工具发挥着作用。然而，随着近年来互联网社会的发展，以SNS为中心的新语言环境正在形成，传统敬语体系正面临变革。这种变化不仅影响了语言的使用方式，还深刻影响着人们的沟通风格和对人际关系的认知。例如，以前作为绝对规则的“丁宁语”的使用，在网络上的匿名性和即时性要求下，正变得越来越容易被灵活解读。基于这一背景，有必要考察现代社会中敬语的作用及其变迁。\n\n在SNS的语言使用中，最显著的特征是敬语的“断舍离”正在推进。在传统的日语中，根据与对方的关系或场景，使用丁宁语、尊敬语和谦让语进行区分是基本要求。然而，在Twitter和Instagram等平台上，为了优先考虑读者的数量和反应速度，句尾的助词和助动词常被省略，充满了接近日常会话的口语表达。例如，不仅将“行きます”和“あります”简化为“行く”和“ある”，而且越来越多地使用表情符号和贴纸来补充情感。这也是为了弥补文字沟通特有的“非语言要素的缺失”而采取的战略手段。\n\n这种语言变化带来的影响不仅仅局限于表达的简化。SNS上的亲切感产生了一时缩短人们心理距离的效果。然而，同时也伴随着对他人敬意淡化、沟通中“礼仪”被轻视的风险。特别是以年轻人层为中心的“随意的语言表达”和网络流行语的使用，仅限于亲密的关系，如果在公共场合随意使用，可能会导致误解或给对方带来不快。敬语具有标示人际关系边界线的重要功能，其功能的降低可能会增加社会摩擦。\n\n敬语的变化凸显了代际意识的背离。从老年人或接受传统教育的人群中，不断传来对SNS上无礼发言的批评。另一方面，作为数字原住民的年轻人自然地接受了适应SNS环境的新语言规范。对他们来说，SNS上的“无礼”是个人的主张和亲密感的体现，而非表达敬意的方式。像这样价值观的差异直接反映在语言使用法上的现象，象征着社会的整体变化，暗示着年轻世代与老年世代之间的“语言之壁”正在日益加深。\n\n此外，SNS的语言使用开始对现实社会的商务场景产生影响。可以看到企业公关人员和进行公开发言的人士，直接将SNS特有的表达用于官方发布。这虽然也有重视信息发布速度的一面，但也伴随着无法正确测量与对方距离感的风险。使用适当的敬语是尊重对方、建立信任关系的基本。如果过度依赖SNS的便利性而忘记斟酌用词，长期来看可能会导致组织声誉受损。因此，在数字空间与现实空间之间，被要求具备切换适当语言模式的能力。\n\n结论而言，伴随SNS普及的敬语变化，不应仅被视为一种流行，而应视为日语沟通文化进化过程的一部分。然而，这种进化带来的敬意缺失和社会摩擦的增大，是需要敲响警钟的课题。我们必须不断自问，如何在数字空间中的自由表达与现实社会中的礼貌之间保持平衡。语言是社会的缩影，理解并适应其变化，是现代社会中实现顺畅沟通的重要技能。",
    "vocab": [
      {
        "term": "粘合剤",
        "reading": "ねんごうざい",
        "pos": "名詞",
        "meaning": "粘合剂；起胶合作用的事物",
        "example": "信頼関係は二人の間の粘合剤です。"
      },
      {
        "term": "不可欠",
        "reading": "ふかがた",
        "pos": "名詞",
        "meaning": "不可缺少的；必要的",
        "example": "時間は成功するために不可欠な要素です。"
      },
      {
        "term": "断捨離",
        "reading": "だんしゃり",
        "pos": "名詞",
        "meaning": "断舍离（通过舍弃不需要的物品来整理心灵）",
        "example": "部屋の片付けを断捨離の考えで行いました。"
      },
      {
        "term": "助詞",
        "reading": "じょし",
        "pos": "名詞",
        "meaning": "助词",
        "example": "日本語の文章を正しく作るには、助詞の使い方を理解する必要があります。"
      },
      {
        "term": "親しみやすさ",
        "reading": "したしみやすさ",
        "pos": "名詞",
        "meaning": "亲切感；容易亲近",
        "example": "彼の明るい性格は人々に親しみやすさを与えます。"
      },
      {
        "term": "希薄化",
        "reading": "きはくか",
        "pos": "名詞・サ変動詞",
        "meaning": "变稀薄；淡化；衰退",
        "example": "季節感が都市生活で希薄化している。"
      },
      {
        "term": "無造作",
        "reading": "むぞうさ",
        "pos": "副詞",
        "meaning": "随意；不经心；草率",
        "example": "彼は書類を無造作に整理して机に置いた。"
      },
      {
        "term": "乖離",
        "reading": "かいり",
        "pos": "名詞",
        "meaning": "背离；分歧；差距",
        "example": "予算と実績との乖離が大きい。"
      },
      {
        "term": "警鐘",
        "reading": "けいしょう",
        "pos": "名詞",
        "meaning": "警钟；警告",
        "example": "このデータは未来に警鐘を鳴らすものである。"
      },
      {
        "term": "スキル",
        "reading": "すきる",
        "pos": "名詞",
        "meaning": "技能；技巧",
        "example": "コミュニケーションスキルは重要です。"
      }
    ],
    "questions": [
      {
        "prompt": "本文で説かれている敬語の変化の主な要因として最も適切なものはどれですか。",
        "options": [
          "A. 敬語のルールが厳しくなり、使う人が減ったから",
          "B. SNSのプラットフォームが提供する情報の自由度が高いため",
          "C. 日本語の語彙数が不足しているため",
          "D. 学校教育で敬語があまり教えられていないから"
        ],
        "answer": 1,
        "explain": "原文第1段では「SNSを中心とした新しい言語環境が形成され」とあり、第2段では「読者の数や反応のスピードを優先するあまり」とあることから、SNSの環境特性が要因であることがわかります。"
      },
      {
        "prompt": "SNS上の言葉遣いがもたらす影響として、本文で述べられていないのはどれですか。",
        "options": [
          "A. 相手への敬意が希薄化するリスク",
          "B. 心理的な距離感が一時的に縮まる効果",
          "C. 社会摩擦の増大",
          "D. 文字の可読性が著しく向上する"
        ],
        "answer": 3,
        "explain": "原文第3段で「敬意が希薄化」「心理的な距離感が縮まる」「社会摩擦の増大」と述べていますが、「可読性が向上する」という記述はありません。むしろ助詞が省略されるため可読性が低下する可能性が示唆されています。"
      },
      {
        "prompt": "「言葉の壁」が高まっているとされているのは、どの世代とどの世代の間ですか。",
        "options": [
          "A. 経営層と労働者層",
          "B. 若い世代と高齢世代",
          "C. 都市住民と地方住民",
          "D. 男性と女性"
        ],
        "answer": 1,
        "explain": "原文第4段で「高齢者や、伝統的な教育を受けた層」に対して批判があり、一方で「デジタルネイティブである若者」が新しい規範を受け入れており、その対比から「若い世代と高齢世代」の間の壁が指摘されています。"
      },
      {
        "prompt": "ビジネスシーンにおいてSNS特有の表現を使うことに対する、筆者の見解はどれですか。",
        "options": [
          "A. 速さを重視するためなら積極的に推奨する",
          "B. 信頼関係を築く基本である敬語を使うべき",
          "C. 企業の広報担当者には必須のスキルである",
          "D. SNS特有の表現こそが新しいマナーである"
        ],
        "answer": 1,
        "explain": "原文第5段で「適切な敬語を使うことは、相手を尊重し、信頼関係を築くための基本です」と述べており、SNS特有の表現には「相手との距離感を正しく測定できていないリスク」があると警告しています。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "日本語の敬語は、単なる言葉の飾りではなく、社会における人間関係の構築や維持を支える重要な機能を果たしています。特にビジネスシーンや公的な場面においては、相手への敬意を表現し、円滑なコミュニケーションを促進するための不可欠なツールとして機能してきました。しかし、近年のインターネット社会の発展に伴い、SNSを中心とした新しい言語環境が形成され、従来の敬語体系に変革が迫られています。この変化は、言葉の使い方だけでなく、人々のコミュニケーションスタイルや対人関係の認識にも深い影響を与えています。例えば、以前は絶対的なルールであった「丁寧語」の使用が、ネット上の匿名性や即時性を求める環境下では、柔軟に解釈されがちになっています。このような背景から、現代社会における敬語の役割やその変遷について考察する必要があります。",
          "translation": "日语的敬语不仅仅是语言的装饰，更是支撑社会中人际关系构建与维护的重要功能。特别是在商务场景和公共场合，它作为表达对他人敬意、促进顺畅沟通的不可或缺的工具发挥着作用。然而，随着近年来互联网社会的发展，以SNS为中心的新语言环境正在形成，传统敬语体系正面临变革。这种变化不仅影响了语言的使用方式，还深刻影响着人们的沟通风格和对人际关系的认知。例如，以前作为绝对规则的“丁宁语”的使用，在网络上的匿名性和即时性要求下，正变得越来越容易被灵活解读。基于这一背景，有必要考察现代社会中敬语的作用及其变迁。",
          "tips": [
            "第1段介绍了敬语的传统功能及其在现代面临的挑战，引出文章主题。",
            "注意文中的“絶対的なルール”与“柔軟に解釈されがち”之间的对比，这是文章的核心论点。"
          ]
        },
        {
          "text": "SNS上の言葉遣いにおいて顕著な特徴は、敬語の「断捨離」が進んでいる点です。従来の日本語では、相手との関係性やシチュエーションに応じて、丁寧語や尊敬語、謙譲語を使い分けることが基本とされてきました。しかし、TwitterやInstagramなどのプラットフォームでは、読者の数や反応のスピードを優先するあまり、文末の助詞や助動詞が省略されたり、日常会話に近い口語的な表現が溢れたりしています。例えば、「行きます」や「あります」を単に「行く」「ある」とするだけでなく、絵文字やスタンプを用いて感情を補完するケースが増えています。これは、文字によるコミュニケーション特有の「非言語的要素の欠落」を埋めるための戦略的な手段でもあります。",
          "translation": "在SNS的语言使用中，最显著的特征是敬语的“断舍离”正在推进。在传统的日语中，根据与对方的关系或场景，使用丁宁语、尊敬语和谦让语进行区分是基本要求。然而，在Twitter和Instagram等平台上，为了优先考虑读者的数量和反应速度，句尾的助词和助动词常被省略，充满了接近日常会话的口语表达。例如，不仅将“行きます”和“あります”简化为“行く”和“ある”，而且越来越多地使用表情符号和贴纸来补充情感。这也是为了弥补文字沟通特有的“非语言要素的缺失”而采取的战略手段。",
          "tips": [
            "第2段通过“断捨離”一词，形象地概括了SNS上语言简化的趋势。",
            "注意作者提到的“非言語的要素の欠落”与“絵文字やスタンプ”之间的因果关系。"
          ]
        },
        {
          "text": "このような言語の変化がもたらす影響は、単なる表現の簡略化にとどまりません。SNS上の親しみやすさは、人々の心理的な距離感を一時的に縮める効果を生んでいます。しかし、同時に相手への敬意が希薄化し、コミュニケーションにおける「マナー」が軽視されるリスクも孕んでいます。特に若者層を中心に見られる「フランクな言葉遣い」やネットスラングの使用は、親密度の高い間柄でのみ成立するものであり、それらを無造作に公の場で使用することは、誤解を招いたり、相手を不快感を与えたりする原因となり得ます。敬語は、人間関係の境界線を示す重要な機能を持っているため、その機能の低下は社会的な摩擦を増大させる可能性があります。",
          "translation": "这种语言变化带来的影响不仅仅局限于表达的简化。SNS上的亲切感产生了一时缩短人们心理距离的效果。然而，同时也伴随着对他人敬意淡化、沟通中“礼仪”被轻视的风险。特别是以年轻人层为中心的“随意的语言表达”和网络流行语的使用，仅限于亲密的关系，如果在公共场合随意使用，可能会导致误解或给对方带来不快。敬语具有标示人际关系边界线的重要功能，其功能的降低可能会增加社会摩擦。",
          "tips": [
            "第3段分析了语言简化带来的双重影响：拉近心理距离与降低敬意。",
            "注意“親密度の高い間柄”与“公の場”这一关键对比，这是判断语言得体的标准。"
          ]
        },
        {
          "text": "敬語の変化は、世代間の意識の乖離を浮き彫りにしています。高齢者や、伝統的な教育を受けた層からは、SNS上の無礼な発言に対する批判が絶えません。一方で、デジタルネイティブである若者たちは、SNSの環境に適応した新しい言語規範を自然に受け入れています。彼らにとって、SNS上の「無礼」は、個人の主張や親密さの表れであり、敬意を表す手段ではありません。このように、価値観の相違が言語の使用法に直接反映される現象は、社会全体の変化を象徴するものであり、若い世代と高齢世代の間での「言葉の壁」が、ますます高まっていることを示唆しています。",
          "translation": "敬语的变化凸显了代际意识的背离。从老年人或接受传统教育的人群中，不断传来对SNS上无礼发言的批评。另一方面，作为数字原住民的年轻人自然地接受了适应SNS环境的新语言规范。对他们来说，SNS上的“无礼”是个人的主张和亲密感的体现，而非表达敬意的方式。像这样价值观的差异直接反映在语言使用法上的现象，象征着社会的整体变化，暗示着年轻世代与老年世代之间的“语言之壁”正在日益加深。",
          "tips": [
            "第4段通过代际对比，探讨了价值观差异对语言使用的影响。",
            "注意“デジタルネイティブ”与“伝統的な教育を受けた層”这两个对立的概念。"
          ]
        },
        {
          "text": "また、SNS上の言葉遣いが、現実社会のビジネスシーンに影響を与え始めています。企業の広報担当者や、公的な発言をする人々が、SNS特有の表現をそのまま公式の発信に使うケースが見られます。これは情報発信のスピードを重視する側面もありますが、相手との距離感を正しく測定できていないリスクも抱えています。適切な敬語を使うことは、相手を尊重し、信頼関係を築くための基本です。SNSの便利さに頼りすぎて、言葉選びの大切さを忘れてしまうことは、長期的には組織の評判を損なうことにつながる恐れがあります。したがって、デジタル空間とリアル空間の間で、適切な言語モードの切り替え能力が求められています。",
          "translation": "此外，SNS的语言使用开始对现实社会的商务场景产生影响。可以看到企业公关人员和进行公开发言的人士，直接将SNS特有的表达用于官方发布。这虽然也有重视信息发布速度的一面，但也伴随着无法正确测量与对方距离感的风险。使用适当的敬语是尊重对方、建立信任关系的基本。如果过度依赖SNS的便利性而忘记斟酌用词，长期来看可能会导致组织声誉受损。因此，在数字空间与现实空间之间，被要求具备切换适当语言模式的能力。",
          "tips": [
            "第5段讨论了网络语言对现实商务的影响，提出了“言語モードの切り替え”的重要性。",
            "注意“適切な敬語を使う”与“SNSの便利さに頼りすぎる”之间的权衡。"
          ]
        },
        {
          "text": "結論として、SNSの普及に伴う敬語の変化は、単なる流行ではなく、日本語のコミュニケーション文化が進化している過程の一端と言えます。しかし、この進化がもたらす敬意の欠如や、社会摩擦の増大は警鐘を鳴らすべき課題です。私たちは、デジタル空間での自由な表現と、現実社会における礼儀正しさのバランスをどう保つか、常に自問自答する必要があります。言葉は社会の縮図であり、その変化を理解し、適応していくことが、現代社会で円滑にコミュニケーションを図るための重要なスキルとなります。",
          "translation": "结论而言，伴随SNS普及的敬语变化，不应仅被视为一种流行，而应视为日语沟通文化进化过程的一部分。然而，这种进化带来的敬意缺失和社会摩擦的增大，是需要敲响警钟的课题。我们必须不断自问，如何在数字空间中的自由表达与现实社会中的礼貌之间保持平衡。语言是社会的缩影，理解并适应其变化，是现代社会中实现顺畅沟通的重要技能。",
          "tips": [
            "第6段总结了全文，强调了在数字化时代保持语言礼仪平衡的重要性。",
            "注意“言葉は社会の縮図”这一隐喻，将语言与社会结构联系起来。"
          ]
        }
      ]
    }
  },
  {
    "title": "伝統工芸の後継者不足――技術継承の危機と対策",
    "body": "日本の伝統工芸は、漆器、陶磁器、織物など、長い歴史の中で培われてきた技術と美意識の結晶である。しかし現在、その存続を脅かす最大の要因として後継者不足が挙げられている。経済産業省の調査によれば、伝統的工芸品の産地に属する従事者数は、1990年代の約65万人から近年は約28万人まで減少しており、その約四割が65歳以上の高齢者という状況である。とりわけ地方の産地では、職人が退職するペースが若者の流入を上回っており、廃業する工房も後を絶たない。すなわち、技術の継承が世代交代のスピードに追いついていないのである。\n\n後継者不足の背景には、複数の構造的要因が存在する。第一に、職人として自立できるまでの修業期間が長く、通常十年以上を要する点が挙げられる。修業中の収入は極めて少なく、生活の安定を確保しがたい。加えて、長時間労働や厳しい職場環境への抵抗感も、若年層の参入を遠ざけている。第二に、工芸品の需要は生活様式の変化とともに縮小しており、職人の年収は社会全体の平均を大きく下回る場合が少なくない。若者が安定した収入と社会地位を求めて都市部の企業に流出すれば、産地の活力はますます失われるという悪循環が生じる。\n\nこの問題の深刻さは、単なる雇用の問題にとどまらない。特定の産地では、国の伝統的工芸品指定制度に基づき「後継者の育成が困難」とみなされ、指定を解除された事例すら報告されている。指定の解除は、地域のブランド力の喪失を意味するだけでなく、その技術自体が文化的資産として失われる危険性を示唆する。一度途絶えた技術を復元するには莫大な時間と費用が必要であり、失われた技は容易には取り戻せない。\n\nこの危機に対して、行政や業界は多様な対策を講じつつある。国や自治体は、修業期間中の生活費を支援する制度や、若手職人向けの低利融資を導入した。また、従来は男性中心であった分野で女性職人の活躍が目立ち、外国出身の修業希望者を受け入れる産地も現れている。近年では、企業が職人と共同で新しい製品を開発する例も増えており、こうした動きは産地単独では解決しがたい課題への社会的関心の高まりを反映している。さらに、産地が観光や体験型プログラムと連携し、消費者に工芸の魅力を直接伝える取り組みは、新たな顧客層の開拓と人材の発見という二重の効果を持ち注目される。\n\nとはいえ、後継者問題の根本的解決には、需要を喚起する長期的な戦略が不可欠である。どれほど優れた職人が育っても、売り上げが確保されなければ産地は持続しない。伝統工芸の未来を考えるとき、技術継承の仕組みづくりと市場開拓の両輪を回す視点が、いまこそ求められているのである。",
    "translation": "日本的漆器、陶瓷、织物等传统工艺，是漫长历史中培育出的技术与审美意识的结晶。然而如今，威胁其存续的最大因素正是后继者不足。根据经济产业省的调查，传统工艺品产地的从业人数已从20世纪90年代的约65万人减少到近年的约28万人，其中约四成为65岁以上高龄者。尤其在地方产地，匠人退休的速度超过了年轻学徒的流入，不断倒闭的工房接连不断。也就是说，技术的传承未能赶上世代交替的速度。\n\n后继者不足的背后存在多重结构性原因。第一，成长为独立匠人所需的修业期很长，通常需要十年以上；修业期间收入极少，难以保障生活稳定。此外，对长时间劳动与严苛职业环境的抵触感，也使年轻人望而却步。第二，随着生活方式的变化，工艺品需求不断萎缩，匠人年收入往往远低于社会平均水平。当年轻人追求稳定收入与社会地位流向都市企业时，便形成了产地活力愈发丧失的恶性循环。\n\n这一问题的严重性并不止于就业层面。在部分产地，依据国家的传统工艺品指定制度，因被认为“培育后继者困难”而被解除指定的案例甚至已有报告。指定被解除，不仅意味着地域品牌力的丧失，还暗示着该技术本身作为文化遗产恐将消失的风险。要复原一度中断的技术需要庞大的时间与费用，失传的技艺无法轻易找回。\n\n面对这一危机，行政部门与业界正在采取多样化的对策。国家与地方政府引入了支持修业期间生活费、面向年轻匠人的低息贷款等制度。此外，在以往以男性为中心的领域，女性匠人的活跃日益醒目，也出现了接纳外国出身修业者的产地。近来，企业与匠人共同开发新产品的例子也在增加，这种动向反映出社会对产地自身难以解决之课题的关注度上升。另外，产地与观光及体验项目联动、直接向消费者传递工艺魅力的举措，兼具开拓新客层与发现人才的双重效果，备受瞩目。\n\n尽管如此，要从根本上解决后继者问题，唤起需求的长期战略不可或缺。无论培养出多么优秀的匠人，若销售额得不到保证，产地便无法持续。思考传统工艺的未来时，让“技术传承机制”与“市场开拓”双轮并进的眼光，正是当下所需要的。",
    "vocab": [
      {
        "term": "後継者",
        "reading": "こうけいしゃ",
        "pos": "名詞",
        "meaning": "后继者、接班人",
        "example": "中小企業では後継者を探すことが経営者の大きな悩みとなっている。"
      },
      {
        "term": "脅かす",
        "reading": "おびやかす",
        "pos": "動詞（五段・他）",
        "meaning": "威胁",
        "example": "環境破壊は多くの野生動物の生息を脅かしている。"
      },
      {
        "term": "継承",
        "reading": "けいしょう",
        "pos": "名詞・サ変動詞",
        "meaning": "继承（技术、传统等）",
        "example": "先輩から後輩へ技術を継承する仕組みづくりが必要だ。"
      },
      {
        "term": "自立",
        "reading": "じりつ",
        "pos": "名詞・サ変動詞",
        "meaning": "自立、独立",
        "example": "彼は十年の修業を終え、経済的に自立できる職人となった。"
      },
      {
        "term": "修業",
        "reading": "しゅぎょう",
        "pos": "名詞・サ変動詞",
        "meaning": "修业、当学徒学艺",
        "example": "料理人の修業は長く厳しいものだとよく言われる。"
      },
      {
        "term": "悪循環",
        "reading": "あくじゅんかん",
        "pos": "名詞",
        "meaning": "恶性循环",
        "example": "睡眠不足と疲労が悪循環を引き起こしやすい。"
      },
      {
        "term": "示唆する",
        "reading": "しさする",
        "pos": "サ変動詞（他）",
        "meaning": "暗示、启迪",
        "example": "この調査結果は新たな問題の存在を示唆している。"
      },
      {
        "term": "莫大な",
        "reading": "ばくだいな",
        "pos": "ナ形容詞",
        "meaning": "巨大的、庞大的（金额、时间等）",
        "example": "宇宙開発には莫大な費用がかかる。"
      },
      {
        "term": "講じる",
        "reading": "こうじる",
        "pos": "動詞（一段・他）",
        "meaning": "采取（措施、对策）",
        "example": "政府は物価高対策として減税を講じた。"
      },
      {
        "term": "不可欠な",
        "reading": "ふかけつな",
        "pos": "ナ形容詞",
        "meaning": "不可缺少的、必需的",
        "example": "地域の発展には住民の協力が不可欠である。"
      }
    ],
    "questions": [
      {
        "prompt": "筆者によれば、伝統工芸の存続を脅かす最大の要因は何か。",
        "options": [
          "外国製品との価格競争",
          "後継者不足",
          "原材料の入手困難",
          "需要の急速な回復"
        ],
        "answer": 1,
        "explain": "第一段明确写道「その存続を脅かす最大の要因として後継者不足が挙げられている」，直接对应选项「後継者不足」，故选B。"
      },
      {
        "prompt": "第二段の内容と一致するものはどれか。",
        "options": [
          "職人の修業期間は通常三年程度である",
          "修業中の収入は少なく、生活の安定を保ちにくい",
          "職人の年収は社会平均より高くなりやすい",
          "若者の都市流出は産地の活力を高める"
        ],
        "answer": 1,
        "explain": "原文「修業中の収入は極めて少なく、生活の安定を確保しがたい」与选项B一致。A与「通常十年以上を要する」矛盾；C与「平均を大きく下回る場合が少なくない」相反；D与「悪循環が生じる」相悖。"
      },
      {
        "prompt": "第三段において、指定の解除が示唆するものとして最も適切なものはどれか。",
        "options": [
          "産地の技術水準が向上したこと",
          "国の指定制度そのものが廃止されたこと",
          "技術自体が文化的資産として失われる危険があること",
          "地域の観光客数が増加したこと"
        ],
        "answer": 2,
        "explain": "原文「指定の解除は…その技術自体が文化的資産として失われる危険性を示唆する」表明解除指定暗示技术可能彻底失传，故选C。其余选项均无原文依据。"
      },
      {
        "prompt": "筆者が最後に主張していることは何か。",
        "options": [
          "後継者の育成だけを最優先すべきである",
          "伝統工芸は市場の縮小により必然的に消滅する",
          "技術継承の仕組みと市場開拓を両立させることが必要である",
          "行政による補助は財政負担が大きすぎるため打ち切るべきである"
        ],
        "answer": 2,
        "explain": "末段「技術継承の仕組みづくりと市場開拓の両輪を回す視点が…求められている」表明作者主张两者并行，故选C。A只强调单一方面；B、D均为文中所未提及的极端表述。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "日本の伝統工芸は、漆器、陶磁器、織物など、長い歴史の中で培われてきた技術と美意識の結晶である。しかし現在、その存続を脅かす最大の要因として後継者不足が挙げられている。経済産業省の調査によれば、伝統的工芸品の産地に属する従事者数は、1990年代の約65万人から近年は約28万人まで減少しており、その約四割が65歳以上の高齢者という状況である。とりわけ地方の産地では、職人が退職するペースが若者の流入を上回っており、廃業する工房も後を絶たない。すなわち、技術の継承が世代交代のスピードに追いついていないのである。",
          "translation": "日本的漆器、陶瓷、织物等传统工艺，是漫长历史中培育出的技术与审美意识的结晶。然而如今，威胁其存续的最大因素正是后继者不足。根据经济产业省的调查，传统工艺品产地的从业人数已从20世纪90年代的约65万人减少到近年的约28万人，其中约四成为65岁以上高龄者。尤其在地方产地，匠人退休的速度超过了年轻学徒的流入，不断倒闭的工房接连不断。也就是说，技术的传承未能赶上世代交替的速度。",
          "tips": [
            "长句「経済産業省の調査によれば…減少しており、その約四割が…という状況である」的主干是「従事者数は減少しており」，两组数字对比凸显从业规模萎缩与高龄化并存。",
            "结尾「すなわち…のである」是对前文数据的总结判断句式，提示段落核心观点。"
          ]
        },
        {
          "text": "後継者不足の背景には、複数の構造的要因が存在する。第一に、職人として自立できるまでの修業期間が長く、通常十年以上を要する点が挙げられる。修業中の収入は極めて少なく、生活の安定を確保しがたい。加えて、長時間労働や厳しい職場環境への抵抗感も、若年層の参入を遠ざけている。第二に、工芸品の需要は生活様式の変化とともに縮小しており、職人の年収は社会全体の平均を大きく下回る場合が少なくない。若者が安定した収入と社会地位を求めて都市部の企業に流出すれば、産地の活力はますます失われるという悪循環が生じる。",
          "translation": "后继者不足的背后存在多重结构性原因。第一，成长为独立匠人所需的修业期很长，通常需要十年以上；修业期间收入极少，难以保障生活稳定。此外，对长时间劳动与严苛职业环境的抵触感，也使年轻人望而却步。第二，随着生活方式的变化，工艺品需求不断萎缩，匠人年收入往往远低于社会平均水平。当年轻人追求稳定收入与社会地位流向都市企业时，便形成了产地活力愈发丧失的恶性循环。",
          "tips": [
            "「第一に…第二に…」的列举结构清晰呈现两大要因（修业期长、收入难保；需求萎缩、收入偏低），末句以「悪循環」收束论证。",
            "「〜しがたい」接动词连用形，意为“难以……”，是对学徒处境的客观描述。"
          ]
        },
        {
          "text": "この問題の深刻さは、単なる雇用の問題にとどまらない。特定の産地では、国の伝統的工芸品指定制度に基づき「後継者の育成が困難」とみなされ、指定を解除された事例すら報告されている。指定の解除は、地域のブランド力の喪失を意味するだけでなく、その技術自体が文化的資産として失われる危険性を示唆する。一度途絶えた技術を復元するには莫大な時間と費用が必要であり、失われた技は容易には取り戻せない。",
          "translation": "这一问题的严重性并不止于就业层面。在部分产地，依据国家的传统工艺品指定制度，因被认为“培育后继者困难”而被解除指定的案例甚至已有报告。指定被解除，不仅意味着地域品牌力的丧失，还暗示着该技术本身作为文化遗产恐将消失的风险。要复原一度中断的技术需要庞大的时间与费用，失传的技艺无法轻易找回。",
          "tips": [
            "「単なる雇用の問題にとどまらない」是段落主旨句，提示后文将论证问题超出就业范畴。",
            "「事例すら報告されている」中的「すら」意为“甚至连……”，以极端事例增强论证力度。"
          ]
        },
        {
          "text": "この危機に対して、行政や業界は多様な対策を講じつつある。国や自治体は、修業期間中の生活費を支援する制度や、若手職人向けの低利融資を導入した。また、従来は男性中心であった分野で女性職人の活躍が目立ち、外国出身の修業希望者を受け入れる産地も現れている。近年では、企業が職人と共同で新しい製品を開発する例も増えており、こうした動きは産地単独では解決しがたい課題への社会的関心の高まりを反映している。さらに、産地が観光や体験型プログラムと連携し、消費者に工芸の魅力を直接伝える取り組みは、新たな顧客層の開拓と人材の発見という二重の効果を持ち注目される。",
          "translation": "面对这一危机，行政部门与业界正在采取多样化的对策。国家与地方政府引入了支持修业期间生活费、面向年轻匠人的低息贷款等制度。此外，在以往以男性为中心的领域，女性匠人的活跃日益醒目，也出现了接纳外国出身修业者的产地。近来，企业与匠人共同开发新产品的例子也在增加，这种动向反映出社会对产地自身难以解决之课题的关注度上升。另外，产地与观光及体验项目联动、直接向消费者传递工艺魅力的举措，兼具开拓新客层与发现人才的双重效果，备受瞩目。",
          "tips": [
            "「〜つつある」表示“正在（变化中）”，强调对策正持续推进的动态趋势。",
            "「二重の効果を持ち注目される」概括了观光联动举措的两大价值——扩市场、揽人才，是对策部分的重点句。"
          ]
        },
        {
          "text": "とはいえ、後継者問題の根本的解決には、需要を喚起する長期的な戦略が不可欠である。どれほど優れた職人が育っても、売り上げが確保されなければ産地は持続しない。伝統工芸の未来を考えるとき、技術継承の仕組みづくりと市場開拓の両輪を回す視点が、いまこそ求められているのである。",
          "translation": "尽管如此，要从根本上解决后继者问题，唤起需求的长期战略不可或缺。无论培养出多么优秀的匠人，若销售额得不到保证，产地便无法持续。思考传统工艺的未来时，让“技术传承机制”与“市场开拓”双轮并进的眼光，正是当下所需要的。",
          "tips": [
            "「とはいえ」承接上文对策部分进行让步性转折，引出作者最终见解。",
            "「両輪を回す」的比喻是全文结论句，强调两条对策必须同时推进，单靠任何一方都无法奏效。"
          ]
        }
      ]
    }
  }
];

export const KO_LIBRARY_GEN: ArticlePayload[] = [
  {
    "title": "카페 문화와 청년 창업: 확장의 이면",
    "body": "한국의 카페 문화는 지난 20여 년간 눈부신 성장을 거듭해 왔다. 통계청 자료에 따르면 국내 커피 전문점의 수는 2000년대 초반 수천 곳 수준에 불과했으나, 2020년대에 들어서는 10만 곳을 훌쩍 넘어선 것으로 집계되었다. 이처럼 폭발적인 확장이 가능했던 배경에는 1인 가구의 증가, 커피에 대한 소비 성향의 변화, 그리고 카페를 단순한 음료 판매 공간이 아닌 사교·업무·여가가 결합된 복합 문화 공간으로 인식하는 사회적 변화가 자리하고 있다.\n\n특히 주목할 점은 카페 창업 주체 가운데 상당한 비중을 차지하는 것이 청년층이라는 사실이다. 대기업 취업의 문이 좁아지고 고용 불안이 만연해지면서, 많은 젊은이들이 남의 조직에 소속되기보다 자신만의 공간을 직접 꾸미며 수익을 창출하는 삶의 방식을 새로운 대안으로 떠올렸다. 여기에 정부와 지방자치단체가 임대료 지원, 창업 자금 융자, 창업 교육 프로그램 운영 등 다양한 정책을 펼치면서 청년 창업의 진입 장벽은 한층 낮아졌다.\n\n그러나 기회의 문이 열린 만큼 경쟁의 강도 또한 거세졌다. 업계에서는 카페 시장이 이미 포화 상태에 이르렀다는 진단이 나오는 가운데, 신규 창업 점포의 폐업률 역시 상당한 수준을 기록하고 있다. 특히 프랜차이즈 대형 브랜드가 규모의 경제를 바탕으로 낮은 가격과 균일한 품질을 내세워 시장을 장악하는 상황에서, 자본력과 브랜드 인지도가 부족한 청년 창업자는 가격 경쟁에 내몰리기 쉽다.\n\n이에 따라 생존 전략으로서의 차별화가 그 어느 때보다 강조되고 있다. 성공 사례를 분석해 보면, 지역 특산물을 활용한 시그니처 메뉴의 개발, 독서 모임·전시회·라이브 공연 등 콘텐츠 결합형 운영, 친환경 포장재 도입과 반복 사용 컵 할인 등이 두드러지게 나타난다. 요컨대 커피 그 자체보다 카페가 제공하는 경험 전체를 하나의 상품으로 기획하는 능력이 청년 창업의 성패를 가르는 핵심 변수로 자리 잡은 것이다.\n\n결국 카페 창업은 비교적 낮은 자본과 진입 장벽 덕분에 청년에게 매력적인 선택지처럼 보이지만, 지속 가능성을 확보하기 위해서는 시장 분석, 공간 기획, 고객 관리에 이르는 종합적인 경영 역량이 뒷받침되어야 한다. 나아가 카페 문화의 성숙은 소비 양상의 변화를 넘어, 청년들이 노동과 삶의 의미를 스스로 재정립해 가는 과정을 드러낸다는 점에서 사회적으로도 깊은 함의를 지닌다고 하겠다.",
    "translation": "近二十年来，韩国的咖啡厅文化实现了令人瞩目的发展。据统计厅资料，国内咖啡专营店的数量在2000年代初仅有数千家，而进入2020年代后已突破10万家。这种爆发式扩张之所以成为可能，背后存在着单人家庭的增加、咖啡消费倾向的变化，以及社会大众把咖啡厅视为集社交、办公、休闲于一体的复合文化空间而非单纯饮品销售空间的观念转变。\n\n尤其值得注意的是，在咖啡厅创业主体中青年群体占了相当大的比重。随着进入大企业就业的门路变窄、雇佣不安情绪普遍蔓延，许多年轻人与其隶属于他人的组织，更倾向于选择亲自打造属于自己的空间并创造收益的生活方式，将其视为新的人生替代方案。加之政府和地方自治团体推行租金支持、创业资金贷款、创业教育项目运营等多种政策，青年创业的进入壁垒进一步降低。\n\n然而，机会之门开启的同时，竞争的激烈程度也随之加剧。业界普遍诊断认为咖啡厅市场已趋于饱和，与此同时，新开业店铺的歇业率也居高不下。特别是大型连锁品牌依托规模经济，以低价和均一品质掌控市场，在这种形势下，资金实力和品牌认知度不足的青年创业者很容易被迫卷入价格竞争。\n\n因此，作为生存战略的差异化受到前所未有的强调。分析成功案例可以发现，利用地方特产开发招牌菜单、结合读书会、展览、现场演出等内容的复合型经营、引入环保包装材料和自带杯折扣等做法尤为突出。换言之，比起咖啡本身，将咖啡厅所提供的整体体验作为商品加以策划的能力，已成为决定青年创业成败的核心变量。\n\n归根结底，咖啡厅创业因较低的资本投入和进入壁垒而对青年颇具吸引力，但要确保其可持续性，则需要市场分析、空间策划、顾客管理等综合经营能力作为支撑。进一步而言，咖啡厅文化的成熟超越了消费形态的变化本身，它揭示了青年们重新确立劳动与人生意义的过程，从这个角度来说，也具有深刻的社会意涵。",
    "vocab": [
      {
        "term": "진입 장벽",
        "reading": "jin-ib jang-byeok",
        "pos": "名词",
        "meaning": "进入壁垒",
        "example": "높은 초기 비용은 청년 창업의 진입 장벽으로 작용한다."
      },
      {
        "term": "포화 상태",
        "reading": "po-hwa sang-tae",
        "pos": "名词",
        "meaning": "饱和状态",
        "example": "업계는 커피 시장이 이미 포화 상태에 이르렀다고 본다."
      },
      {
        "term": "창출",
        "reading": "chang-chul",
        "pos": "名词",
        "meaning": "创造、创出（多与수익、일자리搭配）",
        "example": "카페 운영을 통해 안정적인 수익을 창출하는 것이 목표다."
      },
      {
        "term": "만연하다",
        "reading": "man-yeon-ha-da",
        "pos": "形容词",
        "meaning": "（消极现象）普遍存在、蔓延",
        "example": "청년층에서 고용 불안이 만연해지고 있다."
      },
      {
        "term": "내몰리다",
        "reading": "nae-mol-li-da",
        "pos": "动词",
        "meaning": "被推向、被迫陷入（不利处境）",
        "example": "자본력이 부족한 창업자는 가격 경쟁에 내몰리기 쉽다."
      },
      {
        "term": "규모의 경제",
        "reading": "gyu-mo-ui gyeong-je",
        "pos": "名词",
        "meaning": "规模经济",
        "example": "대형 브랜드는 규모의 경제를 바탕으로 낮은 가격을 유지한다."
      },
      {
        "term": "차별화",
        "reading": "cha-byeol-hwa",
        "pos": "名词",
        "meaning": "差异化",
        "example": "생존을 위해서는 메뉴와 공간의 차별화가 필수적이다."
      },
      {
        "term": "시그니처 메뉴",
        "reading": "si-geu-ni-cheo mye-nyu",
        "pos": "名词",
        "meaning": "招牌特色菜单",
        "example": "지역 특산물을 활용한 시그니처 메뉴가 손님을 끌어모은다."
      },
      {
        "term": "재정립",
        "reading": "jae-jeong-rip",
        "pos": "名词",
        "meaning": "重新确立、再定义",
        "example": "이 변화는 청년 노동의 가치를 재정립하는 계기가 된다."
      },
      {
        "term": "함의",
        "reading": "ham-ui",
        "pos": "名词",
        "meaning": "（深层的）含义、意涵",
        "example": "카페 문화의 성숙은 사회적으로 깊은 함의를 지닌다."
      }
    ],
    "questions": [
      {
        "prompt": "이 글의 중심 내용으로 가장 적절한 것은 무엇인가?",
        "options": [
          "한국 카페 시장의 성장 배경과 청년 창업의 기회와 과제를 분석한 글",
          "프랜차이즈 커피 브랜드의 마케팅 전략을 집중적으로 소개한 글",
          "정부의 청년 창업 지원 정책의 성과를 찬양하기 위해 쓴 글",
          "커피 소비가 청년층 건강에 미치는 영향을 설명한 글"
        ],
        "answer": 0,
        "explain": "全文结构：第1段说明卡啡文化成长与扩张背景（폭발적인 확장），第2段论述青年创业的机会（진입 장벽은 한층 낮아졌다），第3段指出竞争与歇业风险（폐업률 역시 상당한 수준），第4、5段提出差异化战略及社会意涵。选项①完整覆盖主线；②③④均只涉及局部信息或文中未提及（如健康影响、单纯歌颂政策）。"
      },
      {
        "prompt": "청년층이 카페 창업을 새로운 대안으로 선택하게 된 배경으로, 글의 내용과 일치하지 않는 것은?",
        "options": [
          "대기업 취업의 문이 좁아지고 고용 불안이 만연해졌기 때문이다.",
          "자신만의 공간을 꾸미며 수익을 창출하는 삶의 방식이 매력적이기 때문이다.",
          "정부와 지자체의 지원으로 창업의 진입 장벽이 낮아졌기 때문이다.",
          "카페 창업은 다른 업종에 비해 폐업 위험이 전혀 없기 때문이다."
        ],
        "answer": 3,
        "explain": "第2段明确给出三个背景：대기업 취업의 문이 좁아지고 고용 불안이 만연해지면서（①）、자신만의 공간을 직접 꾸미며 수익을 창출하는 삶의 방식（②）、정부와 지방자치단체의 정책으로 진입 장벽이 낮아졌다（③）。而第3段写明 신규 창업 점포의 폐업률 역시 상당한 수준을 기록하고 있다，说明歇业风险很高，④的毫无歇业风险与原文直接矛盾，故选④。"
      },
      {
        "prompt": "글에서 언급하지 않은 차별화 전략은 무엇인가?",
        "options": [
          "지역 특산물을 활용한 시그니처 메뉴의 개발",
          "독서 모임·전시회·라이브 공연 등 콘텐츠 결합형 운영",
          "대형 프랜차이즈와 동일한 메뉴를 더 낮은 가격에 판매하는 방식",
          "친환경 포장재 도입과 반복 사용 컵 할인"
        ],
        "answer": 2,
        "explain": "第4段列举的差异化策略包括：지역 특산물을 활용한 시그니처 메뉴의 개발（①）、독서 모임·전시회·라이브 공연 등 콘텐츠 결합형 운영（③）、친환경 포장재 도입과 반복 사용 컵 할인（④）。而第3段指出青年创业者 가격 경쟁에 내몰리기 쉽다，即与大型品牌打价格战正是应避免的困境，②既未被提及也与全文论点相悖。"
      },
      {
        "prompt": "마지막 문단의 내용과 일치하는 것은 무엇인가?",
        "options": [
          "카페 창업은 초기 자본이 적게 들어 성공이 보장된다.",
          "카페 창업의 지속 가능성을 위해서는 종합적인 경영 역량이 요구된다.",
          "카페 문화의 성숙은 단지 음료 소비 증가를 의미할 뿐이다.",
          "청년 창업자는 프랜차이즈에 가맹하는 것이 유일한 생존 전략이다."
        ],
        "answer": 1,
        "explain": "第5段原文：지속 가능성을 확보하기 위해서는 시장 분석, 공간 기획, 고객 관리에 이르는 종합적인 경영 역량이 뒷받침되어야 한다，与②一致。①与第3段 폐업률 역시 상당한 수준 相矛盾，属于过度推断；③与 소비 양상의 변화를 넘어（超越消费变化本身）相矛盾；④文中并未提出加盟连锁是唯一出路，反而强调差异化经营，故选②。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "한국의 카페 문화는 지난 20여 년간 눈부신 성장을 거듭해 왔다. 통계청 자료에 따르면 국내 커피 전문점의 수는 2000년대 초반 수천 곳 수준에 불과했으나, 2020년대에 들어서는 10만 곳을 훌쩍 넘어선 것으로 집계되었다. 이처럼 폭발적인 확장이 가능했던 배경에는 1인 가구의 증가, 커피에 대한 소비 성향의 변화, 그리고 카페를 단순한 음료 판매 공간이 아닌 사교·업무·여가가 결합된 복합 문화 공간으로 인식하는 사회적 변화가 자리하고 있다.",
          "translation": "近二十年来，韩国的咖啡厅文化实现了令人瞩目的发展。据统计厅资料，国内咖啡专营店的数量在2000年代初仅有数千家，而进入2020年代后已突破10万家。这种爆发式扩张之所以成为可能，背后存在着单人家庭的增加、咖啡消费倾向的变化，以及社会大众把咖啡厅视为集社交、办公、休闲于一体的复合文化空间而非单纯饮品销售空间的观念转变。",
          "tips": [
            "“통계청 자료에 따르면 … 집계되었다”：-에 따르면 引出数据来源，主句用被动式 집계되었다 收尾，阅读时抓住“数据来源→数据内容”的信息链条即可快速定位细节题。",
            "末句为 A가 아닌 B 的对比结构（단순한 음료 판매 공간이 아닌 … 복합 문화 공간），并列举三个并列原因（증가·변화·변화），点明咖啡厅功能定位的转变，是本段核心论点。"
          ]
        },
        {
          "text": "특히 주목할 점은 카페 창업 주체 가운데 상당한 비중을 차지하는 것이 청년층이라는 사실이다. 대기업 취업의 문이 좁아지고 고용 불안이 만연해지면서, 많은 젊은이들이 남의 조직에 소속되기보다 자신만의 공간을 직접 꾸미며 수익을 창출하는 삶의 방식을 새로운 대안으로 떠올렸다. 여기에 정부와 지방자치단체가 임대료 지원, 창업 자금 융자, 창업 교육 프로그램 운영 등 다양한 정책을 펼치면서 청년 창업의 진입 장벽은 한층 낮아졌다.",
          "translation": "尤其值得注意的是，在咖啡厅创业主体中青年群体占了相当大的比重。随着进入大企业就业的门路变窄、雇佣不安情绪普遍蔓延，许多年轻人与其隶属于他人的组织，更倾向于选择亲自打造属于自己的空间并创造收益的生活方式，将其视为新的人生替代方案。加之政府和地方自治团体推行租金支持、创业资金贷款、创业教育项目运营等多种政策，青年创业的进入壁垒进一步降低。",
          "tips": [
            "长句主干：많은 젊은이들이 … 삶의 방식을 새로운 대안으로 떠올렸다；其中 -기보다 表示比较取舍，前面从句描述被舍弃的选项。",
            "末句 여기에 承接上文追加新原因（政策因素），与前面的就业环境因素形成“个人动机＋外部支持”的双重因果论证。"
          ]
        },
        {
          "text": "그러나 기회의 문이 열린 만큼 경쟁의 강도 또한 거세졌다. 업계에서는 카페 시장이 이미 포화 상태에 이르렀다는 진단이 나오는 가운데, 신규 창업 점포의 폐업률 역시 상당한 수준을 기록하고 있다. 특히 프랜차이즈 대형 브랜드가 규모의 경제를 바탕으로 낮은 가격과 균일한 품질을 내세워 시장을 장악하는 상황에서, 자본력과 브랜드 인지도가 부족한 청년 창업자는 가격 경쟁에 내몰리기 쉽다.",
          "translation": "然而，机会之门开启的同时，竞争的激烈程度也随之加剧。业界普遍诊断认为咖啡厅市场已趋于饱和，与此同时，新开业店铺的歇业率也居高不下。特别是大型连锁品牌依托规模经济，以低价和均一品质掌控市场，在这种形势下，资金实力和品牌认知度不足的青年创业者很容易被迫卷入价格竞争。",
          "tips": [
            "-는 가운데 表示“在……的背景下”，将市场饱和与高歇业率两种消极现象并列引出，注意与 역시 构成的递进关系。",
            "本段以 그러나 开头，与前段形成“机会—风险”的转折对照，是全文论证的关键反转点，也是考题最爱设置的细节出处。"
          ]
        },
        {
          "text": "이에 따라 생존 전략으로서의 차별화가 그 어느 때보다 강조되고 있다. 성공 사례를 분석해 보면, 지역 특산물을 활용한 시그니처 메뉴의 개발, 독서 모임·전시회·라이브 공연 등 콘텐츠 결합형 운영, 친환경 포장재 도입과 반복 사용 컵 할인 등이 두드러지게 나타난다. 요컨대 커피 그 자체보다 카페가 제공하는 경험 전체를 하나의 상품으로 기획하는 능력이 청년 창업의 성패를 가르는 핵심 변수로 자리 잡은 것이다.",
          "translation": "因此，作为生存战略的差异化受到前所未有的强调。分析成功案例可以发现，利用地方特产开发招牌菜单、结合读书会、展览、现场演出等内容的复合型经营、引入环保包装材料和自带杯折扣等做法尤为突出。换言之，比起咖啡本身，将咖啡厅所提供的整体体验作为商品加以策划的能力，已成为决定青年创业成败的核心变量。",
          "tips": [
            "本段呈“总—分—总”结构：首句提出 차별화，中间列举三种具体策略（对应细节题高频出处），末句 요컨대 引出归纳总结。",
            "핵심 변수란 성패를 좌우하는 결정적 요인을 뜻하며，요컨대 后的句子即为全段主旨句。"
          ]
        },
        {
          "text": "결국 카페 창업은 비교적 낮은 자본과 진입 장벽 덕분에 청년에게 매력적인 선택지처럼 보이지만, 지속 가능성을 확보하기 위해서는 시장 분석, 공간 기획, 고객 관리에 이르는 종합적인 경영 역량이 뒷받침되어야 한다. 나아가 카페 문화의 성숙은 소비 양상의 변화를 넘어, 청년들이 노동과 삶의 의미를 스스로 재정립해 가는 과정을 드러낸다는 점에서 사회적으로도 깊은 함의를 지닌다고 하겠다.",
          "translation": "归根结底，咖啡厅创业因较低的资本投入和进入壁垒而对青年颇具吸引力，但要确保其可持续性，则需要市场分析、空间策划、顾客管理等综合经营能力作为支撑。进一步而言，咖啡厅文化的成熟超越了消费形态的变化本身，它揭示了青年们重新确立劳动与人生意义的过程，从这个角度来说，也具有深刻的社会意涵。",
          "tips": [
            "…지만 构成让步转折：先承认创业的吸引力，再强调可持续经营所需的综合能力，警惕选项中“成功得到保证”一类过度推断。",
            "나아가 表示话题递进，从经营层面上升到社会层面（재정립、함의），是理解全文立意的收束句，常作为主旨推断题依据。"
          ]
        }
      ]
    }
  },
  {
    "title": "한강 르네상스와 도시 재생",
    "body": "2007년 서울특별시가 추진한 '한강 르네상스'는 강을 단순한 물리적 경계가 아니라 도시의 경쟁력을 회복하는 핵심 자원으로 재인식한 대표적 도시 정책이다. 이 사업은 강변 공간을 생태·문화·경제가 융합하는 복합 공간으로 탈바꿈시키는 것을 목표로 삼았으며, 이후 전국 각지로 확산된 도시 재생 논의의 출발점이 되었다는 평가를 받는다.\n\n한강 르네상스의 구체적 성과는 강변 공원의 자연화에서 찾을 수 있다. 망원한강공원의 인공 잔디밭을 생태 연못과 갈대밭으로 복원한 사례는 시민에게 휴식 공간을 제공하는 동시에 멸종 위기에 처한 생물의 서식처를 확보했다. 또한 반포한강공원과 여의도 시민공원은 음악 축제, 야외 도서관 등 문화 프로그램을 상시화하여 강변을 도시의 일상적 생활 무대로 만들었다.\n\n주목할 점은 이 정책이 기존의 하천 개발 패러다임과 구별된다는 것이다. 과거의 물 관리가 홍수 방지와 토지 개발에 집중했다면, 한강 르네상스는 치수(治水)와 친수(親水)의 조화를 강조했다. 즉 강은 막고 다루는 대상이 아니라 시민의 삶과 도시 경제를 잇는 매개로 전환한 것이다.\n\n정책 효과는 경제적 차원에서도 나타났다. 강변 지역의 토지 이용 가치가 상승하고, 마리나와 카페 거리 등 새로운 상업 시설이 입지하면서 일자리와 세수가 증가했다. 그러나 이러한 변화는 양면적이다. 임대료 상승과 투기로 인해 원주민과 소규모 자영업자가 밀려나는 젠트리피케이션이 발생하면, 재생의 성과가 일부 계층의 이익으로 귀결될 위험이 있다.\n\n이에 따라 최근의 도시 재생은 물리적 정비보다 지역 공동체와 거주 환경의 지속 가능성을 우선한다. 시민이 계획 단계부터 참여하는 주민 주도 방식과 역사·기억을 보존하는 접근이 강조되는 이유이다. 결국 한강 르네상스의 진정한 유산은 그것이 만들어 낸 공원 자체가 아니라, 도시 공간을 누구를 위해 어떻게 만들 것인가를 묻는 원칙을 확립한 데 있다.",
    "translation": "2007年首尔市推进的“汉江复兴”是把汉江从单纯的空间界线重新认识为恢复城市竞争力的核心资源的代表性城市政策。该事业以将江边空间蜕变为生态、文化、经济相融合的复合空间为目标，被评价为此后扩展至全国各地的城市再生讨论的出发点。\n\n汉江复兴的具体成果可以在江边公园的自然化中找到。将望远汉江公园的人工草坪复原为生态池塘和芦苇地的案例，在为市民提供休憩空间的同时，也确保了濒危生物的栖息地。此外，盘浦汉江公园和汝矣岛市民公园常态化举办音乐节、户外图书馆等文化节目，使江边成为城市的日常生活舞台。\n\n值得注意的是，该政策与既有的河流开发范式有所区别。过去的水管理集中于防洪和土地开发，而汉江复兴则强调治水与亲水的调和。也就是说，汉江不再是单纯的治理对象，而转变为连接市民生活与城市经济的媒介。\n\n政策效果也体现在经济层面。江边地区的土地利用价值上升，游艇码头和咖啡街等新商业设施入驻，就业和税收随之增加。然而这种变化具有两面性：若因租金上涨和投机导致原住民和小型个体户被排挤的绅士化现象出现，再生的成果就有沦为部分阶层利益的风险。\n\n因此，最近的城市再生将地区共同体和居住环境的可持续性置于物理性整备之前。这也是强调市民从规划阶段就参与的居民主导方式、以及保存历史与记忆的做法的原因。归根结底，汉江复兴真正的遗产不在于其建成的公园本身，而在于确立了“城市空间为谁、如何建造”这一追问的原则。",
    "vocab": [
      {
        "term": "추진하다",
        "reading": "chujinhada",
        "pos": "동사(动词)",
        "meaning": "推进；推行",
        "example": "서울시는 2007년에 한강 르네상스 사업을 추진하였다."
      },
      {
        "term": "경계",
        "reading": "gyeonggye",
        "pos": "명사(名词)",
        "meaning": "界线；边界",
        "example": "과거의 한강은 단순한 물리적 경계로 인식되었다."
      },
      {
        "term": "탈바꿈(하다)",
        "reading": "talbakkom(hada)",
        "pos": "명사/동사(名词/动词)",
        "meaning": "蜕变；转变",
        "example": "낡은 하천 부지가 생태 공원으로 탈바꿈했다."
      },
      {
        "term": "복원(하다)",
        "reading": "bogwon(hada)",
        "pos": "명사/동사(名词/动词)",
        "meaning": "复原；修复",
        "example": "인공 잔디밭이 생태 연못으로 복원되었다."
      },
      {
        "term": "서식처",
        "reading": "seosikcheo",
        "pos": "명사(名词)",
        "meaning": "栖息地",
        "example": "갈대밭은 멸종 위기 조류의 서식처가 되었다."
      },
      {
        "term": "상시화하다",
        "reading": "sangsihwahada",
        "pos": "동사(动词)",
        "meaning": "使常态化；固定化",
        "example": "공원에서는 문화 행사를 상시화하고 있다."
      },
      {
        "term": "친수(親水)",
        "reading": "chinsu",
        "pos": "명사(名词)",
        "meaning": "亲水（亲近水边空间的规划理念）",
        "example": "친수 공간의 확보가 이번 계획의 핵심 과제이다."
      },
      {
        "term": "매개",
        "reading": "maegae",
        "pos": "명사(名词)",
        "meaning": "媒介；桥梁",
        "example": "강은 시민의 삶과 경제를 잇는 매개가 되었다."
      },
      {
        "term": "귀결되다",
        "reading": "gwigyeoldoeda",
        "pos": "동사(动词)",
        "meaning": "归结为；最终导致",
        "example": "재생의 성과가 일부 계층의 이익으로 귀결될 수 있다."
      },
      {
        "term": "젠트리피케이션",
        "reading": "jenteuripikeisyeon",
        "pos": "명사(名词)",
        "meaning": "绅士化；士绅化",
        "example": "강변 재개발로 인해 젠트리피케이션이 진행되었다."
      }
    ],
    "questions": [
      {
        "prompt": "다음 중 제1단락의 내용과 일치하는 것은?",
        "options": [
          "한강 르네상스는 2007년 이전부터 추진되었다.",
          "한강 르네상스는 도시 재생 논의의 출발점이 되었다.",
          "한강 르네상스는 강을 단순한 경계로만 인식했다.",
          "한강 르네상스는 다른 지역으로 확산되지 못했다."
        ],
        "answer": 1,
        "explain": "依据首段末句「이후 전국 각지로 확산된 도시 재생 논의의 출발점이 되었다는 평가를 받는다」，汉江复兴被评价为城市再生讨论的出发点，故选第2项。第1项与「2007년에 추진」矛盾；第3项与「단순한 경계가 아니라」相反；第4项与「전국 각지로 확산」相悖。"
      },
      {
        "prompt": "글쓴이가 설명하는 한강 르네상스와 과거의 물 관리의 차이로 가장 적절한 것은?",
        "options": [
          "과거에는 치수와 친수의 조화를 강조했다.",
          "과거에는 생태 연못 조성을 우선했다.",
          "과거에는 홍수 방지와 토지 개발에 집중했다.",
          "과거에는 시민 참여를 제도화했다."
        ],
        "answer": 2,
        "explain": "第3段「과거의 물 관리가 홍수 방지와 토지 개발에 집중했다면, 한강 르네상스는 치수와 친수의 조화를 강조했다」以对比句式区分新旧范式，选项3正确。选项1、4是汉江复兴一方的做法，属张冠李戴；选项2文中未提及。"
      },
      {
        "prompt": "제4단락에서 글쓴이가 지적하는 재생 정책의 문제점은?",
        "options": [
          "강변 지역의 토지 이용 가치가 하락하는 점",
          "새로운 상업 시설이 입지하지 않는 점",
          "일자리와 세수가 감소하는 점",
          "젠트리피케이션으로 재생의 성과가 일부 계층의 이익으로 귀결될 위험이 있는 점"
        ],
        "answer": 3,
        "explain": "第4段后半「젠트리피케이션이 발생하면, 재생의 성과가 일부 계층의 이익으로 귀결될 위험이 있다」直接点明风险，对应选项4。选项1、2、3均与该段「토지 이용 가치가 상승」「상업 시설이 입지」「일자리와 세수가 증가」的正面表述相反。"
      },
      {
        "prompt": "이 글의 중심 내용으로 가장 적절한 것은?",
        "options": [
          "한강 르네상스의 유산은 물리적 공원 조성 그 자체에 있다.",
          "도시 재생의 핵심은 공간을 누구를 위해 어떻게 만들 것인가를 묻는 원칙의 확립이다.",
          "젠트리피케이션 때문에 한강 르네상스는 실패한 정책이다.",
          "물 관리는 도시 경제와 무관하다."
        ],
        "answer": 1,
        "explain": "末段结论句「공원 자체가 아니라, 도시 공간을 누구를 위해 어떻게 만들 것인가를 묻는 원칙을 확립한 데 있다」为全文主旨，对应选项2。选项1与结论的‘~아니라’结构恰好相反；选项3过度引申，文中只提出风险而非断言失败；选项4文中未涉及。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "2007년 서울특별시가 추진한 '한강 르네상스'는 강을 단순한 물리적 경계가 아니라 도시의 경쟁력을 회복하는 핵심 자원으로 재인식한 대표적 도시 정책이다. 이 사업은 강변 공간을 생태·문화·경제가 융합하는 복합 공간으로 탈바꿈시키는 것을 목표로 삼았으며, 이후 전국 각지로 확산된 도시 재생 논의의 출발점이 되었다는 평가를 받는다.",
          "translation": "2007年首尔市推进的“汉江复兴”是把汉江从单纯的空间界线重新认识为恢复城市竞争力的核心资源的代表性城市政策。该事业以将江边空间蜕变为生态、文化、经济相融合的复合空间为目标，被评价为此后扩展至全国各地的城市再生讨论的出发点。",
          "tips": [
            "首句为主旨句：‘~아니라 ~하는 핵심 자원으로 재인식한’构成否定—肯定对照，奠定全文基调。",
            "末句‘~되었다는 평가를 받는다’为间接引语，表明这是作者转述的社会评价而非个人断言。"
          ]
        },
        {
          "text": "한강 르네상스의 구체적 성과는 강변 공원의 자연화에서 찾을 수 있다. 망원한강공원의 인공 잔디밭을 생태 연못과 갈대밭으로 복원한 사례는 시민에게 휴식 공간을 제공하는 동시에 멸종 위기에 처한 생물의 서식처를 확보했다. 또한 반포한강공원과 여의도 시민공원은 음악 축제, 야외 도서관 등 문화 프로그램을 상시화하여 강변을 도시의 일상적 생활 무대로 만들었다.",
          "translation": "汉江复兴的具体成果可以在江边公园的自然化中找到。将望远汉江公园的人工草坪复原为生态池塘和芦苇地的案例，在为市民提供休憩空间的同时，也确保了濒危生物的栖息地。此外，盘浦汉江公园和汝矣岛市民公园常态化举办音乐节、户外图书馆等文化节目，使江边成为城市的日常生活舞台。",
          "tips": [
            "‘~는 동시에 ~를 확보했다’为并列结构，揭示生态修复兼具休憩功能与生物多样性功能的双重效果。",
            "注意‘상시화하여’中的连接语尾‘-아/어서’，此处表示手段，即通过常态化文化节目实现空间转型。"
          ]
        },
        {
          "text": "주목할 점은 이 정책이 기존의 하천 개발 패러다임과 구별된다는 것이다. 과거의 물 관리가 홍수 방지와 토지 개발에 집중했다면, 한강 르네상스는 치수(治水)와 친수(親水)의 조화를 강조했다. 즉 강은 막고 다루는 대상이 아니라 시민의 삶과 도시 경제를 잇는 매개로 전환한 것이다.",
          "translation": "值得注意的是，该政策与既有的河流开发范式有所区别。过去的水管理集中于防洪和土地开发，而汉江复兴则强调治水与亲水的调和。也就是说，汉江不再是单纯的治理对象，而转变为连接市民生活与城市经济的媒介。",
          "tips": [
            "‘과거의 물 관리가 ~했다면, 한강 르네상스는 ~을 강조했다’为典型的对比论证， ‘-다면’是划分新旧范式的分界信号。",
            "‘즉’引出同义解释句，是把握作者核心观点的关键标记词。"
          ]
        },
        {
          "text": "정책 효과는 경제적 차원에서도 나타났다. 강변 지역의 토지 이용 가치가 상승하고, 마리나와 카페 거리 등 새로운 상업 시설이 입지하면서 일자리와 세수가 증가했다. 그러나 이러한 변화는 양면적이다. 임대료 상승과 투기로 인해 원주민과 소규모 자영업자가 밀려나는 젠트리피케이션이 발생하면, 재생의 성과가 일부 계층의 이익으로 귀결될 위험이 있다.",
          "translation": "政策效果也体现在经济层面。江边地区的土地利用价值上升，游艇码头和咖啡街等新商业设施入驻，就业和税收随之增加。然而这种变化具有两面性：若因租金上涨和投机导致原住民和小型个体户被排挤的绅士化现象出现，再生的成果就有沦为部分阶层利益的风险。",
          "tips": [
            "‘그러나’之后是转折重点，作者由正面效果转向政策副作用，此类转折处常为出题点。",
            "‘~로 귀결될 위험이 있다’用条件句‘-면’表述假设性风险，体现作者对政策成效的保留态度，切勿误读为已发生的失败。"
          ]
        },
        {
          "text": "이에 따라 최근의 도시 재생은 물리적 정비보다 지역 공동체와 거주 환경의 지속 가능성을 우선한다. 시민이 계획 단계부터 참여하는 주민 주도 방식과 역사·기억을 보존하는 접근이 강조되는 이유이다. 결국 한강 르네상스의 진정한 유산은 그것이 만들어 낸 공원 자체가 아니라, 도시 공간을 누구를 위해 어떻게 만들 것인가를 묻는 원칙을 확립한 데 있다.",
          "translation": "因此，最近的城市再生将地区共同体和居住环境的可持续性置于物理性整备之前。这也是强调市民从规划阶段就参与的居民主导方式、以及保存历史与记忆的做法的原因。归根结底，汉江复兴真正的遗产不在于其建成的公园本身，而在于确立了“城市空间为谁、如何建造”这一追问的原则。",
          "tips": [
            "‘이에 따라’承接上文引出对策，标志论述由‘问题—对策’结构过渡到结论。",
            "末句‘~아니라 ~데 있다’的否定—肯定句式点明全文结论，是中心思想题的核心依据。"
          ]
        }
      ]
    }
  },
  {
    "title": "김치의 과학과 세계화",
    "body": "김치는 단순한 발효 식품을 넘어 한국의 자연환경과 역사가 빚어낸 과학적 산물이다. 겨울이 길고 신선한 채소를 구하기 어려운 한반도의 기후 조건에서 채소를 장기간 보존하려는 절임과 발효 기술이 발달했다. 소금에 절인 채소는 수분 활성도를 낮추고 유해 미생물의 생장을 억제하며, 저온에서 젖산균이 유기산을 생성하면서 보존성과 풍미를 동시에 높인다.\n\n발효 초기에는 다양한 미생물이 관여하지만, 산소가 줄고 산도가 높아지면 Leuconostoc mesenteroides와 Lactobacillus plantarum 같은 젖산균이 우세 종이 된다. 이들은 당을 분해하여 젖산, 아세트산, 이산화탄소 등을 만들고 pH를 낮춰 병원성 미생물을 억제한다. 김치의 톡 쏘는 탄산감은 이산화탄소에서, 신맛은 유기산에서 비롯되며, 젓갈·마늘·생강 등 양념은 미생물의 생장과 효소 작용에 복합적으로 영향을 준다.\n\n영양학적으로 김치는 비타민과 식이섬유, 유산균을 공급하는 식품이다. 발효 과정에서 비타민 B군과 유기산 함량이 증가하고, 유산균은 장내 미생물 균총을 개선하는 데 기여할 수 있다. 다만 나트륨 함량이 높고 매운맛이 강해 위장 질환이 있는 사람에게는 주의가 필요하다. 항산화·항비만 효과에 대한 연구 결과가 축적되고 있으나, 효과는 개인의 건강 상태와 섭취량에 따라 달라질 수 있다.\n\n세계화 과정에서 김치는 국제식품규격위원회(Codex)의 규격 채택과 김장 문화의 유네스코 무형문화유산 등재를 통해 제도적·문화적 인정을 받았다. 한류와 K-food 열풍은 김치 수출과 소비 확대에 기여했지만, 명칭 논쟁과 맛의 표준화 문제, 저온 유통과 물류 비용 같은 과제도 남겼다. 각국 소비자는 매운맛과 감칠맛, 산도와 숙성도에서 서로 다른 선호를 보이므로, 단일한 ‘세계 김치’보다 지역별 맞춤형 제품 전략이 요구된다.\n\n앞으로 김치의 과학과 세계화는 미생물 군집 분석, 스타터 종균 개발, 저염 발효, 스마트 포장 기술을 통해 더 정교해질 전망이다. 동시에 세계화가 김치의 기원과 다양성을 훼손하지 않도록 전통과 혁신을 균형 있게 결합해야 한다. 김치는 한국의 발효 지혜를 세계와 공유하는 대표 사례라 할 수 있다.",
    "translation": "泡菜不仅是单纯的发酵食品，更是韩国的自然环境与历史造就的科学产物。在冬季漫长、难以获得新鲜蔬菜的朝鲜半岛气候条件下，为长期保存蔬菜而发展出腌制与发酵技术。盐腌蔬菜降低水分活度、抑制有害微生物生长；在低温下乳酸菌生成有机酸，同时提高保存性与风味。\n\n发酵初期有多种微生物参与，但当氧气减少、酸度升高后，明串珠菌和植物乳杆菌等乳酸菌成为优势种。它们分解糖类，生成乳酸、醋酸、二氧化碳等，降低pH，抑制病原微生物。泡菜刺激的碳酸感来自二氧化碳，酸味来自有机酸；虾酱、大蒜、生姜等调料复合地影响微生物生长与酶作用。\n\n从营养学看，泡菜是提供维生素、膳食纤维和乳酸菌的食品。发酵过程中B族维生素和有机酸含量增加，乳酸菌可能有助于改善肠道微生物菌群。但钠含量高、辣味强，胃肠疾病患者需注意。关于抗氧化、抗肥胖效果的研究正在积累，但效果会因个人健康状况和摄入量而异。\n\n在全球化过程中，泡菜通过国际食品法典委员会采纳规格、以及越冬泡菜文化列入联合国教科文组织非物质文化遗产，获得制度与文化认可。韩流与K-food热潮促进了泡菜出口和消费扩大，但也留下名称争议、口味标准化、低温流通与物流成本等课题。各国消费者对辣味、鲜味、酸度和熟成度偏好不同，因此需要地区定制产品战略，而非单一的“世界泡菜”。\n\n未来泡菜的科学与全球化有望通过微生物群落分析、发酵剂菌种开发、低盐发酵、智能包装技术变得更加精细。同时，应平衡结合传统与创新，使全球化不损害泡菜的起源与多样性。泡菜可说是与世界共享韩国发酵智慧的代表案例。",
    "vocab": [
      {
        "term": "발효",
        "reading": "balhyo",
        "pos": "명사",
        "meaning": "发酵",
        "example": "김치는 채소의 발효를 통해 만들어진다."
      },
      {
        "term": "절임",
        "reading": "jeorim",
        "pos": "명사",
        "meaning": "腌制",
        "example": "소금 절임은 채소의 수분을 조절한다."
      },
      {
        "term": "유산균",
        "reading": "yusan-gyun",
        "pos": "명사",
        "meaning": "乳酸菌",
        "example": "유산균은 장내 환경을 개선하는 데 도움을 준다."
      },
      {
        "term": "산도",
        "reading": "sando",
        "pos": "명사",
        "meaning": "酸度",
        "example": "발효가 진행되면 김치의 산도가 높아진다."
      },
      {
        "term": "미생물",
        "reading": "misaengmul",
        "pos": "명사",
        "meaning": "微生物",
        "example": "미생물의 활동이 김치의 풍미를 결정한다."
      },
      {
        "term": "보존성",
        "reading": "bojonsong",
        "pos": "명사",
        "meaning": "保存性",
        "example": "저온 발효는 김치의 보존성을 높인다."
      },
      {
        "term": "풍미",
        "reading": "pungmi",
        "pos": "명사",
        "meaning": "风味",
        "example": "양념은 김치의 풍미를 더욱 풍부하게 만든다."
      },
      {
        "term": "식이섬유",
        "reading": "sigi-seomyu",
        "pos": "명사",
        "meaning": "膳食纤维",
        "example": "김치에는 식이섬유가 풍부하다."
      },
      {
        "term": "표준화",
        "reading": "pyojunhwa",
        "pos": "명사",
        "meaning": "标准化",
        "example": "맛의 표준화는 김치 세계화의 과제 중 하나다."
      },
      {
        "term": "세계화",
        "reading": "segyehwa",
        "pos": "명사",
        "meaning": "全球化",
        "example": "김치의 세계화는 문화 교류를 촉진한다."
      }
    ],
    "questions": [
      {
        "prompt": "김치 발효에서 산소가 줄고 산도가 높아지면 우세해지는 미생물은?",
        "options": [
          "Leuconostoc mesenteroides와 Lactobacillus plantarum 같은 젖산균",
          "발효 초기의 호기성 세균",
          "효모와 곰팡이",
          "대장균과 병원성 미생물"
        ],
        "answer": 0,
        "explain": "둘째 문단에 초기에는 다양한 미생물이 관여하지만 산소가 줄고 산도가 높아지면 Leuconostoc mesenteroides와 Lactobacillus plantarum 같은 젖산균이 우세 종이 된다고 했다."
      },
      {
        "prompt": "김치의 탄산감과 신맛을 만드는 주된 물질을 바르게 연결한 것은?",
        "options": [
          "탄산감-이산화탄소, 신맛-유기산",
          "탄산감-유기산, 신맛-이산화탄소",
          "탄산감-나트륨, 신맛-식이섬유",
          "탄산감-젓갈, 신맛-마늘"
        ],
        "answer": 0,
        "explain": "둘째 문단에서 톡 쏘는 탄산감은 이산화탄소에서, 신맛은 유기산에서 비롯된다고 명시했다."
      },
      {
        "prompt": "김치의 세계화에 대한 설명으로 맞는 것은?",
        "options": [
          "Codex 규격 채택과 김장 문화의 유네스코 등재로 제도적·문화적 인정을 받았다.",
          "명칭 논쟁과 맛 표준화 문제가 완전히 해결되었다.",
          "세계 모든 소비자가 같은 산도와 숙성도를 선호한다.",
          "저온 유통과 물류 비용 문제가 세계화로 모두 사라졌다."
        ],
        "answer": 0,
        "explain": "넷째 문단에서 Codex 규격 채택과 김장 문화 유네스코 등재를 언급했고, 명칭 논쟁·표준화·저온 유통은 남은 과제라고 했다."
      },
      {
        "prompt": "필자가 마지막 문단에서 강조하는 향후 과제는?",
        "options": [
          "미생물 군집 분석, 저염 발효 등 과학적 연구와 지역 맞춤형 세계화를 병행해야 한다.",
          "나트륨 함량을 더 높여 전통 맛을 강화해야 한다.",
          "전통을 버리고 단일한 세계 김치로 표준화해야 한다.",
          "김치를 박물관에 보존하고 연구를 중단해야 한다."
        ],
        "answer": 0,
        "explain": "다섯째 문단에서 미생물 군집 분석·스타터·저염 발효·스마트 포장으로 정교해질 전망이며, 전통과 혁신을 균형 있게 결합해야 한다고 강조했다."
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "김치는 단순한 발효 식품을 넘어 한국의 자연환경과 역사가 빚어낸 과학적 산물이다. 겨울이 길고 신선한 채소를 구하기 어려운 한반도의 기후 조건에서 채소를 장기간 보존하려는 절임과 발효 기술이 발달했다. 소금에 절인 채소는 수분 활성도를 낮추고 유해 미생물의 생장을 억제하며, 저온에서 젖산균이 유기산을 생성하면서 보존성과 풍미를 동시에 높인다.",
          "translation": "泡菜不仅是单纯的发酵食品，更是韩国的自然环境与历史造就的科学产物。在冬季漫长、难以获得新鲜蔬菜的朝鲜半岛气候条件下，为长期保存蔬菜而发展出腌制与发酵技术。盐腌蔬菜降低水分活度、抑制有害微生物生长；在低温下乳酸菌生成有机酸，同时提高保存性与风味。",
          "tips": [
            "长难句主干是“절임과 발효 기술이 발달했다”，前面“겨울이 길고 … 조건에서”是条件状语，“보존하려는”表目的。",
            "注意“억제하며”与“높인다”构成并列，说明盐腌和低温发酵的双重作用。"
          ]
        },
        {
          "text": "발효 초기에는 다양한 미생물이 관여하지만, 산소가 줄고 산도가 높아지면 Leuconostoc mesenteroides와 Lactobacillus plantarum 같은 젖산균이 우세 종이 된다. 이들은 당을 분해하여 젖산, 아세트산, 이산화탄소 등을 만들고 pH를 낮춰 병원성 미생물을 억제한다. 김치의 톡 쏘는 탄산감은 이산화탄소에서, 신맛은 유기산에서 비롯되며, 젓갈·마늘·생강 등 양념은 미생물의 생장과 효소 작용에 복합적으로 영향을 준다.",
          "translation": "发酵初期有多种微生物参与，但当氧气减少、酸度升高后，明串珠菌和植物乳杆菌等乳酸菌成为优势种。它们分解糖类，生成乳酸、醋酸、二氧化碳等，降低pH，抑制病原微生物。泡菜刺激的碳酸感来自二氧化碳，酸味来自有机酸；虾酱、大蒜、生姜等调料复合地影响微生物生长与酶作用。",
          "tips": [
            "“산소가 줄고 산도가 높아지면”是并列条件从句，主句为“젖산균이 우세 종이 된다”。",
            "“이들은 … 만들고 … 억제한다”是连动结构，说明乳酸菌的代谢与抑菌功能。"
          ]
        },
        {
          "text": "영양학적으로 김치는 비타민과 식이섬유, 유산균을 공급하는 식품이다. 발효 과정에서 비타민 B군과 유기산 함량이 증가하고, 유산균은 장내 미생물 균총을 개선하는 데 기여할 수 있다. 다만 나트륨 함량이 높고 매운맛이 강해 위장 질환이 있는 사람에게는 주의가 필요하다. 항산화·항비만 효과에 대한 연구 결과가 축적되고 있으나, 효과는 개인의 건강 상태와 섭취량에 따라 달라질 수 있다.",
          "translation": "从营养学看，泡菜是提供维生素、膳食纤维和乳酸菌的食品。发酵过程中B族维生素和有机酸含量增加，乳酸菌可能有助于改善肠道微生物菌群。但钠含量高、辣味强，胃肠疾病患者需注意。关于抗氧化、抗肥胖效果的研究正在积累，但效果会因个人健康状况和摄入量而异。",
          "tips": [
            "“다만”表示转折，引出泡菜的健康风险即高钠与强辣味。",
            "“축적되고 있으나 … 달라질 수 있다”先承认研究积累，再限定效果因人而异，论证更严谨。"
          ]
        },
        {
          "text": "세계화 과정에서 김치는 국제식품규격위원회(Codex)의 규격 채택과 김장 문화의 유네스코 무형문화유산 등재를 통해 제도적·문화적 인정을 받았다. 한류와 K-food 열풍은 김치 수출과 소비 확대에 기여했지만, 명칭 논쟁과 맛의 표준화 문제, 저온 유통과 물류 비용 같은 과제도 남겼다. 각국 소비자는 매운맛과 감칠맛, 산도와 숙성도에서 서로 다른 선호를 보이므로, 단일한 ‘세계 김치’보다 지역별 맞춤형 제품 전략이 요구된다.",
          "translation": "在全球化过程中，泡菜通过国际食品法典委员会采纳规格、以及越冬泡菜文化列入联合国教科文组织非物质文化遗产，获得制度与文化认可。韩流与K-food热潮促进了泡菜出口和消费扩大，但也留下名称争议、口味标准化、低温流通与物流成本等课题。各国消费者对辣味、鲜味、酸度和熟成度偏好不同，因此需要地区定制产品战略，而非单一的“世界泡菜”。",
          "tips": [
            "“제도적·문화적 인정”是抽象名词组合，概括Codex与UNESCO两项认可。",
            "“기여했지만 … 남겼다”形成让步转折，既肯定全球化成果，也指出遗留问题。"
          ]
        },
        {
          "text": "앞으로 김치의 과학과 세계화는 미생물 군집 분석, 스타터 종균 개발, 저염 발효, 스마트 포장 기술을 통해 더 정교해질 전망이다. 동시에 세계화가 김치의 기원과 다양성을 훼손하지 않도록 전통과 혁신을 균형 있게 결합해야 한다. 김치는 한국의 발효 지혜를 세계와 공유하는 대표 사례라 할 수 있다.",
          "translation": "未来泡菜的科学与全球化有望通过微生物群落分析、发酵剂菌种开发、低盐发酵、智能包装技术变得更加精细。同时，应平衡结合传统与创新，使全球化不损害泡菜的起源与多样性。泡菜可说是与世界共享韩国发酵智慧的代表案例。",
          "tips": [
            "“전망이다”表推测与展望，“해야 한다”表应然主张，构成未来方向的两层。",
            "“훼손하지 않도록”表否定目的，强调全球化须以保护起源和多样性为前提。"
          ]
        }
      ]
    }
  },
  {
    "title": "고령화와 돌봄 경제",
    "body": "고령화는 인구 구조의 변화를 넘어 사회적 재생산의 방식 자체를 재편하는 현상이다. 한국은 2025년 초고령사회 진입을 목전에 두고 있으며, 65세 이상 인구 비중은 20%를 넘어설 것으로 전망된다. 이와 함께 돌봄 수요는 의료·요양·주거·일상생활 지원 등 여러 영역에서 동시에 증가한다. 돌봄 경제란 이러한 돌봄 활동이 가족의 무상 노동과 공적 제도, 시장 서비스로 분화되면서 형성되는 생산·소비·고용의 총체를 뜻한다. 즉 돌봄은 더 이상 사적 영역의 문제가 아니라 경제적 자원 배분과 노동 시장에 직접 영향을 미치는 구조적 과제가 된다.\n\n수요 측면에서 돌봄 경제의 팽창은 만성질환 증가와 독거노인 비율 상승, 그리고 노인 빈곤과 결합되어 나타난다. 일상생활 수행 능력이 저하된 고령자는 식사·이동·위생·투약 관리와 같은 직접 돌봄을 필요로 하며, 인지 기능 저하가 동반되면 감독과 정서적 지원의 필요성도 커진다. 공급 측면에서는 가족 돌봄의 한계가 뚜렷해진다. 과거에는 여성의 무급 돌봄이 그 부담을 흡수했지만, 여성의 경제활동 참여 증가와 핵가족화, 저출산으로 인해 그 완충 능력이 약화되었다. 그 결과 돌봄 노동은 가족 내부에서 시장과 국가로 이전되며, 돌봄 인력의 부족과 돌봄 노동의 질 문제가 동시에 제기된다.\n\n돌봄 경제의 제도적 골격은 공적 장기요양보험과 지역사회 통합돌봄, 그리고 민간 요양·간병 시장이 결합된 혼합 체계로 설명된다. 공적 보험은 돌봄의 사회적 위험을 분산시키고 최소한의 접근성을 보장하지만, 급여 범위와 본인부담 수준을 둘러싼 갈등을 낳는다. 민간 시장은 선택과 효율을 강조하는 반면, 저소득층의 이용 장벽과 서비스 질의 격차를 심화시킬 수 있다. 특히 돌봄 노동은 감정 노동과 신체 노동이 결합된 일임에도 불구하고 숙련과 임금이 낮게 평가되는 경향이 있다. 따라서 돌봄 경제의 핵심 쟁점은 돌봄을 상품으로만 환원할 것인가, 사회적 권리와 노동의 존엄을 함께 고려할 것인가에 있다.\n\n정책적 과제는 재정 지속가능성, 돌봄 인력 확충, 그리고 기술 활용의 적절성이라는 세 축으로 요약된다. 인구 고령화가 심화될수록 장기요양 지출은 증가하지만, 세대 간 부담 분배에 대한 사회적 합의가 없으면 재정 압력은 정치적 갈등으로 전환된다. 돌봄 인력 확충을 위해서는 임금과 근로조건 개선, 경력 개발, 이주 노동자의 합법적 유입과 권리 보장이 함께 논의되어야 한다. 원격 모니터링, 인공지능 돌봄 로봇, 스마트 홈 기술은 노동 부담을 줄이고 자립을 연장할 수 있지만, 인간적 접촉을 대체한다고 가정할 경우 돌봄의 본질을 훼손할 위험이 있다. 기술은 보조 수단으로 설계되어야 하며, 돌봄 노동자의 판단과 관계 형성을 보완하는 방향으로 통합되어야 한다.\n\n결론적으로 돌봄 경제는 비용이 아니라 사회적 투자의 대상으로 재정의되어야 한다. 양질의 돌봄 서비스는 고령자의 자립과 가족 돌봄자의 노동 시장 참여를 가능하게 하며, 돌봄 일자리 자체도 고용을 창출한다. 동시에 돌봄의 사회화가 돌봄 노동의 저평가를 고착화하지 않도록 임금·권리·전문성의 재구성이 필요하다. 고령화 시대의 지속가능한 돌봄 체제는 국가, 시장, 가족, 지역사회가 책임을 분담하고 돌봄을 공적 인프라로 인식하는 사회적 합의 위에서만 구축될 수 있다.",
    "translation": "人口老龄化不仅是人口结构的变化，更是重塑社会再生产方式的现象。韩国即将于2025年进入超高龄社会，65岁以上人口比重预计将超过20%。与此同时，照护需求在医疗、疗养、居住、日常生活支持等多个领域同时增加。照护经济指这种照护活动分化为家庭无偿劳动、公共制度和市场服务的过程中所形成的生产、消费与就业的总和。即照护不再是私人领域的问题，而是直接影响经济资源配置和劳动力市场的结构性课题。\n\n在需求侧，照护经济的膨胀与慢性病增加、独居老人比例上升以及老年贫困相结合而出现。日常生活能力下降的高龄者需要饮食、移动、卫生、服药管理等直接照护，若伴随认知功能下降，监督和情感支持的需求也会增大。在供给侧，家庭照护的局限日益明显。过去女性的无偿照护吸收了该负担，但女性经济参与增加、核心家庭化、低生育率削弱了其缓冲能力。结果照护劳动从家庭内部转移到市场和国家，照护人力不足与照护劳动质量问题同时被提出。\n\n照护经济的制度骨架可解释为公共长期疗养保险、地区社会综合照护以及民间疗养·看护市场相结合的混合体系。公共保险分散照护的社会风险并保障最低限度的可及性，但围绕给付范围与个人负担水平产生矛盾。民间市场强调选择与效率，同时可能加深低收入群体的使用壁垒和服务质量差距。尤其照护劳动虽是情感劳动与身体劳动的结合，其熟练度和工资却往往被低估。因此照护经济的核心争点在于：是仅将照护还原为商品，还是同时考虑社会权利与劳动尊严。\n\n政策课题可概括为财政可持续性、照护人力扩充、技术利用适当性三大轴。人口老龄化越深，长期疗养支出越增加，但若没有关于代际负担分配的社会共识，财政压力会转化为政治矛盾。为扩充照护人力，须同时讨论工资与劳动条件改善、职业发展、移居劳动者的合法流入与权利保障。远程监测、人工智能照护机器人、智能家居技术可减轻劳动负担并延长自立，但若假定其替代人际接触，则有损害照护本质的风险。技术应被设计为辅助手段，并朝着补充照护劳动者的判断与关系形成的方向整合。\n\n结论上，照护经济应被重新定义为社会投资对象而非成本。优质照护服务使高龄者自立和家庭照护者参与劳动力市场成为可能，照护工作岗位本身也创造就业。同时，为使照护社会化不固化对照护劳动的低估，需要工资、权利和专业性的重构。老龄化时代可持续的照护体制，只有在国家、市场、家庭、地区社会分担责任并将照护视为公共基础设施的社会共识之上才能建立。",
    "vocab": [
      {
        "term": "고령화",
        "reading": "고령화",
        "pos": "명사",
        "meaning": "老龄化",
        "example": "고령화가 빠르게 진행되면서 돌봄 수요가 증가하고 있다."
      },
      {
        "term": "돌봄 경제",
        "reading": "돌봄 경제",
        "pos": "명사",
        "meaning": "照护经济",
        "example": "돌봄 경제는 돌봄 활동이 생산과 고용에 미치는 영향을 분석한다."
      },
      {
        "term": "초고령사회",
        "reading": "초고령사회",
        "pos": "명사",
        "meaning": "超高龄社会",
        "example": "한국은 곧 초고령사회에 진입할 전망이다."
      },
      {
        "term": "사회적 재생산",
        "reading": "사회적 재생산",
        "pos": "명사",
        "meaning": "社会再生产",
        "example": "돌봄은 사회적 재생산의 핵심 요소로 간주된다."
      },
      {
        "term": "장기요양보험",
        "reading": "장기요양보험",
        "pos": "명사",
        "meaning": "长期疗养保险",
        "example": "장기요양보험은 돌봄 위험을 사회적으로 분산한다."
      },
      {
        "term": "무급 노동",
        "reading": "무급 노동",
        "pos": "명사",
        "meaning": "无偿劳动",
        "example": "여성의 무급 노동은 오랫동안 돌봄 부담을 흡수해 왔다."
      },
      {
        "term": "감정 노동",
        "reading": "감정 노동",
        "pos": "명사",
        "meaning": "情绪劳动",
        "example": "돌봄 노동자는 높은 수준의 감정 노동을 수행한다."
      },
      {
        "term": "지속가능성",
        "reading": "지속가능성",
        "pos": "명사",
        "meaning": "可持续性",
        "example": "돌봄 재정의 지속가능성이 핵심 정책 과제로 떠올랐다."
      },
      {
        "term": "인프라",
        "reading": "인프라",
        "pos": "명사",
        "meaning": "基础设施",
        "example": "돌봄을 사회적 인프라로 인식해야 한다."
      },
      {
        "term": "사회화",
        "reading": "사회화",
        "pos": "명사",
        "meaning": "社会化",
        "example": "돌봄의 사회화는 시장과 국가의 역할 확대를 뜻한다."
      }
    ],
    "questions": [
      {
        "prompt": "돌봄 경제의 개념으로 가장 적절한 것은?",
        "options": [
          "가족 내 무상 돌봄만을 시장 원리로 대체하는 체계",
          "돌봄 활동이 가족·공적 제도·시장으로 분화되며 형성되는 생산·소비·고용의 총체",
          "고령자의 의료비를 전적으로 민간 보험에 맡기는 제도",
          "돌봄을 사적 영역에 한정하여 가족 책임을 강화하는 방식"
        ],
        "answer": 1,
        "explain": "第一段明确给出定义：“돌봄 경제란 이러한 돌봄 활동이 가족의 무상 노동과 공적 제도, 시장 서비스로 분화되면서 형성되는 생산·소비·고용의 총체를 뜻한다.”因此选项1是原文依据。"
      },
      {
        "prompt": "가족 돌봄의 완충 능력이 약화된 이유로 언급된 것은?",
        "options": [
          "여성의 경제활동 참여 증가와 핵가족화, 저출산",
          "돌봄 인력의 임금 상승과 근로시간 단축",
          "공적 장기요양보험의 급여 범위 축소",
          "고령자의 디지털 기기 활용 능력 향상"
        ],
        "answer": 0,
        "explain": "第二段指出“여성의 경제활동 참여 증가와 핵가족화, 저출산으로 인해 그 완충 능력이 약화되었다”。选项0直接对应原文。"
      },
      {
        "prompt": "혼합 돌봄 체계에서 민간 시장이 심화시킬 수 있다고 본 문제는?",
        "options": [
          "공적 보험이 민간 시장을 완전히 대체한다는 점",
          "저소득층의 이용 장벽과 서비스 질의 격차",
          "모든 돌봄 노동이 자동화되어 감정 노동이 사라진다는 점",
          "가족 돌봄이 국가보다 우월한 제도라는 점"
        ],
        "answer": 1,
        "explain": "第三段提到“민간 시장은 선택과 효율을 강조하는 반면, 저소득층의 이용 장벽과 서비스 질의 격차를 심화시킬 수 있다”。选项1符合原文。"
      },
      {
        "prompt": "기술에 대한 필자의 입장으로 가장 적절한 것은?",
        "options": [
          "인간적 접촉을 완전히 대체해야 한다.",
          "돌봄 노동자의 판단과 관계 형성을 보완하는 보조 수단으로 설계되어야 한다.",
          "재정 부담을 늘리므로 사용하지 말아야 한다.",
          "돌봄의 본질과 무관한 효율 도구일 뿐이다."
        ],
        "answer": 1,
        "explain": "第四段结尾指出“기술은 보조 수단으로 설계되어야 하며, 돌봄 노동자의 판단과 관계 형성을 보완하는 방향으로 통합되어야 한다”。选项1准确概括作者立场。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "고령화는 인구 구조의 변화를 넘어 사회적 재생산의 방식 자체를 재편하는 현상이다. 한국은 2025년 초고령사회 진입을 목전에 두고 있으며, 65세 이상 인구 비중은 20%를 넘어설 것으로 전망된다. 이와 함께 돌봄 수요는 의료·요양·주거·일상생활 지원 등 여러 영역에서 동시에 증가한다. 돌봄 경제란 이러한 돌봄 활동이 가족의 무상 노동과 공적 제도, 시장 서비스로 분화되면서 형성되는 생산·소비·고용의 총체를 뜻한다. 즉 돌봄은 더 이상 사적 영역의 문제가 아니라 경제적 자원 배분과 노동 시장에 직접 영향을 미치는 구조적 과제가 된다.",
          "translation": "人口老龄化不仅是人口结构的变化，更是重塑社会再生产方式的现象。韩国即将于2025年进入超高龄社会，65岁以上人口比重预计将超过20%。与此同时，照护需求在医疗、疗养、居住、日常生活支持等多个领域同时增加。照护经济指这种照护活动分化为家庭无偿劳动、公共制度和市场服务的过程中所形成的生产、消费与就业的总和。即照护不再是私人领域的问题，而是直接影响经济资源配置和劳动力市场的结构性课题。",
          "tips": [
            "长难句“고령화는 … 재편하는 현상이다”的主干是“고령화는 현상이다”，中间“인구 구조의 변화를 넘어 사회적 재생산의 방식 자체를 재편하는”为定语。",
            "论证结构为：现象提出→统计依据→需求领域列举→概念界定→命题升华，注意“즉”后是对前文的总结。"
          ]
        },
        {
          "text": "수요 측면에서 돌봄 경제의 팽창은 만성질환 증가와 독거노인 비율 상승, 그리고 노인 빈곤과 결합되어 나타난다. 일상생활 수행 능력이 저하된 고령자는 식사·이동·위생·투약 관리와 같은 직접 돌봄을 필요로 하며, 인지 기능 저하가 동반되면 감독과 정서적 지원의 필요성도 커진다. 공급 측면에서는 가족 돌봄의 한계가 뚜렷해진다. 과거에는 여성의 무급 돌봄이 그 부담을 흡수했지만, 여성의 경제활동 참여 증가와 핵가족화, 저출산으로 인해 그 완충 능력이 약화되었다. 그 결과 돌봄 노동은 가족 내부에서 시장과 국가로 이전되며, 돌봄 인력의 부족과 돌봄 노동의 질 문제가 동시에 제기된다.",
          "translation": "在需求侧，照护经济的膨胀与慢性病增加、独居老人比例上升以及老年贫困相结合而出现。日常生活能力下降的高龄者需要饮食、移动、卫生、服药管理等直接照护，若伴随认知功能下降，监督和情感支持的需求也会增大。在供给侧，家庭照护的局限日益明显。过去女性的无偿照护吸收了该负担，但女性经济参与增加、核心家庭化、低生育率削弱了其缓冲能力。结果照护劳动从家庭内部转移到市场和国家，照护人力不足与照护劳动质量问题同时被提出。",
          "tips": [
            "本段采用“需求—供给”对照结构，先列举需求侧压力，再转向供给侧的家庭照护弱化。",
            "“과거에는 … 흡수했지만 … 약화되었다”为转折因果句，说明家庭照护能力下降的原因与结果。"
          ]
        },
        {
          "text": "돌봄 경제의 제도적 골격은 공적 장기요양보험과 지역사회 통합돌봄, 그리고 민간 요양·간병 시장이 결합된 혼합 체계로 설명된다. 공적 보험은 돌봄의 사회적 위험을 분산시키고 최소한의 접근성을 보장하지만, 급여 범위와 본인부담 수준을 둘러싼 갈등을 낳는다. 민간 시장은 선택과 효율을 강조하는 반면, 저소득층의 이용 장벽과 서비스 질의 격차를 심화시킬 수 있다. 특히 돌봄 노동은 감정 노동과 신체 노동이 결합된 일임에도 불구하고 숙련과 임금이 낮게 평가되는 경향이 있다. 따라서 돌봄 경제의 핵심 쟁점은 돌봄을 상품으로만 환원할 것인가, 사회적 권리와 노동의 존엄을 함께 고려할 것인가에 있다.",
          "translation": "照护经济的制度骨架可解释为公共长期疗养保险、地区社会综合照护以及民间疗养·看护市场相结合的混合体系。公共保险分散照护的社会风险并保障最低限度的可及性，但围绕给付范围与个人负担水平产生矛盾。民间市场强调选择与效率，同时可能加深低收入群体的使用壁垒和服务质量差距。尤其照护劳动虽是情感劳动与身体劳动的结合，其熟练度和工资却往往被低估。因此照护经济的核心争点在于：是仅将照护还原为商品，还是同时考虑社会权利与劳动尊严。",
          "tips": [
            "首句用“A와 B, 그리고 C가 결합된 혼합 체계”概括三层制度结构，是典型的总分框架。",
            "“공적 보험은 … 하지만 … / 민간 시장은 … 반면 …”形成公共与市场之间的对比论证。"
          ]
        },
        {
          "text": "정책적 과제는 재정 지속가능성, 돌봄 인력 확충, 그리고 기술 활용의 적절성이라는 세 축으로 요약된다. 인구 고령화가 심화될수록 장기요양 지출은 증가하지만, 세대 간 부담 분배에 대한 사회적 합의가 없으면 재정 압력은 정치적 갈등으로 전환된다. 돌봄 인력 확충을 위해서는 임금과 근로조건 개선, 경력 개발, 이주 노동자의 합법적 유입과 권리 보장이 함께 논의되어야 한다. 원격 모니터링, 인공지능 돌봄 로봇, 스마트 홈 기술은 노동 부담을 줄이고 자립을 연장할 수 있지만, 인간적 접촉을 대체한다고 가정할 경우 돌봄의 본질을 훼손할 위험이 있다. 기술은 보조 수단으로 설계되어야 하며, 돌봄 노동자의 판단과 관계 형성을 보완하는 방향으로 통합되어야 한다.",
          "translation": "政策课题可概括为财政可持续性、照护人力扩充、技术利用适当性三大轴。人口老龄化越深，长期疗养支出越增加，但若没有关于代际负担分配的社会共识，财政压力会转化为政治矛盾。为扩充照护人力，须同时讨论工资与劳动条件改善、职业发展、移居劳动者的合法流入与权利保障。远程监测、人工智能照护机器人、智能家居技术可减轻劳动负担并延长自立，但若假定其替代人际接触，则有损害照护本质的风险。技术应被设计为辅助手段，并朝着补充照护劳动者的判断与关系形成的方向整合。",
          "tips": [
            "本段以“세 축”总起，随后分别展开财政、人力、技术三个政策维度。",
            "“~수록 … 하지만 … 없으면 …”构成条件与因果链，强调社会共识对财政可持续性的必要性。",
            "技术部分先承认效用，再以“하지만 … 위험이 있다”限定，最后提出规范性结论。"
          ]
        },
        {
          "text": "결론적으로 돌봄 경제는 비용이 아니라 사회적 투자의 대상으로 재정의되어야 한다. 양질의 돌봄 서비스는 고령자의 자립과 가족 돌봄자의 노동 시장 참여를 가능하게 하며, 돌봄 일자리 자체도 고용을 창출한다. 동시에 돌봄의 사회화가 돌봄 노동의 저평가를 고착화하지 않도록 임금·권리·전문성의 재구성이 필요하다. 고령화 시대의 지속가능한 돌봄 체제는 국가, 시장, 가족, 지역사회가 책임을 분담하고 돌봄을 공적 인프라로 인식하는 사회적 합의 위에서만 구축될 수 있다.",
          "translation": "结论上，照护经济应被重新定义为社会投资对象而非成本。优质照护服务使高龄者自立和家庭照护者参与劳动力市场成为可能，照护工作岗位本身也创造就业。同时，为使照护社会化不固化对照护劳动的低估，需要工资、权利和专业性的重构。老龄化时代可持续的照护体制，只有在国家、市场、家庭、地区社会分担责任并将照护视为公共基础设施的社会共识之上才能建立。",
          "tips": [
            "结论段提出规范性主张，“비용이 아니라 사회적 투자”形成鲜明对比。",
            "最后一句“~위에서만 구축될 수 있다”为必要条件句，强调多方责任分担与社会共识不可替代。"
          ]
        }
      ]
    }
  },
  {
    "title": "K-콘텐츠와 언어 학습",
    "body": "K-콘텐츠는 이제 단순한 오락물을 넘어 한국어 학습의 중요한 자원으로 자리 잡았다. 드라마, 영화, 예능, 웹툰, 게임, 아이돌 음악 등은 학습자에게 실제에 가까운 언어 입력과 문화 맥락을 제공한다. 특히 반복 시청과 몰입도 높은 서사는 어휘와 표현을 자연스럽게 노출시킨다. 그러나 노출만으로 유창성이 자동으로 완성되지는 않는다. 학습자는 입력을 주의 깊게 관찰하고, 의미와 형태를 연결하며, 스스로 발화 기회를 만들어야 한다.\n\nK-콘텐츠의 교육적 효용은 주로 이해 가능한 입력, 다중 양식, 정의적 요인에서 나온다. 자막, 이미지, 음악, 표정은 문맥을 풍부하게 하여 학습자가 모르는 단어의 의미를 추론하도록 돕는다. 또한 등장인물의 관계와 상황이 반복되면 고빈도 덩어리 표현과 존댓말, 반말, 신조어가 자연스럽게 각인된다. 흥미와 몰입은 학습 불안을 낮추고 지속적인 학습을 이끄는 강력한 동기로 작동한다. 이러한 점 때문에 많은 학습자가 K-콘텐츠를 자기주도 학습의 출발점으로 삼는다.\n\n하지만 K-콘텐츠 학습에는 분명한 한계가 있다. 번역 자막에 지나치게 의존하면 들리는 한국어를 처리하는 능력이 늘지 않는다. 드라마 대사는 구어체와 방언, 유행어, 생략 표현에 치우쳐 있어 격식체나 학술 문어체를 충분히 길러 주지 못한다. 또 번역이 부정확하거나 문화적 뉘앙스를 놓치면 학습자는 잘못된 의미를 굳힐 수 있다. 상호작용과 교정적 피드백이 없으면 이해는 빠르게 늘어도 산출 능력은 정체되기 쉽다. 따라서 콘텐츠 감상은 학습 설계와 결합되어야 한다.\n\n효과적인 활용 전략은 입력과 출력을 순환시키는 데 있다. 우선 자막을 모국어에서 한국어로, 다시 무자막으로 단계적으로 줄이며 반복 시청한다. 다음으로 쉐도잉, 받아쓰기, 요약, 역할극을 통해 들은 표현을 자기 발화로 전환한다. 어휘는 문맥 속에서 수집하고 간격 반복으로 복습하며, 유사한 표현을 코퍼스로 확인한다. 팬 번역이나 댓글 쓰기, 언어 교환 파트너와의 대화는 자연스러운 상호작용과 피드백을 제공한다. 교사는 과제를 설계하고, 학습자는 자기 모니터링과 성찰을 통해 학습 과정을 조절해야 한다.\n\n결국 K-콘텐츠는 한국어 학습의 촉매이지 완전한 대체물은 아니다. 콘텐츠는 학습을 즐겁게 하고 문화 이해를 깊게 하지만, 문법 체계와 문어 능력, 화용적 적절성은 체계적인 학습과 피드백을 통해 보완되어야 한다. 또한 미디어 속 재현을 비판적으로 읽고, 실제 한국어 사용 맥락과 비교하는 문화적 문해력이 필요하다. 앞으로 인공지능 기반 개인화 학습이 콘텐츠와 학습자를 더 정교하게 연결할 수 있겠지만, 학습자의 자율성과 반복적 산출 노력은 여전히 핵심이다.",
    "translation": "K-콘텐츠如今超越单纯娱乐，成为韩语学习的重要资源。电视剧、电影、综艺、网漫、游戏、偶像音乐等为学习者提供接近真实的语言输入和文化语境。尤其反复观看和高度投入的叙事使词汇和表达自然暴露。然而仅靠暴露，流利度不会自动完成。学习者必须仔细观察输入，连接意义与形式，并自行创造发言机会。\n\nK-콘텐츠的教育效用主要来自可理解输入、多模态和情感因素。字幕、图像、音乐、表情丰富语境，帮助学习者推断生词意义。此外人物关系和情境反复出现时，高频搭配、敬语、半语、新造词自然铭刻。兴趣和投入降低学习焦虑，并作为引导持续学习的强大动机。因此许多学习者将K-콘텐츠作为自主学习的起点。\n\n但K-콘텐츠学习有明显局限。过度依赖翻译字幕，处理听到的韩语的能力不会增长。电视剧台词偏向口语、方言、流行语、省略表达，不能充分培养正式体或学术书面语。另外翻译不准确或错过文化语感时，学习者可能固化错误意义。没有互动和纠正性反馈，理解虽快速增加，产出能力却容易停滞。因此内容观看必须与学习设计结合。\n\n有效利用策略在于循环输入和输出。首先将字幕从母语到韩语、再到无字幕逐步减少并反复观看。其次通过影子跟读、听写、摘要、角色扮演，把听到的表达转化为自己的话语。词汇在语境中收集，用间隔重复复习，并用语料库确认相似表达。粉丝翻译、写评论、与语言交换伙伴对话提供自然互动和反馈。教师设计任务，学习者应通过自我监控和反思调节学习过程。\n\n最终，K-콘텐츠是韩语学习的催化剂，而非完全替代物。内容让学习愉快并加深文化理解，但语法体系、书面语能力、语用适切性必须通过系统学习和反馈来补充。此外需要批判性阅读媒体再现，并与实际韩语使用语境比较的文化读写能力。未来AI个性化学习可更精细连接内容与学习者，但学习者的自主性和反复产出努力仍是核心。",
    "vocab": [
      {
        "term": "콘텐츠",
        "reading": "kontencheu",
        "pos": "명사",
        "meaning": "内容，尤指媒体内容",
        "example": "K-콘텐츠를 활용해 한국어를 공부한다."
      },
      {
        "term": "몰입",
        "reading": "morip",
        "pos": "명사",
        "meaning": "投入，沉浸",
        "example": "드라마에 몰입하다 보면 시간이 빨리 간다."
      },
      {
        "term": "노출",
        "reading": "nochul",
        "pos": "명사",
        "meaning": "暴露，接触",
        "example": "어휘 노출이 많을수록 학습에 유리하다."
      },
      {
        "term": "자막",
        "reading": "jamak",
        "pos": "명사",
        "meaning": "字幕",
        "example": "한국어 자막을 켜고 드라마를 보았다."
      },
      {
        "term": "의존",
        "reading": "uijon",
        "pos": "명사",
        "meaning": "依赖",
        "example": "번역 자막에 의존하면 듣기 실력이 늘지 않을 수 있다."
      },
      {
        "term": "발화",
        "reading": "balhwa",
        "pos": "명사",
        "meaning": "发音，说话，言语表达",
        "example": "쉐도잉은 실제 발화를 훈련하는 방법이다."
      },
      {
        "term": "피드백",
        "reading": "pideubaek",
        "pos": "명사",
        "meaning": "反馈",
        "example": "교사의 피드백은 학습자의 오류 수정에 도움이 된다."
      },
      {
        "term": "유창성",
        "reading": "yuchangseong",
        "pos": "명사",
        "meaning": "流利度",
        "example": "유창성을 기르려면 말할 기회가 필요하다."
      },
      {
        "term": "상호작용",
        "reading": "sanghojagyong",
        "pos": "명사",
        "meaning": "互动，相互作用",
        "example": "언어 교환은 활발한 상호작용을 가능하게 한다."
      },
      {
        "term": "문해력",
        "reading": "munhaeryeok",
        "pos": "명사",
        "meaning": "读写能力，素养",
        "example": "문화적 문해력은 맥락 이해를 돕는다."
      }
    ],
    "questions": [
      {
        "prompt": "K-콘텐츠가 한국어 학습에 기여하는 이유로 글에 언급되지 않은 것은?",
        "options": [
          "이해 가능한 입력과 다중 양식을 제공하기 때문이다.",
          "흥미와 몰입을 통해 동기를 높이기 때문이다.",
          "문화 맥락과 실제적인 표현을 노출하기 때문이다.",
          "문법 체계와 학술 문어체를 완전히 습득하게 하기 때문이다."
        ],
        "answer": 3,
        "explain": "原文第二段列举可理解输入、多模态和情感因素，第三段指出电视剧台词不能充分培养正式体或学术书面语，因此第四项不是文中提到的贡献，且与文意相反。"
      },
      {
        "prompt": "글의 내용과 일치하는 것은?",
        "options": [
          "K-콘텐츠에 많이 노출되면 유창성이 자동으로 완성된다.",
          "번역 자막에 의존하면 들리는 한국어를 처리하는 능력이 향상되지 않을 수 있다.",
          "드라마 대사는 격식체와 학술 문어체 습득에 가장 적합하다.",
          "상호작용과 피드백이 없어도 산출 능력은 자연스럽게 발달한다."
        ],
        "answer": 1,
        "explain": "第三段原文说过度依赖翻译字幕时，处理听到的韩语能力不会增长，对应第二项。第一段明确说不会自动完成，第三段说电视剧口语偏向，第三段还说没有互动和反馈产出能力容易停滞。"
      },
      {
        "prompt": "필자가 제안하는 학습 전략으로 적절하지 않은 것은?",
        "options": [
          "자막을 단계적으로 줄이며 반복 시청하기",
          "쉐도잉과 받아쓰기로 들은 표현을 발화로 전환하기",
          "번역 자막에만 의존해 내용을 빠르게 이해하기",
          "코퍼스로 유사 표현을 확인하고 간격 반복으로 복습하기"
        ],
        "answer": 2,
        "explain": "第四段提出字幕从母语到韩语、再到无字幕逐步减少，而不是只依赖翻译字幕；第三段也批判过度依赖翻译字幕。因此第三项不适当。"
      },
      {
        "prompt": "글의 주제에 대한 필자의 결론으로 가장 적절한 것은?",
        "options": [
          "K-콘텐츠는 체계적 학습을 완전히 대체할 수 있는 도구이다.",
          "K-콘텐츠는 학습을 돕는 촉매이므로 체계적 학습과 피드백이 병행되어야 한다.",
          "K-콘텐츠는 문어 능력 향상에만 효과가 있고 정의적 효과는 없다.",
          "인공지능이 등장하면 학습자의 자율성과 산출 노력은 필요 없어진다."
        ],
        "answer": 1,
        "explain": "第五段明确指出K-콘텐츠是催化剂而非完全替代物，语法体系、书面语能力、语用适切性需通过系统学习和反馈补充，且学习者自主性和反复产出努力仍是核心，因此第二项最符合结论。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "K-콘텐츠는 이제 단순한 오락물을 넘어 한국어 학습의 중요한 자원으로 자리 잡았다. 드라마, 영화, 예능, 웹툰, 게임, 아이돌 음악 등은 학습자에게 실제에 가까운 언어 입력과 문화 맥락을 제공한다. 특히 반복 시청과 몰입도 높은 서사는 어휘와 표현을 자연스럽게 노출시킨다. 그러나 노출만으로 유창성이 자동으로 완성되지는 않는다. 학습자는 입력을 주의 깊게 관찰하고, 의미와 형태를 연결하며, 스스로 발화 기회를 만들어야 한다.",
          "translation": "K-콘텐츠如今超越单纯娱乐，成为韩语学习的重要资源。电视剧、电影、综艺、网漫、游戏、偶像音乐等为学习者提供接近真实的语言输入和文化语境。尤其反复观看和高度投入的叙事使词汇和表达自然暴露。然而仅靠暴露，流利度不会自动完成。学习者必须仔细观察输入，连接意义与形式，并自行创造发言机会。",
          "tips": [
            "'단순한 오락물을 넘어 ... 자리 잡았다' 中 '넘어' 表超越，全句为从单纯娱乐扩展为学习资源的定位句，注意隐喻 '자리 잡다'=占据位置、站稳脚跟。",
            "'노출만으로 ... 않는다' 是转折，前文肯定内容价值，后文提出限制，构成先扬后抑的论证起点。"
          ]
        },
        {
          "text": "K-콘텐츠의 교육적 효용은 주로 이해 가능한 입력, 다중 양식, 정의적 요인에서 나온다. 자막, 이미지, 음악, 표정은 문맥을 풍부하게 하여 학습자가 모르는 단어의 의미를 추론하도록 돕는다. 또한 등장인물의 관계와 상황이 반복되면 고빈도 덩어리 표현과 존댓말, 반말, 신조어가 자연스럽게 각인된다. 흥미와 몰입은 학습 불안을 낮추고 지속적인 학습을 이끄는 강력한 동기로 작동한다. 이러한 점 때문에 많은 학습자가 K-콘텐츠를 자기주도 학습의 출발점으로 삼는다.",
          "translation": "K-콘텐츠的教育效用主要来自可理解输入、多模态和情感因素。字幕、图像、音乐、表情丰富语境，帮助学习者推断生词意义。此外人物关系和情境反复出现时，高频搭配、敬语、半语、新造词自然铭刻。兴趣和投入降低学习焦虑，并作为引导持续学习的强大动机。因此许多学习者将K-콘텐츠作为自主学习的起点。",
          "tips": [
            "'주로 ...에서 나온다' 是来源归纳句，后续分别列举输入、多模态、情感因素，属于总—分结构。",
            "'자막, 이미지, 음악, 표정은 ... 돕는다' 中 '풍부하게 하여' 是使动、目的连接，注意其逻辑主语是并列名词。"
          ]
        },
        {
          "text": "하지만 K-콘텐츠 학습에는 분명한 한계가 있다. 번역 자막에 지나치게 의존하면 들리는 한국어를 처리하는 능력이 늘지 않는다. 드라마 대사는 구어체와 방언, 유행어, 생략 표현에 치우쳐 있어 격식체나 학술 문어체를 충분히 길러 주지 못한다. 또 번역이 부정확하거나 문화적 뉘앙스를 놓치면 학습자는 잘못된 의미를 굳힐 수 있다. 상호작용과 교정적 피드백이 없으면 이해는 빠르게 늘어도 산출 능력은 정체되기 쉽다. 따라서 콘텐츠 감상은 학습 설계와 결합되어야 한다.",
          "translation": "但K-콘텐츠学习有明显局限。过度依赖翻译字幕，处理听到的韩语的能力不会增长。电视剧台词偏向口语、方言、流行语、省略表达，不能充分培养正式体或学术书面语。另外翻译不准确或错过文化语感时，学习者可能固化错误意义。没有互动和纠正性反馈，理解虽快速增加，产出能力却容易停滞。因此内容观看必须与学习设计结合。",
          "tips": [
            "'지나치게 의존하면 ... 늘지 않는다' 为条件句，指出依赖字幕的负面结果，是限制论证的第一条。",
            "'이해는 빠르게 늘어도 산출 능력은 정체되기 쉽다' 中 '-어도' 表让步，形成理解与产出的对比。"
          ]
        },
        {
          "text": "효과적인 활용 전략은 입력과 출력을 순환시키는 데 있다. 우선 자막을 모국어에서 한국어로, 다시 무자막으로 단계적으로 줄이며 반복 시청한다. 다음으로 쉐도잉, 받아쓰기, 요약, 역할극을 통해 들은 표현을 자기 발화로 전환한다. 어휘는 문맥 속에서 수집하고 간격 반복으로 복습하며, 유사한 표현을 코퍼스로 확인한다. 팬 번역이나 댓글 쓰기, 언어 교환 파트너와의 대화는 자연스러운 상호작용과 피드백을 제공한다. 교사는 과제를 설계하고, 학습자는 자기 모니터링과 성찰을 통해 학습 과정을 조절해야 한다.",
          "translation": "有效利用策略在于循环输入和输出。首先将字幕从母语到韩语、再到无字幕逐步减少并反复观看。其次通过影子跟读、听写、摘要、角色扮演，把听到的表达转化为自己的话语。词汇在语境中收集，用间隔重复复习，并用语料库确认相似表达。粉丝翻译、写评论、与语言交换伙伴对话提供自然互动和反馈。教师设计任务，学习者应通过自我监控和反思调节学习过程。",
          "tips": [
            "'입력과 출력을 순환시키는 데 있다' 是段落核心主张，后文按听、说、词汇、互动、角色展开。",
            "'자막을 모국어에서 한국어로, 다시 무자막으로' 用递进列举说明字幕撤除步骤，注意 '단계적으로' 的总括作用。"
          ]
        },
        {
          "text": "결국 K-콘텐츠는 한국어 학습의 촉매이지 완전한 대체물은 아니다. 콘텐츠는 학습을 즐겁게 하고 문화 이해를 깊게 하지만, 문법 체계와 문어 능력, 화용적 적절성은 체계적인 학습과 피드백을 통해 보완되어야 한다. 또한 미디어 속 재현을 비판적으로 읽고, 실제 한국어 사용 맥락과 비교하는 문화적 문해력이 필요하다. 앞으로 인공지능 기반 개인화 학습이 콘텐츠와 학습자를 더 정교하게 연결할 수 있겠지만, 학습자의 자율성과 반복적 산출 노력은 여전히 핵심이다.",
          "translation": "最终，K-콘텐츠是韩语学习的催化剂，而非完全替代物。内容让学习愉快并加深文化理解，但语法体系、书面语能力、语用适切性必须通过系统学习和反馈来补充。此外需要批判性阅读媒体再现，并与实际韩语使用语境比较的文化读写能力。未来AI个性化学习可更精细连接内容与学习者，但学习者的自主性和反复产出努力仍是核心。",
          "tips": [
            "'촉매이지 ... 대체물은 아니다' 用 A이지 B은 아니다 明确限定，避免把内容神话为万能工具。",
            "'콘텐츠는 ... 하지만 ... 보완되어야 한다' 为让步转折，先承认优点，再强调系统学习的必要性。"
          ]
        }
      ]
    }
  },
  {
    "title": "서울의 주거비와 청년 세대",
    "body": "서울의 주거비 상승은 최근 10여 년간 청년 세대의 삶의 질을 결정하는 핵심 변수로 자리 잡았다. 2010년대 중반 이후 전세 가격이 급등하면서 목돈을 마련하지 못한 청년들은 전세 시장에서 밀려나기 시작했고, 2020년대에 들어서는 금리 인상까지 겹쳐 월세 부담이 빠르게 커졌다. 통계청의 주거비 지출 조사에 따르면 서울에 거주하는 20~30대 가구의 월평균 주거비는 전체 가구 평균을 웃도는 수준이며, 특히 1인 가구의 부담 비율이 높게 나타난다. 문제는 이러한 상승이 단순한 경기 순환의 결과가 아니라, 주택 공급 구조와 금융 제도, 그리고 노동시장의 불안정성이 맞물려 만들어낸 구조적 현상이라는 점이다.\n\n주거비 부담을 수치로 보여주는 대표적 지표는 연간 주거비를 연간 소득으로 나눈 주거비 부담률(RIR)과 주택 가격을 소득으로 나눈 주택가격 대비 소득 배수(PIR)다. 서울의 RIR와 PIR은 모두 전국 평균을 크게 상회하며, 청년층의 경우 소득 수준이 낮고 고용이 불안정하기 때문에 같은 수치라도 체감 부담은 더 크게 나타난다. 또한 전세 제도가 지닌 구조적 취약성도 주목해야 한다. 전세 보증금을 안전하게 보호하는 장치가 충분하지 않다는 사실이 드러나면서 전세 사기 피해가 잇따랐고, 이는 청년들이 전세를 선택할 때 감수해야 하는 위험을 급격히 키웠다. 결국 전세에서 월세로의 전환은 선택의 결과라기보다 남은 선택지가 줄어든 결과에 가깝다.\n\n청년 세대의 주거 실태는 주거 형태의 양극화로 나타난다. 일부는 부모의 자산 지원을 바탕으로 안정적인 주택을 확보하지만, 그렇지 않은 다수는 반지하, 옥탑방, 고시원, 셰어하우스 등 최소한의 주거 공간으로 이동한다. 청년 주거 실태 조사에 따르면 청년 1인 가구의 평균 주거 면적은 전체 가구 평균의 절반에도 미치지 못하며, 주거 이동 주기도 짧다. 계약 기간이 끝나면 임대료 인상과 재계약 거절을 마주해야 하고, 그때마다 직장과 사회관계망을 다시 조정해야 하는 비용이 발생한다. 주거 불안정은 단순한 주거비 문제를 넘어 청년의 노동시장 참여와 결혼, 출산 계획까지 연쇄적으로 영향을 미친다.\n\n이에 대응하여 정부와 서울시는 청년 매입임대, 전세 사기 피해 지원, 청년 월세 지원 사업 등 다양한 정책을 시행해 왔다. 그러나 이러한 정책은 세 가지 한계를 드러낸다. 첫째, 공급 물량이 대상 인구에 비해 절대적으로 부족하다. 둘째, 지원 대상 선정 기준이 소득과 자산에 집중되면서 실제로 가장 취약한 무주택 청년이 배제되는 사례가 생긴다. 셋째, 단기 지원은 임대료 상승 속도를 따라가지 못해 정책의 실질 효과가 빠르게 잠식된다. 결국 정책은 주거비 자체를 낮추기보다 일시적인 현금 이전에 머무르는 경우가 많다.\n\n서울의 주거비 문제를 청년 개인의 소비 습관이나 절약 노력으로 환원하는 해석은 설득력이 약하다. 주거비는 주택 공급, 금융, 조세, 노동시장이라는 제도적 조건이 동시에 작동한 결과이기 때문이다. 따라서 유효한 대응은 공공임대의 절대적 확대와 임대료 규제의 실효성 확보, 전세 보증금 보호 장치의 강화, 그리고 청년 고용의 안정성을 함께 겨냥해야 한다. 청년 세대가 서울에 남을 수 있는가라는 질문은 결국 도시의 재생산 능력과 사회 이동의 공정성에 관한 질문이기도 하다.",
    "translation": "首尔居住费的上涨，在过去十余年间已成为决定青年一代生活质量的核心变量。2010年代中期以后全租（传贳）价格暴涨，未能筹到大笔押金的青年开始被挤出租房市场；进入2020年代，又叠加利率上调，月租负担迅速加重。据统计厅的居住费支出调查，居住在首尔的20~30岁家庭的月均居住费高于全体家庭的平均水平，尤其单人家庭的负担比重偏高。问题在于，这种上涨并非单纯经济周期的结果，而是住房供给结构、金融制度与劳动市场的不稳定性相互交织所形成的结构性现象。\n\n把居住费负担量化的代表性指标，是以年居住费除以年收入得出的居住费负担率（RIR），以及以住房价格除以收入得出的房价收入倍数（PIR）。首尔的RIR与PIR均大幅高于全国平均；对青年层而言，由于收入水平低、就业不稳定，即便数值相同，实际感受到的负担也更重。此外还应关注全租制度本身的结构性脆弱。随着全租押金缺乏充分保护这一事实被暴露，全租诈骗受害事件接连发生，这急剧放大了青年在选择全租时必须承担的风险。归根结底，从全租转向月租，与其说是选择的结果，不如说更接近可选项减少的结果。\n\n青年一代的居住实态表现为居住形态的两极分化。一部分人依靠父母的资产支持获得稳定住房，而缺乏这种支持的大多数则转向半地下、阁楼屋、考试院、共享住宅等最低限度的居住空间。据青年居住实态调查，青年单人家庭的平均居住面积连全体家庭平均的一半都达不到，居住迁移周期也很短。合同期满后就要面对租金上涨与续约被拒，而每次都要重新调整工作与社会关系网，由此产生成本。居住不稳定超越单纯的居住费问题，连锁性地影响青年的劳动市场参与、结婚与生育计划。\n\n对此，政府与首尔市推行了青年购置租赁住房、全租诈骗受害援助、青年月租补贴等多項政策。然而这些政策暴露出三点局限。第一，供给量相对于目标人口绝对不足。第二，受助对象选定标准集中于收入与资产，于是出现了实际最脆弱的无房青年反被排除的事例。第三，短期援助跟不上租金上涨的速度，政策实效迅速被侵蚀。归根结底，政策往往并非降低居住费本身，而是停留在一次性的现金转移上。\n\n把首尔的居住费问题还原为青年个人的消费习惯或节约努力，这类解释说服力薄弱。因为居住费是住房供给、金融、税收与劳动市场等制度性条件同时作用的结果。因此，有效的应对必须同时瞄准公共租赁住房的绝对扩容、确保租金管制的实效、强化全租押金保护装置，以及青年就业的稳定性。青年一代能否留在首尔这一问题，归根结底也是关于城市再生产能力与社会流动公平性的问题。",
    "vocab": [
      {
        "term": "주거비",
        "reading": "주거비",
        "pos": "명사",
        "meaning": "居住费，住房支出",
        "example": "서울의 주거비가 빠르게 오르면서 청년들의 부담이 커졌다."
      },
      {
        "term": "전세",
        "reading": "전세",
        "pos": "명사",
        "meaning": "传贳（韩国特有的租房制度，承租人向房东交付大额押金，租期内不另付月租）",
        "example": "목돈이 없는 청년은 전세를 구하기 어렵다."
      },
      {
        "term": "월세",
        "reading": "월세",
        "pos": "명사",
        "meaning": "月租",
        "example": "전세에서 월세로 전환하는 가구가 늘고 있다."
      },
      {
        "term": "목돈",
        "reading": "목돈",
        "pos": "명사",
        "meaning": "大笔资金，整笔钱",
        "example": "전세를 얻으려면 수천만 원의 목돈이 필요하다."
      },
      {
        "term": "가구",
        "reading": "가구",
        "pos": "명사",
        "meaning": "家庭，户",
        "example": "1인 가구의 주거비 부담 비율이 특히 높다."
      },
      {
        "term": "부담",
        "reading": "부담",
        "pos": "명사",
        "meaning": "负担",
        "example": "임대료 인상은 청년에게 큰 부담으로 다가온다."
      },
      {
        "term": "구조적",
        "reading": "구조적",
        "pos": "관형사",
        "meaning": "结构性的",
        "example": "주거비 상승은 구조적 문제이므로 단기 대책만으로는 해결되지 않는다."
      },
      {
        "term": "공공임대",
        "reading": "공공임대",
        "pos": "명사",
        "meaning": "公共租赁住房",
        "example": "공공임대 공급을 늘리는 것이 근본적인 대응이다."
      },
      {
        "term": "밀려나다",
        "reading": "밀려나다",
        "pos": "동사",
        "meaning": "被挤出，被排挤",
        "example": "가격 상승으로 청년들이 전세 시장에서 밀려났다."
      },
      {
        "term": "전환",
        "reading": "전환",
        "pos": "명사",
        "meaning": "转换，转变",
        "example": "전세에서 월세로의 전환은 청년의 주거비 부담을 키웠다."
      }
    ],
    "questions": [
      {
        "prompt": "1문단에서 필자가 서울 청년의 주거비 상승에 대해 강조한 견해는?",
        "options": [
          "단순한 경기 순환이 빚어낸 일시적 결과이다.",
          "청년 개인의 소비 습관이 주된 원인이다.",
          "주택 공급 구조와 금융 제도, 노동시장의 불안정성이 맞물린 구조적 현상이다.",
          "통계청 조사의 표본 오류에서 비롯된 현상이다."
        ],
        "answer": 2,
        "explain": "依据1段末句「문제는 이러한 상승이 단순한 경기 순환의 결과가 아니라, 주택 공급 구조와 금융 제도, 그리고 노동시장의 불안정성이 맞물려 만들어낸 구조적 현상이라는 점이다」，作者明确否定了①的「单纯周期」和②的「个人习惯」，把原因归于结构性交织，故③正确；④的「统计厅样本误差」原文未提。"
      },
      {
        "prompt": "전세 제도와 관련하여 필자가 지적한 문제점은?",
        "options": [
          "전세 보증금을 안전하게 보호하는 장치가 충분하지 않아 피해가 잇따랐다.",
          "전세 가격이 지나치게 낮아 임대인이 손해를 입는다.",
          "청년들이 월세보다 전세를 지나치게 선호한다.",
          "RIR과 PIR 지표가 전세 제도를 반영하지 못한다."
        ],
        "answer": 0,
        "explain": "依据2段「전세 보증금을 안전하게 보호하는 장치가 충분하지 않다는 사실이 드러나면서 전세 사기 피해가 잇따랐고」，①与原文一致。②与「전세 가격 급등」相矛盾；③原文未提偏好问题；④原文只是用RIR·PIR说明负担之重，并未说它们无法反映全租制度。"
      },
      {
        "prompt": "청년 세대의 주거 실태에 대한 설명으로 맞는 것은?",
        "options": [
          "청년 1인 가구의 평균 주거 면적은 전체 가구 평균보다 넓다.",
          "모든 청년이 부모의 자산 지원을 받아 안정적인 주택을 확보한다.",
          "청년 1인 가구는 주거 이동 주기가 길고 재계약이 안정적이다.",
          "청년 1인 가구의 평균 주거 면적은 전체 가구 평균의 절반에도 미치지 못하며 이동 주기도 짧다."
        ],
        "answer": 3,
        "explain": "依据3段「청년 1인 가구의 평균 주거 면적은 전체 가구 평균의 절반에도 미치지 못하며, 주거 이동 주기도 짧다」，④正确。①与原文相反；②原文说「일부는 부모의 자산 지원을 바탕으로…, 그렇지 않은 다수는…」，并非所有青年都有支持；③与原文的「짧다」相矛盾。"
      },
      {
        "prompt": "필자의 결론과 부합하는 것은?",
        "options": [
          "청년 개인의 절약 노력이 주거비 문제 해결의 핵심이다.",
          "공공임대 확대, 임대료 규제의 실효성 확보, 전세 보증금 보호 강화, 청년 고용 안정을 함께 추진해야 한다.",
          "주거비 문제는 경기 순환만으로 설명할 수 있다.",
          "정책은 일시적 현금 이전을 늘리는 데 집중해야 한다."
        ],
        "answer": 1,
        "explain": "依据5段「유효한 대응은 공공임대의 절대적 확대와 임대료 규제의 실효성 확보, 전세 보증금 보호 장치의 강화, 그리고 청년 고용의 안정성을 함께 겨냥해야 한다」，②为原文列举的完整对策。①被5段首句否定（「개인의 소비 습관…으로 환원하는 해석은 설득력이 약하다」）；③与1段的「구조적 현상」判断相悖；④恰是4段末句所批评的「일시적인 현금 이전에 머무르는」做法。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "서울의 주거비 상승은 최근 10여 년간 청년 세대의 삶의 질을 결정하는 핵심 변수로 자리 잡았다. 2010년대 중반 이후 전세 가격이 급등하면서 목돈을 마련하지 못한 청년들은 전세 시장에서 밀려나기 시작했고, 2020년대에 들어서는 금리 인상까지 겹쳐 월세 부담이 빠르게 커졌다. 통계청의 주거비 지출 조사에 따르면 서울에 거주하는 20~30대 가구의 월평균 주거비는 전체 가구 평균을 웃도는 수준이며, 특히 1인 가구의 부담 비율이 높게 나타난다. 문제는 이러한 상승이 단순한 경기 순환의 결과가 아니라, 주택 공급 구조와 금융 제도, 그리고 노동시장의 불안정성이 맞물려 만들어낸 구조적 현상이라는 점이다.",
          "translation": "首尔居住费的上涨，在过去十余年间已成为决定青年一代生活质量的核心变量。2010年代中期以后全租（传贳）价格暴涨，未能筹到大笔押金的青年开始被挤出租房市场；进入2020年代，又叠加利率上调，月租负担迅速加重。据统计厅的居住费支出调查，居住在首尔的20~30岁家庭的月均居住费高于全体家庭的平均水平，尤其单人家庭的负担比重偏高。问题在于，这种上涨并非单纯经济周期的结果，而是住房供给结构、金融制度与劳动市场的不稳定性相互交织所形成的结构性现象。",
          "tips": [
            "长难句：末句以「문제는 …라는 점이다」收束，把多重因素归结为「구조적 현상」；注意「…이 아니라 …라는 점이다」这一对比强调构式，否定的对象是「단순한 경기 순환의 결과」。",
            "论证结构：本段遵循「现象（上涨）—数据（统计厅调查）—归因（结构性）」三步推进，数据是为归因服务的，而非独立论据。"
          ]
        },
        {
          "text": "주거비 부담을 수치로 보여주는 대표적 지표는 연간 주거비를 연간 소득으로 나눈 주거비 부담률(RIR)과 주택 가격을 소득으로 나눈 주택가격 대비 소득 배수(PIR)다. 서울의 RIR와 PIR은 모두 전국 평균을 크게 상회하며, 청년층의 경우 소득 수준이 낮고 고용이 불안정하기 때문에 같은 수치라도 체감 부담은 더 크게 나타난다. 또한 전세 제도가 지닌 구조적 취약성도 주목해야 한다. 전세 보증금을 안전하게 보호하는 장치가 충분하지 않다는 사실이 드러나면서 전세 사기 피해가 잇따랐고, 이는 청년들이 전세를 선택할 때 감수해야 하는 위험을 급격히 키웠다. 결국 전세에서 월세로의 전환은 선택의 결과라기보다 남은 선택지가 줄어든 결과에 가깝다.",
          "translation": "把居住费负担量化的代表性指标，是以年居住费除以年收入得出的居住费负担率（RIR），以及以住房价格除以收入得出的房价收入倍数（PIR）。首尔的RIR与PIR均大幅高于全国平均；对青年层而言，由于收入水平低、就业不稳定，即便数值相同，实际感受到的负担也更重。此外还应关注全租制度本身的结构性脆弱。随着全租押金缺乏充分保护这一事实被暴露，全租诈骗受害事件接连发生，这急剧放大了青年在选择全租时必须承担的风险。归根结底，从全租转向月租，与其说是选择的结果，不如说更接近可选项减少的结果。",
          "tips": [
            "术语构式：「A를 B로 나눈 C」表示「以B除A所得的C」，是定义比率型指标的固定表达方式。",
            "末句「…라기보다 …에 가깝다」意为「与其说……不如说接近……」，用于修正因果归属，把个人选择改写为结构性被迫。"
          ]
        },
        {
          "text": "청년 세대의 주거 실태는 주거 형태의 양극화로 나타난다. 일부는 부모의 자산 지원을 바탕으로 안정적인 주택을 확보하지만, 그렇지 않은 다수는 반지하, 옥탑방, 고시원, 셰어하우스 등 최소한의 주거 공간으로 이동한다. 청년 주거 실태 조사에 따르면 청년 1인 가구의 평균 주거 면적은 전체 가구 평균의 절반에도 미치지 못하며, 주거 이동 주기도 짧다. 계약 기간이 끝나면 임대료 인상과 재계약 거절을 마주해야 하고, 그때마다 직장과 사회관계망을 다시 조정해야 하는 비용이 발생한다. 주거 불안정은 단순한 주거비 문제를 넘어 청년의 노동시장 참여와 결혼, 출산 계획까지 연쇄적으로 영향을 미친다.",
          "translation": "青年一代的居住实态表现为居住形态的两极分化。一部分人依靠父母的资产支持获得稳定住房，而缺乏这种支持的大多数则转向半地下、阁楼屋、考试院、共享住宅等最低限度的居住空间。据青年居住实态调查，青年单人家庭的平均居住面积连全体家庭平均的一半都达不到，居住迁移周期也很短。合同期满后就要面对租金上涨与续约被拒，而每次都要重新调整工作与社会关系网，由此产生成本。居住不稳定超越单纯的居住费问题，连锁性地影响青年的劳动市场参与、结婚与生育计划。",
          "tips": [
            "递进否定：「절반에도 미치지 못하다」意为「连一半都达不到」，用「에도」强化对比力度，比单纯说「절반보다 작다」更强调差距之大。",
            "论证推进：本段由「形态两极分化」到「面积与迁移周期」，再到「外溢后果」，层层外扩，把住房议题与劳动、人口议题连接起来。"
          ]
        },
        {
          "text": "이에 대응하여 정부와 서울시는 청년 매입임대, 전세 사기 피해 지원, 청년 월세 지원 사업 등 다양한 정책을 시행해 왔다. 그러나 이러한 정책은 세 가지 한계를 드러낸다. 첫째, 공급 물량이 대상 인구에 비해 절대적으로 부족하다. 둘째, 지원 대상 선정 기준이 소득과 자산에 집중되면서 실제로 가장 취약한 무주택 청년이 배제되는 사례가 생긴다. 셋째, 단기 지원은 임대료 상승 속도를 따라가지 못해 정책의 실질 효과가 빠르게 잠식된다. 결국 정책은 주거비 자체를 낮추기보다 일시적인 현금 이전에 머무르는 경우가 많다.",
          "translation": "对此，政府与首尔市推行了青年购置租赁住房、全租诈骗受害援助、青年月租补贴等多項政策。然而这些政策暴露出三点局限。第一，供给量相对于目标人口绝对不足。第二，受助对象选定标准集中于收入与资产，于是出现了实际最脆弱的无房青年反被排除的事例。第三，短期援助跟不上租金上涨的速度，政策实效迅速被侵蚀。归根结底，政策往往并非降低居住费本身，而是停留在一次性的现金转移上。",
          "tips": [
            "论证格式：「첫째…둘째…셋째…결국」构成并列—总结式论证，三点局限分别对应供给量、对象选定、时效性，最后一句给出总评。",
            "「…보다 …에 머무르다」表示「与其……不如说停留在……」，用于评价政策的性质，暗含批评立场。"
          ]
        },
        {
          "text": "서울의 주거비 문제를 청년 개인의 소비 습관이나 절약 노력으로 환원하는 해석은 설득력이 약하다. 주거비는 주택 공급, 금융, 조세, 노동시장이라는 제도적 조건이 동시에 작동한 결과이기 때문이다. 따라서 유효한 대응은 공공임대의 절대적 확대와 임대료 규제의 실효성 확보, 전세 보증금 보호 장치의 강화, 그리고 청년 고용의 안정성을 함께 겨냥해야 한다. 청년 세대가 서울에 남을 수 있는가라는 질문은 결국 도시의 재생산 능력과 사회 이동의 공정성에 관한 질문이기도 하다.",
          "translation": "把首尔的居住费问题还原为青年个人的消费习惯或节约努力，这类解释说服力薄弱。因为居住费是住房供给、金融、税收与劳动市场等制度性条件同时作用的结果。因此，有效的应对必须同时瞄准公共租赁住房的绝对扩容、确保租金管制的实效、强化全租押金保护装置，以及青年就业的稳定性。青年一代能否留在首尔这一问题，归根结底也是关于城市再生产能力与社会流动公平性的问题。",
          "tips": [
            "反驳句式：「…으로 환원하는 해석은 설득력이 약하다」先否定对立观点，紧接着以「…때문이다」给出理由，是学术说明文常见的驳—立结构。",
            "结尾把具体政策议题上升为规范性命题（「…라는 질문은 결국 …에 관한 질문이기도 하다」），扩宽讨论层次，也是全文的收束方式。"
          ]
        }
      ]
    }
  },
  {
    "title": "한국어 높임말의 변화",
    "body": "한국어의 높임말은 단순한 예절 표현이 아니라 화자와 청자 사이의 사회적 관계, 위계, 친밀도, 공적·사적 맥락을 문법적으로 표시하는 체계이다. 전통적으로 높임말은 주체 높임의 선어말어미 ‘-시-’, 객체 높임 어휘, 청자 높임의 종결어미, 그리고 ‘진지’, ‘연세’, ‘댁’ 같은 특수 어휘를 통해 실현되었다. 특히 나이, 직급, 사회적 지위가 높은 사람을 기준으로 언어 형식이 선택되는 경우가 많았고, 이러한 규범은 가족, 학교, 직장에서 자연스럽게 학습되었다. 따라서 높임말은 개인의 말버릇이라기보다 사회 질서를 반영하는 문법 장치였다.\n\n그러나 현대 한국 사회에서는 높임말을 둘러싼 조건이 빠르게 변하고 있다. 조직 문화가 수평적으로 바뀌고 개인적 친밀도가 중시되면서, 직급이나 나이만으로 말을 높이는 관행은 약화되었다. 직장에서는 ‘과장님’, ‘부장님’ 같은 직급 호칭과 함께 ‘님’을 붙이는 일반 호칭이 확산되었고, 고객이나 낯선 상대에게는 ‘고객님’, ‘사장님’처럼 신분보다 관계를 드러내는 호칭이 선호된다. 또한 온라인 소통에서는 얼굴이나 목소리 같은 비언어적 단서가 사라지기 때문에, 높임말이 예의 확인과 갈등 회피의 도구로 더 자주 사용된다. 이처럼 높임말 변화의 배경에는 제도적 평등, 개인화, 디지털 매체의 확산이 함께 작용한다.\n\n청자 높임 체계에서 가장 뚜렷한 변화는 ‘-요’체의 확대이다. 전통적으로 공식 자리에서는 ‘-습니다/ㅂ니다’체가, 비공식 자리에서는 반말이나 ‘-어/아’체가 주로 쓰였다. 그러나 현대 구어에서는 ‘-요’체가 공식과 비공식의 중간 단계로 기능하며, 직장, 방송, 온라인 상거래 등 다양한 장르로 퍼졌다. ‘-요’체는 상대를 높이면서도 지나친 격식을 피할 수 있어, 수평적이지만 무례하지 않은 관계를 만들기에 적합하다. 물론 연령이나 직급 차이가 큰 상황에서는 여전히 ‘-습니다’체가 선호되고, 반말은 허용 범위가 좁아졌다. 그 결과 한국어 화자는 상황과 상대에 따라 종결어미를 끊임없이 조정하며 복합적인 예절을 실천한다.\n\n어휘 높임과 호칭에서도 변화가 뚜렷하다. ‘진지’, ‘연세’, ‘댁’, ‘말씀’처럼 특정 대상에게만 쓰는 높임 어휘는 여전히 남아 있지만, 일상 대화에서는 ‘밥’, ‘나이’, ‘집’ 같은 평범한 표현이 더 자주 쓰이기도 한다. 반면 ‘드시다’, ‘계시다’, ‘뵙다’ 같은 동사 높임은 공식성과 관계 조정의 필요에 따라 유지된다. 호칭에서는 ‘선생님’, ‘교수님’ 같은 전통적 호칭과 ‘님’, ‘분’ 같은 범용 호칭이 결합하여, 신분보다 개별 관계와 상황을 반영하는 방향으로 재편되고 있다. 이는 높임말이 사라지는 과정이라기보다, 사용 범위와 기능이 새롭게 조정되는 과정으로 볼 수 있다.\n\n앞으로 한국어 높임말은 더욱 상황 중심적이고 상호적인 방향으로 변할 가능성이 크다. 과거의 높임말이 일방적으로 높은 사람에게 맞추는 예절이었다면, 현대의 높임말은 상대의 자존감과 편안함을 함께 고려하는 소통 전략으로 확장되고 있다. 물론 연령과 위계에 민감한 문화적 관습이 단기간에 사라지지는 않을 것이다. 그러나 젊은 층이 ‘-요’체와 ‘님’ 호칭을 자연스럽게 사용하고, 온라인에서 예의를 표시하는 방식이 새로 만들어지면서, 높임말의 규범도 유연하게 재편될 전망이다. 중요한 것은 높임말을 단순한 격식으로 보는 것이 아니라, 관계를 존중하고 갈등을 줄이는 동적 장치로 이해하는 일이다.",
    "translation": "韩国语的敬语不仅是单纯的礼仪表达，而是用语法标记说话人与听话人之间的社会关系、等级、亲疏以及公共/私人语境的体系。传统上，敬语通过主体敬语的先语末语尾‘-시-’、客体敬语词汇、听话人敬语的终结语尾，以及‘饭/真食’、‘年纪’、‘府上/家’等特殊词汇来实现。尤其常见的是以年龄、职级、社会地位高的人为基准来选择语言形式，这种规范在家庭、学校、职场中被自然学习。因此，敬语与其说是个人说话习惯，不如说是反映社会秩序的语法装置。\n\n然而在现代韩国社会，围绕敬语的条件正快速变化。随着组织文化转向水平化、个人间亲密度受到重视，仅凭职级或年龄来抬高说话的惯例被削弱。在职场中，像‘科长大人’、‘部长大人’这样的职级称呼与附加‘님’的一般称呼一同扩散；对顾客或陌生人，则偏好‘顾客님’、‘老板님’这类显示关系而非身份的称呼。此外，在线上交流中，脸孔、声音等非语言线索消失，因此敬语更频繁地被用作确认礼仪、回避冲突的工具。如此，敬语变化的背景中，制度性平等、个人化、数字媒介的扩散共同起作用。\n\n在听话人敬语体系中，最明显的变化是‘-요’体的扩大。传统上，正式场合主要用‘-습니다/ㅂ니다’体，非正式场合主要用半语或‘-어/아’体。然而在现代口语中，‘-요’体作为正式与非正式之间的中间阶段发挥作用，并扩散到职场、广播、线上交易等多种领域。‘-요’体既能抬高对方，又能避免过度拘礼，因而适合建立平等但不无礼的关系。当然，在年龄或职级差距较大的情况下，‘-습니다’体仍受青睐，半语的允许范围则变窄。其结果，韩国语说话人根据情况和对方不断调整终结语尾，实践复杂的礼仪。\n\n在词汇敬语和称呼上，变化也很明显。‘真食/饭’，‘年纪’，‘府上/家’，‘话/言’这类只对特定对象使用的敬语词汇仍然存在，但在日常对话中，‘饭’、‘年龄’、‘家’等普通表达也更多被使用。相反，‘吃（敬语）’、‘在（敬语）’、‘拜见’等动词敬语则因正式性和关系调节的需要而维持。称呼方面，传统称呼如‘老师/先生님’、‘教授님’与‘님’、‘位/人’等通用称呼结合，正朝着反映个别关系和情境而非身份的方向重组。这与其说是敬语消失的过程，不如说是使用范围和功能被重新调整的过程。\n\n未来韩国语敬语极有可能朝着更以情境为中心、更相互性的方向变化。如果说过去的敬语是单方面迎合地位高者的礼仪，那么现代敬语正扩展为同时考虑对方自尊与舒适感的沟通策略。当然，对年龄和等级敏感的文化惯例不会在短期内消失。但随着年轻群体自然使用‘-요’体和‘님’称呼，线上表示礼仪的方式被新创造出来，敬语的规范也有望灵活重组。重要的不是把敬语看作单纯的格式，而是将其理解为尊重关系、减少冲突的动态装置。",
    "vocab": [
      {
        "term": "높임말",
        "reading": "nopimmal",
        "pos": "명사",
        "meaning": "敬语",
        "example": "한국어 높임말은 관계에 따라 달라진다."
      },
      {
        "term": "위계",
        "reading": "wigye",
        "pos": "명사",
        "meaning": "等级；层级",
        "example": "전통 사회에서는 위계가 높임말 선택에 큰 영향을 주었다."
      },
      {
        "term": "화자",
        "reading": "hwaja",
        "pos": "명사",
        "meaning": "说话人；发话者",
        "example": "화자는 청자의 지위에 맞춰 종결어미를 고른다."
      },
      {
        "term": "청자",
        "reading": "cheongja",
        "pos": "명사",
        "meaning": "听话人；受话者",
        "example": "청자가 낯선 사람이면 ‘-요’체를 쓰는 것이 안전하다."
      },
      {
        "term": "선어말어미",
        "reading": "seon-eomal-eomi",
        "pos": "명사",
        "meaning": "先语末语尾",
        "example": "-시-는 주체 높임을 나타내는 선어말어미이다."
      },
      {
        "term": "종결어미",
        "reading": "jonggyeol-eomi",
        "pos": "명사",
        "meaning": "终结语尾",
        "example": "상황에 따라 종결어미를 달리 선택해야 한다."
      },
      {
        "term": "호칭",
        "reading": "hoching",
        "pos": "명사",
        "meaning": "称呼；称谓",
        "example": "직장에서는 ‘님’이라는 호칭이 널리 쓰인다."
      },
      {
        "term": "수평적",
        "reading": "supyeongjeok",
        "pos": "관형사",
        "meaning": "水平的；平等的",
        "example": "수평적 조직문화가 높임말 사용을 바꾸었다."
      },
      {
        "term": "재편",
        "reading": "jaepyeon",
        "pos": "명사",
        "meaning": "重组；重新编排",
        "example": "높임말 변화는 붕괴라기보다 재편이다."
      },
      {
        "term": "상호적",
        "reading": "sanghojeok",
        "pos": "관형사",
        "meaning": "相互的",
        "example": "높임말은 상호적 배려의 소통 전략으로 변하고 있다."
      }
    ],
    "questions": [
      {
        "prompt": "한국어 높임말에 대한 설명으로 가장 알맞은 것은?",
        "options": [
          "단순한 예절 표현이며 사회적 관계와는 무관하다.",
          "전통적으로 나이, 직급, 사회적 지위를 반영하는 문법 장치였다.",
          "현대 사회에서는 완전히 사라져 사용되지 않는다.",
          "화자의 개인적 말버릇에만 해당한다."
        ],
        "answer": 1,
        "explain": "原文第一段指出‘높임말은 … 사회적 관계, 위계, 친밀도, 공적·사적 맥락을 문법적으로 표시하는 체계’이며，‘특히 나이, 직급, 사회적 지위가 높은 사람을 기준으로 언어 형식이 선택되는 경우가 많았다’고 했다。因此选第二项。第一项与‘문법 장치’矛盾；第三、四项原文均未支持。"
      },
      {
        "prompt": "현대 높임말 변화의 배경으로 언급되지 않은 것은?",
        "options": [
          "조직 문화의 수평화",
          "개인화와 친밀도 중시",
          "디지털 매체의 확산",
          "한자 어휘의 급격한 증가"
        ],
        "answer": 3,
        "explain": "原文第二段末句明确列出‘제도적 평등, 개인화, 디지털 매체의 확산’三大背景，并提到‘조직 문화가 수평적으로 바뀌고 개인적 친밀도가 중시’되었다。‘한자 어휘의 급격한 증가’在原文中没有出现，因此选第四项。"
      },
      {
        "prompt": "‘-요’체에 대한 설명으로 맞는 것은?",
        "options": [
          "공식 자리에서만 사용되는 매우 격식적인 종결어미이다.",
          "전통적으로 반말을 대체하지 않고 비공식 자리에만 쓰였다.",
          "상대를 높이면서도 지나친 격식을 피하는 중간 단계로 확대되었다.",
          "연령과 직급 차이가 큰 상황에서 반말보다 더 선호된다."
        ],
        "answer": 2,
        "explain": "原文第三段指出‘-요’체가 ‘공식과 비공식의 중간 단계로 기능’하며 ‘상대를 높이면서도 지나친 격식을 피할 수 있어’ 적합하다고 했다。因此第三项正确。第一项与‘중간 단계’不符；第二项与‘확대’趋势相反；第四项与原文‘연령이나 직급 차이가 큰 상황에서는 여전히 ‘-습니다’체가 선호되고, 반말은 허용 범위가 좁아졌다’矛盾。"
      },
      {
        "prompt": "필자가 높임말 변화에 대해 내린 결론으로 가장 알맞은 것은?",
        "options": [
          "높임말은 곧 붕괴되어 한국어에서 사라질 것이다.",
          "높임말은 과거의 위계 질서를 그대로 유지하는 장치이다.",
          "높임말은 관계를 존중하고 갈등을 줄이는 동적 장치로 재편되고 있다.",
          "높임말 규범은 온라인 소통에서만 의미를 잃었다."
        ],
        "answer": 2,
        "explain": "原文第四段说‘이는 높임말이 사라지는 과정이라기보다, 사용 범위와 기능이 새롭게 조정되는 과정’，第五段末句又强调‘관계를 존중하고 갈등을 줄이는 동적 장치로 이해하는 일이다’。因此第三项最符合作者结论。第一项与‘사라지는 과정이라기보다’相反；第二项忽略‘재편’；第四项范围缩小且原文无此意。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "한국어의 높임말은 단순한 예절 표현이 아니라 화자와 청자 사이의 사회적 관계, 위계, 친밀도, 공적·사적 맥락을 문법적으로 표시하는 체계이다. 전통적으로 높임말은 주체 높임의 선어말어미 ‘-시-’, 객체 높임 어휘, 청자 높임의 종결어미, 그리고 ‘진지’, ‘연세’, ‘댁’ 같은 특수 어휘를 통해 실현되었다. 특히 나이, 직급, 사회적 지위가 높은 사람을 기준으로 언어 형식이 선택되는 경우가 많았고, 이러한 규범은 가족, 학교, 직장에서 자연스럽게 학습되었다. 따라서 높임말은 개인의 말버릇이라기보다 사회 질서를 반영하는 문법 장치였다.",
          "translation": "韩国语的敬语不仅是单纯的礼仪表达，而是用语法标记说话人与听话人之间的社会关系、等级、亲疏以及公共/私人语境的体系。传统上，敬语通过主体敬语的先语末语尾‘-시-’、客体敬语词汇、听话人敬语的终结语尾，以及‘饭/真食’、‘年纪’、‘府上/家’等特殊词汇来实现。尤其常见的是以年龄、职级、社会地位高的人为基准来选择语言形式，这种规范在家庭、学校、职场中被自然学习。因此，敬语与其说是个人说话习惯，不如说是反映社会秩序的语法装置。",
          "tips": [
            "长难句：'전통적으로 … 실현되었다' 主干是 '높임말은 … 실현되었다'，中间列举四种手段，翻译时可按“通过……实现”处理。",
            "论证结构：本段先下定义，再从语法手段、选择基准、习得场所层层说明敬语的社会性。"
          ]
        },
        {
          "text": "그러나 현대 한국 사회에서는 높임말을 둘러싼 조건이 빠르게 변하고 있다. 조직 문화가 수평적으로 바뀌고 개인적 친밀도가 중시되면서, 직급이나 나이만으로 말을 높이는 관행은 약화되었다. 직장에서는 ‘과장님’, ‘부장님’ 같은 직급 호칭과 함께 ‘님’을 붙이는 일반 호칭이 확산되었고, 고객이나 낯선 상대에게는 ‘고객님’, ‘사장님’처럼 신분보다 관계를 드러내는 호칭이 선호된다. 또한 온라인 소통에서는 얼굴이나 목소리 같은 비언어적 단서가 사라지기 때문에, 높임말이 예의 확인과 갈등 회피의 도구로 더 자주 사용된다. 이처럼 높임말 변화의 배경에는 제도적 평등, 개인화, 디지털 매체의 확산이 함께 작용한다.",
          "translation": "然而在现代韩国社会，围绕敬语的条件正快速变化。随着组织文化转向水平化、个人间亲密度受到重视，仅凭职级或年龄来抬高说话的惯例被削弱。在职场中，像‘科长大人’、‘部长大人’这样的职级称呼与附加‘님’的一般称呼一同扩散；对顾客或陌生人，则偏好‘顾客님’、‘老板님’这类显示关系而非身份的称呼。此外，在线上交流中，脸孔、声音等非语言线索消失，因此敬语更频繁地被用作确认礼仪、回避冲突的工具。如此，敬语变化的背景中，制度性平等、个人化、数字媒介的扩散共同起作用。",
          "tips": [
            "‘직급이나 나이만으로 말을 높이는 관행’中 ‘만으로’表示“仅凭……”，否定范围明确。",
            "本段采用“现象—表现—原因”结构，最后一句总结三大动因。"
          ]
        },
        {
          "text": "청자 높임 체계에서 가장 뚜렷한 변화는 ‘-요’체의 확대이다. 전통적으로 공식 자리에서는 ‘-습니다/ㅂ니다’체가, 비공식 자리에서는 반말이나 ‘-어/아’체가 주로 쓰였다. 그러나 현대 구어에서는 ‘-요’체가 공식과 비공식의 중간 단계로 기능하며, 직장, 방송, 온라인 상거래 등 다양한 장르로 퍼졌다. ‘-요’체는 상대를 높이면서도 지나친 격식을 피할 수 있어, 수평적이지만 무례하지 않은 관계를 만들기에 적합하다. 물론 연령이나 직급 차이가 큰 상황에서는 여전히 ‘-습니다’체가 선호되고, 반말은 허용 범위가 좁아졌다. 그 결과 한국어 화자는 상황과 상대에 따라 종결어미를 끊임없이 조정하며 복합적인 예절을 실천한다.",
          "translation": "在听话人敬语体系中，最明显的变化是‘-요’体的扩大。传统上，正式场合主要用‘-습니다/ㅂ니다’体，非正式场合主要用半语或‘-어/아’体。然而在现代口语中，‘-요’体作为正式与非正式之间的中间阶段发挥作用，并扩散到职场、广播、线上交易等多种领域。‘-요’体既能抬高对方，又能避免过度拘礼，因而适合建立平等但不无礼的关系。当然，在年龄或职级差距较大的情况下，‘-습니다’体仍受青睐，半语的允许范围则变窄。其结果，韩国语说话人根据情况和对方不断调整终结语尾，实践复杂的礼仪。",
          "tips": [
            "长难句：‘-요’체는 … 적합하다 中 ‘상대를 높이면서도’表示“既抬高对方又……”，注意‘면서도’的转折兼让步。",
            "论证结构：先对比传统与现代，再说明功能与限制，最后落到说话人的动态选择。"
          ]
        },
        {
          "text": "어휘 높임과 호칭에서도 변화가 뚜렷하다. ‘진지’, ‘연세’, ‘댁’, ‘말씀’처럼 특정 대상에게만 쓰는 높임 어휘는 여전히 남아 있지만, 일상 대화에서는 ‘밥’, ‘나이’, ‘집’ 같은 평범한 표현이 더 자주 쓰이기도 한다. 반면 ‘드시다’, ‘계시다’, ‘뵙다’ 같은 동사 높임은 공식성과 관계 조정의 필요에 따라 유지된다. 호칭에서는 ‘선생님’, ‘교수님’ 같은 전통적 호칭과 ‘님’, ‘분’ 같은 범용 호칭이 결합하여, 신분보다 개별 관계와 상황을 반영하는 방향으로 재편되고 있다. 이는 높임말이 사라지는 과정이라기보다, 사용 범위와 기능이 새롭게 조정되는 과정으로 볼 수 있다.",
          "translation": "在词汇敬语和称呼上，变化也很明显。‘真食/饭’，‘年纪’，‘府上/家’，‘话/言’这类只对特定对象使用的敬语词汇仍然存在，但在日常对话中，‘饭’、‘年龄’、‘家’等普通表达也更多被使用。相反，‘吃（敬语）’、‘在（敬语）’、‘拜见’等动词敬语则因正式性和关系调节的需要而维持。称呼方面，传统称呼如‘老师/先生님’、‘教授님’与‘님’、‘位/人’等通用称呼结合，正朝着反映个别关系和情境而非身份的方向重组。这与其说是敬语消失的过程，不如说是使用范围和功能被重新调整的过程。",
          "tips": [
            "‘이는 … 과정이라기보다 … 과정으로 볼 수 있다’是“与其说A不如说B”的典型表达，抓住作者立场。",
            "本段从词汇、动词、称呼三个层面举例，最后一句作评价性总结。"
          ]
        },
        {
          "text": "앞으로 한국어 높임말은 더욱 상황 중심적이고 상호적인 방향으로 변할 가능성이 크다. 과거의 높임말이 일방적으로 높은 사람에게 맞추는 예절이었다면, 현대의 높임말은 상대의 자존감과 편안함을 함께 고려하는 소통 전략으로 확장되고 있다. 물론 연령과 위계에 민감한 문화적 관습이 단기간에 사라지지는 않을 것이다. 그러나 젊은 층이 ‘-요’체와 ‘님’ 호칭을 자연스럽게 사용하고, 온라인에서 예의를 표시하는 방식이 새로 만들어지면서, 높임말의 규범도 유연하게 재편될 전망이다. 중요한 것은 높임말을 단순한 격식으로 보는 것이 아니라, 관계를 존중하고 갈등을 줄이는 동적 장치로 이해하는 일이다.",
          "translation": "未来韩国语敬语极有可能朝着更以情境为中心、更相互性的方向变化。如果说过去的敬语是单方面迎合地位高者的礼仪，那么现代敬语正扩展为同时考虑对方自尊与舒适感的沟通策略。当然，对年龄和等级敏感的文化惯例不会在短期内消失。但随着年轻群体自然使用‘-요’体和‘님’称呼，线上表示礼仪的方式被新创造出来，敬语的规范也有望灵活重组。重要的不是把敬语看作单纯的格式，而是将其理解为尊重关系、减少冲突的动态装置。",
          "tips": [
            "‘과거의 … 있었다면, 현대의 … 확장되고 있다’是对比句式，用于呈现历时变化。",
            "末句‘중요한 것은 … 일이다’提出作者主张：敬语是动态的关系装置。"
          ]
        }
      ]
    }
  },
  {
    "title": "전통 시장과 온라인 유통: 공존과 전환의 과제",
    "body": "전통 시장은 지역 경제와 공동체 생활의 핵심 공간으로 오랫동안 기능해 왔다. 좁은 골목에 상인들이 밀집해 신선식품, 생활용품, 먹거리 등을 대면 거래 방식으로 판매하며, 소비자는 물건을 직접 보고 고르는 과정에서 신뢰와 즉흥적 구매의 즐거움을 얻는다. 그러나 최근 온라인 유통의 급속한 확장은 이러한 전통 시장의 존재 방식을 근본적으로 흔들고 있다. 소비자는 시공간의 제약 없이 상품을 검색하고 가격을 비교하며, 새벽 배송과 당일 배송 같은 서비스를 당연하게 여기게 되었다. 따라서 전통 시장은 단순한 오프라인 매장의 집합을 넘어 디지털 환경에 적응해야 하는 과제를 떠안게 되었다.\n\n온라인 유통의 가장 큰 특징은 검색 비용의 절감과 규모의 경제이다. 소비자는 수많은 판매자의 상품을 한 화면에서 비교할 수 있고, 플랫폼은 알고리즘을 통해 개인화된 추천을 제공한다. 판매자 역시 전국 또는 전 세계 소비자를 대상으로 거래할 수 있어 지리적 한계를 극복한다. 그러나 이러한 구조는 소수의 대형 플랫폼에 거래와 데이터가 집중되는 결과를 낳는다. 입점 상인은 플랫폼이 정한 수수료, 노출 순위, 광고 정책에 의존하게 되며, 가격 경쟁이 치열해질수록 수익성은 악화될 수 있다. 결국 온라인 유통은 소비자 편익을 확대하는 동시에 시장 권력의 불균형을 심화하는 양면성을 지닌다.\n\n전통 시장은 여전히 온라인 유통이 대체하기 어려운 강점을 보유한다. 첫째, 상인과 소비자 사이의 대면 신뢰는 품질 보증과 관계 형성에 기여한다. 둘째, 신선식품이나 수산물처럼 눈으로 확인하고 즉시 구매해야 하는 상품에서는 현장성이 중요하다. 셋째, 지역 고유의 먹거리와 문화가 결합된 시장은 관광 자원으로서의 가치도 지닌다. 반면, 전통 시장은 상품 정보의 표준화가 어렵고, 물류와 결제 시스템이 분산되어 있으며, 디지털 마케팅 역량이 부족하다는 한계를 지닌다. 이러한 약점은 소비자 이탈과 매출 감소로 이어질 수 있어, 전통 시장의 강점을 온라인 환경과 연결하는 전략이 필요하다.\n\n최근에는 전통 시장을 온라인 유통과 결합하려는 시도가 늘고 있다. 대표적으로 공동 배송 시스템, 라이브커머스, O2O 주문 플랫폼, 지역 화폐 연동 결제 등이 도입되고 있다. 상인회가 공동으로 온라인 몰을 운영하면 개별 상인의 디지털 역량 부족을 보완할 수 있고, 배송 비용을 절감하며, 상품의 지역성을 차별화 요소로 활용할 수 있다. 공공 기관도 디지털 교육, 물류 인프라, 포장 규격화 등을 지원하여 전환을 돕는다. 다만, 품질 관리와 위생 기준, 배송 속도, 플랫폼 수수료 문제는 여전히 해결해야 할 과제로 남아 있다. 성공적인 전환은 단순한 기술 도입이 아니라 상인, 소비자, 공공 부문의 협력에 달려 있다.\n\n결론적으로 전통 시장과 온라인 유통의 관계는 단순한 대체나 경쟁으로만 설명하기 어렵다. 온라인 유통은 효율성과 접근성을 제공하지만, 전통 시장은 신뢰, 현장성, 지역 정체성이라는 고유 가치를 지닌다. 따라서 정책은 대형 플랫폼의 독점을 억제하고, 소상공인과 전통 시장이 디지털 생태계에 진입할 수 있는 공공 인프라를 조성하는 방향으로 나아가야 한다. 소비자 역시 가격만 아니라 지역 경제의 지속가능성을 고려하는 선택을 할 필요가 있다. 결국 전통 시장과 온라인 유통이 상생하려면, 기술적 연결과 제도적 보완, 그리고 사회적 신뢰가 함께 작동해야 한다.",
    "translation": "传统市场长期以来作为地方经济和共同体生活的核心空间发挥作用。商人们密集在狭窄的小巷里，以面对面交易方式销售生鲜食品、生活用品、食品等，消费者在亲自查看、挑选物品的过程中获得信任和即兴购买的乐趣。然而，最近线上流通的急速扩张从根本上动摇了传统市场的存在方式。消费者可以不受时空限制地搜索商品、比较价格，并理所当然地享受凌晨配送、当日配送等服务。因此，传统市场不再只是线下店铺的集合，而是承担起适应数字环境的课题。\n\n线上流通最大的特点是搜索成本降低和规模经济。消费者可以在一个屏幕上比较众多卖家的商品，平台通过算法提供个性化推荐。卖家也能面向全国或全球消费者进行交易，从而克服地理限制。然而，这种结构导致交易和数据向少数大型平台集中。入驻商人依赖平台规定的手续费、曝光排名和广告政策，价格竞争越激烈，收益性可能越恶化。最终，线上流通在扩大消费者便利的同时，也加深了市场权力的不平衡，具有两面性。\n\n传统市场仍然拥有线上流通难以替代的优势。第一，商人与消费者之间面对面的信任有助于品质保证和关系形成。第二，在生鲜食品或水产品等需要亲眼确认并立即购买的商品上，现场性很重要。第三，结合地方特有饮食和文化的市场也具有作为旅游资源的价值。相反，传统市场存在商品信息难以标准化、物流和支付系统分散、数字营销能力不足等局限。这些弱点可能导致消费者流失和销售额下降，因此需要将传统市场的优势与线上环境相连接的战略。\n\n最近，将传统市场与线上流通结合的尝试正在增加。代表性例子包括共同配送系统、直播电商、O2O订购平台、与地方货币联动的支付等。商人会共同运营线上商城，可以弥补单个商人数字能力不足，降低配送成本，并把商品的地区性作为差异化要素加以利用。公共机构也支持数字教育、物流基础设施、包装规格化等，帮助转型。不过，品质管理和卫生标准、配送速度、平台手续费问题仍是需要解决的课题。成功的转型不只取决于技术引入，还取决于商人、消费者和公共部门的合作。\n\n结论上，传统市场与线上流通的关系很难仅用替代或竞争来解释。线上流通提供效率和可及性，但传统市场拥有信任、现场性、地区认同等固有价值。因此，政策应朝着抑制大型平台垄断、营造小工商业者和传统市场能够进入数字生态的公共基础设施的方向推进。消费者也需要做出不仅考虑价格，也考虑地方经济可持续性的选择。最终，传统市场与线上流通要实现共生，技术连接、制度补充和社会信任必须共同运作。",
    "vocab": [
      {
        "term": "전통 시장",
        "reading": "jeontong sijang",
        "pos": "명사",
        "meaning": "传统市场",
        "example": "전통 시장은 지역 경제와 공동체의 중요한 공간이다."
      },
      {
        "term": "온라인 유통",
        "reading": "online yutong",
        "pos": "명사",
        "meaning": "线上流通；在线分销",
        "example": "온라인 유통의 발달은 소비자의 구매 방식을 바꾸었다."
      },
      {
        "term": "소비자",
        "reading": "sobija",
        "pos": "명사",
        "meaning": "消费者",
        "example": "소비자는 여러 플랫폼에서 가격을 비교할 수 있다."
      },
      {
        "term": "플랫폼",
        "reading": "peullaetpom",
        "pos": "명사",
        "meaning": "平台",
        "example": "대형 플랫폼에 거래와 데이터가 집중되는 경향이 있다."
      },
      {
        "term": "물류",
        "reading": "mullyu",
        "pos": "명사",
        "meaning": "物流",
        "example": "전통 시장은 물류와 결제 시스템이 분산되어 있다."
      },
      {
        "term": "라이브커머스",
        "reading": "raibeukeomeoseu",
        "pos": "명사",
        "meaning": "直播电商",
        "example": "라이브커머스는 실시간 소통을 통해 상품을 판매한다."
      },
      {
        "term": "배송",
        "reading": "baesong",
        "pos": "명사",
        "meaning": "配送",
        "example": "공동 배송 시스템은 배송 비용을 절감하는 데 기여한다."
      },
      {
        "term": "상인",
        "reading": "sangin",
        "pos": "명사",
        "meaning": "商人",
        "example": "상인회는 온라인 몰을 공동으로 운영하기로 했다."
      },
      {
        "term": "경쟁력",
        "reading": "gyeongjaengnyeok",
        "pos": "명사",
        "meaning": "竞争力",
        "example": "전통 시장은 현장성과 신뢰를 바탕으로 경쟁력을 확보할 수 있다."
      },
      {
        "term": "상생",
        "reading": "sangsaeng",
        "pos": "명사",
        "meaning": "共生；相生",
        "example": "전통 시장과 온라인 유통의 상생을 위한 제도적 지원이 필요하다."
      }
    ],
    "questions": [
      {
        "prompt": "전통 시장의 강점으로 언급되지 않은 것은?",
        "options": [
          "상인과 소비자 사이의 대면 신뢰",
          "신선식품의 현장성",
          "대규모 자본을 통한 가격 결정력",
          "지역 문화와 결합된 관광 가치"
        ],
        "answer": 2,
        "explain": "第三段明确列出传统市场的强项为‘대면 신뢰’, ‘현장성’, ‘관광 자원으로서의 가치’。‘대규모 자본을 통한 가격 결정력’은 온라인 대형 플랫폼의 시장 권력에 가까운 내용으로, 전통 시장의 강점으로 제시되지 않았다。"
      },
      {
        "prompt": "온라인 유통의 양면성에 대한 설명으로 적절한 것은?",
        "options": [
          "소비자 편익을 줄이고 시장 권력의 불균형도 줄인다.",
          "소비자 편익을 확대하지만 시장 권력의 불균형을 심화한다.",
          "검색 비용을 높이고 데이터를 여러 플랫폼에 분산한다.",
          "지역 상인의 수익성을 항상 보장한다."
        ],
        "answer": 1,
        "explain": "第二段末句指出线上流通‘소비자 편익을 확대하는 동시에 시장 권력의 불균형을 심화하는 양면성’을 지닌다。因此正确项是扩大便利但加深权力不平衡。"
      },
      {
        "prompt": "전통 시장의 온라인 전환 시도에 대한 내용으로 맞는 것은?",
        "options": [
          "공동 배송과 라이브커머스가 전환 사례로 언급되었다.",
          "공공 기관이 플랫폼 수수료를 완전히 철폐했다.",
          "O2O 플랫폼이 품질 관리 문제를 모두 해결했다.",
          "개별 상인의 디지털 역량 부족은 이미 극복되었다."
        ],
        "answer": 0,
        "explain": "第四段开头列举‘공동 배송 시스템, 라이브커머스, O2O 주문 플랫폼, 지역 화폐 연동 결제’等尝试；同时指出‘품질 관리와 위생 기준, 배송 속도, 플랫폼 수수료 문제는 여전히 해결해야 할 과제’。"
      },
      {
        "prompt": "필자가 강조하는 전통 시장과 온라인 유통의 관계로 가장 적절한 것은?",
        "options": [
          "온라인 유통이 전통 시장을 완전히 대체해야 한다.",
          "전통 시장은 디지털 환경에서 경쟁할 필요가 없다.",
          "기술적 연결, 제도적 보완, 사회적 신뢰를 통한 상생이 필요하다.",
          "대형 플랫폼의 독점을 강화해야 한다."
        ],
        "answer": 2,
        "explain": "末段指出两者关系不是单纯替代或竞争，并提出政策应抑制大型平台垄断、营造公共基础设施，最后强调‘기술적 연결과 제도적 보완, 그리고 사회적 신뢰가 함께 작동해야 한다’，即需要共生。"
      }
    ],
    "readingScript": {
      "segments": [
        {
          "text": "전통 시장은 지역 경제와 공동체 생활의 핵심 공간으로 오랫동안 기능해 왔다. 좁은 골목에 상인들이 밀집해 신선식품, 생활용품, 먹거리 등을 대면 거래 방식으로 판매하며, 소비자는 물건을 직접 보고 고르는 과정에서 신뢰와 즉흥적 구매의 즐거움을 얻는다. 그러나 최근 온라인 유통의 급속한 확장은 이러한 전통 시장의 존재 방식을 근본적으로 흔들고 있다. 소비자는 시공간의 제약 없이 상품을 검색하고 가격을 비교하며, 새벽 배송과 당일 배송 같은 서비스를 당연하게 여기게 되었다. 따라서 전통 시장은 단순한 오프라인 매장의 집합을 넘어 디지털 환경에 적응해야 하는 과제를 떠안게 되었다.",
          "translation": "传统市场长期以来作为地方经济和共同体生活的核心空间发挥作用。商人们密集在狭窄的小巷里，以面对面交易方式销售生鲜食品、生活用品、食品等，消费者在亲自查看、挑选物品的过程中获得信任和即兴购买的乐趣。然而，最近线上流通的急速扩张从根本上动摇了传统市场的存在方式。消费者可以不受时空限制地搜索商品、比较价格，并理所当然地享受凌晨配送、当日配送等服务。因此，传统市场不再只是线下店铺的集合，而是承担起适应数字环境的课题。",
          "tips": [
            "首句用‘...로 기능해 왔다’点明历史功能；末句‘...을 넘어 ...해야 하는 과제를 떠안게 되었다’是结论句，提示传统市场面临转型压力。"
          ]
        },
        {
          "text": "온라인 유통의 가장 큰 특징은 검색 비용의 절감과 규모의 경제이다. 소비자는 수많은 판매자의 상품을 한 화면에서 비교할 수 있고, 플랫폼은 알고리즘을 통해 개인화된 추천을 제공한다. 판매자 역시 전국 또는 전 세계 소비자를 대상으로 거래할 수 있어 지리적 한계를 극복한다. 그러나 이러한 구조는 소수의 대형 플랫폼에 거래와 데이터가 집중되는 결과를 낳는다. 입점 상인은 플랫폼이 정한 수수료, 노출 순위, 광고 정책에 의존하게 되며, 가격 경쟁이 치열해질수록 수익성은 악화될 수 있다. 결국 온라인 유통은 소비자 편익을 확대하는 동시에 시장 권력의 불균형을 심화하는 양면성을 지닌다.",
          "translation": "线上流通最大的特点是搜索成本降低和规模经济。消费者可以在一个屏幕上比较众多卖家的商品，平台通过算法提供个性化推荐。卖家也能面向全国或全球消费者进行交易，从而克服地理限制。然而，这种结构导致交易和数据向少数大型平台集中。入驻商人依赖平台规定的手续费、曝光排名和广告政策，价格竞争越激烈，收益性可能越恶化。最终，线上流通在扩大消费者便利的同时，也加深了市场权力的不平衡，具有两面性。",
          "tips": [
            "论证结构为先扬后抑：先说明效率与便利，再指出平台集中、商人依赖和收益恶化。注意‘그러나’后的转折核心。"
          ]
        },
        {
          "text": "전통 시장은 여전히 온라인 유통이 대체하기 어려운 강점을 보유한다. 첫째, 상인과 소비자 사이의 대면 신뢰는 품질 보증과 관계 형성에 기여한다. 둘째, 신선식품이나 수산물처럼 눈으로 확인하고 즉시 구매해야 하는 상품에서는 현장성이 중요하다. 셋째, 지역 고유의 먹거리와 문화가 결합된 시장은 관광 자원으로서의 가치도 지닌다. 반면, 전통 시장은 상품 정보의 표준화가 어렵고, 물류와 결제 시스템이 분산되어 있으며, 디지털 마케팅 역량이 부족하다는 한계를 지닌다. 이러한 약점은 소비자 이탈과 매출 감소로 이어질 수 있어, 전통 시장의 강점을 온라인 환경과 연결하는 전략이 필요하다.",
          "translation": "传统市场仍然拥有线上流通难以替代的优势。第一，商人与消费者之间面对面的信任有助于品质保证和关系形成。第二，在生鲜食品或水产品等需要亲眼确认并立即购买的商品上，现场性很重要。第三，结合地方特有饮食和文化的市场也具有作为旅游资源的价值。相反，传统市场存在商品信息难以标准化、物流和支付系统分散、数字营销能力不足等局限。这些弱点可能导致消费者流失和销售额下降，因此需要将传统市场的优势与线上环境相连接的战略。",
          "tips": [
            "本段用‘첫째, 둘째, 셋째’列举优势，用‘반면’转折列举局限；阅读时注意对比结构。"
          ]
        },
        {
          "text": "최근에는 전통 시장을 온라인 유통과 결합하려는 시도가 늘고 있다. 대표적으로 공동 배송 시스템, 라이브커머스, O2O 주문 플랫폼, 지역 화폐 연동 결제 등이 도입되고 있다. 상인회가 공동으로 온라인 몰을 운영하면 개별 상인의 디지털 역량 부족을 보완할 수 있고, 배송 비용을 절감하며, 상품의 지역성을 차별화 요소로 활용할 수 있다. 공공 기관도 디지털 교육, 물류 인프라, 포장 규격화 등을 지원하여 전환을 돕는다. 다만, 품질 관리와 위생 기준, 배송 속도, 플랫폼 수수료 문제는 여전히 해결해야 할 과제로 남아 있다. 성공적인 전환은 단순한 기술 도입이 아니라 상인, 소비자, 공공 부문의 협력에 달려 있다.",
          "translation": "最近，将传统市场与线上流通结合的尝试正在增加。代表性例子包括共同配送系统、直播电商、O2O订购平台、与地方货币联动的支付等。商人会共同运营线上商城，可以弥补单个商人数字能力不足，降低配送成本，并把商品的地区性作为差异化要素加以利用。公共机构也支持数字教育、物流基础设施、包装规格化等，帮助转型。不过，品质管理和卫生标准、配送速度、平台手续费问题仍是需要解决的课题。成功的转型不只取决于技术引入，还取决于商人、消费者和公共部门的合作。",
          "tips": [
            "注意‘다만’后的转折，标志从措施转向遗留问题；末句‘...에 달려 있다’强调合作是决定性条件。"
          ]
        },
        {
          "text": "결론적으로 전통 시장과 온라인 유통의 관계는 단순한 대체나 경쟁으로만 설명하기 어렵다. 온라인 유통은 효율성과 접근성을 제공하지만, 전통 시장은 신뢰, 현장성, 지역 정체성이라는 고유 가치를 지닌다. 따라서 정책은 대형 플랫폼의 독점을 억제하고, 소상공인과 전통 시장이 디지털 생태계에 진입할 수 있는 공공 인프라를 조성하는 방향으로 나아가야 한다. 소비자 역시 가격만 아니라 지역 경제의 지속가능성을 고려하는 선택을 할 필요가 있다. 결국 전통 시장과 온라인 유통이 상생하려면, 기술적 연결과 제도적 보완, 그리고 사회적 신뢰가 함께 작동해야 한다.",
          "translation": "结论上，传统市场与线上流通的关系很难仅用替代或竞争来解释。线上流通提供效率和可及性，但传统市场拥有信任、现场性、地区认同等固有价值。因此，政策应朝着抑制大型平台垄断、营造小工商业者和传统市场能够进入数字生态的公共基础设施的方向推进。消费者也需要做出不仅考虑价格，也考虑地方经济可持续性的选择。最终，传统市场与线上流通要实现共生，技术连接、制度补充和社会信任必须共同运作。",
          "tips": [
            "末段先给出结论句，再用‘따라서’提出政策方向，最后以‘결국’总结条件；论证为‘总—分—总’。"
          ]
        }
      ]
    }
  }
];

