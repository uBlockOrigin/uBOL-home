/*******************************************************************************

    uBlock Origin Lite - a comprehensive, MV3-compliant content blocker
    Copyright (C) 2014-present Raymond Hill

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU General Public License as published by
    the Free Software Foundation, either version 3 of the License, or
    (at your option) any later version.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this program.  If not, see {http://www.gnu.org/licenses/}.

    Home: https://github.com/gorhill/uBlock

*/

// ruleset: vie-1

// Important!
// Isolate from global scope

// Start of local scope
(function uBOL_scriptlets($SECRET_ID$) {

/******************************************************************************/

const scriptletGlobals = self[$SECRET_ID$];

if ( scriptletGlobals.origins.length === 0 ) { return; }

/******************************************************************************/

const $hasHostnames$ = true;
const $hasEntities$ = false;
const $hasAncestors$ = false;
const $hasRegexes$ = false;

/******************************************************************************/

const todo = new Set();

if ( $hasHostnames$ ) {
    const scriptletHostnames = /* 135 */ ["aoe.vn","genk.vn","soha.vn","cafef.vn","gamek.vn","hh2d.top","xnhau.nz","znews.vn","zpic.org","18tube.uk","hhtq5.vip","kenh14.vn","plcdn.xyz","viet69.be","vndoc.com","xem20.net","xfast.sbs","afamily.vn","baomoi.com","cap3.video","gocmod.com","javhd.shop","laodong.vn","onflix.lat","phimvs.sbs","pxhero.net","qmanga.art","qmh.garden","qmhv3.buzz","quykhu.com","rophimz.id","tophim.xyz","tram3d.cam","tram3d.net","tuoitre.vn","buomtv.guru","clipphot.co","comong.info","fcloud.live","giavang.net","hhvsub1.com","lxmanga.top","misskon.com","motphimz.to","phimhdc.com","phimmoic.vc","qmhsex.cyou","quatvn.here","rphang.life","sachmoi.net","streamc.xyz","vailonxx.me","viet69vn.at","viet69z.top","vinaurl.net","yanhh3d.you","a.kvp726.com","abysscdn.com","anime47.best","checkscam.vn","cliphubs.com","giovang.hair","javtiful.com","lrepacks.net","motchillw.ac","ombak700.org","sayhentai.cx","sexdiaryx.to","thanhnien.vn","truyenvn.sbs","vphimsex.net","www.asu.baby","x.chinav.sex","animesub.site","beatvn.online","haysexvn.shop","hentaibox.top","hentaivkl.pro","phim18hd.site","sexmupxinh.cc","sexviet88.cam","sexviet88.ink","subnhanh.plus","txsexhihi.com","vevocloud.com","cunghocvui.com","ftscontent.com","hopphim.online","ios.codevn.net","laophatgia.fit","moontruyen.com","player-cdn.com","playhydrax.com","thefaplive.com","trumtruyen.xyz","truyenqqko.com","animehay17.site","damconuong.cafe","freetube.com.mx","mv.phimmoiaz.cc","nettruyenar.com","truyenfull.live","truyensextv.com","viet69hayz.club","www.iosviet.com","cliphot69.garden","hoctot.hocmai.vn","linkneverdie.net","linkneverdie.top","luottruyen22.com","mv.phimbathu.one","www.gvnvh18z.com","animevietsub.zone","demo.14412882.com","doctruyen3qhub.co","linkneverdie2.com","mv.dailyphimz.com","phimsexhayvne.com","truyensieuhay.com","www.baprangtv.com","www.pumpcrate.com","honghotduongpho.vn","motchilltvphim.com","phimsexsuong3x.net","player.phimapi.com","quangcaoyenbai.com","x.phimsexvn1.co.uk","audiotruyenfull.com","freeplayervideo.com","nettruyenviet10.com","phimsexvietnhat.net","xnxx-sex-videos.com","javgiga.wordpress.com","www.sieutamphim.cloud","www.toptruyenzone15.com"];
    const collectArglistRefIndices = (out, hn, r) => {
        let l = 0, i = 0, d = 0;
        let candidate = '';
        while ( l < r ) {
            i = l + r >>> 1;
            candidate = scriptletHostnames[i];
            d = hn.length - candidate.length;
            if ( d === 0 ) {
                if ( hn === candidate ) {
                    out.add(i); break;
                }
                d = hn < candidate ? -1 : 1;
            }
            if ( d < 0 ) {
                r = i;
            } else {
                l = i + 1;
            }
        }
        return i + 1;
    };
    const indicesFromHostname = (out, hnDetails, suffix = '') => {
        if ( hnDetails.hns.length === 0 ) { return; }
        let r = scriptletHostnames.length;
        for ( const hn of hnDetails.hns ) {
            r = collectArglistRefIndices(out, `${hn}${suffix}`, r);
        }
        if ( $hasEntities$ ) {
            let r = scriptletHostnames.length;
            for ( const en of hnDetails.ens ) {
                r = collectArglistRefIndices(out, `${en}${suffix}`, r);
            }
        }
    };
    const todoIndices = new Set();
    indicesFromHostname(todoIndices, scriptletGlobals.origins[0]);
    if ( $hasAncestors$ ) {
        for ( const entry of scriptletGlobals.origins ) {
            if ( entry.i === 0 ) { continue; }
            indicesFromHostname(todoIndices, entry, '>>');
        }
    }
    // Collect arglist references
    if ( todoIndices.size ) {
        const arglistRefs = /* 135 */ ["6","10,11","10,11","10,11","10,11","23","82,83","86","39","1","22","10,11","45,46,47,48,49","22","71","81","39","10,11","8","12,16","19","26","27","43","67","50","22","12,16","16,51,52,53,54","56","57","61","62,63","64","10,11","22","13","67","38","17","40","22,34","22,58","57","67","57","39,67","22,55","58","39","16","68","22","69","70","66","2","15","3,39,67","14","13","18","22","33","37,38","42","22","76","10,11","22","22","72","66","5,39,67","9","20","21,22","22","22","22,59","22","13","60","67","22","14","22","16","24,25","28","35","15,16","15","67","75","22","4","22","39","39","40","39,65","66","13","77","22","39","29,30,31,32","29,30,31,32","22","67","76","63","22","22","29,30,31,32","67","22","67","22,73,74,75","78","67","36","22","39","67","39","7,75","15,16","41","44","84,85","39,74","16,22,79","80"];
        for ( const i of todoIndices ) {
            for ( const ref of JSON.parse(`[${arglistRefs[i]}]`) ) {
                todo.add(ref);
            }
        }
    }
}

if ( $hasRegexes$ ) {
    const scriptletFromRegexes = /* 0 */ [];
    const { hns, path } = scriptletGlobals.origins[0];
    for ( let i = 0, n = scriptletFromRegexes.length; i < n; i += 2 ) {
        const { needle, hn, pn } = scriptletFromRegexes[i+0];
        let rehn, repn;
        for ( const target of hns ) {
            if ( target.includes(needle) === false ) { continue; }
            if ( rehn === undefined ) { rehn = new RegExp(hn); }
            if ( rehn.test(target) === false ) { continue; }
            if ( pn && path ) {
                if ( repn === undefined ) { repn = new RegExp(pn); }
                if ( repn.test(path) === false ) { continue; }
            }
            for ( const ref of JSON.parse(`[${scriptletFromRegexes[i+1]}]`) ) {
                todo.add(ref);
            }
        }
    }
}

// Execute scriptlets
if ( todo.size && todo.has(0) === false ) {
    const arglists = /* 87 */ ["","12,0,1","48,2,3,4","14,5","17,6","11,7,8","17,9","12,0,10","32,11","12,0,12","12,13,14","11,14,15","17,16","12,0,17","12,0,18","12,19,20","11,18,15","15,21","7,22","12,23,24","12,0,25","12,0,26","12,27,28","12,29,30","12,23,31","12,32,33","12,0,34","12,35,36","12,37,38","12,39,40","17,41","14,42,43","14,44,45","12,46,47","12,29,48","12,29,18","12,23,49","22,50,16","22,50,51","17,18","12,27,52","12,53,54","17,55","22,50,56","12,35,57","17,1","17,58","17,59","17,60","17,61","14,62","22,50,63,64,65","22,50,66","22,50,67","22,68,66","12,35,69","12,0,70","22,50,1","12,71,72","17,73","12,29,17","22,50,17","12,67,74","12,75,76","12,39,77","11,78,8","12,0,79","17,80","12,23,81","17,82","17,83","11,84,8","17,85","12,39,86","17,69","12,67,87","11,88,15","11,89,8","12,90,91","32,92","12,67,18","7,93","12,0,94","22,50,95","12,67,96","18,97,98","17,99"];
    const args = /* 100 */ ["document.addEventListener","ads","/#EXT-X-DISCONTINUITY(.|\\n){1","500}#EXT-X-DISCONTINUITY/gm","index.m3u8","Adblock","popUp","maxAds","0","parseInt","ai_run","AdtimaRender","Redirect","Object.defineProperty","ADMStorageFileCDN","noopFunc","sessionStorage","pop","open","document.getElementById","openPop","method:HEAD","0.default_ads_video","jQuery","popup","adx","popunder","WebAssembly","instantiate","$","adblock","Popup","setInterval","offsetHeight","Click","window.addEventListener","AdBlock","document.getElementsByClassName","reading-content","document.createElement","optad","pushOnPage","DisplayAHTML","5001","callback","6004","JSON.parse","break;case $.","PopUnder","click_time","click","links","globalThis","JSON","fromCharCode","sp","fast_link","Ads","adsPlayer","adsPopupPlayer","adsTvc","keyPlayer","ads_num","d","elements",".art-control-fullscreen","e.target","setTimeout","fullscreenchange","localStorage","atob","document.querySelectorAll","popMagic","Cookies","appendChild","eval","$._Eu",";break;case","ads_show","opup","document.cookie","window.open","Math.round","oneClick","seconds","initialAdURLs","script","Aff","D4zz","timer","addEvent","popu","_$_d52e","props.children.[].props.tvc","lastPopunderTime","/acquirecardedsullen|POPUNDER_INTERVAL|lastPopunderTime/","window.location","target|onclick","a[href^=\"/video/\"]","adtimaConfig"];
    const { functionRefs } = scriptletGlobals;
    for ( const ref of todo ) {
        if ( ref < 0 ) { continue; }
        if ( todo.has(~ref) ) { continue; }
        const arglist = JSON.parse(`[${arglists[ref]}]`);
        const fn = functionRefs[arglist[0]];
        try { fn(...arglist.slice(1).map(a => args[a])); }
        catch { }
    }
}

/******************************************************************************/

// End of local scope
})("a05782b8-d754-4cc6-bab1-a2aa122effc5");

void 0;
