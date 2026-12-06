// ==UserScript==
// @name         4PDA Forum Dark
// @namespace    4pda-forum-dark
// @version      1.9
// @description  Тёмная тема для форума 4PDA
// @homepageURL  https://github.com/bxm0q/4pda-forum-dark
// @supportURL   https://github.com/bxm0q/4pda-forum-dark/issues
// @downloadURL  https://raw.githubusercontent.com/bxm0q/4pda-forum-dark/main/4PDA-Forum-Dark.user.js
// @updateURL    https://raw.githubusercontent.com/bxm0q/4pda-forum-dark/main/4PDA-Forum-Dark.user.js
// @match        *://4pda.to/forum/*
// @match        *://*.4pda.to/forum/*
// @match        *://4pda.ru/forum/*
// @match        *://*.4pda.ru/forum/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

(() => {
    'use strict';

    const C = {
        bg: '#0f1216',
        bg2: '#15191e',
        bg3: '#1b2026',
        bg4: '#222831',
        bgAlt: '#12171c',
        bgBlock: '#171c22',
        bgInput: '#1d232a',
        bgCode: '#0b0e12',
        bgScroll: '#0d1014',
        border: '#313943',
        borderInp: '#3a434d',
        text: '#d8dee6',
        textCode: '#dce6f2',
        muted: '#87919d',
        link: '#6ab0ff',
        linkHover: '#90c7ff',
        accent: '#2e5f8a',
        selection: '#29598a',
    };

    const FONT = {
        family: '"Open Sans", "Noto Sans", Verdana, "DejaVu Sans", Roboto, Arial, sans-serif',
        size: '14px',
        sizeDesc: '12px',
        letterSpacing: '0.05em',
        wordSpacing: '0.1em',
    };

    const LIGHT_BACKGROUNDS = new Set([
        'rgb(255, 255, 255)',
        'rgb(247, 247, 247)',
        'rgb(245, 245, 245)',
        'rgb(240, 244, 248)',
        'rgb(238, 242, 246)',
    ]);

    const FIXED_BLOCKS = [
        '#submenu',
        '#userlinks',
        '#branding',
        '#footer',
        '#gfooter',
        '#copyright',
        '.footer',
        '.logo',
        '.borderwrap.read [class*="row"]',
        '.borderwrap.read [class*="post"]',
        '.deletedpost [class*="row"]',
    ];

    const PROFILE = '.pda-profile-page form[action*="showuser"]';

    const CSS = {};

    CSS.base = `
        :root {
            color-scheme: dark;

            --bg: ${C.bg};
            --bg2: ${C.bg2};
            --bg3: ${C.bg3};
            --bg4: ${C.bg4};

            --border: ${C.border};
            --text: ${C.text};
            --muted: ${C.muted};

            --link: ${C.link};
            --link-hover: ${C.linkHover};
            --accent: ${C.accent};
        }

        html,
        body,
        #ipbwrapper,
        #wrapper,
        .wrapper,
        .container,
        .content,
        .page,
        main {
            background: var(--bg) !important;
            color: var(--text) !important;
        }

        a,
        a:link,
        a:visited {
            color: var(--link) !important;
        }

        a:hover,
        a:focus {
            color: var(--link-hover) !important;
        }
    `;

    CSS.header = `
        #logostrip,
        #branding,
        #submenu,
        #userlinks,
        #userlinksguest,
        #navstrip,
        .navstrip,
        .upopupmenu-new,
        .usercp_menu, 
        .usercp_menu_out,
        .toplinks span,
        .navbar,
        #ipbwrapper .header,
        #ipbwrapper .headerwrap,
        #ipbwrapper .topmenu,
        #ipbwrapper .submenu,
        #ipbwrapper .logo,
        #ipbwrapper .logo-wrap,
        #ipbwrapper .b-header,
        #ipbwrapper .b-logo {
            background: var(--bg2) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
            background-image: none !important;
        }

        #logostrip table,
        #logostrip tbody,
        #logostrip tr,
        #logostrip td,
        #submenu table,
        #submenu tbody,
        #submenu tr,
        #submenu td,
        #userlinks table,
        #userlinks tbody,
        #userlinks tr,
        #userlinks td {
            background: var(--bg2) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
        }

        #userlinks a[data-ul],
        #userlinks a[data-ul]:hover,
        #userlinks a[data-ul]:focus,
        #userlinks a[data-ul]:active {
            background: transparent !important;
            background-image: none !important;
            box-shadow: none !important;
            text-decoration: none !important;
        }

        #userlinks a[data-ul] {
            color: var(--link) !important;
        }

        #userlinks a[data-ul]:hover {
            color: var(--link-hover) !important;
            text-decoration: underline !important;
        }
    `;

    CSS.surfaces = `
        .borderwrap,
        .borderwrapm,
        .post1,
        .post2,
        .bg1,
        .row1,
        .row3,
        .post_body,
        .post_header,
        .post_header_container,
        .post_wrap,
        .postcolor,
        .divpad,
        .tablebasic,
        .tablefill,
        .tablepad,
        .ipbtable,
        .ipbtable td,
        .borderwrap p,
        .borderwrap h3,
        .menu-sub,
        .form-bg,
        .pagelink > a,
        .pagelinklast > a,
        .minipagelink > a,
        .minipagelinklast > a,
        .pagecurrent > a,
        .pagelink-menu,
        .pagecurrent-wa,
        .post-block.spoil.open > .block-body:after,
        .list-group .list-group-item,
        .list-group .list-group-item .bage,
        .list-group .list-group-item .bage .icon-close,
        .list-group .list-group-item .icon-close,
        .list-group .list-group-item:hover .bage,
        .list-group .list-group-item:hover .icon-close,
        .list-group .list-group-item:focus .bage,
        .list-group .list-group-item:focus .icon-close,
        .list-group .list-group-item:active .bage,
        .list-group .list-group-item:active .icon-close,
        .dipt,
        .qr-maintitle,
        .ed-wrap .ed-p-textarea,
        .ed-wrap .ed-panel,
        .ed-wrap .ed-vtoggle-normal, .ed-wrap .ed-vtoggle-hover, .ed-wrap .ed-vtoggle-down,
        .borderwrap.read .row2, 
        .borderwrap.read .post2, 
        .borderwrap.read .post1, 
        .borderwrap.read td.formbuttonrow,
        .deletedpost .post1shaded,
        .deletedpost .post2shaded, 
        .deletedpost td.formbuttonrow,
        .sidebar .list-group .list-group-item .bage .icon-close {
            background: var(--bg2) !important;
            background-color: var(--bg2) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
            outline-color: var(--border) !important;
        }

        .post2,
        .bg2,
        .row2 {
            background: ${C.bgAlt} !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
        }
        
        @media screen and (min-width: 1220px) {
            html.pda-profile-page :has(> * > form[action*="showuser"]) { width: 1200px !important; }
        }
        @media screen and (max-width: 1219px) and (min-width: 998px) {
            html.pda-profile-page :has(> * > form[action*="showuser"]) { width: 974px !important; }
        }
        @media screen and (max-width: 997px) and (min-width: 768px) {
            html.pda-profile-page :has(> * > form[action*="showuser"]) { width: 744px !important; }
        }
        @media screen and (max-width: 767px) {
            html.pda-profile-page :has(> * > form[action*="showuser"]) {
                width: 676px !important;
                box-sizing: border-box !important;
            }
        }

        html.pda-profile-page :has(> form[action*="showuser"]) {
            background: var(--bg2) !important;
            background-color: var(--bg2) !important;
        }
        
        html.pda-profile-page :has(> * > form[action*="showuser"]) {
            margin-left: auto !important;
            margin-right: auto !important;
            max-width: 100% !important;
            background: var(--bg2) !important;
            background-color: var(--bg2) !important;
        }
    `;

    CSS.titles = `
        .subtitle,
        .subtitlediv,
        .formsubtitle,
        .bar,
        .barb,
        .barc,
        .postlinksbar,
        .row4,
        .catrow,
        table th {
            background: var(--bg3) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
            background-image: none !important;
        }

        .maintitle,
        .maintitlecollapse {
            background: var(--accent) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
            background-image: none !important;
        }

        .maintitle a,
        .maintitlecollapse a {
            color: #fff !important;
        }
    `;

    CSS.posts = `
        .post-block,
        .quote,
        .code,
        .spoiler,
        .hidetop,
        .hidemain,
        .quotetop,
        .quotemain,
        .codetop,
        .codemain {
            background: var(--bg3) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
        }

        .post-block > .block-title,
        .quotetop,
        .codetop,
        .hidetop {
            background: var(--bg4) !important;
            color: var(--link) !important;
        }

        .post-block > .block-body,
        .quotemain,
        .codemain,
        .hidemain {
            background: ${C.bgBlock} !important;
        }

        pre,
        code {
            background: ${C.bgCode} !important;
            color: ${C.textCode} !important;
            border-color: var(--border) !important;
        }

        .post_body,
        .post_body p,
        .post_body span,
        .post_body li,
        .normalname,
        .postdetails {
            color: var(--text) !important;
        }

        .postdetails,
        .edit,
        .post-edit-reason,
        .desc,
        .smalltext {
            color: var(--muted) !important;
        }

        .post-edit-reason,
        .edit-reason,
        .edit_reason,
        .post-edit,
        [class*="edit-reason"],
        [class*="edit_reason"] {
            background: var(--bg3) !important;
            color: var(--muted) !important;
            border-color: var(--border) !important;
            background-image: none !important;
        }

        .post-edit-reason div,
        .post-edit-reason span,
        .post-edit-reason input,
        .edit-reason div,
        .edit-reason span,
        .edit-reason input {
            background: var(--bg3) !important;
            color: var(--muted) !important;
            border-color: var(--border) !important;
        }
    `;

    CSS.forms = `
        input,
        textarea,
        select,
        button,
        .textarea,
        .searchinput,
        .gobutton,
        .button,
        .btn,
        .btn:hover,
        .btn:focus,
        .btn:active,
        .btn.active,
        .g-btn.blue,
        .g-btn.green,
        .g-btn.red,
        .input-text,
        .forminput {
            background: ${C.bgInput} !important;
            color: var(--text) !important;
            border: 1px solid ${C.borderInp} !important;
            box-shadow: none !important;
        }

        input::placeholder,
        textarea::placeholder {
            color: var(--muted) !important;
        }

        input:focus,
        textarea:focus,
        select:focus {
            outline: none !important;
            border-color: var(--link) !important;
        }
    `;

    CSS.menus = `
        .popupmenu,
        .popupmenu-new,
        .popupmenu-item,
        .popupmenu-item-last,
        .popmenubutton,
        .popmenubutton-new,
        .popmenubutton-new-out,
        .menu,
        .dropdown,
        .dropdown-menu {
            background: var(--bg3) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
        }

        .popupmenu-item:hover,
        .popupmenu-item-last:hover,
        .dropdown-menu a:hover {
            background: var(--bg4) !important;
        }

        .pagelink,
        .pagelinklast,
        .minipagelink,
        .minipagelinklast {
            background: var(--bg3) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
        }

        .pagecurrent {
            background: var(--accent) !important;
            color: #fff !important;
            border-color: var(--border) !important;
        }
    `;

    CSS.profile = `
        ${PROFILE} {
            color: var(--text) !important;
        }

        ${PROFILE} > ul,
        ${PROFILE} > ul > li.margin-block {
            background: transparent !important;
        }

        ${PROFILE} > ul > li:not(.margin-block) {
            background: var(--bg2) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
            box-shadow: none !important;
        }

        ${PROFILE} .user-box,
        ${PROFILE} .heading,
        ${PROFILE} .statistic-box,
        ${PROFILE} .contact-social,
        ${PROFILE} .profile-edit-links,
        ${PROFILE} .info-list,
        ${PROFILE} .alert-log-list {
            background: transparent !important;
            border-color: var(--border) !important;
        }

        ${PROFILE} .heading {
            border-bottom-color: var(--border) !important;
        }

        ${PROFILE} .user-box h1,
        ${PROFILE} .heading h2,
        ${PROFILE} h3,
        ${PROFILE} .info-list .area,
        ${PROFILE} .statistic-box,
        ${PROFILE} .contact-social {
            color: var(--text) !important;
        }

        ${PROFILE} .info-list .title,
        ${PROFILE} .profile-edit-links,
        ${PROFILE} .u-note {
            color: var(--muted) !important;
        }

        ${PROFILE} .u-note {
            background: var(--bg3) !important;
            border-color: var(--border) !important;
        }

        ${PROFILE} .profile-textarea {
            background: ${C.bgInput} !important;
            color: var(--text) !important;
            border: 1px solid var(--border) !important;
        }

        ${PROFILE} .profile-textarea::placeholder {
            color: var(--muted) !important;
        }
    `;

    CSS.footer = `
        #footer,
        #gfooter,
        #footer_utilities,
        #copyright,
        .footer,
        .footerwrap,
        .copyright,
        .botlinks,
        .b-footer,
        .bottommenu {
            background: var(--bg2) !important;
            color: var(--text) !important;
            border-color: var(--border) !important;
        }

        #footer table,
        #footer tbody,
        #footer tr,
        #footer td,
        #gfooter table,
        #gfooter tbody,
        #gfooter tr,
        #gfooter td,
        #copyright table,
        #copyright tbody,
        #copyright tr,
        #copyright td {
            background: var(--bg2) !important;
            color: var(--text) !important;
        }
    `;

    CSS.inlineOverrides = `
        [style*="background-color: white"],
        [style*="background-color:white"],
        [style*="background-color:#fff"],
        [style*="background-color: #fff"],
        [style*="background-color:#ffffff"],
        [style*="background-color: #ffffff"],
        [style*="background: white"],
        [style*="background:white"],
        [style*="background:#fff"],
        [style*="background: #fff"],
        [bgcolor="white"],
        [bgcolor="#fff"],
        [bgcolor="#ffffff"],
        [bgcolor="#FFFFFF"] {
            background: var(--bg2) !important;
            color: var(--text) !important;
        }

        img,
        svg,
        video,
        iframe {
            filter: none !important;
        }
    `;

    CSS.typography = `
        body,
        table.ipbtable,
        tr.ipbtable,
        td.ipbtable,
        #userlinks p,
        #userlinksguest p {
            font-size: ${FONT.size} !important;
            font-family: ${FONT.family} !important;
            letter-spacing: ${FONT.letterSpacing} !important;
            word-spacing: ${FONT.wordSpacing} !important;
            font-stretch: 100% !important;
        }

        .forumdesc,
        .forumdesc a:link,
        .forumdesc a:visited,
        .forumdesc a:active {
            font-size: ${FONT.sizeDesc} !important;
        }
    `;

    CSS.tweaks = `
        #logostrip {
            background: rgb(15 18 22) !important;
        }
    `;

    CSS.scrollbar = `
        ::-webkit-scrollbar {
            width: 11px;
            height: 11px;
        }

        ::-webkit-scrollbar-track {
            background: ${C.bgScroll};
        }

        ::-webkit-scrollbar-thumb {
            background: #39424c;
            border-radius: 8px;
            border: 2px solid ${C.bgScroll};
        }

        ::-webkit-scrollbar-thumb:hover {
            background: #4b5661;
        }

        ::selection {
            background: ${C.selection};
            color: #fff;
        }
    `;

    const earlyStyle = document.createElement('style');
    earlyStyle.textContent = `
        html, body {
            background: ${C.bg} !important;
            color: ${C.text} !important;
        }
    `;
    document.documentElement.appendChild(earlyStyle);

    GM_addStyle(Object.values(CSS).join('\n'));

    const isProfilePage = new URLSearchParams(location.search).has('showuser');

    if (isProfilePage) {
        document.documentElement.classList.add('pda-profile-page');
    }

    function setImportant(el, props) {
        for (const [name, value] of Object.entries(props)) {
            el.style.setProperty(name, value, 'important');
        }
    }

    function fixProfile() {
        if (!isProfilePage) return;

        const list = document.querySelector('form[action*="showuser"] > ul');
        if (!list) return;

        setImportant(list, {background: 'transparent'});

        for (const card of list.children) {
            if (card.classList.contains('margin-block')) {
                setImportant(card, {background: 'transparent'});
            } else {
                setImportant(card, {
                    background: C.bg2,
                    color: C.text,
                    'border-color': C.border,
                });
            }
        }
    }

    function fixFixedBlocks() {
        for (const selector of FIXED_BLOCKS) {
            for (const block of document.querySelectorAll(selector)) {
                setImportant(block, {background: C.bg2, color: C.text});

                for (const el of block.querySelectorAll('table, tbody, tr, td, div')) {
                    if (LIGHT_BACKGROUNDS.has(getComputedStyle(el).backgroundColor)) {
                        setImportant(el, {background: C.bg2});
                    }
                }
            }
        }
    }

    function stripUserlinksClasses() {
        for (const a of document.querySelectorAll('#userlinks a[class]')) {
            if (!a.hasAttribute('data-ul')) a.setAttribute('data-ul', a.className);
            a.removeAttribute('class');
        }
    }

    function fixBlocks() {
        fixProfile();
        fixFixedBlocks();
        stripUserlinksClasses();
    }

    let fixQueued = false;

    function queueFix() {
        if (fixQueued) return;

        fixQueued = true;
        requestAnimationFrame(() => {
            fixQueued = false;
            fixBlocks();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', queueFix, {once: true});
    } else {
        queueFix();
    }

    new MutationObserver(queueFix).observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class'],
    });
})();