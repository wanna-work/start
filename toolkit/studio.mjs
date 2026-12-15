// SPDX-License-Identifier: MIT
import {render} from './render.mjs';
const $=id=>document.getElementById(id);
const form=$('editor'), projects=$('projects'), preview=document.querySelector('iframe');
let serial=0;
function addProject(data={}) {
  const box=document.createElement('div');box.className='project';
  for(const [key,label] of [['title','Project title'],['description','Description'],['url','Project URL']]){
    const id='project-'+serial+'-'+key;
    const caption=document.createElement('label');caption.htmlFor=id;caption.textContent=label;
    const input=document.createElement(key==='description'?'textarea':'input');input.id=id;input.dataset.key=key;input.value=data[key]??'';
    box.append(caption,input);
  }
  serial++;
  const remove=document.createElement('button');remove.type='button';remove.className='secondary';remove.textContent='Remove project';
  remove.onclick=()=>{box.remove();refresh();};box.append(remove);projects.append(box);refresh();
}
function data(){return {name:$('name').value,role:$('role').value,bio:$('bio').value,contact:$('contact').value,theme:$('theme').value,projects:[...projects.children].map(box=>Object.fromEntries([...box.querySelectorAll('[data-key]')].map(x=>[x.dataset.key,x.value]))).filter(p=>p.title.trim())};}
function refresh(){try{preview.srcdoc=render(data());$('status').textContent='';}catch(e){$('status').textContent=e.message;}}
function download(content,type,name){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
form.addEventListener('input',refresh);
form.addEventListener('submit',e=>{e.preventDefault();try{download(render(data()),'text/html','portfolio.html');}catch(e){$('status').textContent=e.message;}});
$('add').onclick=()=>addProject();
$('json').onclick=()=>download(JSON.stringify(data(),null,2),'application/json','portfolio.json');
addProject({title:'Community website',description:'A responsive static website.',url:'https://example.com'});
