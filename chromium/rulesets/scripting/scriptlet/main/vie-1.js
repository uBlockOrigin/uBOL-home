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
    const scriptletHostnames = /* 135 */ ["aoe.vn","genk.vn","soha.vn","cafef.vn","gamek.vn","hh2d.top","znews.vn","zpic.org","18tube.uk","hhtq5.vip","kenh14.vn","plcdn.xyz","qmhv3.cfd","sextb.net","viet69.be","vndoc.com","xem20.net","xfast.sbs","afamily.vn","baomoi.com","cap3.video","film4k.net","gocmod.com","laodong.vn","onflix.lat","pxhero.net","qmanga.art","qmh.garden","quykhu.com","rphang.phd","tram3d.cam","tram3d.net","tuoitre.vn","buomtv.guru","clipphot.co","comong.info","fcloud.live","filmmoi.sbs","giavang.net","hhvsub1.com","lxmanga.top","misskon.com","motphimz.to","phimhdc.com","phimmoic.vc","qmhsex.cyou","quatvn.here","sachmoi.net","streamc.xyz","tophim.rest","vailonxx.me","viet69vn.at","viet69z.top","vinaurl.net","xnhauvn.net","yanhh3d.you","a.kvp726.com","abysscdn.com","anime47.best","checkscam.vn","cliphubs.com","giovang.wine","javtiful.com","lrepacks.net","motchillw.ac","ombak700.org","sayhentai.cx","sexdiaryx.to","thanhnien.vn","truyenvn.sbs","www.asu.baby","x.chinav.sex","animesub.site","beatvn.online","haysexvn.shop","hentaibox.top","hentaivkl.pro","phim18hd.site","sexmupxinh.cc","sexviet88.cam","subnhanh.plus","vevocloud.com","cunghocvui.com","haysexhihi.net","hopphim.online","ios.codevn.net","laophatgia.fit","moontruyen.com","player-cdn.com","playhydrax.com","rophimz.org.vc","sexphimhay.net","solisearch.net","thefaplive.com","trumtruyen.xyz","truyenqqko.com","animehay18.site","damconuong.cafe","freetube.com.mx","mv.phimmoiaz.cc","nettruyenar.com","phimsexgai.blog","truyenfull.live","truyensextv.com","viet69hayz.club","www.iosviet.com","hoctot.hocmai.vn","linkneverdie.net","linkneverdie.top","luottruyen22.com","mv.phimbathu.one","www.baprang6.com","www.gvnvh18z.com","animevietsub.zone","cliphot69.digital","demo.14412882.com","doctruyen3qhub.co","linkneverdie2.com","mv.dailyphimz.com","phimsexhayvne.com","truyensieuhay.com","www.pumpcrate.com","honghotduongpho.vn","motchilltvphim.com","phimsexsuong3x.net","player.phimapi.com","quangcaoyenbai.com","x.phimsexvn1.co.uk","audiotruyenfull.com","freeplayervideo.com","nettruyenviet10.com","www.sieutamphim.xyz","xnxx-sex-videos.com","javgiga.wordpress.com","www.toptruyenzone15.com"];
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
        const arglistRefs = /* 135 */ ["6","10,11","10,11","10,11","10,11","23","86","38","1","22","10,11","44,45,46,47,48","16,50,51,52,53","59","22","71","81","38","10,11","8","12,16","38","19","26","42","49","22","12,16","55","57","62,63","64","10,11","22","13","67","37","67","17","39","22,33","22,57","56","67","56","38,67","22,54","38","16","61","68","22","69","70","82,83","66","2","15","3,38,67","14","13","18","22","32","36,37","41","22","76","10,11","22","72","66","5,38,67","9","20","21,22","22","22","22,58","22","60","22","14","67","16","24,25","27","34","15,16","15","56","22","22","67","75","22","4","22","38","38","39","43","38,65","66","13","77","38","28,29,30,31","28,29,30,31","22","67","22,73,74,75","76","63","22","22","22","28,29,30,31","67","22","67","78","67","35","22","38","67","38","7,75","15,16","40","16,22,79","84,85","38,74","80"];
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
            if ( pn ) {
                if ( path === undefined ) { continue; }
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
    const arglists = /* 87 */ ["","13,0,1","49,2,3,4","15,5","18,6","12,7,8","18,9","13,0,10","26,11","13,0,12","13,13,14","12,14,15","18,16","13,0,17","13,0,18","13,19,20","12,18,15","16,21","7,22","13,23,24","13,0,25","13,0,26","13,27,28","13,29,30","13,23,31","13,32,33","13,34,35","13,36,37","13,38,39","18,40","15,41,42","15,43,44","13,45,46","13,29,47","13,29,18","13,23,48","23,49,16","23,49,50","18,18","13,27,51","13,52,53","18,54","23,49,55","13,34,56","18,1","18,57","18,58","18,59","18,60","15,61","23,49,62,63,64","23,49,65","23,49,66","23,67,65","13,34,68","13,0,69","23,49,1","13,70,71","18,72","23,73,74","13,29,17","23,49,17","13,66,75","13,76,77","13,38,78","12,79,8","13,0,80","18,81","13,23,82","18,83","18,84","12,85,8","18,86","13,38,87","18,68","13,66,88","12,89,15","12,90,8","13,91,92","26,93","13,66,18","7,94","13,0,95","23,49,96","13,66,97","19,98,99","18,100"];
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
})("9e1abcc2-cafc-42f5-be3a-2cf1081a9702");

void 0;
