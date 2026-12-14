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

// spa-1

// Important!
// Isolate from global scope
(function uBOL_cssGenericImport() {

const lowlyGeneric = new Map(/* 88 */[[30528,"body > .content.uid ~ .footer + #adblock-modal"],[879,"#pch-social-share-container"],[36522,"#banner-728x90-area"],[53137,"#banner-300x600-area"],[40743,".pubContainer"],[52715,".cnt-publi"],[46928,".dfp-tag-wrapper-container"],[9526,".voc-advertising"],[28423,".publicity-content"],[6903,".publicidad"],[7775,"#PublicidadCentro"],[31641,"#PublicidadSuperior"],[9342,"#Publicidade"],[35349,"#ad-230x100-1"],[62313,"#ad-300x40-5"],[26510,"#ad-635x40-1"],[24113,"#ad4"],[34346,"#ad_publicidad"],[32079,"#adhome"],[59846,"#ads_top"],[18930,"#adsense2"],[10034,"#adsense2pos"],[41390,"#adsensePreCuerpo"],[37756,"#adsensepo"],[32830,"#adv_bottom_1"],[61163,"#adv_left_1"],[60059,"#adv_middle"],[46754,"#adv_middle_2"],[30781,"#adv_position_1,\n#adv_position_4"],[18472,"#adv_top_1"],[56540,"#adv_top_right"],[30942,"#advertising_header"],[51729,"#anunciosGoogle"],[58964,"#avazu_ads_slide"],[62200,"#barraPublicidade"],[9399,"#liBannerDireita"],[9286,"#liPublicidadeAdsense"],[39392,"#pmocntr2"],[44902,"#publiEspecial"],[42274,"#publicidad-02"],[56472,"#publicidad-contextual"],[8604,"#publicidad-top"],[45305,"#publicidadTop"],[33043,"#publicidad_button_home"],[29249,"#publicidade-topo"],[9182,"#publicidadeIsland"],[58880,"#publicidade_not"],[30485,"#publicidades_top"],[10999,"#publicidadhead"],[57409,"#publicidadheadernota"],[44407,"#publicidadsky"],[9245,"#publicidadtop_content"],[12727,"#queTooltip"],[10718,"#topopublicidade"],[35413,".AdsPot"],[26963,".Publicidade"],[57339,".PublicidadeSidebarSuperior"],[60373,".ad-superbanner"],[52506,".arriba-publicidad"],[63508,".bannerBox"],[34795,".bb-lt-adv"],[33162,".bb-pub-120_600"],[30989,".bb-pub-300_250"],[32718,".ctn-advertising"],[19750,".esp_publicidad"],[60002,".google-ads-obj"],[21534,".google-ads-rodape"],[32014,".googleAdFoot"],[54494,".hpPublicidadTop"],[27101,".lomadee-wp-related-offers"],[18221,".lv24hpublicidad"],[35862,".main-ads"],[12922,".publicidad-bg"],[12905,".publicidad-ct"],[59656,".publicidadMiddle"],[45268,".publicidadSuperior"],[22629,".publicidad_big"],[26192,".publicidad_especial"],[22627,".publicidad_top"],[52531,".publicidade"],[56012,".publicidade-abre_padrao"],[44637,".publicidade-dotted"],[39066,".publicidade_superbanner"],[44468,".publicidades"],[59219,".publicidadright"],[9936,".publicidadtxt"],[51368,".standard-ad"],[542,".video_ads_overdiv"]]);
const highlyGeneric = /* 4 */"div[id^=\"banner-300x250-\"],\ndiv[id^=\"banner-970x250-\"],\na[href*=\"/jump/next.php\"][id=\"gpujs_link\"],\na[href^=\"https://ads.impulsosocial.online/\"]";
const exceptions = /* 72 */["#ad-block\n#ad-box",".ad-placeholder:not(#detect, #detect_ad_empire, #filter_ads_by_classname, .adsbox)",".adstop",".sponsored-ad\n.ad_wrapper\n.ad-holder\n.body-top-ads\n.adsbygoogle[data-ad-slot]",".adslot","div[class^=\"AdCard_\"]",".share-panel","div[id^=\"div-gpt-\"]\n.ad-lat2",".ad-unit:not(.textads)","ins.adsbygoogle[data-ad-client]\nins.adsbygoogle[data-ad-slot]","div[id^=\"div-gpt-\"]\n.ad-lat2","div[id^=\"div-gpt-\"]\n.ad-lat2","#publicidad","div[id^=\"div-gpt-\"]\n.bottomAd\n.ad_300x250\n.ad-lat2",".ad-unit:not(.textads)","div[id^=\"div-gpt-\"]\n.ad-lat2","#banner-ad","div[id^=\"div-gpt-ad\"]","ins.adsbygoogle[data-ad-client]\nins.adsbygoogle[data-ad-slot]",".ad-unit:not(.textads)\n#ad-banner-top",".sponsored_ad","div[id^=\"div-gpt-\"]\n.ad-lat2","div[id^=\"div-gpt-\"]\n.ad-lat2","div[id^=\"div-gpt-\"]\n.ad-lat2",".google-ads\n.ad-unit:not(.textads)\n.ad-space:not(.textads)",".ad-unit:not(.textads)\n.ad-space\ndiv[id^=\"div-gpt-\"]\n[id^=\"div-gpt-ad\"]","div[id^=\"div-gpt-ad\"]\n.penci-google-adsense\n.penci_single_ad_before_content",".bannerBox",".ad-space:not(.textads)\n#adContainer\n.adunit",".ad_content\n.ad_body\n.ad_main\n.ad_title","div[id^=\"div-gpt-\"]\n.ad-lat2","div[id^=\"div-gpt-\"]\n.ad-lat2","div[id^=\"div-gpt-\"]\n.ad-lat2",".ad-unit:not(.textads)",".box-advertising","ins.adsbygoogle[data-ad-client]\nins.adsbygoogle[data-ad-slot]","div[id^=\"div-gpt-\"]\n.ad-lat2","div[id^=\"div-gpt-\"]\n.ad-lat2",".ads-div","div[id^=\"div-gpt-\"]\n.ad-lat2","ins.adsbygoogle[data-ad-client]\nins.adsbygoogle[data-ad-slot]","#adblock\n#stationBlock",".ad-1",".ad_content\n.ad_body\n.ad_main\n.ad_title",".adxs-vertisements","div[id^=\"div-gpt-\"]\n.ad-lat2","div[id^=\"div-gpt-\"]\n.ad-lat2","div[id^=\"div-gpt-\"]\n.ad-lat2",".publicite",".vertical-ads",".adsBanner",".adxs-vertisements","div[id^=\"div-gpt-\"]\n.ad-lat2","div[id^=\"div-gpt-\"]\n.ad-lat2",".ad-unit:not(.textads)",".sponsored-ad\nins[data-adsbygoogle-status]\n.google-ad\nins.adsbygoogle[data-ad-client]\nins.adsbygoogle[data-ad-slot]\n.google-ad:not(.testAd)","[data-ad-manager-id]\n.google-ads\n.ads-banner",".adsBanner","[href^=\"http://raboninco.com/\"]","div[id^=\"div-gpt-\"]\n.ad-lat2",".dfp-ad-unit","#ads2",".adxs-vertisements","#adContainer\n.adclass","div[id^=\"div-gpt-\"]\n.ad-lat2",".banner","div[id^=\"div-gpt-\"]",".ad-item",".bannerBox",".ads-block","[href^=\"http://raboninco.com/\"]","#ads-menu\n#adtech_1\n#adv_config\n#rightAdsDiv"];
const hostnames = /* 72 */["hobba.tv","goyabu.to","peru21.pe","3xyaoi.com","nartag.com","olx.com.br","paste1c.ru","xataka.com","autotop.net","cinehax.com","espinof.com","genbeta.com","nebrija.com","3djuegos.com","anime-jl.net","vitonica.com","darkmahou.org","expansion.com","manhastro.net","nexustc18.com","niusdiario.es","vidaextra.com","3djuegospc.com","applesfera.com","azuretoons.com","cinelatino.net","flatout.com.br","gczs.gldjc.com","novelaplay.com","saludmasya.com","xatakafoto.com","xatakahome.com","mundoxiaomi.com","panelacheia.top","poder360.com.br","softwareany.net","trendencias.com","xatakamovil.com","cursomecanet.com","elblogsalmon.com","infomatricula.pt","maisgasolina.com","receitasdalu.net","tipsdesalud.tips","todostartups.com","xatakandroid.com","3djuegosguias.com","compradiccion.com","daemon-hentai.com","elsuperfullhd.com","futbolfantasy.com","puromarketing.com","xatakaciencia.com","xatakawindows.com","sushianimes.com.br","hardwarepremium.com","pornosubtitula2.com","aquiyahorajuegos.net","crazygamer.epizy.com","directoalpaladar.com","simple.ripley.com.pe","cozinhandofitness.com","negociosecommerce.com","radiopanamericana.com","trendenciashombre.com","brasilescola.uol.com.br","oantagonista.uol.com.br","nationalgeographic.com.es","charmingescortsamsterdam.com","oplanetatv.clickgratis.com.br","programasdixguel.blogspot.com","canalnatelinhaonline.blogspot.com"];
const hasEntities = false;

self.genericSelectorMaps = self.genericSelectorMaps ?? [];
self.genericSelectorMaps.push(lowlyGeneric);
self.genericDetails = self.genericDetails ?? [];
self.genericDetails.push({ highlyGeneric, exceptions, hostnames, hasEntities });

})();

/******************************************************************************/
