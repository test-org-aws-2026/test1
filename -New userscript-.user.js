// ==UserScript==
// @name         Shut the Q up
// @namespace    http://amazon.com/
// @version      0.1
// @description  Blocking Q popup that's taking over the screen.
// @author       Jerry Zhang(fengwz@)
// @include      /^https:\/\/[a-z0-9.-]*console\.aws\.amazon\.com\/.*$/
// @include      /^https:\/\/[a-z0-9.-]*console\.amazonaws\.cn\/.*$/
// @include      /^https:\/\/[a-z0-9.-]*console\.amazonaws-us-gov\.com\/.*$/
// @include      /^https:\/\/[a-z0-9.-]*aws\.amazon\.com\/[a-z0-9.-]*/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=amazon.com
// @grant        none
// ==/UserScript==


const loadCSS = () => {
    const addGlobalStyle=(css)=>{let head,style;head=document.getElementsByTagName('head')[0];
    if(!head){return}
    style=document.createElement('style');
    style.type='text/css';style.innerHTML=css;head.appendChild(style)};

    addGlobalStyle(`
    [data-analytics-widget-id="@amzn/conversational-experience"],[data-testid="awsui-app-layout-trigger-@amzn-ccx/conversational-experience/drawer"]{
    display: none !important
    }`);
}



(function () {
    'use strict';
    loadCSS();
})();
move