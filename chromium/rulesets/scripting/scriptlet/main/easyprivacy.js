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

// ruleset: easyprivacy

// Important!
// Isolate from global scope

// Start of local scope
(function uBOL_scriptlets($SECRET_ID$) {

/******************************************************************************/

const scriptletGlobals = self[$SECRET_ID$];

if ( scriptletGlobals.origins.length === 0 ) { return; }

/******************************************************************************/

const $hasHostnames$ = true;
const $hasEntities$ = true;
const $hasAncestors$ = false;
const $hasRegexes$ = false;

/******************************************************************************/

const todo = new Set();

if ( $hasHostnames$ ) {
    const scriptletHostnames = /* 339 */ ["x.com","53.com","al.com","ap.com","ebay.*","nj.com","rd.com","td.com","wiz.io","adp.com","ajc.com","aol.com","bmo.com","cbr.com","dnb.com","ijr.com","kgw.com","mbna.ca","mwed.jp","tj.news","wnd.com","wwd.com","10tv.com","cbs19.tv","cbs8.com","cibc.com","citi.com","cwtv.com","espn.com","khou.com","kkrt.com","krem.com","ksdk.com","ktvb.com","kvue.com","money.it","omg.blog","sofi.com","tiaa.org","uber.com","usaa.com","vibe.com","wbir.com","wcnc.com","wfaa.com","wgrz.com","wkyc.com","wltx.com","wnep.com","wqad.com","wral.com","wsvn.com","wthr.com","wtol.com","wtsp.com","9news.com","abc10.com","abc15.com","chase.com","chime.com","delta.com","dnb.co.uk","eftps.gov","fox43.com","fox61.com","freep.com","kens5.com","king5.com","kueez.com","mlive.com","pcwelt.de","qobuz.com","thv11.com","tidal.com","tsb.co.uk","vimeo.com","wusa9.com","wwltv.com","12news.com","13wmaz.com","apnews.com","betfair.es","boston.com","costco.com","deezer.com","driving.ca","ekitan.com","filson.com","futbin.com","hopwtr.com","ingbank.pl","intuit.com","kare11.com","kcentv.com","kiiitv.com","kotaku.com","macwelt.de","motor1.com","norton.com","nypost.com","ranker.com","rivals.com","sacbee.com","silive.com","subway.com","tdbank.com","weartv.com","whas11.com","wzzm13.com","11alive.com","artnews.com","betfair.com","bolighub.dk","capezio.com","cattime.com","cbsnews.com","dogtime.com","fox2now.com","foxnews.com","gamepur.com","gbatemp.net","geizhals.de","gizmodo.com","lfpress.com","life360.com","nbcnews.com","neopets.com","news.com.au","pandora.com","pcworld.com","porsche.com","queerty.com","quicken.com","reuters.com","sherdog.com","simplii.com","sporcle.com","spotify.com","titantv.com","twitter.com","variety.com","visible.com","walmart.com","weather.com","wowhead.com","artforum.com","collider.com","deadline.com","discover.com","dpreview.com","engadget.com","fidelity.com","formula1.com","gamerant.com","grabify.link","gulflive.com","hemmings.com","inquirer.net","jdsports.com","komonews.com","madewell.com","masslive.com","mazdausa.com","michaels.com","movieweb.com","news8000.com","nicovideo.jp","pennlive.com","samsclub.com","sbisec.co.jp","sidereel.com","spectrum.net","sportchek.ca","sportico.com","syracuse.com","t-mobile.com","thegamer.com","tiaabank.com","tirerack.com","topspeed.com","ubereats.com","usatoday.com","webmail.wiki","12newsnow.com","13newsnow.com","247sports.com","aliexpress.ru","aliexpress.us","billboard.com","cbssports.com","cleveland.com","fisglobal.com","fresnobee.com","goldderby.com","hancinema.net","homedepot.com","howtogeek.com","indiewire.com","magesypro.pro","makeuseof.com","my100bank.com","myfoxzone.com","nbcsports.com","newswest9.com","newyorker.com","optumbank.com","ottawasun.com","pwinsider.com","royalbank.com","savvytime.com","skyid.sky.com","tescobank.com","thelayoff.com","tweaktown.com","vedacheck.com","weareiowa.com","wfmynews2.com","www.yahoo.com","aliexpress.com","ameriprise.com","betfair.com.au","calgarysun.com","cheatsheet.com","comingsoon.net","crazygames.com","eventbrite.com","gameskinny.com","golfdigest.com","mail.yahoo.com","milesplit.live","oregonlive.com","paddypower.com","primagames.com","robbreport.com","screenrant.com","siliconera.com","soundcloud.com","techcrunch.com","thebeenews.com","thehealthy.com","themarysue.com","ticketmaster.*","torontosun.com","twinfinite.net","videogamer.com","5newsonline.com","accuweather.com","acmemarkets.com","arstechnica.com","canadiantire.ca","crunchyroll.com","destructoid.com","edmontonsun.com","flyfrontier.com","fox11online.com","foxbusiness.com","lgbtqnation.com","mensjournal.com","navyfederal.org","nydailynews.com","order-order.com","payment.nba.com","tasteofhome.com","techlicious.com","technicpack.net","theprovince.com","windsorstar.com","wrestlezone.com","esportstales.com","knowyourmeme.com","lenscrafters.com","localmemphis.com","motorbiscuit.com","nationalpost.com","ncbi.nlm.nih.gov","nofilmschool.com","rollingstone.com","simpleflying.com","thenerdstash.com","touchtapplay.com","vancouversun.com","wrestlinginc.com","wunderground.com","calgaryherald.com","chattanoogacw.com","directpay.irs.gov","dollargeneral.com","financialpost.com","harborfreight.com","healthsafe-id.com","iphoneincanada.ca","monsterenergy.com","ottawacitizen.com","progameguides.com","sciencedirect.com","superherohype.com","bendigobank.com.au","birdsandblooms.com","bringmethenews.com","citibankonline.com","connectonebank.com","crooksandliars.com","familyhandyman.com","firstcoastnews.com","insider-gaming.com","nationalreview.com","thefashionspot.com","walterfootball.com","xda-developers.com","edmontonjournal.com","forums.hfboards.com","gamerjournalist.com","lehighvalleylivecom","newscentermaine.com","onehealthcareid.com","portlandtribune.com","stealthoptional.com","thedraftnetwork.com","bankofscotland.co.uk","bellinghamherald.com","danslescoulisses.com","lehighvalleylive.com","search.rakuten.co.jp","theoutlookonline.com","wegotthiscovered.com","attackofthefanboy.com","ebay-kleinanzeigen.de","hollywoodreporter.com","ibanking-services.com","winnipegfreepress.com","informazionefiscale.it","coastcapitalsavings.com","tdcommercialbanking.com","beavertonvalleytimes.com","gladiatorgarageworks.com","livewithkellyandmark.com","playstationlifestyle.net","worldpopulationreview.com","aiskillsnavigator.microsoft.com"];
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
        const arglistRefs = /* 339 */ ["1,2,29","23","8,9,13","23","23","4","4,9","23","13","23","13","9","23","8","1,2","8","9,13","23","24","9","8","9,13","9,13","9","9,13","23","23","8,9","1,2","9,13","1,2","4,9","13","9","9,13","8","8","23","23","1,2","1,2","9,13","9,13","9,13","9,13","9,13","9,13","9,13","9,13","9,13","8","13","9,13","9,13","9,13","9,13","9,13","13","23","1,2","1,2","1,2","23","9","9,13","8","9,13","9,13","23","8,9,13","8,13","1,2","9","1,2","23","1,2","9,13","9,13","9,13","9","9","23","1,2","1,2","1,2","9","33,34","1,2","4","1,2","23","23","9,13","9","6,9","1,2","13","9","1,2","8","11","1,2","6","9,13","1,2","23","12","9,13","9,13","9,13","9,13","23","3","1,2","8","13","8","13","4,10,15,18,19,20,21,22","13","8,16","1,2","1,2","9","23","8","8","6,16","1,2","9,16","1,2","13","23","12","9","23","8,13","1,2","8","1,2","4,9,13","1,2","23","1,2,4","9","9,13","8","4","23","9","1,2","23","1,2","8","8","9","8","8","1,2","9","1,2","9,13","1,2","1,2","8","13","25,26","8,9,13","23","23","9","23","23","9","9","23","8","23","1,2","8","1,2","16,17","8","9","9,13","8","30,31","30,31","9,4","16","9,12","23","8","4","8","23","8","9,13","8","8","23","9","4","9","1,2","23","9","8","23","8","23","23","8","5,13","23","9","9,13","1,2","30,31","23","23","9","8","8","9","1,2","13","8,9","1,2","1,2","4","23","13","4,13","8","8,13","1,2","1,2,9,13","13","4,9","13","1,2","9","8,9","8","9,13","1,2","1,2","8","23","1,2","13","9","1,2","12","4,10,15,19,20,21,22","13","14","23","9","8","1,2","4,9","8","8","8","9","8","8","8","1,2","9","8","6","27,28","8","4,13","8","8","13","4,9","8","1,2","9","9","23","1,2","9","1,2","23","7","1,2","9","13","23","9","23","4,9","8","23","23","8,9","4,9","9,13","8","8","4,8","4","8","4","8","13","13","9,13","23","13","8","8","23","9","6","9,13","32","13","13","13","23","4","23","13","8","23","23","13","1,2","1,2","8","8","1,2"];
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
    const arglists = /* 35 */ ["","12,0,1","12,2,1","13,3,4","13,5,6","13,7,8","13,7,9","13,10,11","13,10,12","13,3,13","23,14,15","24,16,17","24,12,18","24,7,19","9,20","15,15","12,12,21","12,22,23","12,24,25","41,26,27","19,28,29,30","19,31,32,30","19,31,33,30","26,34","13,10,35","16,36","14,36","12,37,38","12,39,21","14,40","12,41,42","12,43,42","23,44,45","12,46,21","12,47,21"];
    const args = /* 48 */ ["Navigator.prototype.globalPrivacyControl","false","navigator.globalPrivacyControl","document.getElementsByTagName","gtm.js","setTimeout","succeedscene.com","decodeURI","QS02","/Array\\.isArray.+?\\.unshift|\\|pubads|blocker/","document.createElement","__apNoHold","admiral",".pubads","/load|error/",",G=null),clearTimeout(K),!","HTMLElement.prototype.insertBefore","/[A-Z] .+chunks\\/\\d{4}\\./",".js?","/(?=^(?!.*\\.js))/","..props.children.*[?.key==\"admiral-script\"]","noopFunc","gnt.x.adm","","admrlWpJsonP","emptyObj","*","/-logo\\.svg/i","class","div[style*=visibility]","stay","style","body[style*=overflow]","html[style*=overflow]","tmx_profiling_started","keen-tracking","stella","ncbi.sg","{}","ncbi.sg.ping","/i/api/1.1/flow/viewer.json","OfflineAudioContext","undefined","navigator.bluetooth","mouseup","sendClickEvent","executeImpressionTicketTracking","initHomesTracking"];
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
