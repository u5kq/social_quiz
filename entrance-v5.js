/* Social Quiz 5.0 — image-first entrance exam toolkit (no AI/network calls) */
(()=>{
  const extraVisuals={
    mapstats:'<svg viewBox="0 0 560 250" role="img" aria-label="地方別の地図と統計を組み合わせた資料"><rect x="20" y="18" width="245" height="210" rx="15" fill="#f7faf7" stroke="#cbd9ce"/><path d="M95 42l35 8 20 32-15 23 20 20-14 28-30 12-10 30-26-5-14-30-22-15 10-32-7-28 25-16z" fill="#a9c9ae" stroke="#658b70" stroke-width="2"/><path d="M175 67l20 15 8 24-18 15-17-15z" fill="#7ea987"/><text x="142" y="212" font-size="12" text-anchor="middle" fill="#536b59">地域別の位置関係</text><rect x="290" y="18" width="250" height="210" rx="15" fill="#fff" stroke="#dce5dd"/><path d="M325 178H510M325 178V48" stroke="#87958a" stroke-width="2"/><rect x="350" y="112" width="30" height="66" rx="4" fill="#a8c8ad"/><rect x="405" y="78" width="30" height="100" rx="4" fill="#739b7d"/><rect x="460" y="48" width="30" height="130" rx="4" fill="#4e795b"/><g font-size="12" fill="#647568" text-anchor="middle"><text x="365" y="197">A</text><text x="420" y="197">B</text><text x="475" y="197">C</text><text x="420" y="35">統計値</text></g></svg>',
    geometry:'<svg viewBox="0 0 560 250" role="img" aria-label="三角形の合同を考える図"><path d="M70 190L180 45 270 190Z" fill="#eaf2eb" stroke="#648c6e" stroke-width="3"/><path d="M310 190L420 45 510 190Z" fill="#f5f0e5" stroke="#b2925b" stroke-width="3"/><path d="M105 145l12 9M385 145l12 9M150 80l12 9M450 80l12 9" stroke="#c18d4b" stroke-width="4"/><g font-size="14" fill="#52685a"><text x="170" y="220" text-anchor="middle">△ABC</text><text x="410" y="220" text-anchor="middle">△DEF</text><text x="280" y="25" text-anchor="middle">対応する辺・角を整理</text></g></svg>',
    function:'<svg viewBox="0 0 560 250" role="img" aria-label="一次関数と二次関数のグラフ"><path d="M55 205H510M95 225V25" stroke="#849188" stroke-width="2"/><path d="M95 175L455 45" fill="none" stroke="#5b8a68" stroke-width="4"/><path d="M135 190Q280 -35 435 190" fill="none" stroke="#c08d4c" stroke-width="4"/><path d="M280 22V205M95 115H510" stroke="#d8dfd9" stroke-dasharray="5 5"/><g font-size="12" fill="#637268"><text x="515" y="222">x</text><text x="78" y="28">y</text><text x="455" y="42">一次関数</text><text x="385" y="105">二次関数</text></g></svg>',
    reading:'<svg viewBox="0 0 560 250" role="img" aria-label="短い説明文と読解の手がかり"><rect x="38" y="20" width="484" height="210" rx="14" fill="#fff" stroke="#d9e3da" stroke-width="2"/><g font-size="15" fill="#52645a"><text x="65" y="62">「便利さ」は、時間を短くすることだけではない。</text><text x="65" y="96">人と人が考えを伝え合う余白を生むことも、</text><text x="65" y="130">道具がもたらす大切な価値の一つである。</text></g><rect x="62" y="151" width="410" height="35" rx="7" fill="#eaf2eb"/><text x="267" y="174" text-anchor="middle" font-size="13" fill="#476b50">筆者の主張・理由・具体例を区別</text></svg>',
    classical:'<svg viewBox="0 0 560 250" role="img" aria-label="古文の短い資料"><rect x="65" y="18" width="430" height="210" rx="13" fill="#fffdf7" stroke="#dfd5bd" stroke-width="2"/><g font-size="19" fill="#675b43"><text x="280" y="72" text-anchor="middle">春はあけぼの。</text><text x="280" y="112" text-anchor="middle">やうやう白くなりゆく山ぎは、</text><text x="280" y="152" text-anchor="middle">少し明かりて、紫だちたる雲の</text><text x="280" y="192" text-anchor="middle">細くたなびきたる。</text></g></svg>',
    scene:'<svg viewBox="0 0 560 250" role="img" aria-label="駅で道を尋ねる場面"><rect x="24" y="20" width="512" height="210" rx="16" fill="#f3f7f4" stroke="#d5e1d7"/><rect x="55" y="55" width="145" height="112" rx="10" fill="#dce9e0"/><path d="M70 150h115M85 140V90h90v50" stroke="#72927a" stroke-width="4" fill="none"/><circle cx="280" cy="103" r="25" fill="#e9c78e"/><path d="M255 140q25-18 50 0v43h-50z" fill="#7898b0"/><circle cx="405" cy="103" r="25" fill="#e7d9bd"/><path d="M380 140q25-18 50 0v43h-50z" fill="#9bb99d"/><path d="M310 77q40-35 75 0" fill="none" stroke="#8b9c90" stroke-width="2" stroke-dasharray="4 4"/><text x="280" y="211" text-anchor="middle" font-size="13" fill="#637268">会話の目的・場所・人物関係に注目</text></svg>',
    experiment:'<svg viewBox="0 0 560 250" role="img" aria-label="植物の光合成実験の模式図"><rect x="45" y="32" width="470" height="180" rx="14" fill="#fff" stroke="#dce5dd"/><circle cx="115" cy="82" r="25" fill="#f0ce75"/><path d="M150 82H220" stroke="#c28e45" stroke-width="3"/><path d="M210 73l10 9-10 9" fill="none" stroke="#c28e45" stroke-width="3"/><path d="M290 170V93M290 126q-50-48-70-8 23 40 70 8M290 140q48-52 72-14-20 44-72 14" fill="#9fbe9f" stroke="#648c6e" stroke-width="3"/><path d="M290 170v20" stroke="#648c6e" stroke-width="4"/><g fill="#7da5c0"><circle cx="380" cy="70" r="7"/><circle cx="405" cy="93" r="5"/><circle cx="430" cy="64" r="6"/></g><text x="115" y="126" text-anchor="middle" font-size="12" fill="#806a3f">光</text><text x="290" y="215" text-anchor="middle" font-size="13" fill="#52685a">条件・結果・対照実験を比べる</text></svg>'
  };
  const questions=[
    {subject:"jp",visual:"reading",q:"資料の筆者が最も伝えたい主張はどれ？",opts:["道具の価値は時間短縮だけではない","道具は使わない方がよい","時間を短くすることが唯一の目的だ","人と話す必要はない"],a:"道具の価値は時間短縮だけではない",why:"最後の文に「人と人が考えを伝え合う余白」も価値とある。前半と後半をつなげて要旨をまとめよう。",tip:"説明文は「しかし・また・つまり」などの接続語と、段落末のまとめに注目。"},
    {subject:"jp",visual:"reading",q:"資料中の「余白」が表す内容として最も近いものは？",opts:["人と人が考えを伝え合う時間や機会","紙の白い部分","予定が空いている日だけ","道具を置く場所"],a:"人と人が考えを伝え合う時間や機会",why:"直後に「考えを伝え合う」と説明されているので、文脈から意味を具体化する。",tip:"指示語・抽象語は、直後の説明や言い換え表現を探す。"},
    {subject:"jp",visual:"classical",q:"『枕草子』の「やうやう」の意味として適切なのは？",opts:["だんだん","突然","いつも","まったく"],a:"だんだん",why:"「やうやう」は「だんだん・しだいに」。景色が少しずつ明るくなる様子。",tip:"古文単語は現代語と似た形でも意味が異なることがある。前後の情景と一緒に覚えよう。"},
    {subject:"jp",visual:"classical",q:"資料の情景として最も適切なのは？",opts:["春の夜明けに空が明るくなる様子","秋の夕方に雨が降る様子","夏の昼に雪が積もる様子","冬の夜に月が沈む様子"],a:"春の夜明けに空が明るくなる様子",why:"「春はあけぼの」「白くなりゆく」「少し明かりて」が手がかり。",tip:"古文の情景問題は、季節・時刻・色・動きを表す語に線を引く。"},
    {subject:"jp",visual:"reading",q:"小説の心情を説明するとき、最も適切な答え方は？",opts:["本文中の行動や会話を根拠にする","自分の経験だけで決める","登場人物の名前から推測する","結末だけを読む"],a:"本文中の行動や会話を根拠にする",why:"心情は行動・会話・情景描写など複数の根拠を結びつけて判断する。",tip:"心情語を選ぶ前に「どの描写が根拠か」を一つ以上見つけよう。"},
    {subject:"math",visual:"geometry",q:"図の2つの三角形で、合同を示すために確認する代表的な条件は？",opts:["3組の対応する辺がそれぞれ等しい","面積が近い","色が同じ","頂点の位置が似ている"],a:"3組の対応する辺がそれぞれ等しい",why:"三角形の合同条件の一つは3組の辺がそれぞれ等しいこと。対応関係をそろえる。",tip:"証明は「仮定→使える性質→結論」の順に書く。対応する頂点の順番をそろえよう。"},
    {subject:"math",visual:"geometry",q:"三角形の合同を証明するとき、最初に整理すべきことは？",opts:["どの三角形とどの三角形を比べるか","答えの数値だけ","図の色","補助線の本数"],a:"どの三角形とどの三角形を比べるか",why:"証明する2つの三角形を明示し、対応する辺・角を順番に整理する。",tip:"証明の冒頭で「△ABCと△DEFにおいて」と対象を宣言。"},
    {subject:"math",visual:"function",q:"一次関数のグラフで、直線が右上がりのとき傾きは？",opts:["正","負","必ず0","判断できない"],a:"正",why:"xが増えるとyも増えるので、変化の割合は正。",tip:"右上がり＝プラス、右下がり＝マイナス。グラフの向きを先に確認。"},
    {subject:"math",visual:"function",q:"y=2x+1で、x=3のときのyの値は？",opts:["7","6","5","4"],a:"7",why:"y=2×3+1=7。xの値を式に代入する。",tip:"代入問題は、xをかっこに入れてから計算すると符号ミスを防ぎやすい。"},
    {subject:"math",visual:"function",q:"y=ax²で、xが2倍になるとyは何倍になる？",opts:["4倍","2倍","6倍","8倍"],a:"4倍",why:"a(2x)²=4ax²なので4倍。",tip:"二次関数はxの倍率を2乗する。2倍→4倍、3倍→9倍。"},
    {subject:"math",visual:"geometry",q:"直角三角形で斜辺が最も長い辺になる理由として正しいのは？",opts:["直角の向かい側にある辺だから","直角に接している辺だから","必ず水平な辺だから","最初に書く辺だから"],a:"直角の向かい側にある辺だから",why:"斜辺は直角の向かい側の辺。三平方の定理では斜辺の平方が他の2辺の平方和。",tip:"三平方の定理を使う前に、直角マークと斜辺を必ず確認。"},
    {subject:"en",visual:"scene",q:"A: Excuse me. How can I get to the library? B: Go straight and turn left. What does A want to know?",opts:["道順","図書館の開館時間","本の値段","駅の名前"],a:"道順",why:"How can I get to ...? は「どうすれば〜へ行けますか」。",tip:"会話文は最初に「誰が・どこで・何をしたいか」を整理。"},
    {subject:"en",visual:"scene",q:"会話のBの案内で、最初にすることは？",opts:["まっすぐ進む","右に曲がる","電車に乗る","戻る"],a:"まっすぐ進む",why:"Go straight が「まっすぐ進む」。その後 turn left と続く。",tip:"道案内は go straight / turn left / turn right をセットで覚える。"},
    {subject:"en",visual:"scene",q:"「図書館は駅の向かいにあります」に最も近い英文は？",opts:["The library is across from the station.","The library is behind the station.","The library is next to the station.","The library is in the station."],a:"The library is across from the station.",why:"across from は「〜の向かいに」。",tip:"場所の前置詞は図に矢印や位置を書き込んで覚える。"},
    {subject:"en",visual:"scene",q:"会話の最初にExcuse me.を使う主な目的は？",opts:["丁寧に相手へ話しかける","別れを告げる","謝罪を強く求める","賛成を示す"],a:"丁寧に相手へ話しかける",why:"道を尋ねる前の呼びかけとして使われる。",tip:"会話表現は単語の意味だけでなく、会話の目的と場面を一緒に覚える。"},
    {subject:"en",visual:"scene",q:"道案内で「左に曲がってください」はどれ？",opts:["Turn left.","Go back.","Turn right.","Go across."],a:"Turn left.",why:"turn left は左に曲がる、turn right は右に曲がる。",tip:"leftとrightを取り違えないよう、手で方向を示しながら練習。"},
    {subject:"sci",visual:"experiment",q:"植物の光合成実験で、条件を一つだけ変えて比べる理由は？",opts:["変えた条件が結果に与える影響を調べるため","実験時間を必ず短くするため","器具を減らすため","結果を同じにするため"],a:"変えた条件が結果に与える影響を調べるため",why:"調べたい条件以外をそろえると、結果の違いをその条件の影響として考えやすい。",tip:"対照実験は「変える条件は一つ、他はそろえる」。"},
    {subject:"sci",visual:"experiment",q:"光合成で発生した気体を調べるとき、酸素の確認に使うものは？",opts:["火のついた線香が激しく燃えるか","石灰水が白くにごるか","青色リトマス紙が赤くなるか","音が鳴るか"],a:"火のついた線香が激しく燃えるか",why:"酸素にはものを燃えやすくする性質がある。",tip:"気体の性質は「酸素＝ものを燃やす」「二酸化炭素＝石灰水を白くにごらせる」と対で整理。"},
    {subject:"sci",visual:"experiment",q:"光が当たる葉と、アルミニウムはくでおおった葉を比べる実験で調べることは？",opts:["光が光合成に必要か","根が水を吸うか","花粉ができるか","葉の枚数が増えるか"],a:"光が光合成に必要か",why:"光の有無だけを変えてデンプンの有無などを比較する。",tip:"実験問題は「何を確かめたい実験か」を先に読む。"},
    {subject:"sci",visual:"experiment",q:"実験結果を表にまとめるとき、最も大切なのは？",opts:["単位と条件を明記する","数値を大きく見せる","都合の悪い結果を消す","順番を毎回変える"],a:"単位と条件を明記する",why:"単位・測定条件がないと、数値の意味や比較の妥当性が分からない。",tip:"グラフ・表はタイトル、軸、単位、条件の4点を確認。"},
    {subject:"sci",visual:"experiment",q:"対照実験で、調べたい条件以外を同じにするのはなぜ？",opts:["結果の差を調べたい条件の影響と考えるため","実験を難しくするため","必ず同じ結果にするため","測定をしなくてよくするため"],a:"結果の差を調べたい条件の影響と考えるため",why:"他の条件が異なると、どの条件が結果に影響したか判断できない。",tip:"「一つだけ変える、他は同じ」を合言葉に。"},
    {subject:"soc",visual:"mapstats",q:"地図と統計を合わせて考える。最も統計値が大きい地域は？",opts:["A地域","B地域","C地域","同じ"],a:"C地域",why:"棒グラフではC地域の値が最も大きい。地図上の位置と統計の対応を確認。",tip:"複数資料は、まず凡例・地域名・単位を対応させてから比較。"},
    {subject:"soc",visual:"mapstats",q:"複数の資料を比較するとき、最初に確認すべき組み合わせは？",opts:["地図の凡例・統計の単位・地域名","色の好み・紙の大きさ","問題番号・文字の形","地図の向きだけ"],a:"地図の凡例・統計の単位・地域名",why:"資料の対応関係を取り違えると、正しい比較ができない。",tip:"地図は凡例、グラフは軸と単位。最初にこの3点をチェック。"},
    {subject:"soc",visual:"mapstats",q:"地図で示された地域と棒グラフのA・B・Cを結びつけるには？",opts:["凡例や資料中の地域名を照合する","棒の色だけで決める","人口の多そうな順に並べる","地図の面積だけを見る"],a:"凡例や資料中の地域名を照合する",why:"色・記号・地域名の凡例が地図とグラフを結ぶ手がかり。",tip:"凡例は資料の「読み方の説明書」。最初に必ず確認。"},
    {subject:"soc",visual:"mapstats",q:"統計値を比べるとき、地域の人口が異なる場合に割合で比べる利点は？",opts:["規模の違いを考慮して比較しやすい","必ず値が大きくなる","単位が不要になる","地域差がなくなる"],a:"規模の違いを考慮して比較しやすい",why:"総数だけでは人口規模の影響を受けるため、割合や一人当たりの値が役立つ。",tip:"総数と割合は別物。問題が何を比較させているか確認。"},
    {subject:"soc",visual:"mapstats",q:"地図と統計の両方から根拠を示す答え方として最も適切なのは？",opts:["地図で位置を特定し、統計の数値を引用する","地図だけを見て感想を書く","統計の数字を使わずに断定する","資料と関係ない知識を書く"],a:"地図で位置を特定し、統計の数値を引用する",why:"複数資料問題では、それぞれの資料から根拠を取り出して結びつける。",tip:"記述は「地図では〜、統計では〜」の形で根拠を二つ示す。"}
  ];
  questions.forEach(q=>{q.acceptedKeywords=[q.a];imageQuestions.push(q)});
  const originalVisual=renderImageVisual;
  renderImageVisual=function(q){if(extraVisuals[q.visual])return '<div class="visual-stage">'+extraVisuals[q.visual]+'</div>';return originalVisual(q)};
  const originalStart=startQuiz;
  startQuiz=function(mode,subject){
    const all=[...imageQuestions,...dataQuestions];
    const grouped=Object.fromEntries(["jp","math","en","sci","soc"].map(id=>[id,all.filter(q=>q.subject===id)]));
    let chosen;
    if(subject) chosen=(grouped[subject]||[]).slice().sort(()=>Math.random()-.5).slice(0,18);
    else {const per=Math.min(12,...Object.values(grouped).map(a=>a.length));chosen=Object.values(grouped).flatMap(a=>a.slice().sort(()=>Math.random()-.5).slice(0,per));}
    quizMode="image";activeSubject=subject||null;quizSet=chosen.sort(()=>Math.random()-.5);quizIndex=0;quizCorrect=0;quizMissed=[];quizStreak=0;
    if(!quizSet.length){openWorkspace("問題を準備中","COMING SOON",'<div class="panel empty">この教科の画像問題は準備中です。</div>');return}renderQuiz();
  };
  const originalRender=renderQuiz;
  renderQuiz=function(){originalRender();const panel=document.querySelector("#workBody .panel");if(!panel)return;
    const tools=document.createElement("div");tools.className="visual-tools";
    tools.innerHTML='<button type="button" class="visual-tool-btn" id="visualAnalyze">◎ 資料をかんたん分析</button><button type="button" class="visual-tool-btn secondary" id="writtenMode">記述で答える</button>';
    const target=panel.querySelector(".visual-stage");(target||panel.querySelector(".q-text"))?.insertAdjacentElement("afterend",tools);
    const area=document.createElement("div");area.id="visualAnalysisResult";area.className="visual-analysis-result";panel.appendChild(area);
    $("visualAnalyze").onclick=()=>{
      const q=quizSet[quizIndex],hints=[];
      if(q.values){hints.push("グラフの単位："+(q.unit||"単位なし")+"。数値と項目名を対応させる。","最大・最小だけでなく、差や変化にも注目する。");}
      else if(q.visual==="mapstats"||q.subject==="soc"){hints.push("地図の凡例・方位・地域名を先に確認する。","統計資料はタイトル・単位・割合か実数かを確認する。","複数資料の同じ地域・年代を対応させて比較する。");}
      else if(q.subject==="math"){hints.push("図の条件・記号・数値を先に書き出す。","求めるものを確認し、使える定理や式を選ぶ。","証明は仮定・根拠・結論の順に整理する。");}
      else if(q.subject==="en"){hints.push("場面・話者・目的を整理する。","代名詞が指す内容と、前後のつながりを確認する。","設問の疑問詞（when/where/why/how）を手がかりにする。");}
      else if(q.subject==="jp"){hints.push("設問の条件を先に確認し、本文の根拠に線を引く。","接続語・指示語・段落末のまとめに注目する。","古文は主語・時刻・季節・重要語を文脈から判断する。");}
      else {hints.push("図のタイトル・凡例・単位を確認する。","条件を一つずつ整理し、結果と結びつける。","資料から読み取れる事実と、自分の推測を分ける。");}
      area.innerHTML='<b>資料の見方ガイド</b><small>AIは使用せず、問題の種類に応じたチェックポイントを表示しています。</small><ul>'+hints.map(x=>'<li>'+x+'</li>').join("")+'</ul>';area.classList.add("show");
    };
    $("writtenMode").onclick=()=>{
      area.innerHTML='<b>記述式・かんたん採点</b><small>模範解答との文字列・キーワード照合で採点します。AIによる意味理解ではありません。</small><textarea id="writtenAnswer" rows="3" placeholder="自分の答えを入力"></textarea><button type="button" class="written-check" id="checkWritten">採点する</button><div id="writtenResult"></div>';area.classList.add("show");
      $("checkWritten").onclick=()=>{
        const q=quizSet[quizIndex],raw=$("writtenAnswer").value.trim(),norm=s=>String(s||"").replace(/[ 　。、．，！？!?]/g,"").toLowerCase();
        const expected=q.a||"",keys=q.acceptedKeywords||[expected],answer=norm(raw),matched=keys.some(k=>answer===norm(k)|| (norm(k).length>=5&&answer.includes(norm(k))));
        const result=$("writtenResult");result.innerHTML=raw?(matched?'<b class="written-ok">○ 正解として判定</b>':'<b class="written-ng">△ 模範解答とは一致しません</b>')+'<p>模範解答：'+expected+'</p><p class="written-caution">簡易照合のため、表現が異なる正しい答えを誤判定する場合があります。</p>':'<p>答えを入力してください。</p>';
      };
    };
  };
  const originalAnswer=answerQuiz;
  answerQuiz=function(i){originalAnswer(i);const q=quizSet[quizIndex];const f=$("feedback");if(f){const tips={jp:"本文の根拠に線を引き、接続語・指示語・段落末を確認。古文は季節や時刻を表す語も手がかりに。",math:"図の条件を書き出し、使う公式を決めてから代入。証明は仮定・根拠・結論の順に。",en:"場面・話者・目的を整理し、主語と動詞を先に確認。前後の文から代名詞や接続語の意味を判断。",sci:"実験は変える条件を一つにし、他をそろえる。表やグラフは単位・条件・変化に注目。",soc:"地図は凡例、統計は単位と割合・実数を確認。複数資料の地域や年代を対応させる。"};const tip=q.tip||tips[q.subject]||"資料のタイトル・凡例・単位を確認し、答えの根拠を資料から探そう。";f.innerHTML+= '<div class="memory-tip"><b>覚え方・解き方</b><span>'+tip+'</span></div>'}};
  const oldRecord=window.SQRecords;
  if(oldRecord&&oldRecord.render)oldRecord.render();
  document.querySelectorAll(".mode-info").forEach(x=>{x.setAttribute("aria-hidden","true")});
})();
