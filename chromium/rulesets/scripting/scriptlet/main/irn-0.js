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

// ruleset: irn-0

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
    const scriptletHostnames = /* 106 */ ["ac.ir","1da.ir","1ea.ir","2ad.ir","fam.ir","iwo.ir","tmk.ir","anaj.ir","blog.ir","lenz.ir","oila.tj","up44.ir","bizma.ir","mopon.ir","opizo.me","rebec.ir","farnet.io","my.mci.ir","subf2m.ir","tabnak.ir","vakil.net","alaatv.com","fidibo.com","filmnet.ir","jeyran.net","karbord.io","musichi.ir","noorlib.ir","pwa.mci.ir","sclinic.ir","subkade.ir","tak3da.com","themez.top","tinroid.ir","uptrack.ir","uupload.ir","appiroid.ir","binanews.ir","digiform.ir","fontyab.com","jafekri.com","msbmusic.ir","musicdel.ir","musictag.ir","takmili.com","tamasha.com","targoman.ir","zeemusic.ir","animelist.tv","fileboro.com","hamkelasi.ir","iranstar.com","itarfand.com","jobvision.ir","khabarpu.com","najiremix.ir","naslmusic.ir","netgasht.com","saednews.com","texahang.org","artmusics.top","barcanews.org","behtaraneh.ir","coffeeapps.ir","elmefarda.com","getandroid.ir","gold-team.org","likeemusic.ir","musiceman.net","musicpars3.ir","myhastidl.cam","nab-music.com","p30konkor.com","searchline.ir","takhfifan.com","tarfandha.org","app.snapp.taxi","autosafkar.com","bandmoviez.one","dailymobile.ir","downloadha.com","iran-music.com","ketabesabz.com","lahzeakhar.com","musickhone.com","play.namava.ir","power-music.ir","s-moshaver.com","shahanmusic.ir","skyroom.online","tabanmusic.com","tigatravel.com","up.20script.ir","androidparsi.ir","androidtime.com","app.blubank.com","ganjipakhsh.com","musicguitars.ir","mybia4music.com","salamatnews.com","androidgozar.com","javan-musics.com","hamisheonline.com","anesthesianotes.ir","play.radiojavan.com","player.telewebion.com"];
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
        const arglistRefs = /* 106 */ ["10","20","20","20","23","38","71","3,4,5","2","47","88","87","16","52","59","61","32","29,30,31,50,51","1","83","41","92,93,94,95,96,97","29,30,31","26","41","44","1","55","29,30,31,50,51","6,7","62","72","20","70","1","38","1","19","90,91","27,28","40,41,42,43","53","49","1","41,76,77,78,79,80,81","73,74,75","69","1","9","24,25","62","35,36","37","39","45","1","1","53","67,68","13,14","1","15","13,14","6,7","22","1","38","1","14","1","53","56","6,7","41","85,86","11","66","8","18","11","21","13,14","46","48","1","57,58","1","22,64","63","65","13,14","82","89","11","1","17","33","1","54","3,4,5","12","13,14","34","6,7","60","84"];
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
    const arglists = /* 98 */ ["","11","12,0,1","12,2,3","12,4,5","12,6,5","18,7","13,8,9","23,10,11","29,12,13,14","12,15,16","13,17","12,18,19","23,20,21","19,22,23","12,24,16","23,25,11","23,21,26","13,27,28","12,29,30","12,31,19","23,32,33","23,21","7,34","13,35,36","26,37","7,38","12,39,40","12,41,40","12,42,1","12,43,1","12,44,1","13,45","23,1,46","13,27,47","19,48,23","13,49,50","13,49,21","29","14,51","13,9","13,52","13,49,53","13,54","16,55","1,56,13,57","12,58,30","23,21,26,59,60","12,61,30","12,62,19","12,63,40","12,64,40","23,65,66","12,67,40","13,68","23,69,70","18,17","7,71","14,72","12,73,40","12,74,75","23,76,11","29,77","18,78","12,8,30","7,79","7,80","23,32,81","18,82","15,83","18,84","7,85,86","18,87","12,88,5","12,89,19","12,90,91","12,92,30","12,93,30","12,94,30","12,95,30","12,96,30","19,97,1,98","24,99,100","13,101,102","7,103","12,104,91","12,105,30","29,1,1,40","18,106","1,107","19,108,23,109","23,110,111","12,112,3","12,113,30","12,114,30","12,115,3","12,116,3","12,117,30"];
    const args = /* 118 */ ["constant.copyText","","jscd","{}","document.URL","undefined","document.referrer","nocontext","disableSelection","reEnable","scroll","return\"undefined\"","timeLeft","*","0.02","chromeOS","true","vc_url","ShowPopUp","false","load","contextmenu","onmousedown|onselectstart","body","adsShow","/contextmenu|copy|cut/","preventDefault","document.onclick","checkCookie","openTelegram","noopFunc","blurred","DOMContentLoaded","ajax_tptn_tracker","props.children.[].props.children.[].props.children.props.advertisment","document.onselectstart","killCopy","document.oncopy","trace data.vast_url data.ads","time1","0","time30","navigator.userAgent","navigator.appVersion","navigator.appName","eif","t.preventDefault","Hamisheonlinepaps","onselectstart|oncopy|oncontextmenu","jQuery","Drupal","candidatelogapi method:POST","document.oncontextmenu","wccp_pro","clear_body_at_all_for_extentions","SearchiaClick","document.getElementById","0.01","KetabrahPopup","elements","div#rmpPlayer","customnotify","runScript","window.screen.width","window.screen.height","click","720","needpop","pa_vc_url","copy","throw","result.commercialUrl result.watermark","PlayReports","count","appConfig.skips_limit","60000","/contextmenu|keydown|dragstart|mousemove/","countdown","show_wpcp_message","result.adsText result.adsLink","data.geocampaigns","videojs.ads","fixedPostGroups","updateAdContents","tinPa","data","data.vast data.content data.ad_id","SGPB_POPUP_PARAMS","socketUrl","VASTEnabled","vastURL","[]","disable_copy","disable_drag_text","disable_hot_keys","disable_drag_images","dealWithPrintScrKey","draggable","stay","document.createElement","join_telegram","document.write","renderAds","body.productStatus","_paq","_paq.push","window.LOCO_DATA.copyrightTranslation","tick","oncopy|oncut|onpaste","complete","/pageshow|focus|blur|visibilitychange|resume|freeze/","logStateChange","Metrix","Metrix.deauthorizeUser","Metrix.init","zebline","zebline.event","zebline.event.track"];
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
