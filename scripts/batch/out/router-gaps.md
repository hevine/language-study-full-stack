# 路由器缺口：真实说法没能落到任何场景

共 95 条。这些输入在内核里触发了「反问」（clarify），说明场景的 match.examples 里
没有相近的说法。补法：把下面每条的代表句加进对应 scene.json 的 match.examples，再重跑
`npm run check:agent` 与 `scripts/batch/importEvals.ts` 复验。

| 场景 | 语种 | 学员说法 |
| --- | --- | --- |
| reading-explain | en | 第2题为啥选B啊 我咋觉得A也挺有道理的 ｜ Q2: Why did the city council delay the b… |
| reading-explain | en | 'most nearly means' 这种题干到底在问我啥 感觉A和C翻过来都对 ｜ Q3: The word 'frugal' in line 8 most nea… |
| reading-explain | en | 别铺垫了 直接丢答案 这篇的五道题 |
| reading-explain | en | why does the author call remote work 'a necessary evil'?? 他到底是站哪边的 我总感觉我理解反了 ｜ To many managers, remote work remains a … |
| reading-explain | en | 这段听力我回放了三遍还是懵 后面俩人到底说好啥了 ｜ W: So we're pushing the launch to Friday… |
| keigo-rewrite | ja | すみません、もう一度言ってください、って先生に言っちゃったんだけど、これ失礼だった…？ |
| keigo-rewrite | ja | 部長にLINEでこれ送ろうと思うんだけどラフすぎる？ちょっと直して。あと最初に何か言ったほうがいい？ ｜ 今日は熱があるので休みます。… |
| keigo-rewrite | ja | 「部長が申しました」ってお客さん宛のメールに書いちゃった…これ合ってる？なんか変な気がする ｜ 部長が申しました。… |
| keigo-rewrite | ja | 取引先に送るんだけどこれカジュアルすぎって先輩に指摘された。ちゃんとしたメールっぽいのにして ｜ 見積もりができたら送ります。確認をお願いします。… |
| keigo-rewrite | ja | 翻訳お願いします！「请您确认附件，如有问题随时联系我」フォーマルなやつでお願い ｜ 请您确认附件，如有问题随时联系我… |
| keigo-rewrite | ja | あした面接で、自己紹介これで大丈夫？敬語のチェックお願いします、緊張してる… ｜ 私は大阪大学で経営学を勉強していました。前の会社では3年間営業をしました。御社に… |
| keigo-rewrite | ko | 한국 회사 처음 나가봤는데 상사분이 저한테 반말로 말해요. 그럼 저도 반말해도 되나요?? |
| keigo-rewrite | ko | 교수님께 보내는 메일 초안인데 해요체가 섞인 것 같아서 무례해 보일까봐요ㅠㅠ 격식 있게 바꿔주세요 ｜ 교수님, 안녕하세요. 지난번에 말씀하신 참고자료 아직 못 받았는데 다시 … |
| keigo-rewrite | ko | 제가 고객한테 이렇게 답했다가 선배한테 혼났는데... 드리다랑 주다 차이가 정확히 뭐예요?? ｜ 필요하시면 주겠습니다… |
| keigo-rewrite | ko | Is this too casual? 사장님께 보고 메일 보내려는데 자꾸 불안해서요 ｜ 사장님, 오늘 회의 내용 정리해서 보내드립니다. 확인 부탁드려요! 더 궁… |
| keigo-rewrite | ko | '말씀드리다'라는 단어 사전에서 안 나오는데 실제 있는 표현이에요? 제가 잘못 외운 거예요? ｜ 자세한 사항은 내일 전화로 말씀드리겠습니다… |
| keigo-rewrite | ko | 사장님한테 보내는 회신인데 선배가 어색하다고만 하고 뭐가 문제인지는 안 알려줘요. 고쳐주시고 이유도 좀요 ｜ 사장님께서 지적해 주신 부분에 대해 저희 팀이 다시 검토해 보셨습니다… |
| reading-explain | ja | 这篇入门课文我看的迷迷糊糊的，能不能一段一段给我讲讲 ｜ わたしは毎朝六時半に起きて、シャワーをあびます。それから、トーストを食べながらニ… |
| reading-explain | ja | 第三题选几啊 别铺垫 直接说答案就行 ｜ 女：あ、来た。遅いよ。男：ごめん、いつものバスがなかなか来なくて。女：電車にすれ… |
| reading-explain | ja | 啊这题我选A居然错了…为啥是B啊 服了 讲讲 ｜ （読解）佐藤さんはどうして会議に出られないのですか。A：体調が悪いから B：ほか… |
| reading-explain | ja | 这篇的错题讲解给我整个视频呗 坐地铁的时候看 |
| reading-explain | ja | 「はかどる」啥意思来着 文章里撞见两回了 ｜ 朝早く起きてコーヒーを飲むと、仕事がはかどる。逆に、夜更かしをした日は、身が重く… |
| reading-explain | ja | 这段商务对话听了五遍还是懵的 谁在让步啊 求捋一捋 ｜ 男：先方から提示された条件についてですが、値引きには応じかねますが、納期の短縮で… |
| reading-explain | ko | 21번 왜 답이 ②예요?? ①도 맞는거 같은데 ｜ 저는 주말마다 시장에 가요. 사람이 많지만 물건이 싸기 때문에 자주 가요… |
| reading-explain | ko | 이거 해설 영상으로 만들어줘, 문제 하나하나 다 풀어주는 걸로요 |
| reading-explain | ko | 아/어 버리다 문법이 이 글에서 계속 나오는데 왜 여기서 쓴 거예요? ｜ 케이크를 보자마자 참을 수가 없어서 결국 다 먹어 버렸다. 그래서 다이어… |
| reading-explain | ko | 3번 답좀 알려줘 설명은 됬고요 |
| reading-explain | ko | 내가 쓴 요약이랑 모범답안이랑 뭐가 달라요? ｜ 모범답안: 최근 환경 문제가 커지면서 일회용품 사용을 줄이려는 노력이 늘… |
| reading-explain | ko | 마지막 속담은 여기서 字面 말고 비꼬는 거죠? 근거가 뭐예요? ｜ "발 없는 말이 천 리를 간다"는 말처럼, 그 소문은 하룻밤 사이에 온 … |
| sentence-parse | ko | 这句子主语找不到 断句也不会 从哪看起啊😭 ｜ 이 사진은 작년에 가족들이 같이 갔던 바다에서 찍은 거예요.… |
| sentence-parse | ko | 别啰嗦 直接回我一句 前面那一大串修饰的是'이유'吗 ｜ 우리가 흔히 아는 격언이나 속담이 오래도록 전해 내려오는 이유는 그 안에… |
| sentence-parse | ko | 这句子也太长了吧 帮我拆成几个短句 我自己再啃 ｜ 요즘과 같이 빠르게 변화하는 사회에서는 전공 지식만으로는 부족하니 다른 … |
| sentence-parse | ko | 论文这句看懵了 '본다고 주장한다'是不是套了两层？谁主张谁认为我全乱了 ｜ 일부 학자들은 이러한 현상을 언어의 자연스러운 변화라기보다 사회적 요인이… |
| sentence-parse | ko | 帮我顺成人话 卡在'할 줄 아는'这里 它到底接的是哪个词 ｜ 그 가수는 노래 실력이 뛰어날 뿐만 아니라 작사와 작곡도 직접 할 줄 아… |
| sentence-parse | ko | 바람에不是'风'的意思吗 放这句里完全讲不通啊 ｜ 아침에 눈이 많이 오는 바람에 버스가 늦게 도착해서 지각을 했어요.… |
| sentence-parse | ja | 「公園のベンチで泣いていた女の子」这一串是在说后面的田中さん吗？动词直接接名词修饰，我老绕不过来 ｜ 昨日、公園のベンチで泣いていた女の子は、隣のクラスの田中さんだった。… |
| sentence-parse | ja | 日方邮件里这句卡住了，别给我讲语法，直接告诉我他们到底要我干嘛 ｜ ご多忙のところ恐れ入りますが、明日の午後五時までに下記のアンケートをご記入のうえ… |
| sentence-parse | ja | 小说这句读得我怀疑人生…从头到尾拆一遍行吗，顺便讲讲你是怎么断句的 ｜ 彼が真正面からそう言ったのは、誰の目にも明らかなほど疲れ果ててはいたものの、自分… |
| sentence-parse | ja | 这句太绕了，拆成几个短句给我看看行不，意思不能变 ｜ 環境問題への関心の高まりとともに、従来の経済発展のみを追求してきた社会のあり方そ… |
| sentence-parse | ja | 「ように」在这里到底是“好像”还是“为了”啊？「彼女は私が部屋を出て行くのを、何も知らないように見送っていた」整句我串不起来 |
| sentence-parse | ja | 书是不是印错了？「言わんばかり」这ん不是否定吗，后半句我也完全没看懂 ｜ 父は、早く帰ってこいと言わんばかりの顔で、玄関に立っていた。… |
| sentence-parse | en | injured 前面咋没有 be 动词啊 这句子看着有两个动词 哪个才是谓语啊 ｜ The workers injured in the factory accid… |
| sentence-parse | en | 这句人话到底啥意思啊 看了十遍了 直接告诉我答案就行 别展开讲 ｜ Only when the last guest had left did sh… |
| sentence-parse | en | as 放句首的这种倒装我背过但从没真懂过 为啥它就变成「虽然」的意思了 原理给我讲讲 ｜ Tempting as it is to blame the slowdown … |
| sentence-parse | en | 每个词都认识 连起来就看的头大 能不能帮我拆成几个短句 ｜ The researchers, who had spent nearly a … |
| sentence-parse | en | 这句帮我翻译下 thx ｜ What the committee failed to grasp, and … |
| sentence-parse | en | each time they have 后面是不是少了个单词啊 是原书写错了吗 ｜ Markets have panicked this way before, a… |
| sentence-upgrade | ja | 这句是不是太幼稚了，能改成更像大人说的吗？别整太难，我还在N5 ｜ きのう ともだちと えいがを みました。とても たのしかった です。… |
| sentence-upgrade | ja | 要单独发给部长，这句直接发是不是不太礼貌，帮我改成敬语，顺便讲下要点 ｜ 部長、さっきの資料、もう見ましたか。… |
| sentence-upgrade | ja | ゼミの论文要用，这句太口语了，帮我整成だ・である体，再讲讲学术日语有啥套路 ｜ 最近はAIがどんどん進んでいて、いろいろな仕事が機械に変わっていくと思う。… |
| sentence-upgrade | ja | 帮我瞅瞅这句有没有语病，总觉得读起来平平的，说不上来哪里不对 ｜ 日本のアニメがきっかけで、日本語を勉強するようになりました。… |
| sentence-upgrade | ja | 这句放邮件结尾太随便了吧，发给客户感觉会失礼，给我个能直接用的 ｜ じゃあ、よろしくお願いします。… |
| sentence-upgrade | ja | 返信いつも「わかりました」しか书かないんですけど、もっと堅い言い方ありませんか |
| speaking-practice | en | 刚跟读了一遍这段 你听听有没有读岔的地方 简单说说就行 ｜ Hello everyone. My name is Wang Lei. I a… |
| speaking-practice | en | comfortable 美式到底咋念？我老说成 come-for-table 被人笑死了 |
| speaking-practice | en | water 美音听着像'哇额' letter 像'ledder'，t 是被吞了吗？这算啥现象，给我讲讲呗 |
| speaking-practice | en | 明天有个英文 pre，稿子在这，帮我看看念起来顺不顺口，拗口的地方帮我顺一顺 ｜ Today I will share our group project. Fi… |
| speaking-practice | en | 自己录了段雅思 part2 的回答，帮我听听流利度咋样、语调是不是一路平到底，语法先别管 |
| speaking-practice | en | 下月英文面试，想要段能直接说出口的自我介绍：我做5年运营，带过3人小组，主要做社群。要口语化的，别一听就在背书 |
| sentence-upgrade | en | 这句英语太小学生了 帮我弄得高级点：I like playing basketball with my friends on the weekend. |
| sentence-upgrade | en | 这句要写进给客户的邮件 帮我升格一下 别显得太随便 改了哪简单说下 ｜ Sorry, I can't come to the meeting tomor… |
| sentence-upgrade | en | 帮我看看这句有没有语法错误 总觉得读起来别扭 但又说不上来哪里别扭 ｜ Thanks for your email. I will look at it… |
| sentence-upgrade | en | is there a better way to say 'I want to join'?? it sounds so basic, i need it for my application letter ｜ I want to join your summer camp this yea… |
| sentence-upgrade | en | 雅思考官老说我句子太 simple 这种句子一般从哪几个方向往上改啊 想听下思路 ｜ More and more people think that online c… |
| sentence-upgrade | en | 帮我把这句弄正式点 待会要发给老板 急 ｜ I am sorry I am late. The bus was late t… |
| speaking-practice | ko | 刚学两周，我把这句念一遍你听听有没有发错的音 ｜ 안녕하세요. 만나서 반갑습니다.… |
| speaking-practice | ko | 刚按TOPIK口语题录了一段，照考试标准打个分就行，先别给我改 |
| speaking-practice | ko | 这段面试稿太书面了念着拗口，改成能顺口说出来的版本，我要拿去练口语 ｜ 저는 책임감이 강하며, 주어진 업무를 성실히 수행할 수 있는 인재라고 생… |
| speaking-practice | ko | 这句翻成韩语给我，顺便把连读标一下，我照着读 ｜ 周末想和朋友们一起去汉江边骑自行车。… |
| speaking-practice | ko | 跟读这段老在같이那儿卡壳，总读成갓이，凭啥读가치啊，把연음规则给我讲透了，不然我记不住 ｜ 오늘 날씨 좋으니까 우리 같이 공원에 갈까요?… |
| speaking-practice | ko | 韩国朋友老说我词首的ㄱ听着像ㅋ，松音和送气音到底差在哪，练了俩月还改不掉，从发音部位给我讲讲再给点自己能练的法子 ｜ 고마워. 커피 마시러 갈래?… |
| speaking-practice | ja | 刚给你发了条语音 念的是「すみません、これをください」 你就告诉我像不像日本人说的就行 一句话 别给我讲理论 ｜ すみません、これをください。… |
| speaking-practice | ja | 自我介绍录了一版发你了 你帮我挑挑毛病 我自己听着跟机器人念经似的 一点起伏都没有 ｜ はじめまして。ワンと申します。中国から来ました。日本語を三年勉強しています。趣味… |
| speaking-practice | ja | 日本朋友说我说的「ありがとう」听着有点冲 像在使唤人一样 为啥啊 是不是调的问题 给我讲讲 |
| speaking-practice | ja | 这句帮我翻成日语 但别给我书面腔的那种 我要能上嘴念的版本 拿来练发音 ｜ 不好意思，可以再说一遍吗？我没太听清。… |
| speaking-practice | ja | 动漫里天天「マジで？」「うそだろ」的 这种我平时口语里能直接学吗 会不会显得没礼貌 怕翻车 |
| speaking-practice | ja | 下周面日企 自我PR在下面 念给你听之后你扮面接官连追问三轮 最后告诉我哪些地方说得不像商务日语 ｜ 私は前職で営業として三年間働いており、新規顧客の開拓で実績を残してまいりました。… |
| writing-exam | en | 在吗 四级作文帮我看哈能拿几分 就贴下面了 ｜ Nowaday, more and more people use phone … |
| writing-exam | en | task2帮我改改呗，考官眼里这篇离6.5差多远，扣分点都给我标出来 ｜ Some people believe children should star… |
| writing-exam | en | 托福独立写作卡24好久了，帮我诊断下这篇到底是论证的问题还是语言的问题 ｜ Admittedly, remote work grants employees… |
| writing-exam | en | 这段是不是一股中式味儿？我是拿去考剑桥FCE的，考官看到会不会扣印象分 ｜ With the development of society, people'… |
| writing-exam | en | 帮我查下有啥低级错误就行别大改，雅思大作文我怕语法拉分 ｜ Nowadays, the number of people who work … |
| writing-exam | en | 雅思大作文我写的结构是开头表明不同意、两个理由各一段、结尾重申立场，这样的骨架能上6.5吗 |
| writing-exam | ja | 高考日语作文 这篇能拿多少分啊 帮我改改 错字都帮我标出来 ｜ 私の好きな季節は秋です。秋は涼しくて、気持ちいいです。毎週末、公園へ散歩に行きま… |
| writing-exam | ja | 留考记述 这段按50分满给估个分 就要个数字 不用改 ｜ スマホは今の生活に欠かせないものになった。しかし、使いすぎると様々な問題が起こる… |
| writing-exam | ja | 专四作文帮我批一下 重点讲为什么这么改 别只给我改完的版本 ｜ 私は大学院に入ってから、専門分野に対する興味がますます深くなった。しかし、文献を… |
| writing-exam | ja | 就这一句开头行不行 会不会太简单了 老师说高考作文开头决定印象分 ｜ 私は日本のアニメが好きです。アニメはとても面白いです。それから、日本語も好きです… |
| writing-exam | ja | 203日语大作文跑题一般扣多少分 我这篇帮我瞅瞅跑没跑 顺便估一下 ｜ 人はそれぞれ自分の夢を持っています。私の夢は日本語の教師になることです。子供の時… |
| writing-exam | ja | この作文 ダメなとこ教えて〜 J.TEST记述的 字数不够会扣分吗 ｜ 私の家は四人家族です。父と母と妹と私です。父は会社員です。母は料理が上手です。妹… |
| writing-exam | ko | topik2 54번 我自己写的这版大概能落在哪个分数档? 只要个分儿就行 别的不用讲 ｜ 현대 사회에서 인공 지능은 우리 삶에 없어서는 안 될 기술로 자리 잡고 … |
| writing-exam | ko | 51번 我这么填对不对呀 错哪儿帮我标一下就行 别的甭多说 ｜ 어제 저는 친구하고 같이 영화를 보요. 영화가 정말 재미있었어요. 그래서… |
| writing-exam | ko | 그래서跟따라서到底啥区别啊 我53번里连用仨그래서 会不会被扣分 你帮我看看这篇 ｜ 이 그래프는 2015년부터 2023년까지 한국 성인의 연간 커피 소비량을… |
| writing-exam | ko | 气死 刚模考写作才拿30分 是不是我结尾又烂尾了 你们瞅瞅这段 是的话我就重写 ｜ 결론적으로 환경 문제는 더 이상 미룰 수 없는 문제이다. 그래서 우리 모… |
| writing-exam | ko | 54번考前最后一次练习 这篇帮我从头到尾细改 错的、别扭的都要挑出来 每处为什么改也讲一下 我想考前学会自己改 ｜ 최근에 환경 문제가 심각해지면서 많은 사람들이 관심을 가지고 있다. 나는… |
| writing-exam | ko | 53번 연습했어요 이거 몇 점 정도 나와요? 点数就行 评语不用写 ｜ 이 자료는 2023년 한국인들이 가장 많이 사용하는 스마트폰 앱 종류를 … |
