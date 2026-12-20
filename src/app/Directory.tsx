'use client'
import {useState} from 'react'
import {Bookmark,Search,ArrowUpRight,LockKeyhole} from 'lucide-react'
import {categories} from '@/lib/workspace'
import {WebsiteIcon} from '@/components/workspace/WebsiteIcon'
import './directory.css'
const lists=[
'Irodori|生活日语课程|www.irodori-online.jpf.go.jp;KanaDojo|假名与汉字练习|kanadojo.com;Jisho|日英词典|jisho.org;青空文庫|日文原著阅读|www.aozora.gr.jp;微信读书|电子书与笔记|weread.qq.com;可汗学院|数学与科学课程|zh.khanacademy.org',
'pixiv|插画与同人作品|www.pixiv.net;Behance|视觉设计案例|www.behance.net;Live2D|虚拟形象建模|www.live2d.com;Blender|三维建模与动画|www.blender.org;Aegisub|双语字幕与时间轴|aegisub.org;いらすとや|日式插画素材|www.irasutoya.com',
'ChatGPT|写作与代码|chatgpt.com;Claude|文档分析|claude.ai;Gemini|多模态助手|gemini.google.com;Hugging Face|开源模型与数据集|huggingface.co;Ollama|本地运行模型|ollama.com;n8n|自动化工作流|n8n.io',
'GitHub|代码与开源项目|github.com;Vercel|网站部署|vercel.com;Cloudflare|域名与网络|www.cloudflare.com;Docker Docs|容器部署手册|docs.docker.com;1Panel|服务器管理工具|1panel.cn;Navidrome|自建音乐库|www.navidrome.org',
'哔哩哔哩|视频与直播|www.bilibili.com;Bangumi|追番与评分|bangumi.tv;MusicBrainz|唱片与曲目资料|musicbrainz.org;中島みゆき|官方网站与发行资讯|www.miyuki.jp;radiko|日本广播电台|radiko.jp;ニコニコ|日本弹幕视频|www.nicovideo.jp',
'巴哈姆特|游戏资讯与讨论|www.gamer.com.tw;Board Game Arena|在线桌游|boardgamearena.com;OP.GG|对局与英雄数据|www.op.gg;Steam|PC 游戏商店|store.steampowered.com;SteamDB|版本与价格记录|steamdb.info;Xeno Wiki|异度神剑系列资料|www.xenoserieswiki.org',
'食べログ|日本餐厅检索|tabelog.com;Mercari|日本二手市场|jp.mercari.com;diskunion|中古唱片与黑胶|diskunion.net;Buyee|日本代购|buyee.jp;乗換案内|日本电车换乘|www.jorudan.co.jp;天气预报|日本各地天气|tenki.jp',
'Samueru|我的开源主页|github.com/SamueruTokeisou;Pintree|本站的源代码|github.com/SamueruTokeisou/pintree;AFFiNE|个人知识库工具|affine.pro;Obsidian|本地 Markdown 笔记|obsidian.md;Astro|个人博客框架|astro.build;VTube Studio|虚拟形象与直播|denchisoft.com'
].map(s=>s.split(';').map(x=>x.split('|')))
export default function Directory(){
 const [q,search]=useState(''),[tab,select]=useState(-1)
 const visible=categories.map((c,i)=>({...c,items:lists[i].filter(x=>(tab===-1||i===tab)&&(c.name+x.join(' ')).toLowerCase().includes(q.trim().toLowerCase()))})).filter(c=>c.items.length)
 return <main className="shelf">
 <header><div><Bookmark fill="currentColor" size={19}/>栞 <span>Shiori</span><a href="/desk"><LockKeyhole size={14}/>私人工作台</a></div></header>
 <article><div className="intro"><small>SAMUERU’S BOOKMARKS</small><h1>网址收藏</h1>
 <label><Search size={21}/><input aria-label="搜索收藏" type="search" placeholder="搜索网站、主题或域名" value={q} onChange={e=>search(e.target.value)}/></label></div>
 <nav>{['全部',...categories.map(c=>c.name)].map((x,i)=><button key={x} aria-pressed={tab===i-1} onClick={()=>{select(i-1);search('')}}>{x}</button>)}</nav>
 {visible.map(c=><section key={c.name}><h2>{c.name}</h2><div>{c.items.map(([title,note,host])=><a key={host} href={'https://'+host} target="_blank" rel="noopener noreferrer"><WebsiteIcon title={title} url={'https://'+host} color={c.color}/><div><b>{title}</b><p>{note}</p></div><ArrowUpRight size={16}/></a>)}</div></section>)}
 {!visible.length&&<button onClick={()=>{select(-1);search('')}}>没有找到匹配的网站，查看全部收藏</button>}
 </article></main>
}
