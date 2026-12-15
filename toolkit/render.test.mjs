import test from 'node:test';
import assert from 'node:assert/strict';
import {render} from './render.mjs';
test('renders name and projects',()=>{const html=render({name:'Alex',projects:[{title:'Demo',url:'https://example.com'}]});assert.match(html,/<h1>Alex<\/h1>/);assert.match(html,/https:\/\/example\.com/);});
test('escapes markup and rejects unsafe links',()=>{const html=render({name:'<script>',contact:'javascript:alert(1)',projects:[{title:'<img>',url:'data:text/html,test'}]});assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('javascript:'));assert.ok(!html.includes('data:text/html'));});
test('validates input',()=>{assert.throws(()=>render({name:''}));assert.throws(()=>render({name:'A',projects:{}}));assert.throws(()=>render({name:'A',projects:[null]}));});
