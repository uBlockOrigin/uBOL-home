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
    const scriptletHostnames = /* 135 */ ["aoe.vn","genk.vn","soha.vn","cafef.vn","gamek.vn","hh2d.top","znews.vn","zpic.org","18tube.uk","hhtq5.vip","kenh14.vn","plcdn.xyz","viet69.be","vndoc.com","xem20.net","xfast.sbs","afamily.vn","baomoi.com","cap3.video","gocmod.com","javhd.shop","laodong.vn","onflix.lat","phimvs.sbs","pxhero.net","qmanga.art","qmh.garden","qmhv3.beer","quykhu.com","rophimz.to","tophim.xyz","tram3d.cam","tram3d.net","tuoitre.vn","xnhau.sale","buomtv.guru","clipphot.co","comong.info","fcloud.live","giavang.net","hhvsub1.com","lxmanga.top","misskon.com","motphimz.to","phimhdc.com","phimmoic.vc","quatvn.here","rphang.land","sachmoi.net","streamc.xyz","vailonxx.me","viet69vn.at","vinaurl.net","yanhh3d.you","a.kvp726.com","abysscdn.com","anime47.best","checkscam.vn","cliphubs.com","giovang.hair","javtiful.com","lrepacks.net","motchillw.ac","ombak700.org","sayhentai.cx","sexdiaryx.to","sexgai3x.net","thanhnien.vn","truyenvn.sbs","www.asu.baby","x.chinav.sex","animesub.site","beatvn.online","haysexvn.shop","hentaibox.top","hentaivkl.pro","phim18hd.site","sexhihi9x.biz","sexviet88.cam","sexviet88.ink","subnhanh.plus","vevocloud.com","cunghocvui.com","ftscontent.com","hopphim.online","ios.codevn.net","laophatgia.fit","moontruyen.com","player-cdn.com","playhydrax.com","qmhsex.website","sex.javnong.cc","thefaplive.com","trumtruyen.xyz","truyenqqko.com","animehay17.site","damconuong.cafe","freetube.com.mx","mv.phimmoiaz.cc","nettruyenar.com","truyenfull.live","truyensextv.com","viet69hayz.club","www.iosviet.com","xemphimsex.tube","cliphot69.garden","hoctot.hocmai.vn","linkneverdie.net","linkneverdie.top","luottruyen22.com","mv.phimbathu.one","www.gvnvh18z.com","animevietsub.zone","demo.14412882.com","doctruyen3qhub.co","linkneverdie2.com","mv.dailyphimz.com","phimsexhayvne.com","truyensieuhay.com","www.baprangtv.com","www.pumpcrate.com","honghotduongpho.vn","motchilltvphim.com","phimsexsuong3x.net","player.phimapi.com","quangcaoyenbai.com","x.phimsexvn1.co.uk","audiotruyenfull.com","freeplayervideo.com","nettruyenviet10.com","xnxx-sex-videos.com","coiphimsexonline.com","javgiga.wordpress.com","www.sieutamphim.cloud","www.toptruyenzone15.com"];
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
        const arglistRefs = /* 135 */ ["6","10,11","10,11","10,11","10,11","24","86","40","1","23","10,11","45,46,47,48,49","23","71","81","40","10,11","8","12,17","20","27","28","44","68","50","23","12,17","17,51,52,53,54","56","57","62","63,64","65","10,11","82,83","23","13","68","39","18","41","23,35","23,58","57","68","57","23,55","58","40","17","69","23","70","67","2","16","3,40,68","15","13","19","23","34","38,39","43","23","76","23,60","10,11","23","72","67","5,40,68","9","21","22,23","23","23","68","23","13","61","23","15","23","17","25,26","29","36","16,17","16","40,68","59","68","75","23","4","23","40","40","41","40,66","67","13","77","23","23","40","30,31,32,33","30,31,32,33","23","68","76","64","23","23","30,31,32,33","68","23","68","23,73,74,75","78","68","37","23","40","68","40","7,75","16,17","42","84,85","14","40,74","17,23,79","80"];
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
    const arglists = /* 87 */ ["","12,0,1","48,2,3,4","14,5","17,6","11,7,8","17,9","12,0,10","32,11","12,0,12","12,13,14","11,14,15","17,16","12,0,17","12,18,19","12,0,20","12,21,22","11,20,15","15,23","7,24","12,25,26","12,0,27","12,0,28","12,29,30","12,31,32","12,25,33","12,34,35","12,0,36","12,18,37","12,38,39","12,40,41","17,42","14,43,44","14,45,46","12,47,48","12,31,49","12,31,20","12,25,50","22,51,16","22,51,52","17,20","12,29,53","12,54,55","17,56","22,51,57","17,1","17,58","17,59","17,60","17,61","14,62","22,51,63,64,65","22,51,66","22,51,67","22,68,66","12,18,69","12,0,70","22,51,1","12,71,72","17,73","17,74","12,31,17","22,51,17","12,67,75","12,76,77","12,40,78","11,79,8","12,0,80","17,81","12,25,82","17,83","11,84,8","17,85","12,40,86","17,69","12,67,87","11,88,15","11,89,8","12,90,91","32,92","12,67,20","7,93","12,0,94","22,51,95","12,67,96","18,97,98","17,99"];
    const args = /* 100 */ ["document.addEventListener","ads","/#EXT-X-DISCONTINUITY(.|\\n){1","500}#EXT-X-DISCONTINUITY/gm","index.m3u8","Adblock","popUp","maxAds","0","parseInt","ai_run","AdtimaRender","Redirect","Object.defineProperty","ADMStorageFileCDN","noopFunc","sessionStorage","pop","window.addEventListener","Ads","open","document.getElementById","openPop","method:HEAD","0.default_ads_video","jQuery","popup","adx","popunder","WebAssembly","instantiate","$","adblock","Popup","setInterval","offsetHeight","Click","AdBlock","document.getElementsByClassName","reading-content","document.createElement","optad","pushOnPage","DisplayAHTML","5001","callback","6004","JSON.parse","break;case $.","PopUnder","click_time","click","links","globalThis","JSON","fromCharCode","sp","fast_link","adsPlayer","adsPopupPlayer","adsTvc","keyPlayer","ads_num","d","elements",".art-control-fullscreen","e.target","setTimeout","fullscreenchange","localStorage","atob","document.querySelectorAll","popMagic","Math.round","Cookies","appendChild","eval","$._Eu",";break;case","ads_show","opup","document.cookie","window.open","oneClick","seconds","initialAdURLs","script","Aff","D4zz","timer","addEvent","popu","_$_d52e","props.children.[].props.tvc","lastPopunderTime","/acquirecardedsullen|POPUNDER_INTERVAL|lastPopunderTime/","window.location","target|onclick","a[href^=\"/video/\"]","adtimaConfig"];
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
})("94d728e6-923f-488b-8f11-a622f68460bc");

void 0;
