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
    const scriptletHostnames = /* 138 */ ["aoe.vn","genk.vn","soha.vn","cafef.vn","gamek.vn","hh2d.top","znews.vn","zpic.org","18tube.uk","hhtq5.vip","kenh14.vn","plcdn.xyz","viet69.be","vndoc.com","xem20.net","xfast.sbs","afamily.vn","baomoi.com","cap3.video","gocmod.com","javhd.shop","laodong.vn","onflix.lat","pxhero.net","qmanga.art","qmh.garden","qmhv3.shop","quykhu.com","rophimz.to","sexdam.org","tekora.fun","tram3d.cam","tram3d.net","tuoitre.vn","xnhau.sale","buomtv.guru","clipphot.co","comong.info","fcloud.live","giavang.net","hhvsub1.com","lxmanga.top","misskon.com","motphimz.to","phimhdc.com","phimmoic.vc","quatvn.here","rphang.land","sachmoi.net","streamc.xyz","tophim.hair","vailonxx.me","viet69vn.at","vinaurl.net","yanhh3d.you","a.kvp726.com","abysscdn.com","anime47.best","checkscam.vn","cliphubs.com","giovang.hair","javtiful.com","lrepacks.net","motchillw.ac","ombak700.org","sayhentai.cx","sexdiaryx.to","thanhnien.vn","truyenvn.sbs","www.asu.baby","x.chinav.sex","animesub.site","beatvn.online","haysexvn.shop","hentaibox.top","hentaivkl.pro","phim18hd.site","sexhihi3x.com","sexviet88.cam","subnhanh.plus","vevocloud.com","cdn.codexa.fun","cunghocvui.com","ftscontent.com","hopphim.online","ios.codevn.net","laophatgia.fit","moontruyen.com","phimoinhat.sbs","player-cdn.com","playhydrax.com","qmhsex.website","sex.javnong.cc","sexmupxinh.net","thefaplive.com","trumtruyen.xyz","truyenqqko.com","viet69hayz.biz","animehay17.site","damconuong.cafe","freetube.com.mx","lottedira.store","mv.phimmoiaz.cc","nettruyenar.com","truyenfull.live","truyensextv.com","www.iosviet.com","cliphot69.garden","hoctot.hocmai.vn","linkneverdie.net","linkneverdie.top","luottruyen22.com","mv.phimbathu.one","ww6.motphimy.com","www.gvnvh18z.com","animevietsub.zone","demo.14412882.com","linkneverdie2.com","mv.dailyphimz.com","phimsexhayvne.com","truyensieuhay.com","www.pumpcrate.com","honghotduongpho.vn","motchilltvphim.com","phimsexsuong3x.net","player.phimapi.com","quangcaoyenbai.com","x.phimsexvn1.co.uk","audiotruyenfull.com","doctruyen3qhub.club","freeplayervideo.com","nettruyenviet10.com","xnxx-sex-videos.com","coiphimsexonline.com","sexvietnamonline.com","javgiga.wordpress.com","www.sieutamphim.cloud","www.toptruyenzone15.com"];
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
        const arglistRefs = /* 138 */ ["6","10,11","10,11","10,11","10,11","25","88","42","1","24","10,11","47,48,49,50,51","24","73","83","42","10,11","8","12,18","21","28","29","46","52","24","12,18","18,53,54,55,56","58","59","24","35","65,66","67","10,11","84,85","24","14","70","41","19","43","24,37","24,60","59","70","59","24,57","60","42","18","64","71","24","72","69","2","17","3,42,70","16","14","20","24","36","40,41","45","24","78","10,11","24","77","69","5,42,70","9","22","23,24","24","24","70","24","63","24","13,42","16","24","18","26,27","30","38","70","17,18","17","42,70","61","24,62","70","76","24","14","4","24","42","35","42","43","42,68","69","79","24","42","31,32,33,34","31,32,33,34","24","70","24,74,75,76","78","66","24","31,32,33,34","70","24","70","80","70","39","24","42","70","42","7,76","24","17,18","44","86,87","15","14","42,75","18,24,81","82"];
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
    const arglists = /* 89 */ ["","12,0,1","48,2,3,4","14,5","17,6","11,7,8","17,9","12,0,10","32,11","12,0,12","12,13,14","11,14,15","17,16","12,17,18","12,0,19","12,20,21","12,0,22","12,23,24","11,22,15","15,25","7,26","12,27,28","12,0,29","12,0,30","12,31,32","12,17,33","12,27,34","12,35,36","12,0,37","12,20,38","12,39,40","12,41,42","17,43","14,44,45","14,46,47","12,17,48","12,49,50","12,17,51","12,17,22","12,27,52","22,53,16","22,53,54","17,22","12,31,55","12,56,57","17,58","22,53,59","17,1","17,60","17,61","17,62","17,63","14,64","22,53,65,66,67","22,53,68","22,53,69","22,70,68","12,20,71","12,0,72","22,53,1","12,73,74","17,75","17,76","12,17,19","22,53,19","12,69,77","12,78,79","12,41,80","11,81,8","12,0,82","17,83","12,27,84","17,85","11,86,8","12,41,87","17,71","12,69,88","17,89","11,90,15","11,91,8","12,92,93","32,94","12,69,22","7,95","12,0,96","22,53,97","12,69,98","18,99,100","17,101"];
    const args = /* 102 */ ["document.addEventListener","ads","/#EXT-X-DISCONTINUITY(.|\\n){1","500}#EXT-X-DISCONTINUITY/gm","index.m3u8","Adblock","popUp","maxAds","0","parseInt","ai_run","AdtimaRender","Redirect","Object.defineProperty","ADMStorageFileCDN","noopFunc","sessionStorage","$","arrDirectLink","pop","window.addEventListener","Ads","open","document.getElementById","openPop","method:HEAD","0.default_ads_video","jQuery","popup","adx","popunder","WebAssembly","instantiate","adblock","Popup","setInterval","offsetHeight","Click","AdBlock","document.getElementsByClassName","reading-content","document.createElement","optad","pushOnPage","DisplayAHTML","5001","callback","6004","aff","JSON.parse","break;case $.","PopUnder","click_time","click","links","globalThis","JSON","fromCharCode","sp","fast_link","adsPlayer","adsPopupPlayer","adsTvc","keyPlayer","ads_num","d","elements",".art-control-fullscreen","e.target","setTimeout","fullscreenchange","localStorage","atob","document.querySelectorAll","popMagic","Math.round","Cookies","appendChild","eval","$._Eu",";break;case","ads_show","opup","document.cookie","window.open","oneClick","seconds","script","Aff","initialAdURLs","D4zz","timer","addEvent","popu","_$_d52e","props.children.[].props.tvc","lastPopunderTime","/acquirecardedsullen|POPUNDER_INTERVAL|lastPopunderTime/","window.location","target|onclick","a[href^=\"/video/\"]","adtimaConfig"];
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
})("6490c315-5e70-48b3-894c-1d146e2d3093");

void 0;
