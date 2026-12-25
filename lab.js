const basics=`<details class="primer" open><summary>第一次看代码？先认这几个符号</summary>
<div class="tablebox"><table><tbody>
<tr><td>x = 3</td><td>把 3 存到变量 x 里。x == 3 才是判断是否相等。</td></tr>
<tr><td>x = x + 1</td><td>先读右边的旧值，再写回。原来是 3，执行后就是 4。</td></tr>
<tr><td>if / else</td><td>条件为真走第一条路，为假走另一条。一次只走一条。</td></tr>
<tr><td>while</td><td>先判断。条件为真就执行循环体，再回到判断处。</td></tr>
<tr><td>assert(P)</td><td>检查 P。若执行到这里时 P 为假，就触发断言失败。</td></tr>
<tr><td>∈、⊆、∅</td><td>2∈{1,2} 表示 2 在集合中。A⊆B 表示 A 的成员都在 B 中。∅ 表示空集。</td></tr>
<tr><td>∪、∩、−</td><td>并集收集两边所有成员。交集只留共有成员。A−B 从 A 里删去也在 B 里的成员。</td></tr>
<tr><td>∧、∨、¬</td><td>依次读作“并且”“或者”“取反”。¬(x&gt;0) 就是 x≤0。</td></tr>
</tbody></table></div></details>`
function walk(id,v=0){
 let a=id===1,b=id===3
 let [title,left,right,end,question]=a?['b 成立吗？','x = −2','x = 3','y = 6 / x','为什么程序不可能除零？']:b?['② 判断 b','③ x = 1','保留 ① 的 x = 0','④ y = x + 2','哪次赋值能到第 ④ 行？']:['E 判断条件','L: x₁ = 2','R: x₂ = 5','J: x₃ = φ(x₁,x₂)','φ 到底会选哪个值？']
 const node=(x,y,t,on)=>`<rect x="${x-72}" y="${y-18}" width="144" height="36" rx="7" fill="${on?'#ddf6ed':'#f4f6f8'}" stroke="${on?'#15967d':'#ccd7de'}"/><text x="${x}" y="${y+5}" fill="${on?'#105c52':'#667888'}">${t}</text>`
 let explanation=(a?['把两条路一起看，x 只能是 −2 或 3。区间 [−2,3] 多收了 0，所以可能误报。','b 为真。执行 x=−2，再算 6÷(−2)=−3。','b 为假。执行 x=3，再算 6÷3=2。']:b?['合并时取并集，IN[④]={1,3}。括号里是定义的编号，x 的值才是 0 或 1。','③ 覆盖 ①。能到达 ④ 的 x 定义只有 ③，y=3。','跳过 ③。① 定义的 x 仍有效，所以 y=2。']:['两种来源都保留，x₃ 可能是 2 或 5。具体运行只会取其中一个。','从 L 进入 J，选左边的 x₁，所以 x₃=2。','从 R 进入 J，选右边的 x₂，所以 x₃=5。'])[v]
 return `<div class="between"><b>${question}</b></div><div class="tabs">${['两条路','只走真分支','只走假分支'].map((t,i)=>btn(t,'walk:'+i,i===v?'sel':'','aria-pressed="'+(v===i)+'"')).join('')}</div>
 <svg viewBox="0 0 340 196" role="img" aria-label="条件判断分成真假两路，最后汇合" text-anchor="middle" font-size="14"><defs><marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3 0 6Z" fill="#76918f"/></marker></defs>
 ${[80,260].map((x,i)=>`<g stroke="${v===2-i?'#cfdae1':'#15967d'}" stroke-width="1.8" fill="none" marker-end="url(#arr)"><path d="M170 40V57H${x}V78"/><path d="M${x} 116V137H170V154"/></g><text x="${x+(i?18:-18)}" y="50" fill="#4a6575">${i?'假':'真'}</text>`).join('')}
 ${node(170,22,title,true)+node(80,98,left,v!==2)+node(260,98,right,v!==1)+node(170,174,end,true)}</svg><div class="live" aria-live="polite">${explanation}</div>`
}
function simulate(id,x){
 let loop=id===5
 let steps=Array.from({length:x+1},(_,n)=>n)
 return `<b>${loop?'改一下循环上限，观察三个位置':'给 x 换一个输入，试着让断言失败'}</b>
 <div class="slider"><label for="trial">${loop?'上限 N':'输入 x'} = <strong>${x}</strong></label><input type="range" id="trial" min="${loop?1:0}" max="${loop?10:8}" step="1" value="${x}"></div>
 <div class="formula">${loop?'x = 0; while (x &lt; '+x+') x = x + 1;':'y = x + 1; if (y &gt; 3) assert(x &gt;= 5);'}</div>
 <div class="live" aria-live="polite">${loop?`<div>判断前　${steps.join('，')}</div><div>循环体　${steps.slice(0,-1).join('，')}</div><div>退出后　${x}</div><p>最后一次依然要判断 ${x} &lt; ${x}。条件为假，因此循环头能取到 ${x}，循环体内却取不到。</p>`:`y = ${x+1}。${x<=2?'条件 y > 3 为假，程序跳过断言。':x<5?'进入分支，但 '+x+' ≥ 5 为假。这个输入是反例。':'进入分支，'+x+' ≥ 5 为真，断言通过。'}`}</div>`
}
function lab(id){return [1,3,11].includes(id)?'<section class="lab">'+walk(id)+'</section>':[5,14].includes(id)?'<section class="lab">'+simulate(id,id===5?5:3)+'</section>':''}

