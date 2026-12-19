const $=s=>document.querySelector(s)
$('#menu').onclick=()=>{$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'))}
if($('#hero')){
const slides=[['office','匠於當下，<br>實現未來','商辦機電　｜　住宅翻修　｜　弱電整合'],['work','從圖面，<br>到施工現場','核對現場尺寸，安排配管、配線與設備安裝。'],['field','用電改善，<br>從現勘開始','檢視既有供電設備，確認電力需求與施工範圍。']]
let i=0
document.querySelectorAll('.controls button').forEach((el,j)=>el.onclick=()=>{i=(i+(j?1:2))%3;const [img,t,d]=slides[i];$('#hero').style.setProperty('--pic','url(js-'+img+'.jpg)');$('#slogan').innerHTML=t;$('#sub').textContent=d;$('#num').textContent='0'+(i+1);$('.controls i').style.setProperty('--n',(i+1)*100/3+'%')})
const type=new URLSearchParams(location.search).get('type')
const selected=Array.from($('select').options).find(o=>o.dataset.type===type)
if(selected)selected.selected=true
$('form').addEventListener('formdata',e=>{
 const key='entry.2127838799'
 e.formData.set(key,'【'+$('select').value+'】'+e.formData.get(key))
})

}
document.querySelectorAll('.filters button').forEach((btn,i,buttons)=>btn.onclick=()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn));document.querySelectorAll('.card').forEach(a=>a.hidden=!!i&&a.dataset.cat!==btn.textContent)})
