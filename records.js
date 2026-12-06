/* Social Quiz 4.0 — learning analytics and image-question review */
(()=>{
 const storageKey="sq4-learning-records";
 const blank=()=>({total:0,correct:0,xp:0,streakDays:0,lastDate:"",daily:{},bySubject:{},mistakes:[]});
 let data;try{data={...blank(),...JSON.parse(localStorage.getItem(storageKey)||"null")}}catch(e){data=blank()}
 const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
 const persist=()=>localStorage.setItem(storageKey,JSON.stringify(data));
 const badges=()=>{
  const b=[];if(data.total>=1)b.push(["FIRST STEP","最初の1問に挑戦"]);if(data.total>=10)b.push(["10 QUESTIONS","累計10問に回答"]);if(data.total>=50)b.push(["50 QUESTIONS","累計50問に回答"]);if(data.correct>=10)b.push(["ACCURACY UP","10問正解"]);if(data.streakDays>=3)b.push(["3 DAY STREAK","3日連続で学習"]);if(data.xp>=500)b.push(["500 XP","学びを積み重ねた証"]);if(Object.values(data.bySubject).some(x=>x.total>=5&&x.correct/x.total>=.8))b.push(["SUBJECT STAR","いずれかの教科で正答率80%以上"]);return b;
 };
 const render=()=>{
  const $=id=>document.getElementById(id);if(!$("statQuiz"))return;
  $("statQuiz").textContent=data.total;$("statAccuracy").textContent=data.total?Math.round(data.correct/data.total*100):"—";$("statStreak").textContent=data.streakDays;$("statXP").textContent=data.xp;$("recordLevel").textContent=Math.floor(data.xp/100)+1;$("recordXP").textContent=(data.xp%100)+"/100 XP";
  const days=[];for(let i=13;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");days.push({key:k,count:data.daily[k]||0})}
  $("activityGrid").innerHTML=days.map(x=>'<i class="activity-cell" data-count="'+Math.min(4,Math.ceil(x.count/3))+'" title="'+x.key+'：'+x.count+'問"></i>').join("");
  $("subjectStats").innerHTML=Object.entries(subjects).map(([id,s])=>{const x=data.bySubject[id]||{total:0,correct:0},rate=x.total?Math.round(x.correct/x.total*100):0;return '<div class="subject-record"><div><b>'+s.name+'</b><span>'+(x.total?rate+"% · "+x.correct+"/"+x.total+"問":"未挑戦")+'</span></div><div class="subject-record-track"><i style="width:'+rate+'%"></i></div></div>'}).join("");
  const mistakes=data.mistakes.slice(-8).reverse();$("mistakeRecords").innerHTML=mistakes.length?mistakes.map((x,i)=>'<div class="mistake-item"><div><b>'+x.subject+'｜'+x.q+'</b><small>正解：'+x.a+'</small></div><button data-mistake="'+(data.mistakes.length-1-i)+'">再挑戦</button></div>').join(""):'<p class="record-empty">間違えた問題はまだありません。画像クイズに挑戦すると、ここに自動で追加されます。</p>';
  document.querySelectorAll("[data-mistake]").forEach(b=>b.onclick=()=>{const m=data.mistakes[Number(b.dataset.mistake)],q=[...imageQuestions,...dataQuestions].find(z=>z.q===m.q&&z.subject===m.subjectId);if(q){quizMode="image";quizSet=[q];quizIndex=0;quizCorrect=0;quizMissed=[];renderQuiz()}});
  $("achievementList").innerHTML=badges().map(x=>'<div class="achievement-badge"><span>✦</span><div><b>'+x[0]+'</b><small>'+x[1]+'</small></div></div>').join("")||'<p class="record-empty">最初の1問に挑戦して、バッジを獲得しよう。</p>';
 };
 const record=(q,ok)=>{
  const k=today(),y=new Date();y.setDate(y.getDate()-1);const yesterday=y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0");
  data.total++;data.daily[k]=(data.daily[k]||0)+1;data.xp+=ok?15:5;if(ok)data.correct++;
  if(data.lastDate!==k){data.streakDays=data.lastDate===yesterday?data.streakDays+1:1;data.lastDate=k}
  data.bySubject[q.subject]=data.bySubject[q.subject]||{total:0,correct:0};data.bySubject[q.subject].total++;if(ok)data.bySubject[q.subject].correct++;
  if(!ok){data.mistakes=data.mistakes.filter(x=>x.q!==q.q||x.subjectId!==q.subject);data.mistakes.push({q:q.q,a:q.a,why:q.why,subjectId:q.subject,subject:subjects[q.subject].name});data.mistakes=data.mistakes.slice(-80)}
  persist();render();
 };
 window.SQRecords={render,record,export:()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="social-quiz-records.json";a.click();URL.revokeObjectURL(url)}};
 document.getElementById("exportRecords")?.addEventListener("click",()=>window.SQRecords.export());
 document.getElementById("resetRecords")?.addEventListener("click",()=>{if(confirm("学習記録をすべてリセットしますか？この操作は元に戻せません。")){data=blank();persist();render()}});
 startQuiz=function(mode,subject){quizMode="image";activeSubject=subject;const all=[...imageQuestions,...dataQuestions];quizSet=all.filter(q=>!subject||q.subject===subject).slice().sort(()=>Math.random()-.5);quizIndex=0;quizCorrect=0;quizMissed=[];quizStreak=0;if(!quizSet.length){openWorkspace("問題を準備中","COMING SOON",'<div class="panel empty">この教科の画像問題は準備中です。</div>');return}renderQuiz()};
 subjectSelect=function(){openWorkspace("教科を選択","IMAGE QUIZ / SUBJECTS",'<p class="muted">画像・図解・資料を使った入試問題に挑戦しよう。</p><div class="subject-grid">'+Object.entries(subjects).map(([id,s])=>'<button class="subject" data-sub="'+id+'" style="--subject:'+s.color+'"><i class="dot"></i><strong>'+s.name+'</strong><small>画像問題に挑戦</small></button>').join("")+'</div><button class="btn" id="mixedQuiz" style="width:100%;margin-top:14px">5教科ミックスに挑戦 →</button>');document.querySelectorAll("[data-sub]").forEach(b=>b.onclick=()=>startQuiz("image",b.dataset.sub));$("mixedQuiz").onclick=()=>startQuiz("image",null)};
 renderQuiz=function(){const q=quizSet[quizIndex],visual=q.values?'<div class="visual-stage chart-stage"><div class="data-chart">'+q.values.map((v,i)=>'<div class="bar-col"><i style="height:'+Math.max(12,v/Math.max(...q.values)*125)+'px"></i><span>'+q.labels[i]+'</span></div>').join("")+'</div><div class="data-values">'+q.values.map((v,i)=>q.labels[i]+': '+v+q.unit).join("　")+'</div></div>':renderImageVisual(q);openWorkspace("Image Quiz",subjects[q.subject].name+' / '+(quizIndex+1)+' OF '+quizSet.length,'<div class="panel"><div class="quiz-meta"><span>問題 '+(quizIndex+1)+' / '+quizSet.length+'</span><span>正解 '+quizCorrect+'</span><span class="streak-chip">🔥 '+quizStreak+'連続正解</span></div><div class="progress"><i style="width:'+quizIndex/quizSet.length*100+'%"></i></div>'+visual+'<div class="q-text">'+q.q+'</div><div class="answers">'+q.opts.map((o,i)=>'<button class="answer-btn" data-answer="'+i+'">'+o+'</button>').join("")+'</div><div class="feedback" id="feedback" aria-live="polite"></div><button class="btn" id="continue" style="width:100%;display:none">次の問題へ</button></div>');document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>answerQuiz(Number(b.dataset.answer)));$("continue").onclick=()=>{quizIndex++;if(quizIndex<quizSet.length)renderQuiz();else finishQuiz()}};
 document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>subjectSelect()));
 document.querySelectorAll("[data-id]").forEach(b=>b.addEventListener("click",()=>startQuiz("image",b.dataset.id)));
 render();
})();
