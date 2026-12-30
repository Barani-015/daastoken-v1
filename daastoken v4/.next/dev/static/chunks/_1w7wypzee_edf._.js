(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/app/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Scene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Scene.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Pages$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Pages.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SiteHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SiteHeader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/view.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
const NAV = [
    'Home',
    'About',
    'Services',
    'Products',
    'Industries',
    'Contact'
];
const at = (x, y, w, h)=>({
        left: `calc(${x}*var(--u))`,
        top: `calc(${y}*var(--u))`,
        width: w && `calc(${w}*var(--u))`,
        height: h && `calc(${h}*var(--u))`
    });
/* text, x, centre y, size, exact width in reference pixels */ const T = (t, x, y, s, w, c = '')=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: 't rv ' + c,
        "data-w": w,
        style: {
            ...at(x, y),
            fontSize: `calc(${s}*var(--u))`
        },
        children: t
    }, t, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 11,
        columnNumber: 62
    }, ("TURBOPACK compile-time value", void 0));
_c = T;
// id, pill, pillBox, title, titleY, titleW, x, lines[y,w,text], button, btnBox, numX, numY, section top, colour
const SEC = [
    [
        'About',
        'ABOUT US',
        [
            552,
            466,
            80,
            20
        ],
        'About Daastoken',
        511,
        264,
        554,
        [
            [
                543,
                263,
                'A technology partner building intelligent,'
            ],
            [
                560,
                249,
                'secure and scalable digital solutions for'
            ],
            [
                577,
                126,
                'modern enterprises.'
            ]
        ],
        'Know More',
        [
            557,
            597,
            112,
            28
        ],
        925,
        548,
        437,
        '#a855f7'
    ],
    [
        'Services',
        'SERVICES',
        [
            206,
            680,
            79,
            19
        ],
        'Our Services',
        721,
        178,
        207,
        [
            [
                752,
                225,
                'End-to-end technology services to'
            ],
            [
                770,
                242,
                'build, secure and scale your business.'
            ]
        ],
        'Explore Services',
        [
            208,
            790,
            141,
            28
        ],
        34,
        744,
        652,
        '#2aa8ff'
    ],
    [
        'Products',
        'PRODUCTS',
        [
            552,
            862,
            91,
            20
        ],
        'Our Products',
        904,
        190,
        555,
        [
            [
                934,
                238,
                'Purpose-built digital products that'
            ],
            [
                952,
                216,
                'solve real-world challenges.'
            ]
        ],
        'Explore Products',
        [
            559,
            975,
            152,
            27
        ],
        922,
        929,
        841,
        '#ff8a2a'
    ],
    [
        'Industries',
        'INDUSTRIES',
        [
            195,
            1043,
            97,
            19
        ],
        'Industries We Serve',
        1083,
        264,
        195,
        [
            [
                1112,
                240,
                'Delivering domain-focused solutions'
            ],
            [
                1127,
                134,
                'across key industries.'
            ]
        ],
        'View Industries',
        [
            196,
            1146,
            141,
            27
        ],
        32,
        1101,
        1020,
        '#22e58b'
    ],
    [
        'Contact',
        'CONTACT',
        [
            549,
            1210,
            85,
            19
        ],
        'Get in Touch',
        1252,
        175,
        553,
        [
            [
                1282,
                170,
                "Let's turn your ideas into"
            ],
            [
                1300,
                214,
                'impactful, real-world solutions.'
            ]
        ],
        'Contact Us',
        [
            555,
            1321,
            128,
            28
        ],
        920,
        1274,
        1188,
        '#ff3fb4'
    ]
];
function Page() {
    _s();
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('Home');
    const dlg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [idx, setIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const go = (n)=>{
        if (n === 'Home' && __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"].pos === 0) scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        location.hash = n.toLowerCase();
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Page.useEffect": ()=>{
            const main = document.querySelector('main'), sheets = Array.from(document.querySelectorAll('.sheet'));
            const apply = {
                "Page.useEffect.apply": ()=>{
                    main.style.translate = `${-__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"].pos * 100}vw 0`;
                    main.style.visibility = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"].pos >= 1 ? 'hidden' : '';
                    sheets.forEach({
                        "Page.useEffect.apply": (e, i)=>{
                            const o = i + 1 - __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"].pos;
                            e.style.translate = `${o * 100}vw 0`;
                            e.style.visibility = Math.abs(o) < 1 ? 'visible' : 'hidden';
                        }
                    }["Page.useEffect.apply"]);
                }
            }["Page.useEffect.apply"];
            const route = {
                "Page.useEffect.route": ()=>{
                    const i = Math.max(0, NAV.findIndex({
                        "Page.useEffect.route.i": (n)=>'#' + n.toLowerCase() === location.hash
                    }["Page.useEffect.route.i"]));
                    setIdx(i);
                    document.body.style.overflow = i ? 'hidden' : '';
                    if (i) sheets[i - 1].scrollTop = 0;
                    __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"].top = 0;
                    const dist = Math.abs(i - __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"].pos);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].killTweensOf(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"]);
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"], {
                        pos: i,
                        duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : .5 + .4 * dist,
                        ease: 'power2.inOut',
                        onUpdate: apply,
                        onComplete: apply
                    });
                }
            }["Page.useEffect.route"];
            route();
            addEventListener('hashchange', route);
            return ({
                "Page.useEffect": ()=>removeEventListener('hashchange', route)
            })["Page.useEffect"];
        }
    }["Page.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Page.useEffect": ()=>{
            const fit = {
                "Page.useEffect.fit": ()=>document.querySelectorAll('[data-w]').forEach({
                        "Page.useEffect.fit": (e)=>{
                            e.style.transform = 'translateY(-50%)';
                            const u = Math.min(innerWidth, document.documentElement.clientWidth) / 1024;
                            e.style.transformOrigin = 'left';
                            e.style.transform = 'translateY(-50%) scaleX(' + +e.dataset.w * u / e.offsetWidth + ')';
                        }
                    }["Page.useEffect.fit"])
            }["Page.useEffect.fit"];
            const scroll = {
                "Page.useEffect.scroll": ()=>{
                    let c = 'Home';
                    NAV.forEach({
                        "Page.useEffect.scroll": (n)=>{
                            if (document.getElementById(n).getBoundingClientRect().top < innerHeight * .6) c = n;
                        }
                    }["Page.useEffect.scroll"]);
                    if (scrollY + innerHeight > document.body.scrollHeight - 4) c = 'Contact';
                    if (scrollY < 20) c = 'Home';
                    setOn(c);
                }
            }["Page.useEffect.scroll"];
            Promise.all([
                300,
                400,
                500,
                600
            ].map({
                "Page.useEffect": (w)=>document.fonts.load(w + ' 16px Figtree')
            }["Page.useEffect"])).then(fit);
            addEventListener('resize', fit);
            addEventListener('scroll', scroll);
            const io = new IntersectionObserver({
                "Page.useEffect": (es)=>es.forEach({
                        "Page.useEffect": (e)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(e.target, {
                                opacity: e.isIntersecting ? 1 : 0,
                                duration: .6
                            })
                    }["Page.useEffect"])
            }["Page.useEffect"], {
                rootMargin: '0px 0px -5% 0px'
            });
            document.querySelectorAll('.rv').forEach({
                "Page.useEffect": (e)=>io.observe(e)
            }["Page.useEffect"]);
            return ({
                "Page.useEffect": ()=>{
                    io.disconnect();
                    removeEventListener('resize', fit);
                    removeEventListener('scroll', scroll);
                }
            })["Page.useEffect"];
        }
    }["Page.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SiteHeader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                active: idx ? NAV[idx] : on,
                onHashNav: go
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 37,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: "Home",
                        style: at(0, 0, 1024, 437)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 39,
                        columnNumber: 4
                    }, this),
                    T('WELCOME TO DAASTOKEN', 63, 102, 8.5, 193, 'b'),
                    T('Engineering Intelligence', 62, 140, 31, 379, 'b'),
                    T('for a Secure, Scalable', 62, 175, 31, 340, 'b'),
                    T('Digital World', 62, 211, 31, 227, 'b grad'),
                    T('Technology services and products that turn', 63, 253, 13, 298),
                    T('data, cloud, security and AI into real business impact.', 63, 270, 13, 339),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn fill rv",
                        style: at(62, 299, 181, 33),
                        onClick: ()=>go('Services'),
                        children: "Explore Our Solutions →"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 42,
                        columnNumber: 4
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn round rv",
                        "aria-label": "Watch Overview",
                        style: at(264, 301, 29, 29),
                        onClick: ()=>dlg.current?.showModal(),
                        children: "▶"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 43,
                        columnNumber: 4
                    }, this),
                    T('Watch Overview', 303, 316, 11, 89, 'b'),
                    [
                        70,
                        120,
                        168
                    ].map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: "dash",
                            style: {
                                ...at(x, 373, 39, 2),
                                opacity: 1 - i * .25
                            }
                        }, x, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 44,
                            columnNumber: 29
                        }, this)),
                    SEC.map(([id, tag, p, h, hy, hw, x, ls, b, bb, nx, ny, top, c], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    id: id,
                                    style: at(0, top, 1024, i === 4 ? 188 : 180)
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 46,
                                    columnNumber: 5
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "btn rv tag",
                                    style: {
                                        ...at(p[0], p[1], p[2], p[3]),
                                        borderColor: c
                                    },
                                    children: tag
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 47,
                                    columnNumber: 5
                                }, this),
                                T(h, x, hy, 28, hw, 'b'),
                                ls.map((l)=>T(l[2], x + 1, l[0], 12, l[1])),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn rv",
                                    style: at(bb[0], bb[1], bb[2], bb[3]),
                                    onClick: ()=>go(id),
                                    children: [
                                        b,
                                        "  →"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 49,
                                    columnNumber: 5
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "t rv num",
                                    style: at(nx, ny),
                                    children: [
                                        "0",
                                        i + 1
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 50,
                                    columnNumber: 5
                                }, this)
                            ]
                        }, id, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 45,
                            columnNumber: 59
                        }, this)),
                    NAV.map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "t link",
                            style: at([
                                320,
                                383,
                                447,
                                524,
                                605,
                                692
                            ][i], 1423),
                            onClick: ()=>go(n),
                            children: n
                        }, n, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 51,
                            columnNumber: 20
                        }, this)),
                    [
                        'LinkedIn',
                        'GitHub',
                        'YouTube',
                        'X'
                    ].map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            "aria-label": n,
                            href: "#",
                            style: {
                                position: 'absolute',
                                ...at([
                                    824,
                                    863,
                                    903,
                                    943
                                ][i], 1406, 29, 29)
                            }
                        }, n, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 52,
                            columnNumber: 52
                        }, this)),
                    T('© 2026 Daastoken. All rights reserved.', 60, 1476, 9.5, 183),
                    [
                        'Privacy Policy',
                        'Terms of Use',
                        'Sitemap'
                    ].map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "#",
                            className: "t link small",
                            style: at([
                                768,
                                855,
                                938
                            ][i], 1478),
                            children: n
                        }, n, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 54,
                            columnNumber: 60
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 38,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Pages$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 56,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Scene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 56,
                columnNumber: 11
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("output", {
                id: "toast"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 56,
                columnNumber: 19
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dlg,
                onClose: (e)=>e.currentTarget.querySelector('video')?.pause(),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        method: "dialog",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            children: "Close ✕"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 57,
                            columnNumber: 104
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 57,
                        columnNumber: 82
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        src: "/overview.mp4",
                        controls: true,
                        preload: "none"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 57,
                        columnNumber: 135
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 57,
                columnNumber: 3
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 36,
        columnNumber: 9
    }, this);
}
_s(Page, "WV6gjz2o0iCpkLaeA9JblA9I68M=");
_c1 = Page;
var _c, _c1;
__turbopack_context__.k.register(_c, "T");
__turbopack_context__.k.register(_c1, "Page");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/Pages.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Pages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/view.ts [app-client] (ecmascript)");
'use client';
;
;
// Placeholder copy: edit freely. TO is the address the contact page writes to.
const TO = '';
const P = [
    [
        'about',
        'About Daastoken',
        '#a855f7',
        'A technology partner building intelligent, secure and scalable digital solutions for modern enterprises.',
        [
            [
                'What we do',
                'Technology services and products across data, cloud, security and AI.'
            ],
            [
                'How we work',
                'We start from your business goal, build in small steps and show progress often.'
            ],
            [
                'What we value',
                'Security by design, clear communication and systems that last.'
            ]
        ]
    ],
    [
        'services',
        'Our Services',
        '#22a7ff',
        'End-to-end technology services to build, secure and scale your business.',
        [
            [
                'Data',
                'Pipelines, warehousing and analytics that make data usable.'
            ],
            [
                'Cloud',
                'Migration, architecture and operations for reliable platforms.'
            ],
            [
                'Security',
                'Assessment, hardening and monitoring of your systems.'
            ],
            [
                'AI',
                'Practical models and automation tied to real workflows.'
            ]
        ]
    ],
    [
        'products',
        'Our Products',
        '#ff8a2a',
        'Purpose-built digital products that solve real-world challenges.',
        [
            [
                'Data platform',
                'Bring scattered sources into one trusted view.'
            ],
            [
                'Security toolkit',
                'Track risks and fixes in one place.'
            ],
            [
                'AI assistant',
                'Answer routine questions from your own knowledge.'
            ]
        ]
    ],
    [
        'industries',
        'Industries We Serve',
        '#22e58b',
        'Delivering domain-focused solutions across key industries.',
        [
            [
                'Finance',
                'Secure, auditable systems for money and risk.'
            ],
            [
                'Healthcare',
                'Careful handling of sensitive records.'
            ],
            [
                'Manufacturing',
                'Connected operations and predictive insight.'
            ],
            [
                'Retail',
                'Demand, inventory and customer analytics.'
            ]
        ]
    ],
    [
        'contact',
        'Get in Touch',
        '#ff3fb4',
        "Let's turn your ideas into impactful, real-world solutions.",
        []
    ]
];
const send = ()=>{
    const v = (i)=>document.getElementById(i).value;
    location.href = `mailto:${TO}?subject=${encodeURIComponent('Enquiry from ' + v('cn'))}&body=${encodeURIComponent(v('cm') + '\n\n' + v('ce'))}`;
};
function Pages() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: P.map(([id, title, c, lead, cards], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "sheet",
                style: {
                    '--c': c
                },
                onScroll: (e)=>__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"].top = e.currentTarget.scrollTop,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "intro",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "num2",
                                children: [
                                    "0",
                                    i + 1
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Pages.tsx",
                                lineNumber: 13,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/components/Pages.tsx",
                                lineNumber: 13,
                                columnNumber: 61
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: lead
                            }, void 0, false, {
                                fileName: "[project]/components/Pages.tsx",
                                lineNumber: 13,
                                columnNumber: 77
                            }, this),
                            id !== 'contact' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "cta",
                                href: "#contact",
                                children: "Talk to us"
                            }, void 0, false, {
                                fileName: "[project]/components/Pages.tsx",
                                lineNumber: 13,
                                columnNumber: 107
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Pages.tsx",
                        lineNumber: 13,
                        columnNumber: 2
                    }, this),
                    id === 'contact' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card form",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "cn",
                                placeholder: "Your name",
                                "aria-label": "Your name"
                            }, void 0, false, {
                                fileName: "[project]/components/Pages.tsx",
                                lineNumber: 14,
                                columnNumber: 45
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                id: "ce",
                                placeholder: "Your email",
                                "aria-label": "Your email"
                            }, void 0, false, {
                                fileName: "[project]/components/Pages.tsx",
                                lineNumber: 14,
                                columnNumber: 108
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                id: "cm",
                                rows: 5,
                                placeholder: "Your message",
                                "aria-label": "Your message"
                            }, void 0, false, {
                                fileName: "[project]/components/Pages.tsx",
                                lineNumber: 14,
                                columnNumber: 173
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "cta",
                                onClick: send,
                                children: "Send message"
                            }, void 0, false, {
                                fileName: "[project]/components/Pages.tsx",
                                lineNumber: 14,
                                columnNumber: 254
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Pages.tsx",
                        lineNumber: 14,
                        columnNumber: 18
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cards",
                        children: cards.map(([h, x])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                className: "card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: h
                                    }, void 0, false, {
                                        fileName: "[project]/components/Pages.tsx",
                                        lineNumber: 15,
                                        columnNumber: 80
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: x
                                    }, void 0, false, {
                                        fileName: "[project]/components/Pages.tsx",
                                        lineNumber: 15,
                                        columnNumber: 92
                                    }, this)
                                ]
                            }, h, true, {
                                fileName: "[project]/components/Pages.tsx",
                                lineNumber: 15,
                                columnNumber: 46
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/Pages.tsx",
                        lineNumber: 15,
                        columnNumber: 3
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        className: "back",
                        href: i < 4 ? '#' + P[i + 1][0] : '#home',
                        children: i < 4 ? 'Next: ' + P[i + 1][1] : 'Back to home'
                    }, void 0, false, {
                        fileName: "[project]/components/Pages.tsx",
                        lineNumber: 16,
                        columnNumber: 2
                    }, this)
                ]
            }, id, true, {
                fileName: "[project]/components/Pages.tsx",
                lineNumber: 12,
                columnNumber: 78
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/Pages.tsx",
        lineNumber: 12,
        columnNumber: 40
    }, this);
}
_c = Pages;
var _c;
__turbopack_context__.k.register(_c, "Pages");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/Scene.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Scene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/view.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
// home stops: x, y, edge, yaw, pitch, height ratio (1024px design)
const STOP = [
    [
        727,
        230,
        202,
        -.73,
        .47,
        1.17
    ],
    [
        304,
        548,
        66,
        -.785,
        .55,
        1.1
    ],
    [
        729,
        746,
        124,
        -.6,
        .355,
        1
    ],
    [
        297,
        933,
        124,
        -.86,
        .345,
        .95
    ],
    [
        732,
        1107,
        123,
        -.64,
        .33,
        .92
    ],
    [
        296,
        1279,
        126,
        -.85,
        .34,
        .92
    ]
];
const HUE = [
    '#8b7cff',
    '#a855f7',
    '#22a7ff',
    '#ff8a2a',
    '#22e58b',
    '#ff3fb4',
    '#c06cff',
    '#14bdee',
    '#22e58b'
];
const TOAST = [
    '',
    '',
    '',
    'Upside down',
    'Hide and seek',
    '11 formula'
];
const IC = {
    Services: 'M12 2L2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
    Products: 'M12 2L3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10',
    About: 'M13 7a4 4 0 11-8 0 4 4 0 018 0M2 21v-2a5 5 0 015-5h4a5 5 0 015 5v2M16 3a4 4 0 010 8M22 21v-2a5 5 0 00-4-5',
    Industries: 'M3 21V9l6 4V9l6 4V4h4l2 17zM7 17h1M12 17h1M17 17h1',
    Contact: 'M21 11a9 8 0 01-13 7l-5 2 2-4a8 8 0 1116-5M8 11h.1M12 11h.1M16 11h.1',
    Testimonials: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    Partnerships: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
    FAQ: 'M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01M12 2a10 10 0 100 20 10 10 0 000-20z'
};
const S = 1024;
function tex(c, draw) {
    const e = document.createElement('canvas');
    e.width = e.height = S;
    const g = e.getContext('2d');
    const b = g.createLinearGradient(0, 0, S, S);
    b.addColorStop(0, '#1b1d3c');
    b.addColorStop(.45, '#070818');
    b.addColorStop(1, '#12102a');
    g.fillStyle = b;
    g.fillRect(0, 0, S, S);
    g.lineCap = g.lineJoin = 'round';
    draw(g);
    const t = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](e);
    t.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
    t.anisotropy = 16;
    return t;
}
function panel(g, c, q) {
    const p = q.map(([x, y])=>[
            x * S,
            y * S
        ]), n = p.length;
    g.beginPath();
    g.moveTo((p[0][0] + p[n - 1][0]) / 2, (p[0][1] + p[n - 1][1]) / 2);
    p.forEach((a, i)=>g.arcTo(a[0], a[1], p[(i + 1) % n][0], p[(i + 1) % n][1], 50));
    g.closePath();
    const f = g.createRadialGradient(S / 2, S / 2, 60, S / 2, S / 2, S * .8);
    f.addColorStop(0, '#090a20');
    f.addColorStop(1, c + 'aa');
    g.fillStyle = f;
    g.fill();
    g.strokeStyle = c;
    g.shadowColor = c;
    g.shadowBlur = 50;
    g.lineWidth = 16;
    g.stroke();
    g.stroke();
    g.shadowBlur = 8;
    g.strokeStyle = '#ffffffaa';
    g.lineWidth = 4;
    g.stroke();
}
function icon(g, name, x, y, s, c) {
    g.save();
    g.translate(x * S - 12 * s, y * S - 12 * s);
    g.scale(s, s);
    g.strokeStyle = c;
    g.shadowColor = c;
    g.shadowBlur = 30;
    g.lineWidth = 1.7;
    const p = new Path2D(IC[name]);
    g.stroke(p);
    g.stroke(p);
    g.lineWidth = .55;
    g.strokeStyle = '#ffffffcc';
    g.stroke(p);
    g.restore();
}
function text(g, t, x, y, s) {
    g.shadowColor = '#000';
    g.shadowBlur = 10;
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `600 ${s}px Figtree,sans-serif`;
    g.fillText(t, x * S, y * S);
}
function logo(g, x, y, k) {
    const cx = x * S, cy = y * S, d = g.createLinearGradient(cx - 100 * k, cy - 100 * k, cx + 100 * k, cy + 100 * k);
    d.addColorStop(0, '#ff3fb4');
    d.addColorStop(.5, '#8b5cf6');
    d.addColorStop(1, '#14d5f0');
    g.strokeStyle = d;
    g.shadowColor = '#8b5cf6';
    g.shadowBlur = 30;
    g.lineWidth = 62 * k;
    g.stroke(new Path2D(`M${cx - 95 * k} ${cy - 105 * k}h${80 * k}a${105 * k} ${105 * k} 0 010 ${210 * k}h${-125 * k}l${55 * k} ${-125 * k}`));
}
const item = (g, n, c, q, x)=>{
    panel(g, c, q);
    icon(g, n, x, .23, 10, c);
    text(g, n, x, .42, 90);
};
const small = (g, n, c, q, x)=>{
    panel(g, c, q);
    icon(g, n, x, .65, 7, c);
    text(g, n, x, .79, 76);
};
const contact = (g, x)=>{
    const c = '#ff3d6e';
    panel(g, c, [
        [
            x,
            .54
        ],
        [
            x + .56,
            .79
        ],
        [
            x,
            1.06
        ],
        [
            x - .56,
            .79
        ]
    ]);
    icon(g, 'Contact', x, .73, 7, c);
    text(g, 'Contact', x, .89, 84);
};
function themes() {
    const L = tex('', (g)=>{
        item(g, 'Services', '#1f9bff', [
            [
                .035,
                .035
            ],
            [
                .93,
                .035
            ],
            [
                .93,
                .5
            ],
            [
                .035,
                .53
            ]
        ], .46);
        small(g, 'About', '#b04cff', [
            [
                .035,
                .575
            ],
            [
                .68,
                .525
            ],
            [
                .68,
                .8
            ],
            [
                .035,
                .955
            ]
        ], .3);
        contact(g, 1);
    });
    const R = tex('', (g)=>{
        item(g, 'Products', '#ff8a1f', [
            [
                .07,
                .035
            ],
            [
                .965,
                .035
            ],
            [
                .965,
                .53
            ],
            [
                .07,
                .5
            ]
        ], .54);
        small(g, 'Industries', '#1fe06a', [
            [
                .32,
                .525
            ],
            [
                .965,
                .575
            ],
            [
                .965,
                .955
            ],
            [
                .32,
                .8
            ]
        ], .7);
        contact(g, 0);
    });
    const T = tex('', (g)=>{
        panel(g, '#6f68c8', [
            [
                .035,
                .035
            ],
            [
                .965,
                .035
            ],
            [
                .965,
                .965
            ],
            [
                .035,
                .965
            ]
        ]);
        logo(g, .5, .35, 1.25);
        text(g, 'Daastoken®', .5, .74, 126);
    });
    const all = [
        [
            R,
            R,
            T,
            T,
            L,
            L
        ]
    ];
    [
        'D',
        'Services',
        'Products',
        'Industries',
        'Contact',
        'Testimonials',
        'Partnerships',
        'FAQ'
    ].forEach((n, j)=>{
        const c = HUE[j + 1];
        const make = (mark)=>tex(c, (g)=>{
                const f = g.createLinearGradient(0, 0, 0, S);
                f.addColorStop(0, c + '18');
                f.addColorStop(1, c + '99');
                g.fillStyle = f;
                g.fillRect(0, 0, S, S);
                g.strokeStyle = c;
                g.shadowColor = c;
                g.shadowBlur = 18;
                g.lineWidth = 7;
                [
                    0,
                    1,
                    2,
                    3
                ].forEach((i)=>{
                    const v = Math.min(S - 6, Math.max(6, i * S / 3));
                    g.beginPath();
                    g.moveTo(v, 0);
                    g.lineTo(v, S);
                    g.moveTo(0, v);
                    g.lineTo(S, v);
                    g.stroke();
                });
                if (mark) {
                    if (n === 'D') logo(g, .5, .5, 1.5);
                    else icon(g, n, .5, .5, 22, '#fff');
                }
            });
        const a = make(true), b = make(false), right = j === 2 || j === 4;
        all.push(right ? [
            a,
            a,
            b,
            b,
            b,
            b
        ] : [
            b,
            b,
            b,
            b,
            a,
            a
        ]);
    });
    return all;
}
function mount(el) {
    const R = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebGLRenderer"]({
        antialias: true,
        alpha: true
    });
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(R.domElement);
    const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"](), cam = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OrthographicCamera"](-1, 1, 1, -1, -6000, 6000);
    scene.add(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AmbientLight"]('#ffffff', .25));
    [
        [
            '#ffffff',
            .9,
            [
                -.3,
                1,
                .6
            ]
        ],
        [
            '#9d6bff',
            1.2,
            [
                -1,
                .1,
                .2
            ]
        ],
        [
            '#ffb070',
            .9,
            [
                1,
                .2,
                .2
            ]
        ]
    ].forEach(([c, i, p])=>{
        const l = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](c, i);
        l.position.set(p[0], p[1], p[2]);
        scene.add(l);
    });
    const rimL = {
        value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]()
    }, rimR = {
        value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]()
    };
    const shine = (m)=>{
        m.onBeforeCompile = (s)=>{
            Object.assign(s.uniforms, {
                rimL,
                rimR
            });
            s.fragmentShader = 'uniform vec3 rimL,rimR;\n' + s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight+=mix(rimL,rimR,smoothstep(-.5,.5,normal.x))*pow(1.-abs(normal.z),5.)*1.3;\n#include <opaque_fragment>');
        };
        return m;
    };
    let T = themes(), shown = 0;
    const mats = T[0].map((map)=>shine(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
            color: '#05050a',
            emissive: '#ffffff',
            emissiveMap: map,
            roughness: .22,
            metalness: .15,
            clearcoat: .4,
            clearcoatRoughness: .2
        })));
    const body = shine(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
        color: '#0c0d20',
        metalness: .8,
        roughness: .2,
        clearcoat: 1
    }));
    const cube = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
    scene.add(cube);
    const V = (a, b, c)=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](a, b, c);
    const F = [
        [
            V(1, 0, 0),
            V(0, 0, -1),
            V(0, 1, 0)
        ],
        [
            V(-1, 0, 0),
            V(0, 0, 1),
            V(0, 1, 0)
        ],
        [
            V(0, 1, 0),
            V(1, 0, 0),
            V(0, 0, -1)
        ],
        [
            V(0, -1, 0),
            V(1, 0, 0),
            V(0, 0, 1)
        ],
        [
            V(0, 0, 1),
            V(1, 0, 0),
            V(0, 1, 0)
        ],
        [
            V(0, 0, -1),
            V(-1, 0, 0),
            V(0, 1, 0)
        ]
    ];
    const bits = Array.from({
        length: 27
    }, (_, n)=>{
        const p = V(n % 3 - 1, (n / 3 | 0) % 3 - 1, (n / 9 | 0) - 1), geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBoxGeometry"](.995, .995, .995, 4, .07), pos = geo.attributes.position, uv = geo.attributes.uv, w = V(0, 0, 0);
        const list = geo.groups.map((gr, k)=>{
            const [N, r, u] = F[k];
            if (p.dot(N) !== 1) return body;
            for(let i = gr.start; i < gr.start + gr.count; i++){
                w.fromBufferAttribute(pos, i).add(p);
                uv.setXY(i, w.dot(r) / 3 + .5, w.dot(u) / 3 + .5);
            }
            return mats[k];
        });
        const m = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](geo, list);
        cube.add(m);
        return {
            m,
            p
        };
    });
    const glass = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
        color: '#7c5cff',
        emissive: '#2a1470',
        metalness: .5,
        roughness: .1,
        clearcoat: 1,
        transparent: true,
        opacity: .8
    });
    const shards = Array.from({
        length: 16
    }, (_, i)=>{
        const m = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](i % 2 ? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OctahedronGeometry"](1) : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$geometries$2f$RoundedBoxGeometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RoundedBoxGeometry"](1.6, 1.1, .22, 2, .08), glass);
        scene.add(m);
        return m;
    });
    document.fonts.load('600 40px Figtree').then(()=>{
        T = themes();
        mats.forEach((m, k)=>m.emissiveMap = T[shown][k]);
    });
    let W = 0, H = 0, p = 0, t = 0, last = performance.now(), raf = 0;
    const d = {
        on: false,
        x: 0,
        y: 0,
        rx: 0,
        ry: 0,
        mx: 0,
        my: 0,
        cx: 0,
        cy: 0,
        r: 0
    };
    const down = (e)=>{
        if (Math.hypot(e.clientX - d.cx, e.clientY - d.cy) < d.r) {
            d.on = true;
            d.x = e.clientX;
            d.y = e.clientY;
            e.preventDefault();
        }
    };
    const move = (e)=>{
        d.mx = e.clientX / innerWidth - .5;
        d.my = e.clientY / innerHeight - .5;
        if (d.on) {
            d.ry += (e.clientX - d.x) * .01;
            d.rx += (e.clientY - d.y) * .01;
            d.x = e.clientX;
            d.y = e.clientY;
        }
    };
    const up = ()=>{
        d.on = false;
    };
    addEventListener('pointerdown', down);
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    const sm = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep, lerp = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp, X = V(1, 0, 0), Y = V(0, 1, 0), q = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Quaternion"]();
    function frame(now) {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(.05, (now - last) / 1000);
        last = now;
        t += dt;
        const w = el.clientWidth, h = el.clientHeight;
        if (w !== W || h !== H) {
            W = w;
            H = h;
            R.setSize(w, h);
            cam.left = -w / 2;
            cam.right = w / 2;
            cam.top = h / 2;
            cam.bottom = -h / 2;
            cam.updateProjectionMatrix();
        }
        const u = Math.min(w, document.documentElement.clientWidth) / 1024, max = document.documentElement.scrollHeight - innerHeight;
        let prev = 0;
        const at = STOP.map((s, i)=>prev = i ? Math.max(prev + 1, Math.min(max, s[1] * u - innerHeight / 2)) : 0);
        let i = 0;
        while(i < 4 && scrollY > at[i + 1])i++;
        p = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(p, i + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp((scrollY - at[i]) / (at[i + 1] - at[i]), 0, 1), 5, dt);
        const a = Math.min(Math.floor(p), 4), f = sm(p - a, .08, .92), arc = Math.sin(f * Math.PI), mix = (j)=>lerp(STOP[a][j], STOP[a + 1][j], f);
        // sheet transition: blend the home pose into the pose on the sub page
        const pos = __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"].pos, out = Math.min(1, pos), sweep = Math.abs(Math.sin(pos * Math.PI)), page = Math.round(pos), narrow = w < 700;
        const theme = page ? Math.min(page, T.length - 1) : f < .5 ? a : a + 1;
        if (theme !== shown) {
            shown = theme;
            mats.forEach((m, k)=>m.emissiveMap = T[theme][k]);
        }
        rimL.value.set(theme ? HUE[theme] : '#4a7dff');
        rimR.value.set(theme ? HUE[theme] : '#ff8a2a');
        const px = lerp(mix(0) * u, w * (narrow ? .5 : .77), out), py = lerp(mix(1) * u - scrollY, (narrow ? 170 : 47 * u + w * .17) - __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$view$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["view"].top, out) + Math.sin(t * 1.3) * 4 * u;
        const e = lerp(mix(2) * u * (a === 2 ? 1 - arc * .4 : 1), narrow ? 100 : w * .15, out), intro = Math.max(0, 1 - t / 2) ** 2, open = Math.max(0, 1 - Math.abs(p - 1) * 1.6) * (1 - out);
        d.cx = px;
        d.cy = py;
        d.r = e * .8;
        if (!d.on) {
            d.rx *= .95;
            d.ry *= .95;
        }
        cube.position.set(px - w / 2, h / 2 - py, 0);
        cube.scale.set(e / 3, e * lerp(mix(5), 1, out) / 3, e / 3);
        const c = (t + 3) % 7, idle = pos < .01 && p < .05 && t > 3 && c < 2.6 ? c / 2.6 : 0;
        cube.rotation.set(lerp(mix(4), .4, out) + Math.sin(t * .6) * .04 + d.my * .15 + d.rx + (a === 2 ? arc * Math.PI * 2 * (1 - out) : 0), lerp(mix(3), -.65, out) + Math.sin(t * .8) * .14 + d.mx * .25 + d.ry + f * Math.PI * 2 + pos * Math.PI * 2, arc * .3 * (1 - out));
        const tw = (idle || (f > 0 && f < 1 && !page ? f : 0) || pos % 1) * Math.PI * 2, gap = arc * .35 * (1 - out) + sweep * .4 + open * .2 + intro * 2;
        bits.forEach(({ m, p: o }, n)=>{
            const v = m.position.copy(o).multiplyScalar(1 + gap);
            v.x += Math.sin(n * 12.9) * intro * 3;
            v.y += Math.cos(n * 7.3) * intro * 3;
            m.quaternion.identity();
            if (o.y === 1) {
                q.setFromAxisAngle(Y, tw);
                v.applyQuaternion(q);
                m.quaternion.premultiply(q);
            } else if (o.x === -1 && !idle) {
                q.setFromAxisAngle(X, tw);
                v.applyQuaternion(q);
                m.quaternion.premultiply(q);
            }
        });
        shards.forEach((m, n)=>{
            const g = n * 2.4, r = (90 + n % 4 * 20) * u * (1.6 - open * .6);
            m.visible = open > 0;
            m.position.set(304 * u - w / 2 + Math.cos(g + t * .12) * r * 1.25, h / 2 - (548 * u - scrollY) + Math.sin(g + t * .12) * r * .6, Math.sin(g * 1.7) * 90 * u);
            m.scale.setScalar((7 + n % 3 * 5) * u * open);
            m.rotation.set(t * .4 + n, t * .3 + n * 2, n);
        });
        const toast = document.getElementById('toast');
        if (toast) {
            const v = !page && arc > .35 ? TOAST[a + 1] : '';
            toast.textContent = v;
            toast.style.opacity = v ? '1' : '0';
        }
        R.render(scene, cam);
    }
    raf = requestAnimationFrame(frame);
    return ()=>{
        cancelAnimationFrame(raf);
        removeEventListener('pointerdown', down);
        removeEventListener('pointermove', move);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
        R.dispose();
        R.domElement.remove();
    };
}
function Scene() {
    _s();
    const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Scene.useEffect": ()=>mount(r.current)
    }["Scene.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stage",
        ref: r
    }, void 0, false, {
        fileName: "[project]/components/Scene.tsx",
        lineNumber: 93,
        columnNumber: 113
    }, this);
}
_s(Scene, "A5FZwDoBmRR3Bq24vs1SJ0VkyXc=");
_c = Scene;
var _c;
__turbopack_context__.k.register(_c, "Scene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/SiteHeader.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "HASH_NAV",
    ()=>HASH_NAV,
    "ROUTE_NAV",
    ()=>ROUTE_NAV,
    "default",
    ()=>SiteHeader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const HASH_NAV = [
    'Home',
    'About',
    'Services',
    'Products',
    'Industries',
    'Contact'
];
const ROUTE_NAV = [
    {
        name: 'Testimonials',
        href: '/testimonials'
    },
    {
        name: 'Partnerships',
        href: '/partnerships'
    },
    {
        name: 'FAQ',
        href: '/faq'
    }
];
const at = (x, y, w, h)=>({
        left: `calc(${x}*var(--u))`,
        top: `calc(${y}*var(--u))`,
        width: w ? `calc(${w}*var(--u))` : undefined,
        height: h ? `calc(${h}*var(--u))` : undefined
    });
function SiteHeader({ active, onNav }) {
    _s();
    const [menu, setMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleClick = (name)=>{
        setMenu(false);
        if (onNav) onNav(name);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "site-header",
        children: [
            onNav ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": "Daastoken Home",
                onClick: ()=>handleClick('Home'),
                style: {
                    ...at(58, 6, 157, 36),
                    position: 'absolute',
                    display: 'block'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: "/logo.png",
                    alt: "Daastoken",
                    style: {
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain'
                    }
                }, void 0, false, {
                    fileName: "[project]/components/SiteHeader.tsx",
                    lineNumber: 42,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/SiteHeader.tsx",
                lineNumber: 36,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                "aria-label": "Daastoken Home",
                style: {
                    ...at(58, 6, 157, 36),
                    position: 'absolute',
                    display: 'block'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: "/logo.png",
                    alt: "Daastoken",
                    style: {
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain'
                    }
                }, void 0, false, {
                    fileName: "[project]/components/SiteHeader.tsx",
                    lineNumber: 50,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/SiteHeader.tsx",
                lineNumber: 45,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "burger",
                onClick: ()=>setMenu((m)=>!m),
                "aria-label": "Toggle navigation menu",
                "aria-expanded": menu,
                children: menu ? '✕' : '☰'
            }, void 0, false, {
                fileName: "[project]/components/SiteHeader.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: `site-nav ${menu ? 'open' : ''}`,
                "aria-label": "Primary",
                children: [
                    HASH_NAV.map((name)=>onNav ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: active === name ? 'on' : '',
                            onClick: ()=>handleClick(name),
                            children: name
                        }, name, false, {
                            fileName: "[project]/components/SiteHeader.tsx",
                            lineNumber: 67,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: `/#${name.toLowerCase()}`,
                            className: active === name ? 'on' : '',
                            onClick: ()=>setMenu(false),
                            children: name
                        }, name, false, {
                            fileName: "[project]/components/SiteHeader.tsx",
                            lineNumber: 76,
                            columnNumber: 13
                        }, this)),
                    ROUTE_NAV.map((item)=>onNav ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: active === item.name ? 'on' : '',
                            onClick: ()=>handleClick(item.name),
                            children: item.name
                        }, item.name, false, {
                            fileName: "[project]/components/SiteHeader.tsx",
                            lineNumber: 89,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: item.href,
                            className: active === item.name ? 'on' : '',
                            onClick: ()=>setMenu(false),
                            children: item.name
                        }, item.name, false, {
                            fileName: "[project]/components/SiteHeader.tsx",
                            lineNumber: 98,
                            columnNumber: 13
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/components/SiteHeader.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            onNav ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "btn fill header-cta",
                style: {
                    ...at(862, 11, 108, 26),
                    fontSize: 'calc(10*var(--u))'
                },
                onClick: ()=>handleClick('Contact'),
                children: "Get in Touch ↗"
            }, void 0, false, {
                fileName: "[project]/components/SiteHeader.tsx",
                lineNumber: 111,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/#contact",
                className: "btn fill header-cta",
                style: {
                    ...at(862, 11, 108, 26),
                    fontSize: 'calc(10*var(--u))',
                    position: 'absolute'
                },
                children: "Get in Touch ↗"
            }, void 0, false, {
                fileName: "[project]/components/SiteHeader.tsx",
                lineNumber: 120,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SiteHeader.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
_s(SiteHeader, "rNemJ/Ijnvd1Z7heDrZCdw8sWEo=");
_c = SiteHeader;
var _c;
__turbopack_context__.k.register(_c, "SiteHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/view.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "view",
    ()=>view
]);
const view = {
    pos: 0,
    top: 0
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_1w7wypzee_edf._.js.map