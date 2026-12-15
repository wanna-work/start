// SPDX-License-Identifier: MIT
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function link(value) {
  try { const u = new URL(value); return ['https:','http:','mailto:'].includes(u.protocol) ? escape(u.href) : ''; } catch { return ''; }
}
export function render(data) {
  if (!data || typeof data.name !== 'string' || !data.name.trim()) throw new TypeError('A name is required');
  if (data.projects != null && !Array.isArray(data.projects)) throw new TypeError('projects must be an array');
  const projects = (data.projects ?? []).map(p => {
    if (!p || typeof p.title !== 'string') throw new TypeError('Every project needs a title');
    const href = link(p.url);
    return '<article><h3>'+escape(p.title)+'</h3><p>'+escape(p.description)+'</p>'+(href ? '<a href="'+href+'">View project</a>' : '')+'</article>';
  }).join('');
  const contact = link(data.contact);
  const themes = {paper:'',night:'body{background:#16191c;color:#f5f5f5}article{border-color:#666}a{color:#a7d0ff}',editorial:'body{background:#fff;color:#212121;font-family:Georgia,serif}h1{font-weight:400}article{border:0;border-top:1px solid #aaa;border-radius:0;padding-left:0}a{color:#7b2929}'};
  const theme = Object.hasOwn(themes,data.theme) ? themes[data.theme] : '';
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(data.name)+'</title><style>*{box-sizing:border-box}body{margin:0;background:#f6f4ee;color:#171717;font:1rem/1.6 system-ui}main{max-width:65rem;margin:auto;padding:clamp(1.25rem,6vw,5rem)}h1{font-size:clamp(2.5rem,9vw,6rem);line-height:1;letter-spacing:-.06em}h2{margin-top:3rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:1rem}article{border:1px solid #bbb;padding:1.5rem;border-radius:1rem}a{color:#174c95}a:focus-visible{outline:3px solid #174c95;outline-offset:4px}'+theme+'</style></head><body><main><header><h1>'+escape(data.name)+'</h1><p>'+escape(data.role)+'</p><p>'+escape(data.bio)+'</p>'+(contact?'<a href="'+contact+'">Contact</a>':'')+'</header><section aria-labelledby="projects"><h2 id="projects">Selected projects</h2><div class="grid">'+projects+'</div></section></main></body></html>';
}
