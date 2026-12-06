/* Social Quiz 3.0 — image quiz progress system */
const newImageHistory=()=>({quiz:0,correct:0,bestStreak:0,streak:0,bySubject:{},daily:{},weak:[]});
history=(()=>{try{return {...newImageHistory(),...JSON.parse(localStorage.getItem("sq3-image-history")||"null")}}catch(e){return newImageHistory()}})();
function save(){localStorage.setItem("sq3-image-history",JSON.stringify(history));updateStats()}
function updateStats(){
 const today=todayKey(),pct=history.quiz?Math.round(history.correct/history.quiz*100):0;
 $("statQuiz").textContent=history.quiz;$("statAccuracy").textContent=pct+"%";$("statBestStreak").textContent=history.bestStreak;$("statToday").textContent=history.daily[today]||0;
 const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");days.push({key:k,label:["日","月","火","水","木","金","土"][d.getDay()],count:history.daily[k]||0})}
 $("weekSummary").textContent=days.filter(x=>x.count>0).length+" / 7 日";
 $("weekBars").innerHTML=days.map(x=>'<div class="week-day"><i class="'+(x.count?"done":"")+'" style="height:'+Math.max(5,Math.min(42,x.count*5))+'px"></i><small>'+x.label+'</small></div>').join("");
 $("subjectStats").innerHTML=Object.entries(subjects).map(([id,s])=>{const x=history.bySubject[id]||{total:0,correct:0},rate=x.total?Math.round(x.correct/x.total*100):0;return '<div class="subject-stat"><div><b>'+s.name+'</b><span>'+rate+'% · '+x.correct+'/'+x.total+'問</span></div><div class="mini-track"><i style="width:'+rate+'%"></i></div></div>'}).join("");
 const weak=history.weak.slice(-8).reverse();$("weakCount").textContent=history.weak.length+"問";
 $("weakQuestions").innerHTML=weak.length?weak.map((x,i)=>'<div class="weak-item"><div><b>'+x.subject+'｜'+x.q+'</b><small>正解：'+x.a+'</small></div><button data-review="'+(history.weak.length-1-i)+'">再挑戦</button></div>').join(""):'<p class="muted">復習リストは空です。今の調子で挑戦を続けよう！</p>';
 document.querySelectorAll("[data-review]").forEach(b=>b.onclick=()=>{const item=history.weak[Number(b.dataset.review)],found=[...imageQuestions,...dataQuestions].find(q=>q.q===item.q&&subjects[q.subject].name===item.subject);if(found){quizMode="image";quizSet=[found];quizIndex=0;quizCorrect=0;quizMissed=[];renderQuiz()}});
}
subjectSelect=function(){
 openWorkspace("教科を選択","IMAGE QUIZ / SUBJECTS",'<p class="muted">挑戦する教科を選んでください。地図・図解・写真・資料・グラフを使った入試問題に挑戦。</p><div class="subject-grid">'+Object.entries(subjects).map(([id,s])=>'<button class="subject" data-sub="'+id+'" style="--subject:'+s.color+'"><i class="dot"></i><strong>'+s.name+'</strong><small>'+[...imageQuestions,...dataQuestions].filter(q=>q.subject===id).length+'問に挑戦</small></button>').join("")+'</div><button class="btn" id="mixedChallenge" style="width:100%;margin-top:14px">5教科ミックスに挑戦 →</button>');
 document.querySelectorAll("[data-sub]").forEach(b=>b.onclick=()=>startQuiz("image",b.dataset.sub));$("mixedChallenge").onclick=()=>startQuiz("image",null);
};
startQuiz=function(mode,subject){
 quizMode="image";activeSubject=subject;const all=[...imageQuestions,...dataQuestions];
 quizSet=all.filter(q=>!subject||q.subject===subject).slice().sort(()=>Math.random()-.5);
 quizIndex=0;quizCorrect=0;quizMissed=[];quizStreak=0;
 if(!quizSet.length){openWorkspace("問題を準備中","COMING SOON",'<div class="panel empty">この教科の画像問題は準備中です。</div>');return}renderQuiz();
};
renderQuiz=function(){
 const q=quizSet[quizIndex];
 const visual=q.values?'<div class="visual-stage chart-stage"><div class="data-chart">'+q.values.map((v,i)=>'<div class="bar-col"><i style="height:'+Math.max(12,v/Math.max(...q.values)*125)+'px"></i><span>'+q.labels[i]+'</span></div>').join("")+'</div><div class="data-values">'+q.values.map((v,i)=>q.labels[i]+': '+v+q.unit).join("　")+'</div></div>':renderImageVisual(q);
 openWorkspace("Image Quiz",subjects[q.subject].name+' / '+(quizIndex+1)+' OF '+quizSet.length,'<div class="panel"><div class="quiz-meta"><span>問題 '+(quizIndex+1)+' / '+quizSet.length+'</span><span>正解 '+quizCorrect+'</span><span class="streak-chip">🔥 '+quizStreak+'連続正解</span></div><div class="progress"><i style="width:'+quizIndex/quizSet.length*100+'%"></i></div>'+visual+'<div class="q-text">'+q.q+'</div><div class="answers">'+q.opts.map((o,i)=>'<button class="answer-btn" data-answer="'+i+'">'+o+'</button>').join("")+'</div><div class="feedback" id="feedback" aria-live="polite"></div><button class="btn" id="continue" style="width:100%;display:none">次の問題へ</button></div>');
 document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>answerQuiz(Number(b.dataset.answer)));
 $("continue").onclick=()=>{quizIndex++;if(quizIndex<quizSet.length)renderQuiz();else finishQuiz()};
};
answerQuiz=function(index){
 const q=quizSet[quizIndex],ok=q.opts[index]===q.a,key=todayKey();history.quiz++;history.daily[key]=(history.daily[key]||0)+1;
 history.bySubject[q.subject]=history.bySubject[q.subject]||{total:0,correct:0};history.bySubject[q.subject].total++;
 if(ok){quizCorrect++;quizStreak++;history.correct++;history.bySubject[q.subject].correct++;history.streak++;history.bestStreak=Math.max(history.bestStreak,history.streak)}
 else{quizStreak=0;history.streak=0;quizMissed.push(q);const item={subject:subjects[q.subject].name,q:q.q,a:q.a,why:q.why};history.weak=history.weak.filter(x=>x.q!==item.q||x.subject!==item.subject);history.weak.push(item);history.weak=history.weak.slice(-60)}
 save();document.querySelectorAll("[data-answer]").forEach((b,i)=>{b.disabled=true;if(q.opts[i]===q.a)b.classList.add("correct");else if(i===index)b.classList.add("wrong")});
 $("feedback").textContent=(ok?"正解！ ":"正解は「"+q.a+"」。 ")+q.why;$("feedback").style.color=ok?"#286b42":"#8a463c";$("continue").style.display="block";$("continue").textContent=quizIndex===quizSet.length-1?"結果を見る":"次の問題へ";
};
finishQuiz=function(){
 const rate=Math.round(quizCorrect/quizSet.length*100),headline=rate===100?"PERFECT!":rate>=80?"GREAT WORK!":rate>=60?"GOOD TRY!":"NEXT CHALLENGE!";
 openWorkspace("チャレンジ結果",headline,'<div class="panel empty result-panel"><div class="result-orbit">✦</div><div class="muted">今回の正答率</div><div style="font-size:54px;font-weight:900;margin:8px">'+rate+'<small style="font-size:22px">%</small></div><p><b>'+quizCorrect+' / '+quizSet.length+'問 正解</b></p><div class="result-message">'+(rate===100?"全問正解！画像から読み取る力が光っています。":rate>=80?"高い正答率です！根拠を説明できるかも確認しよう。":rate>=60?"着実に理解が進んでいます。間違えた問題を復習しよう。":"ここから伸ばせます。復習リストで再挑戦してみよう。")+'</div><button class="btn" id="replay">もう一度挑戦</button> <button class="btn light" id="subjectBack">教科を選ぶ</button><button class="btn outline" id="viewRecords" style="width:100%;margin-top:9px">学習記録を見る</button></div>');
 $("replay").onclick=()=>startQuiz("image",activeSubject);$("subjectBack").onclick=()=>subjectSelect();$("viewRecords").onclick=()=>{home();document.getElementById("records").scrollIntoView({behavior:"smooth"})};
};
updateStats();
