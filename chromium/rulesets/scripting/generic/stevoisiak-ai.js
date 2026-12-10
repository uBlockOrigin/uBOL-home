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

// stevoisiak-ai

// Important!
// Isolate from global scope
(function uBOL_cssGenericImport() {

const lowlyGeneric = new Map(/* 8 */[[48604,".js--show.gen-ai"],[9817,"header > .float-right > div > button[aria-label=\"Ask\"]"],[18210,"body.site-background > div[style^=\"position: fixed;\"] > button.text-contrast-primary-original"],[6800,"button#assistant-entry"],[14607,"button#assistant-entry-mobile"],[28171,"#headlessui-portal-root [id^=\"headlessui-combobox-options\"] > .text-sm,\n#headlessui-portal-root [id^=\"headlessui-combobox-options\"] > .text-sm ~ [role=\"option\"]"],[33436,".z-10.select-none:has(> #ask-ai-code-block-button)"],[43202,".chat-assistant-floating-input"]]);
const highlyGeneric = /* 9 */"button[data-testid=\"ai-chat-button\"],\na[data-testid=\"search-ask-question\"][role=\"option\"],\ndiv[data-ask-ai-paragraph] > div > button[aria-label=\"Ask\"],\n[data-base-ui-portal] > [role=\"presentation\"] > [data-testid=\"dropdown-menu\"] > [role=\"menuitem\"]:has(path[d^=\"M475.3 209.6c11.6-34.9 7.6-73.1-11-104.8-27\"]),\n[data-base-ui-portal] > [role=\"presentation\"] > [data-testid=\"dropdown-menu\"] > [role=\"menuitem\"]:has(path[d^=\"M475.3 209.6c11.6-34.9 7.6-73.1-11-104.8-27\"]) + [role=\"separator\"],\n[data-base-ui-portal] > [role=\"presentation\"] > [data-testid=\"dropdown-menu\"] > [role=\"menuitem\"]:has(path[d^=\"M100.4 340.5l100.7-56.5 1.7-4.9-1.7-2.7-4.9\"]),\n[data-base-ui-portal] > [role=\"presentation\"] > [data-testid=\"dropdown-menu\"] > [role=\"menuitem\"]:has(path[d^=\"M100.4 340.5l100.7-56.5 1.7-4.9-1.7-2.7-4.9\"]) + [role=\"separator\"],\n[data-base-ui-portal] > [role=\"presentation\"] > [data-testid=\"dropdown-menu\"] > [role=\"menuitem\"]:has(path[d^=\"M334.7 50c-21.4-20.9-55.6-20.9-77 0L52.3 251.4c-7.1\"]),\n[data-base-ui-portal] > [role=\"presentation\"] > [data-testid=\"dropdown-menu\"] > [role=\"menuitem\"]:has(path[d^=\"M363.1 508.5c8.1 3.1 17.3 2.9 25.4-1l105.4-50.7C505\"])";
const exceptions = /* 0 */[];
const hostnames = /* 0 */[];
const hasEntities = false;

self.genericSelectorMaps = self.genericSelectorMaps ?? [];
self.genericSelectorMaps.push(lowlyGeneric);
self.genericDetails = self.genericDetails ?? [];
self.genericDetails.push({ highlyGeneric, exceptions, hostnames, hasEntities });

})();

/******************************************************************************/
