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
    const scriptletHostnames = /* 135 */ ["aoe.vn","genk.vn","soha.vn","cafef.vn","gamek.vn","hh2d.top","znews.vn","zpic.org","18tube.uk","hhtq5.vip","kenh14.vn","plcdn.xyz","sextb.net","viet69.be","vndoc.com","xem20.net","xfast.sbs","xnhau.uno","afamily.vn","baomoi.com","cap3.video","film4k.net","gocmod.com","laodong.vn","onflix.lat","phimvs.sbs","pxhero.net","qmanga.art","qmh.garden","quykhu.com","rphang.phd","tram3d.cam","tram3d.net","tuoitre.vn","buomtv.guru","clipphot.co","comong.info","fcloud.live","giavang.net","hhvsub1.com","lxmanga.top","misskon.com","motphimz.to","phimhdc.com","phimmoic.vc","qmhsex.cyou","qmhv3.space","quatvn.here","sachmoi.net","streamc.xyz","tophim.rest","vailonxx.me","viet69vn.at","viet69z.top","vinaurl.net","yanhh3d.you","a.kvp726.com","abysscdn.com","anime47.best","checkscam.vn","cliphubs.com","giovang.cash","javtiful.com","lrepacks.net","motchillw.ac","ombak700.org","sayhentai.cx","sexdiaryx.to","thanhnien.vn","truyenvn.sbs","www.asu.baby","x.chinav.sex","animesub.site","beatvn.online","haysexvn.shop","hentaibox.top","hentaivkl.pro","phim18hd.site","sexhihi3x.com","sexmupxinh.cc","sexviet88.cam","subnhanh.plus","vevocloud.com","cunghocvui.com","ftscontent.com","hopphim.online","ios.codevn.net","laophatgia.fit","moontruyen.com","player-cdn.com","playhydrax.com","rophimz.org.uk","thefaplive.com","trumtruyen.xyz","truyenqqko.com","animehay18.site","damconuong.cafe","freetube.com.mx","mv.phimmoiaz.cc","nettruyenar.com","phimsexgai.blog","sexloanluan.net","truyenfull.live","truyensextv.com","viet69hayz.club","www.iosviet.com","hoctot.hocmai.vn","linkneverdie.net","linkneverdie.top","luottruyen22.com","mv.phimbathu.one","www.baprang4.com","www.gvnvh18z.com","animevietsub.zone","cliphot69.digital","demo.14412882.com","doctruyen3qhub.co","linkneverdie2.com","mv.dailyphimz.com","phimsexhayvne.com","phimsexmoi3xs.net","truyensieuhay.com","www.pumpcrate.com","honghotduongpho.vn","motchilltvphim.com","player.phimapi.com","quangcaoyenbai.com","x.phimsexvn1.co.uk","audiotruyenfull.com","freeplayervideo.com","nettruyenviet10.com","xnxx-sex-videos.com","www.sieutamphim.tech","javgiga.wordpress.com","www.toptruyenzone15.com"];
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
        const arglistRefs = /* 135 */ ["6","10,11","10,11","10,11","10,11","23","86","38","1","22","10,11","44,45,46,47,48","59","22","71","81","38","82,83","10,11","8","12,16","38","19","26","42","67","49","22","12,16","55","57","62,63","64","10,11","22","13","67","37","17","39","22,33","22,57","56","67","56","38,67","16,50,51,52,53","22,54","38","16","61","68","22","69","70","66","2","15","3,38,67","14","13","18","22","32","36,37","41","22","76","10,11","22","72","66","5,38,67","9","20","21,22","22","22","67","22,58","22","60","22","14","22","16","24,25","27","34","15,16","15","56","67","75","22","4","22","38","38","39","43","22","38,65","66","13","77","38","28,29,30,31","28,29,30,31","22","67","22,73,74,75","76","63","22","22","22","28,29,30,31","67","22","22","67","78","67","35","38","67","38","7,75","15,16","40","84,85","16,22,79","38,74","80"];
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
    const arglists = /* 87 */ ["","12,0,1","48,2,3,4","14,5","17,6","11,7,8","17,9","12,0,10","24,11","12,0,12","12,13,14","11,14,15","17,16","12,0,17","12,0,18","12,19,20","11,18,15","15,21","7,22","12,23,24","12,0,25","12,0,26","12,27,28","12,29,30","12,23,31","12,32,33","12,34,35","12,36,37","12,38,39","17,40","14,41,42","14,43,44","12,45,46","12,29,47","12,29,18","12,23,48","22,49,16","22,49,50","17,18","12,27,51","12,52,53","17,54","22,49,55","12,34,56","17,1","17,57","17,58","17,59","17,60","14,61","22,49,62,63,64","22,49,65","22,49,66","22,67,65","12,34,68","12,0,69","22,49,1","12,70,71","17,72","22,73,74","12,29,17","22,49,17","12,66,75","12,76,77","12,38,78","11,79,8","12,0,80","17,81","12,23,82","17,83","17,84","11,85,8","17,86","12,38,87","17,68","12,66,88","11,89,15","11,90,8","12,91,92","24,93","12,66,18","7,94","12,0,95","22,49,96","12,66,97","18,98,99","17,100"];
    const args = /* 101 */ ["document.addEventListener","ads","/#EXT-X-DISCONTINUITY(.|\\n){1","500}#EXT-X-DISCONTINUITY/gm","index.m3u8","Adblock","popUp","maxAds","0","parseInt","ai_run","AdtimaRender","Redirect","Object.defineProperty","ADMStorageFileCDN","noopFunc","sessionStorage","pop","open","document.getElementById","openPop","method:HEAD","0.default_ads_video","jQuery","popup","adx","popunder","WebAssembly","instantiate","$","adblock","Popup","setInterval","offsetHeight","window.addEventListener","AdBlock","document.getElementsByClassName","reading-content","document.createElement","optad","pushOnPage","DisplayAHTML","5001","callback","6004","JSON.parse","break;case $.","PopUnder","click_time","click","links","globalThis","JSON","fromCharCode","sp","fast_link","Ads","adsPlayer","adsPopupPlayer","adsTvc","keyPlayer","ads_num","d","elements",".art-control-fullscreen","e.target","setTimeout","fullscreenchange","localStorage","atob","document.querySelectorAll","popMagic","Cookies","visibilitychange","resume","appendChild","eval","$._Eu",";break;case","ads_show","opup","document.cookie","window.open","Math.round","oneClick","seconds","initialAdURLs","script","Aff","D4zz","timer","addEvent","popu","_$_d52e","props.children.[].props.tvc","lastPopunderTime","/acquirecardedsullen|POPUNDER_INTERVAL|lastPopunderTime/","window.location","target|onclick","a[href^=\"/video/\"]","adtimaConfig"];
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
})("e516b96a-17a5-4ef9-b9c7-cd2348fcbdaf");

void 0;
