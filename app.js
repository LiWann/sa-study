const $=s=>document.querySelector(s),pad=i=>String(i).padStart(2,'0')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const svg={
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16 M15 5v16',
 edit:'M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7 M16 5l3 3 M10 11l8-8q1-1 2 0l1 1q1 1 0 2l-8 8-4 1z',
 exam:'M9 5H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-3 M9 3h6v4H9z M8 12h8 M8 16h5',
 book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
 mark:'M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z',
 play:'M7 4L20 12 7 20Z',chart:'M3 4v16h18 M8 15v-3 M13 15V6 M18 15V9',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',tick:'M5 12l4 4L19 6',
 close:'M6 6l12 12M6 18L18 6',pie:'M10 3a9 9 0 1 0 11 11H10z M14 2v8h8a9 9 0 0 0-8-8z',
 flag:'M5 22V3m0 1c6-5 9 5 15 0v10c-6 5-9-5-15 0',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5',
 star:'M12 2l3 6.3 7 .9-5 5 1.2 7L12 18l-6.2 3.2L7 14.2l-5-5 7-.9z'}
const ic=(name,n=19)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${svg[name]}"/></svg>`
const btn=(title,action,cl='ghost',extra='')=>`<button class="${cl}" data-act="${action}" ${extra}>${title}</button>`
const link=(title,url,cl='')=>`<a href="#${url}" class="${cl}">${title}</a>`
const key='sa-study-final-2026'
let st={mastered:[],done:[],wrong:[],grades:{},draft:{},fast:false,last:0,step:{},exam:null,high:null}
let persist=true
try{Object.assign(st,JSON.parse(localStorage.getItem(key)||'{}'))}catch{persist=false}
function save(){try{localStorage.setItem(key,JSON.stringify(st))}catch{persist=false}}
let toastId
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>$('#toast').classList.remove('show'),2200)}
const pages=[['home','map','学习路线'],['practice','edit','专项练习'],['exam','exam','模拟考试'],['quick','book','考前速查']]
const route=()=>location.hash.slice(1).split('/')
function nav(){
 let p=route()[0]||'home'
 $('header').innerHTML=`<div class="wrap head">${link('<img src="cat.svg" width="39" alt="">软分复习室','home','logo')}<nav>${pages.map(([url,i,t])=>link(ic(i)+t,url,p===url||(p==='originals'&&url==='practice')||(['lesson','flow','recall'].includes(p)&&url==='home'||p==='challenge'&&url==='exam')?'active':'')).join('')}</nav>${link(ic('mark',17)+'错题本 <b>'+st.wrong.length+'</b>','wrong','wrong '+(p==='wrong'?'selected':''))}</div>`
}
const getIds=()=>lessons.slice(1).map(l=>l.id)
const nextId=()=>getIds().find(n=>!st.done.includes(n))||getIds()[0]
const doneIn=arr=>arr.filter(id=>st.done.includes(id)).length
const mins=ids=>ids.reduce((a,n)=>a+lessons[n].minutes,0)
const toName=id=>'第 '+pad(id)+' 讲'
const lessonLink=id=>link(toName(id)+' · '+lessons[id].title,'lesson/'+id,'textlink')
function range(){
 $('#modal').innerHTML=`<div class="between"><h2>考试范围与课件对照</h2>${btn(ic('close'),'close','icon','aria-label="关闭"')}</div>
 <p>网站中的“重点”和时长是复习建议。老师在第 01 讲第 38–40 页列出了三类课程内容。下面按这些主题对应到各份 PDF。分值来自考试通知。</p>
 <div class="mapping"><b>第 01–02 讲 · 共同基础</b><p>近似、程序表示和控制流图。建议先看，给后面的两种分析打基础。</p>
 <b>第 03–11 讲 · 抽象解释主体，约 60 分板块</b><p>03–06 数据流、半格、区间、抽象解释理论。07–08 过程间分析。09–11 指针、控制流与稀疏分析。</p>
 <b>第 12–14 讲 · 约束求解主体，约 30 分板块</b><p>12 SAT，13 SMT，14 符号执行。第 14 讲核心范围为 PDF 第 2–42 页，原题库另列第 56 页作业供选读。</p>
 <b>第 15–16 讲 · 与抽象解释一起复习</b><p>15 符号抽象用 SMT 求最佳抽象，连接两部分。16 关系抽象讲仿射关系和八边形。通知未单列这两讲的分值归属。</p>
 <b>第 17–18 讲 · 程序合成与缺陷定位，合计约 10 分</b><p>17 只学习枚举法及所需的语法、规约和剪枝。18 复习切片、可疑度和调试方法。</p></div>
 <p class="note">已排除第 14 讲第 43–55 页的霍尔逻辑部分和第 17 讲的非枚举合成方法。其他未讲内容没有完整清单，以课堂通知为准。页码按 PDF 文件顺序计。</p>
 ${btn('知道了','close','primary')}`
 $('#modal').showModal()
}
let folded=new Set()
function home(){
 let ids=getIds(),first=ids.includes(st.last)&&!st.done.includes(st.last)?st.last:nextId()
 let pct=Math.round(st.done.length/18*100)
 return `<div class="hero"><div class="heroText">
 <div class="kicker">${ic('flag',17)} 从零开始 · 满分复习计划</div>
 <h1>软件分析期末复习</h1>
 <p>18 讲 <i></i> ${Studio.scenes.length} 幅分步图解 <i></i> ${originals.length} 组课件原题</p>
 <div class="actions">${link(ic('play',16)+(st.done.length===18?'重新复习':st.last||st.done.length?'继续学习':'开始学习'),'lesson/'+first,'primary')}${link(ic('book',18)+'课件原题','originals','light')}${btn('考试范围','range','light')}</div>
 </div></div>
 <div class="flow-banner"><svg width="124" height="64" viewBox="0 0 124 64" aria-hidden="true"><path d="M62 11L24 32L62 53L100 32Z" fill="none" stroke="#458e88" stroke-width="2"/><g fill="#cfebe6" stroke="#469189"><rect x="43" y="1" width="38" height="19" rx="5"/><rect x="4" y="22" width="39" height="20" rx="5"/><rect x="81" y="22" width="39" height="20" rx="5"/><rect x="37" y="44" width="50" height="19" rx="5" fill="#fff0cd" stroke="#bc8133"/></g><g text-anchor="middle" font-size="12" fill="#1c514e" font-weight="600"><text x="62" y="15">c &gt; 0</text><text x="23" y="36">{3}</text><text x="100" y="36">{1}</text><text x="62" y="58">{1,3}</text></g></svg><div><b>数据流分析，从第一行看起</b><span>跟着箭头走两次，再自己填 IN 和 OUT。</span></div>${link('开始看图 →','flow/start','primary')}</div>
 <div class="layout"><section><div class="between routebar"><h2>学习路线</h2>${link('按讲自查 · 18 讲','recall','textlink')}</div>
 ${groups.map((g,k)=>{
 let list=g.ids.filter(x=>ids.includes(x)),shut=folded.has(k)
 return `<section class="panel group c${k}">${btn(`<img src="${g.icon}.svg" alt=""><span class="gname">${g.full}</span><span class="points">约 ${g.points} 分</span><small>${doneIn(list)} / ${list.length} 讲</small>${ic('down')}`,'group:'+k,'grouphead '+(shut?'shut':''),'aria-expanded="'+!shut+'"')}
 ${shut?'':list.map(id=>{let l=lessons[id],finished=st.done.includes(id)
 return link(`<span class="check ${finished?'ok':id===first?'current':''}">${finished?ic('tick',14):id===first?ic('play',11):''}</span><span class="num">${pad(id)}</span><span class="lt">${l.title}</span>${[3,4,5,6,9,12,13,14,18].includes(id)?'<em>重点</em>':id===15?'<em class="cross">交叉</em>':''}<span class="duration">${ic('clock',15)}${l.minutes} 分钟</span>${ic('right',16)}`,'lesson/'+id,'row '+(finished?'finished':''))}).join('')}</section>`
 }).join('')}
 <div class="footnote">第 01–02 讲为共同基础。第 15 讲连接两种方法，第 16 讲侧重抽象域。目录按主题分组，完整路线按课件编号学习。${btn('查看分组依据','range','plain')}</div>
 </section>
 <aside><section class="panel widget workbox"><h3>${ic('edit',20)}老师的例题与作业</h3><p>按课件页码找原题，展开核对每一步。</p><div class="actions">${link('全部 '+originals.length+' 组','originals','textlink')}${link('只看作业 →','originals/0/1','textlink')}</div></section><section class="panel widget"><h3>${ic('chart',21)}学习进度</h3><div class="meters">
 <div class="donut" style="--p:${pct}%"><strong>${pct}<small>%</small></strong></div><div class="counts"><div>已学课程 <b>${st.done.length} <span>/ 18</span></b></div><div>已做练习 <b>${bank.filter(q=>st.grades[q.idx]!==undefined).length} <span>/ 54</span></b></div></div></div></section>
 <section class="panel widget"><h3>${ic('pie',20)}考试分值分布</h3><div class="bar"><i></i><i></i><i></i></div>
 ${groups.map((g,i)=>`<div class="dist c${i}"><i></i>${g.name}<b>约 ${g.points} 分</b></div>`).join('')}
 </section>
 <section class="panel widget sheet"><h3>${ic('exam')}A4 双面速查表</h3><p>先读黑底标出的知识点，再看方框内的课件题干。框下有中间表和推导。</p><a class="textlink" target="_blank" href="study-sheet.pdf?v=core1229">打开题干与知识点版</a><p><a class="textlink" target="_blank" href="worked.html?v=core1229">考前复习 · 按讲次查推导</a></p></section><section class="panel widget tip"><h3>${ic('flag')}怎样复习到能独立做题</h3><p>先跟图走一遍，再合上解答自己讲。做对以后换个条件，检查推导是否还成立。</p><p>第一轮把 18 讲走完。第二轮对照原题独立重算。最后用两套模拟卷找失分点。</p>${link('查看 18 讲自查表','recall','textlink')}</section></aside></div>`
}
const matrix=`<div class="tablebox"><table><thead><tr><th>问题</th><th>集合里放什么</th><th>方向</th><th>合并</th></tr></thead><tbody>${[['可达定值','赋值编号','正向','并 ∪'],['可用表达式','表达式','正向','交 ∩'],['活跃变量','变量名','反向','并 ∪'],['繁忙表达式','表达式','反向','交 ∩']].map(a=>'<tr>'+a.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
function demo(id){
 const l=lessons[id],i=st.step[id]||0,[name,math,why]=l.steps[i]
 return `<div class="between"><strong>分步例题</strong><small>第 ${i+1} / ${l.steps.length} 步</small></div><pre>${esc(l.example)}</pre><div class="explain" aria-live="polite"><b>${name}</b><div class="result">${esc(math)}</div><p>${esc(why)}</p></div><div class="between">${btn('上一步','step:'+(i-1),'ghost',i===0?'disabled':'')}<div class="dots">${l.steps.map((s,j)=>btn('','step:'+j,j===i?'on':'','aria-label="第 '+(j+1)+' 步"')).join('')}</div>${i===l.steps.length-1?btn('再看一遍','step:0','primary'):btn('下一步','step:'+(i+1),'primary')}</div>`
}
function lessonPage(id){
 const l=lessons[id];st.last=id;save()
 let ids=getIds().includes(id)?getIds():allIds, next=ids[ids.indexOf(id)+1]
 return `<div class="crumb">${link('学习路线','home')} / ${groups[partOf(id)].name} / ${toName(id)}</div>
 <div class="layout read"><article class="panel content"><div class="meta">第 ${pad(id)} 讲　 ·　基础阅读约 ${l.minutes} 分钟</div><h1>${l.title}</h1><p class="lead">${l.lead}</p><div class="actions shortcuts">${link('课件原题与作业 '+originals.filter(o=>o.id===id).length,sheetLink(id),'primary')}${btn('分步例题','jump:demo','ghost')}${btn('进阶推导与综合题','jump:deep','ghost')}${btn('随堂练习','jump:test','ghost')}</div>
 ${id===1?basics:''}${Studio.inline(id)}${Master.note(id)}${id===3?Studio.four()+Studio.tableDrill():''}${[1,5,11,14].includes(id)?lab(id):''}
 ${id===15||id===16?'<p class="hint">建议先学第 06 讲'+(id===15?'和第 13 讲。这一讲连接抽象解释与约束求解。':'。本讲按抽象解释复习，考试通知未单列其分值。')+'</p>':''}
 ${l.parts.map(([h,a,f,b],i)=>`<section id="part${i}"><h2>${h}</h2><p>${esc(a)}</p>${f?'<div class="formula">'+esc(f)+'</div>':''}${b?'<p>'+esc(b)+'</p>':''}</section>`).join('')}
 <div class="note"><b>答题提醒</b><br>${esc(l.tip)}</div><section class="demo" id="demo">${demo(id)}</section>
 <div class="srcjump">${link('对照本讲 PDF，查看原题与分步解答 →',sheetLink(id),'textlink')}</div>${advanced(id)}<h2 id="test">随堂练习</h2><p class="sub">先独立作答，再核对解析。做错的题会自动进错题本。</p>
 ${bank.filter(q=>q.id===id).map(q=>card(q)).join('')}
 <div class="actions end">${btn(st.done.includes(id)?ic('tick')+' 已学完，撤销标记':'标记本讲已学完','done:'+id,'ghost')}${btn(next?'学完并进入第 '+pad(next)+' 讲':'学完并返回路线','finish:'+id+':'+(next||0),'primary')}</div></article>
 <aside><div class="panel widget sticky"><h3>${ic('book')}本讲目录</h3><div class="toc">${btn('看分步图解','jump:df','tocitem')}${btn('概念与反例','jump:proof','tocitem')}${id===3?btn('自己填 IN / OUT','jump:fillbox','tocitem'):''}${l.parts.map((p,i)=>btn(p[0].split('｜')[0],'jump:part'+i,'tocitem')).join('')}${link('课件原题与作业',sheetLink(id),'tocitem')}${btn('分步例题','jump:demo','tocitem')}${btn('进阶推导与综合题','jump:deep','tocitem')}${btn('随堂练习','jump:test','tocitem')}</div><p class="source">原课件 slides${pad(id)}<br>PDF 第 ${l.ref} 页</p>${link('返回学习路线','home','textlink')}</div></aside></div>`
}
function normalize(v){return String(v??'').normalize('NFKC').toLowerCase().replace(/\s/g,'').replace(/。$/,'')}
function correct(q,v){return q.a.split(';').some(a=>normalize(a)===normalize(v))}
function record(q,ok){
 st.grades[q.idx]=ok
 st.wrong=st.wrong.filter(x=>x!==q.idx)
 if(!ok)st.wrong.push(q.idx)
 save();nav()
}
function inputs(q,v,disabled){
 const prop='data-q="'+q.idx+'" '+(disabled?'disabled':'')
 if(q.k===0)return '<div class="choices">'+q.items.map((item,i)=>{let a='ABCD'[i];return `<label class="${v===a?'chosen':''}"><input type="radio" name="${q.idx}" ${prop} value="${a}" ${v===a?'checked':''}><b>${a}</b> ${esc(item)}</label>`}).join('')+'</div>'
 return q.k===1?`<input type="text" aria-label="填写答案" placeholder="填写答案" ${prop} value="${esc(v)}">`:`<textarea aria-label="写下解题过程" placeholder="写下你的思路和计算过程…" ${prop}>${esc(v)}</textarea>`
}
function feedback(q,ok,v,examMode=false){
 return `<div class="feedback ${ok===undefined?'neutral':ok?'yes':'no'}"><b>${ok===undefined?'对照参考答案':ok?'回答正确':'再看一下'} </b>${!examMode&&q.k!==2?'':''}<p>${q.k===0?'正确选项为 '+q.a+' · '+esc(q.items['ABCD'.indexOf(q.a)]):q.k===1?'参考答案为 '+esc(q.a.split(';')[0]):esc(q.a)}</p><p>${esc(q.why)}</p></div>`
}
let revealed=new Set()
function card(q,review=false){
 let id=q.idx,v=st.draft[id]||'',ok=st.grades[id],open=revealed.has(id),graded=ok!==undefined
 let view=route()[0],answer=graded||open
 return `<div class="card" id="c${id}"><div class="between"><span class="meta">${types[q.k]} ${id[0]==='m'?' · 模拟卷':''}</span>${view!=='lesson'?lessonLink(q.id):''}</div><h4>${esc(q.q)}</h4>${inputs(q,v,answer)}
 ${answer?feedback(q,ok,v):''}
 <div class="actions">${graded?btn('重新作答','retry:'+id):open?btn('答对了','grade:'+id+':1','primary')+btn('还没掌握','grade:'+id+':0'):btn(q.k===2?'查看答案并自评':'提交答案','submit:'+id,'primary')}${!answer&&q.k!==2?btn('看解析','give:'+id,'plain'):''}${view==='wrong'&&graded?btn('移出错题本','remove:'+id,'plain'):''}</div></div>`
}
let fGroup=-1,fId=0,fType=-1
const opt=(v,t,a)=>`<option value="${v}" ${v===a?'selected':''}>${t}</option>`
const select=(id,name,options)=>`<select aria-label="${name}" id="${id}">${options}</select>`
const heading=(name,desc)=>`<div class="pagehead"><h1>${name}</h1><p>${desc}</p></div>`
function practice(wrong=false){
 const hard=!wrong&&route()[1]==='advanced'
 let items=hard?difficult:wrong?st.wrong.map(id=>questions.find(q=>q.idx===id)):bank
 let list=items.filter(q=>(fGroup<0||partOf(q.id)===fGroup)&&(!fId||q.id===fId)&&(hard||fType<0||q.k===fType))
 return `<div class="narrow">${heading(wrong?'错题本':'专项练习',wrong?'重新作答正确后，题目会自动移出。':hard?'按课件作业和变式练习。建议先独立推导，再展开答案。综合题自记掌握情况，不计入基础题或模拟卷成绩。':'每讲 3 道基础题。掌握概念后，再做综合题练习推导和证明。')}
 ${wrong?'':'<div class="practicebar"><div class="tabs">'+link('基础题 54','practice',hard?'':'sel')+link('综合题 35','practice/advanced',hard?'sel':'')+link('课件原题 '+originals.length,'originals')+'</div>'+(hard?'<small>已掌握 '+st.mastered.length+' / 35</small>':'')+'</div>'}
 <div class="filters">${select('group','选择板块',opt(-1,'全部板块',fGroup)+groups.map((g,i)=>opt(i,g.name,fGroup)).join(''))}
 ${select('unit','选择课件',opt(0,'全部课件',fId)+lessons.slice(1).filter(l=>fGroup<0||partOf(l.id)===fGroup).map(l=>opt(l.id,pad(l.id)+' '+l.title,fId)).join(''))}
 ${hard?'':select('type','选择题型',opt(-1,'全部题型',fType)+types.map((t,i)=>opt(i,t,fType)).join(''))}<small>共 ${list.length} 题</small></div>
 ${list.length?list.map(q=>hard?challengeCard(q):card(q)).join(''):`<div class="panel empty"><img src="cat.svg" width="60" alt=""><h3>${items.length?'当前筛选下没有题目':'暂时没有错题'}</h3>${items.length?btn('清除筛选','clear'):link('去做专项练习','practice','primary')}</div>`}</div>`
}

function examPage(){
 const e=st.exam
 if(!e)return `<div class="narrow">${heading('模拟考试','两套卷均按 60、30、10 分自编。题型比例、难度与评分细则仅供练习。')}${Master.banner()}<div class="panel content start"><img src="forest.svg" width="72" alt=""><h2>基础卷 · 软件分析期末模拟</h2><p>共 20 题，每题 5 分，满分 100 分。建议预留 45 分钟。</p>${groups.map(g=>'<div class="summaryline">'+g.full+'<b>'+g.points+' 分</b></div>').join('')}<p>选择和填空自动判分。交卷后按参考答案给问答题打分。作答会保存在当前浏览器，离开页面后可继续。</p>${btn('开始答题','begin','primary')}</div></div>`
 let count=paper.filter(q=>e.answers[q.idx]?.trim()).length
 let pending=paper.filter(q=>q.k===2&&e.scores[q.idx]===undefined).length
 const score=paper.reduce((s,q)=>s+(e.scores[q.idx]||0),0)
 return `<div class="narrow">${heading(e.sent?'试卷解析':'软件分析期末模拟卷',e.sent?'逐题对照得分点。问答题按 0–5 分自评，不满分的题会进入错题本。':'每题 5 分。可随时离开本页，稍后继续。')}
 <div class="panel examhead"><div><strong id="status">${!e.sent?'已答 '+count+' / 20 题':pending?'已计 '+score+' 分 · 还需自评 '+pending+' 题':'总分 '+score+' / 100'}</strong>
 ${e.sent&&!pending?'<div class="sub">'+groups.map((g,i)=>g.name+' '+paper.filter(q=>partOf(q.id)===i).reduce((a,q)=>a+e.scores[q.idx],0)+'/'+g.points).join('　')+'</div>':''}</div>
 ${e.sent?btn('重新考试','reset'):btn('交卷','hand','primary')}</div>
 <div class="actions">${link('切换至进阶卷，保留本卷答题记录 →','challenge','textlink')}</div>${paper.map((q,i)=>{
 let v=e.answers[q.idx]||'',s=e.scores[q.idx]
 return `${[0,12,18].includes(i)?'<h2 class="sectionname">'+groups[partOf(q.id)].full+'</h2>':''}<div class="card" id="exam${i}"><div class="between"><span class="meta">第 ${i+1} 题 · ${types[q.k]}</span><b>${e.sent?(s===undefined?'待自评':s+' / '):''}5 分</b></div><h4>${esc(q.q)}</h4>${inputs(q,v,e.sent)}
 ${e.sent?feedback(q,q.k===2?undefined:s===5,v,true)+(q.k===2?'<div class="scores">自评得分 '+[0,1,2,3,4,5].map(n=>btn(n,'score:'+i+':'+n,s===n?'primary':'ghost')).join('')+'</div>':'')+lessonLink(q.id):''}</div>`
 }).join('')}
 <div class="actions end">${e.sent?btn(pending?'定位待自评题':'回到成绩','check','primary')+link('复习错题','wrong','ghost'):btn('提交试卷','hand','primary')}</div></div>`
}
const cheats=[
['四种数据流分析','问过去就正向，问未来就反向。有一条路径即可用并集，每条都要用交集。正向合并前驱的 OUT，反向合并后继的 IN。',3],
['集合方程与边界','RD、AE　OUT = (IN − KILL) ∪ GEN。\nLV　IN = (OUT − DEF) ∪ USE。\nVBE　IN = (OUT − KILL) ∪ EVAL。\n通常入口（正向）或出口（反向）设为空集。其他点并集框架从空集开始，交集框架从全集开始。外部定义等按题设调整。',3],
['问答模板 · 设计数据流分析','① 说明问过去还是未来。② 给出集合元素、抽象值代表的具体含义。③ 写出边界和其他节点初值。④ 写合并及 GEN、KILL。⑤ 论证单步、合并为什么安全。⑥ 用有限高度和单调性说明终止。',4],
['半格与分配性','a ⊑ b ⇔ a ⊔ b = b。合并满足幂等、交换、结合。\n单调：a ⊑ b ⇒ f(a) ⊑ f(b)。\n分配：f(a ⊔ b)=f(a) ⊔ f(b)。\n工单结果改变才通知依赖它的节点。',4],
['区间与加宽','合并取外包，条件取交。整数 x<c 等于 x≤c−1（c 为整数）。\n旧 ▽ 新，向外跑的一端变为无穷，其他端保留旧值。变窄时去掉加宽，再算原方程。最后沿假边读出口。',5],
['抽象与具体','α 做概括，γ 做展开。α(X) ⊑ a ⇔ X ⊆ γ(a)。\n安全要求 f(γ(a)) ⊆ γ(f♯(a))。最佳是 α∘f∘γ，精确要求两边具体集合相等。',6],
['调用与摘要','k 调用串记最近 k 个未返回的调用点，返回边要和调用匹配。\n并集框架先 1 后 2，G=(G₁−K₂)∪G₂，K=K₁∪K₂。\n分支合并 G=G₁∪G₂，K=K₁∩K₂。',8],
['指针与虚调用','p=&x 加位置 x，p=q 拷贝集合，p=*q 沿 q 读，*p=q 沿 p 写。流非敏感 Andersen 只增不删。唯一确定的具体位置可强更新。\nCHA 看类型，RTA 再看可达的实例化，CFA 再跟踪接收者。',9],
['SSA 与支配边界','支配就是每条从入口来的路径都经过。A 支配 B 的某个前驱，且不严格支配 B，则 B∈DF(A)。在定义块的迭代支配边界放 φ，再重命名。',11],
['SAT 与 CDCL','子句内用或，子句间用且。只剩一个未定文字且其余都假时，令该文字为真。空子句代表冲突。CDCL 从冲突原因学习子句后回跳。',12],
['SMT 与 EUF','布尔层猜，理论层查。不可满足核 A∧B 对应学习子句 ¬A∨¬B。相同输入必须输出相同，反向不一定。先看是整数还是实数。',13],
['符号执行答题模板','① 写符号表和 PC。② 赋值用当前表达式替换。③ 真假分支分别加条件。④ 查 PC ∧ ¬断言。⑤ 有解则给输入并代回，无解只排除此路径。',14],
['RSY 与关系抽象','RSY 从 ⊥ 开始，寻找当前摘要以外的真实输出，并入其抽象，直到 UNSAT。\n八边形形式 ±x±y≤c。沿路径相加，负环判空，整数 2x≤3 收紧到 x≤1。',15],
['枚举与剪枝','自顶向下展开空位，自底向上组合完整小程序。可观察等价只对当前测试有效。所有补全都不可能成功时，才能剪去整个分支。',17],
['可疑度与差异调试','F=ef+nf，P=ep+np。ef、ep 分别是覆盖这行的失败、通过测试数。\nOchiai = ef / √(F × (ef+ep))\nJaccard = ef / (F+ep)\nTarantula = (ef/F) / (ef/F + ep/P)\nddmin 的 1-极小指单删任何一项都不能再保持失败。',18]]
function quick(){return `<div class="narrow">${heading('考前速查','用关键词查公式、易错点和问答题写法。')}<div class="printbar"><b>A4 双面速查表</b><p>22 个题框列出程序或数据、已知条件和所求。23 个知识点块解释定义与用法。选题来自 18 讲，解答为参考推导。黑白两页，正文约 6.7 磅。按 A4 纵向、实际大小、双面长边翻转打印。</p><div class="actions"><a class="primary" target="_blank" href="study-sheet.pdf?v=core1229">打开题干与知识点版 PDF</a><a class="ghost" target="_blank" href="worked.html?v=core1229">考前复习 · 分步详解</a><a class="ghost" download href="study-sheet.tex?v=core1229">下载新版 LaTeX</a></div><details><summary>查看之前的版本</summary><div class="actions"><a class="ghost" target="_blank" href="split-sheet.pdf?v=class1229">原题版 PDF</a><a class="ghost" download href="split-sheet.tex?v=class1229">原题版 LaTeX</a><a class="ghost" target="_blank" href="guided-sheet.pdf?v=read1229">读题详解版 PDF</a><a class="ghost" download href="guided-sheet.tex?v=read1229">读题版 LaTeX</a><a class="ghost" target="_blank" href="exam-sheet.pdf?v=exam1229">考场解题版 PDF</a><a class="ghost" download href="exam-sheet.tex?v=exam1229">考场版 LaTeX</a><a class="ghost" target="_blank" href="cheatsheet.pdf?v=dense1227">原题推导旧版 PDF</a><a class="ghost" download href="cheatsheet.tex?v=dense1227">原题版 LaTeX</a></div></details></div><label class="search">${ic('search')}<input type="search" id="lookup" placeholder="搜索公式或概念，如加宽、SAT、支配…"></label><section id="matches">${matches('')}</section></div>`}
function matches(key){return cheats.map(([t,a,n],i)=>(t+a+lessons[n].title).toLowerCase().includes(key.trim().toLowerCase())?`<div class="card cheat"><h3>${t}</h3>${i===0?matrix:''}<p>${esc(a)}</p>${lessonLink(n)}${[6,7,12].includes(i)?'　'+lessonLink(n+(i===6?-1:1)):''}</div>`:'').join('')||'<p>没有找到这个词，可以试试课件中的简称。</p>'}
function render(top=false){
 Studio.stop();let [p,n]=route();nav()
 if($('#modal').open)$('#modal').close()
 let html=p==='flow'?Studio.page(n):p==='challenge'?Master.paper():p==='recall'?Master.recall():p==='lesson'&&lessons[+n]?lessonPage(+n):p==='practice'||p==='wrong'?practice(p==='wrong'):p==='originals'?originalPage():p==='exam'?examPage():p==='quick'?quick():home()
 $('main').innerHTML=html
 $('footer').innerHTML=`<div class="wrap">${persist?'进度保存在当前浏览器，不跨设备同步。':'浏览器未开放本地存储，进度仅在本次打开时有效。'} ${btn('考试范围与课件对照','range','plain')}</div>`
 document.title=($('main h1')?.textContent||'学习路线')+' · 软分复习室'
 if(top)window.scrollTo(0,0)
}
function reCard(q){
 let el=$('#c'+q.idx)
 if(route()[0]==='wrong'&&st.grades[q.idx]===true){render();toast('答对了，已移出错题本');return}
 if(el)el.outerHTML=card(q)
}
function confirmAction(title,desc,action){
 $('#modal').innerHTML=`<h2>${title}</h2><p>${desc}</p><div class="actions">${btn('取消','close')}${btn('确认','confirm:'+action,'primary')}</div>`
 $('#modal').showModal()
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-act]');if(!b)return
 const [a,x,y]=b.dataset.act.split(':'),n=+x,q=questions.find(t=>t.idx===x),e=st.exam
 switch(a){
 case 'srcopen':case 'srcclose':document.querySelectorAll('.sourcecard details').forEach(d=>d.open=a==='srcopen');return
 case 'srctop':window.scrollTo(0,0);return
 case 'walk':$('.lab').innerHTML=walk(+route()[1],n);return
 case 'master':{
 let was=st.mastered.includes(x)
 st.mastered=was?st.mastered.filter(t=>t!==x):[...st.mastered,x]
 save()
 b.className=was?'ghost':'primary';b.innerHTML=was?'标记已掌握':ic('tick')+' 已掌握'
 $('.practicebar small').textContent='已掌握 '+st.mastered.length+' / 35'
 return}
 case 'range':return range()
 case 'close':return $('#modal').close()
 case 'group':folded.has(n)?folded.delete(n):folded.add(n);break
 case 'all':case 'fast':st.fast=a==='fast';folded.delete(0);if(b.classList.contains('plain'))$('.routebar').scrollIntoView();break
 case 'jump':return $('#'+x).scrollIntoView({behavior:'smooth'})
 case 'step':{let id=+route()[1];st.step[id]=n;save();$('#demo').innerHTML=demo(id);return}
 case 'done':case 'finish':
 st.done=a==='done'&&st.done.includes(n)?st.done.filter(i=>i!==n):[...new Set([...st.done,n])]
 save()
 if(a==='finish'){location.hash=+y?'lesson/'+y:'home';return}
 toast(st.done.includes(n)?'已记入学习进度':'已撤销标记');break
 case 'clear':fGroup=-1;fType=-1;fId=0;break
 case 'submit':
 if(q.k===2){revealed.add(x);reCard(q);return}
 if(!st.draft[x]?.trim())return toast('请先选择或填写答案')
 record(q,correct(q,st.draft[x]));return reCard(q)
 case 'give':record(q,false);return reCard(q)
 case 'grade':revealed.delete(x);record(q,y==='1');return reCard(q)
 case 'retry':delete st.grades[x];delete st.draft[x];revealed.delete(x);save();return reCard(q)
 case 'remove':st.wrong=st.wrong.filter(i=>i!==x);break
 case 'begin':st.exam={answers:{},sent:false,scores:{}};save();return render(true)
 case 'hand':{let left=paper.filter(q=>!e.answers[q.idx]?.trim()).length;return confirmAction('确认提交试卷？',left?'还有 '+left+' 题未作答。未答的客观题按 0 分计算。':'交卷后可以查看解析，并按得分点给问答题自评。','hand')}
 case 'reset':return confirmAction('重新开始考试？','本次作答和分数将清空，错题本会保留。','reset')
 case 'confirm':
 if(x==='reset')st.exam=null
 else{e.sent=true;for(const item of paper)if(item.k!==2){let ok=correct(item,e.answers[item.idx]);e.scores[item.idx]=ok?5:0;st.draft[item.idx]=e.answers[item.idx]||'';record(item,ok)}}
 save();return render(true)
 case 'score':{let t=paper[n];e.scores[t.idx]=+y;st.draft[t.idx]=e.answers[t.idx]||'';record(t,+y===5);render();toast('已记录 '+y+' 分');return}
 case 'check':{let i=paper.findIndex(q=>e.scores[q.idx]===undefined);return i<0?window.scrollTo(0,0):$('#exam'+i).scrollIntoView()}
 }
 save();render()
})
document.addEventListener('input',ev=>{
 let el=ev.target,id=el.dataset.q
 if(el.id==='trial'){let host=$('.lab'),tmp=document.createElement('div');tmp.innerHTML=simulate(+route()[1],+el.value);host.querySelector('strong').textContent=el.value;for(let sel of ['.formula','.live'])host.querySelector(sel).innerHTML=tmp.querySelector(sel).innerHTML;return}
 if(el.id==='origsearch'){$('#origmatches').innerHTML=originalMatches(el.value);return}
 if(el.id==='lookup'){$('#matches').innerHTML=matches(el.value);return}
 if(!id)return
 if(el.type==='radio')el.closest('.choices').querySelectorAll('label').forEach(l=>l.classList.toggle('chosen',l.contains(el)))
 if(route()[0]==='exam'){
 st.exam.answers[id]=el.value;$('#status').textContent='已答 '+paper.filter(q=>st.exam.answers[q.idx]?.trim()).length+' / 20 题'
 }else st.draft[id]=el.value
 save()
})
document.addEventListener('change',ev=>{
 let el=ev.target;if(el.tagName!=='SELECT'||el.id==='dfScene')return
 if(el.id==='origunit'){location.hash=sheetLink(+el.value,origFilter()[1]);return}
 if(el.id==='group'){fGroup=+el.value;fId=0}
 if(el.id==='unit')fId=+el.value
 if(el.id==='type')fType=+el.value
 render()
})
window.addEventListener('hashchange',()=>{fGroup=-1;fId=0;fType=-1;render(true)})
render(true)

