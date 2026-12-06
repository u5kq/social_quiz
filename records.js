/* Social Quiz 4.0 — learning journey, achievements and image-question review */
(()=>{
 const key="sq4-learning-records";
 const fresh=()=>({total:0,correct:0,xp:0,streakDays:0,lastDate:"",daily:{},bySubject:{},mistakes:[],badges:[]});
 let data;try{data={...fresh(),...JSON.parse(localStorage.getItem(key)||"null")}}catch(e){data=fresh()}
 const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
 const persist=()=>localStorage.setItem(key,JSON.stringify(data));
 const subjectName=id=>subjects[id]?.name||id;
 const badgeList=()=>{
  const list=[];
  if(data.total>=1)list.push(["はじめの一歩","最初の1問に挑戦"]);
  if(data.total>=10)list.push(["10問チャレンジ","累計10問に回答"]);
  if(data.total>=50)list.push(["50問マスター","累計50問に回答"]);
  if(data.correct>=10)list.push(["正解の積み重ね","10問正解"]);
  if(data.streakDays>=3)list.push(["3日継続","3日連続で学習"]);
  if(data.xp>=500)list.push(["500 XP","学びを積み重ねた証"]);
  if(Object.values(data.bySubject).some(x=>x.total>=5&&x.correct/x.total>=.8))list.push(["得意分野発見","いずれかの教科で正答率80%以上"]);
  return list;
 };
 const render=()=>{
  const $=id=>document.getElementById(id);if(!$("statQuiz"))return;
  $("statQuiz").textContent=data.total;
  $("statAccuracy").textContent=data.total?Math.round(data.correct/data.total):"—";
  $("statStreak").textContent=data.streakDays;
  $("statXP").textContent=data.xp;
  $("recordLevel").textContent=Math.floor(data.xp/100)+1;
  $("recordXP").textContent=(data.xp%100)+"/100 XP";
  const days=[];for(let i=13;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");days.push({key:k,count:data.daily[k]||0})}
  $("activityGrid").innerHTML=days.map(x=>'<i title="'+x.key+'：'+x.count+'問" class="activity-cell" data-count="'+Math.min(4,Math.ceil(x.count/3))+'"></i>').join("");
  $("subjectStats").innerHTML=Object.entries(subjects).map(([id,s])=>{const x=data.bySubject[id]||{total:0,correct:0};const rate=x.total?Math.round(x.correct/x.total*100):0;return '<div class="subject-record"><div><b>'+s.name+'</b><span>'+(x.total?rate+"% · "+x.correct+"/"+x.total+"問":"未挑戦")+'</span></div><div class="subject-record-track"><i style="width:'+rate+'%"></i></div></div>'}).join("");
  const mistakes=data.mistakes.slice(-8).reverse();
  $("mistakeRecords").innerHTML=mistakes.length?mistakes.map((x,i)=>'<div class="mistake-item"><div><b>'+x.subject+'｜'+x.q+'</b><small>正解：'+x.a+'</small></div><button data-mistake="'+(data.mistakes.length-1-i)+'">再挑戦</button></div>').join(""):'<p class="record-empty">間違えた問題はまだありません。画像クイズに挑戦すると、ここに自動で追加されます。</p>';
  document.querySelectorAll("[data-mistake]").forEach(b=>b.onclick=()=>{const m=data.mistakes[Number(b.dataset.mistake)];const q=[...imageQuestions,...dataQuestions].find(z=>z.q===m.q&&z.subject===m.subjectId);if(q){quizMode="image";quizSet=[q];quizIndex=0;quizCorrect=0;quizMissed=[];renderQuiz()}});
  const badges=badgeList();$("achievementList").innerHTML=badges.length?badges.map(x=>'<div class="achievement-badge"><span>✦</span><div><b>'+x[0]+'</b><small>'+x[1]+'</small></div></div>').join(""):'<p class="record-empty">最初の1問に挑戦して、バッジを獲得しよう。</p>';
 };
 const record=(q,ok)=>{
  const k=today(),yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);const y=yesterday.getFullYear()+"-"+String(yesterday.getMonth()+1).padStart(2,"0")+"-"+String(yesterday.getDate()).padStart(2,"0");
  data.total++;data.daily[k]=(data.daily[k]||0)+1;data.xp+=ok?15:5;
  if(ok)data.correct++;
  if(data.lastDate!==k){data.streakDays=data.lastDate===y?data.streakDays+1:1;data.lastDate=k}
  data.bySubject[q.subject]=data.bySubject[q.subject]||{total:0,correct:0};data.bySubject[q.subject].total++;if(ok)data.bySubject[q.subject].correct++;
  if(!ok){data.mistakes=data.mistakes.filter(x=>x.q!==q.q||x.subjectId!==q.subject);data.mistakes.push({q:q.q,a:q.a,why:q.why,subjectId:q.subject,subject:subjectName(q.subject)});data.mistakes=data.mistakes.slice(-80)}
  data.badges=badgeList().map(x=>x[0]);persist();render();
 };
 window.SQRecords={render,record,export:()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="social-quiz-records.json";a.click();URL.revokeObjectURL(url)}};
 const start=window.setTimeout;
 // Record controls
 document.getElementById("exportRecords")?.addEventListener("click",()=>window.SQRecords.export());
 document.getElementById("resetRecords")?.addEventListener("click",()=>{if(confirm("学習記録をすべてリセットしますか？この操作は元に戻せません。")){data=fresh();persist();render()}});
 render();
})();
