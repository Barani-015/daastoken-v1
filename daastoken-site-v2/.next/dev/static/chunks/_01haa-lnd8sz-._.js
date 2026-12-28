(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/app/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Scene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Scene.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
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
], NX = [
    319,
    389,
    459,
    544,
    631,
    723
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
        lineNumber: 8,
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
    const [on, setOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('Home'), [menu, setMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dlg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const go = (n)=>{
        setMenu(false);
        const e = document.getElementById(n);
        e.scrollIntoView({
            behavior: 'smooth',
            block: n === 'Home' ? 'start' : 'center'
        });
    };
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/logo.png",
                        alt: "Daastoken",
                        style: at(58, 6, 157, 36)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 27,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "burger",
                        onClick: ()=>setMenu(!menu),
                        "aria-label": "Menu",
                        children: "☰"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 28,
                        columnNumber: 4
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: menu ? 'open' : '',
                        children: NAV.map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: on === n ? 'on' : '',
                                style: at(NX[i], 16),
                                onClick: ()=>go(n),
                                children: n
                            }, n, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 29,
                                columnNumber: 52
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 29,
                        columnNumber: 4
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "btn fill",
                        style: {
                            ...at(862, 11, 108, 26),
                            fontSize: 'calc(10*var(--u))'
                        },
                        onClick: ()=>go('Contact'),
                        children: "Get in Touch ↗"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 30,
                        columnNumber: 4
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 27,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        id: "Home",
                        style: at(0, 0, 1024, 437)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 32,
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
                        onClick: ()=>go('About'),
                        children: "Explore Our Solutions →"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 35,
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
                        lineNumber: 36,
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
                            lineNumber: 37,
                            columnNumber: 29
                        }, this)),
                    SEC.map(([id, tag, p, h, hy, hw, x, ls, b, bb, nx, ny, top, c], i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    id: id,
                                    style: at(0, top, 1024, i === 4 ? 188 : 180)
                                }, void 0, false, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 39,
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
                                    lineNumber: 40,
                                    columnNumber: 5
                                }, this),
                                T(h, x, hy, 28, hw, 'b'),
                                ls.map((l)=>T(l[2], x + 1, l[0], 12, l[1])),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "btn rv",
                                    style: at(bb[0], bb[1], bb[2], bb[3]),
                                    onClick: ()=>go('Contact'),
                                    children: [
                                        b,
                                        "  →"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/page.tsx",
                                    lineNumber: 42,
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
                                    lineNumber: 43,
                                    columnNumber: 5
                                }, this)
                            ]
                        }, id, true, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 38,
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
                            lineNumber: 44,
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
                            lineNumber: 45,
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
                            lineNumber: 47,
                            columnNumber: 60
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 31,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Scene$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 49,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("output", {
                id: "toast"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 49,
                columnNumber: 11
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
                            lineNumber: 50,
                            columnNumber: 104
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 50,
                        columnNumber: 82
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        src: "/overview.mp4",
                        controls: true,
                        preload: "none"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 50,
                        columnNumber: 135
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 50,
                columnNumber: 3
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 26,
        columnNumber: 9
    }, this);
}
_s(Page, "8okPO9tN81UyJS83RLI7GFbAtFs=");
_c1 = Page;
var _c, _c1;
__turbopack_context__.k.register(_c, "T");
__turbopack_context__.k.register(_c1, "Page");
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export F as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__H__as__useLoader$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export H as useLoader>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/@react-three/fiber/dist/events-e51d7528.esm.js [app-client] (ecmascript) <export D as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
/* cube corners in reference pixels: L,T,R,C,LL,B,RL. Order: hero, about, services, products, industries, contact */ const K = [
    '584,127 730,60 869,126 735,188 586,312 729,400 868,312',
    '262,510 303,483 346,508 304,540 262,588 304,614 346,590',
    '642,689 724,658 815,685 745,718 643,800 744,833 813,797',
    '209,878 300,849 384,874 290,908 210,982 291,1016 383,980',
    '646,1055 728,1027 818,1053 745,1083 647,1152 745,1187 817,1150',
    '207,1224 300,1196 385,1221 290,1255 208,1328 291,1362 384,1325'
].map(_c = (s)=>s.split(' ').map((p)=>p.split(',').map(Number)));
_c1 = K;
const MID = [
    0,
    545,
    746,
    930,
    1104,
    1282
], TOAST = [
    '',
    '',
    '',
    'Upside down',
    'Hide and seek',
    '11 formula'
];
const SHARDS = [
    '188,505 215,468 229,479 196,517',
    '158,515 167,506 178,517 167,527',
    '258,465 264,459 273,476 264,474',
    '334,454 392,461 396,489 340,478',
    '397,504 419,491 436,501 413,517',
    '424,527 468,505 472,517 426,547',
    '384,585 406,563 418,573 391,606',
    '176,546 188,546 222,590 180,570',
    '253,590 268,573 307,605 294,632',
    '314,640 330,628 336,648 320,650',
    '203,607 214,606 218,620 207,617'
].map(_c2 = (s)=>s.split(' ').map((p)=>p.split(',').map(Number)));
_c3 = SHARDS;
/* point of the unit cube -> reference pixel position */ function rest(k, x, y, z) {
    const [L, T, R, C, LL, B, RL] = k, H = [
        LL[0] + RL[0] - B[0],
        LL[1] + RL[1] - B[1]
    ];
    const c = [
        H,
        RL,
        T,
        R,
        LL,
        B,
        L,
        C
    ];
    const o = [
        0,
        0
    ];
    c.forEach((p, i)=>{
        const w = (i & 1 ? x : 1 - x) * (i & 2 ? y : 1 - y) * (i & 4 ? z : 1 - z);
        o[0] += w * p[0];
        o[1] += w * p[1];
    });
    return o;
}
const rnd = (n)=>{
    const x = Math.sin(n * 91.7) * 43758.5;
    return (x - Math.floor(x)) * 2 - 1;
};
const N = 3; // face subdivisions
function build() {
    const verts = [], index = [], edges = [];
    for(let n = 0; n < 27; n++){
        const c = [
            n % 3,
            Math.floor(n / 3) % 3,
            Math.floor(n / 9)
        ];
        for(let ax = 0; ax < 3; ax++)for (const side of [
            0,
            1
        ]){
            const base = verts.length, u = (ax + 1) % 3, v = (ax + 2) % 3, out = c[ax] === side * 2;
            for(let j = 0; j <= N; j++)for(let i = 0; i <= N; i++){
                const q = [
                    0,
                    0,
                    0
                ];
                q[ax] = (c[ax] + (side ? .98 : .02)) / 3;
                q[u] = (c[u] + .02 + .96 * i / N) / 3;
                q[v] = (c[v] + .02 + .96 * j / N) / 3;
                // hidden faces reuse the art of the opposite visible face
                const t = [
                    ...q
                ];
                if (!side) t[ax] = 1 - t[ax];
                verts.push({
                    p: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](q[0], q[1], q[2]),
                    c,
                    tex: t,
                    out,
                    n
                });
            }
            const id = (i, j)=>base + j * (N + 1) + i;
            for(let j = 0; j < N; j++)for(let i = 0; i < N; i++)index.push(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j), id(i + 1, j + 1), id(i, j + 1));
            if (out) edges.push(id(0, 0), id(N, 0), id(N, 0), id(N, N), id(N, N), id(0, N), id(0, N), id(0, 0));
        }
    }
    return {
        verts,
        index,
        edges
    };
}
function World() {
    _s();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__H__as__useLoader$3e$__["useLoader"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TextureLoader"], '/ref.jpg');
    map.colorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
    const { size } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"])();
    const M = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "World.useMemo[M]": ()=>{
            const b = build(), g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"](), n = b.verts.length;
            const pos = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](new Float32Array(n * 3), 3), uv = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](new Float32Array(n * 2), 2), col = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](new Float32Array(n * 3), 3);
            g.setAttribute('position', pos);
            g.setAttribute('uv', uv);
            g.setAttribute('color', col);
            g.setIndex(b.index);
            const lg = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            lg.setAttribute('position', pos);
            lg.setIndex(b.edges);
            const shards = SHARDS.map({
                "World.useMemo[M].shards": (q)=>{
                    const s = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"](), cx = q.reduce({
                        "World.useMemo[M].shards.cx": (a, p)=>a + p[0] / 4
                    }["World.useMemo[M].shards.cx"], 0), cy = q.reduce({
                        "World.useMemo[M].shards.cy": (a, p)=>a + p[1] / 4
                    }["World.useMemo[M].shards.cy"], 0);
                    s.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](q.flatMap({
                        "World.useMemo[M].shards": (p)=>[
                                p[0] - cx,
                                cy - p[1],
                                0
                            ]
                    }["World.useMemo[M].shards"]), 3));
                    s.setAttribute('uv', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Float32BufferAttribute"](q.flatMap({
                        "World.useMemo[M].shards": (p)=>[
                                p[0] / 1024,
                                1 - p[1] / 1536
                            ]
                    }["World.useMemo[M].shards"]), 2));
                    s.setIndex([
                        0,
                        2,
                        1,
                        0,
                        3,
                        2
                    ]);
                    return {
                        s,
                        cx,
                        cy
                    };
                }
            }["World.useMemo[M].shards"]);
            return {
                ...b,
                g,
                lg,
                pos,
                uv,
                col,
                shards
            };
        }
    }["World.useMemo[M]"], []);
    const line = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), sh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null), st = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        p: 0,
        t: 0
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"])({
        "World.useFrame": (_, dt)=>{
            const u = size.width / 1024, max = document.documentElement.scrollHeight - innerHeight, s = st.current;
            s.t += Math.min(dt, .05);
            let prev = 0;
            const stops = MID.map({
                "World.useFrame.stops": (y, i)=>prev = i ? Math.max(prev, Math.min(max, y * u - innerHeight / 2)) : 0
            }["World.useFrame.stops"]);
            let i = 0;
            while(i < 4 && scrollY > stops[i + 1])i++;
            s.p = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].damp(s.p, i + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp((scrollY - stops[i]) / Math.max(1, stops[i + 1] - stops[i]), 0, 1), 6, dt);
            const a = Math.min(Math.floor(s.p), 4), f = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(s.p - a, .1, .9), travel = Math.sin(f * Math.PI);
            const k = K[f < .5 ? a : a + 1];
            const intro = Math.max(0, 1 - s.t / 1.8) ** 2;
            // idle hero demo: whole-cube turn with quarter-turn layer twists
            const c = (s.t + 4) % 9, demo = s.p < .05 && s.t > 4 && c < 3.5 ? c / 3.5 : 0;
            const m = Math.min(1, Math.max(travel * 3, intro * 3, Math.sin(demo * Math.PI) * 3));
            const e = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Euler"](.6 + travel * Math.PI * 2 * (a === 2 ? 1 : 0), -Math.PI / 4 + (travel ? f * Math.PI * 2 : 0) + __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(demo, 0, 1) * Math.PI * 2, travel * .4);
            const centre = {
                "World.useFrame.centre": (q)=>rest(q, .5, .5, .5)
            }["World.useFrame.centre"], A = centre(K[a]), B = centre(K[a + 1]), mid = centre(k);
            const cx = A[0] + (B[0] - A[0]) * f, cy = A[1] + (B[1] - A[1]) * f;
            const edge = {
                "World.useFrame.edge": (q)=>(q[2][0] - q[0][0]) / Math.SQRT2
            }["World.useFrame.edge"], len = edge(K[a]) + (edge(K[a + 1]) - edge(K[a])) * f;
            const twistT = travel ? f : demo, w = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](), up = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Object3D"].DEFAULT_UP, X = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](1, 0, 0);
            M.verts.forEach({
                "World.useFrame": (v, j)=>{
                    w.copy(v.p).subScalar(.5);
                    const scatter = intro * 2.5 + travel * .25;
                    w.x += (v.c[0] - 1) * scatter / 3 + rnd(v.n) * intro * 1.5;
                    w.y += (v.c[1] - 1) * scatter / 3 + rnd(v.n + 40) * intro * 1.5;
                    w.z += (v.c[2] - 1) * scatter / 3;
                    if (v.c[1] === 2) w.applyAxisAngle(up, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(twistT, .1, .5) * Math.PI * 2);
                    if (v.c[0] === 0) w.applyAxisAngle(X, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(twistT, .5, .9) * Math.PI * 2);
                    w.applyEuler(e);
                    const r = rest(k, v.p.x, v.p.y, v.p.z);
                    const x = (r[0] - mid[0] + cx) * (1 - m) + (cx + w.x * len) * m, y = (r[1] - mid[1] + cy) * (1 - m) + (cy - w.y * len) * m;
                    M.pos.setXYZ(j, x * u - size.width / 2, size.height / 2 - (y * u - scrollY), w.z * len * u);
                    const t = rest(k, v.tex[0], v.tex[1], v.tex[2]);
                    M.uv.setXY(j, t[0] / 1024, 1 - t[1] / 1536);
                    const d = v.out ? 1 : .12;
                    M.col.setXYZ(j, d, d, d);
                }
            }["World.useFrame"]);
            M.pos.needsUpdate = M.uv.needsUpdate = M.col.needsUpdate = true;
            const lm = line.current.material;
            lm.opacity = m * .8;
            lm.color.set([
                '#9d6bff',
                '#b45cff',
                '#3ab4ff',
                '#ff9a3a',
                '#3cf0a0',
                '#ff55c0'
            ][f < .5 ? a : a + 1]);
            const open = Math.max(0, 1 - Math.abs(s.p - 1) * 1.6);
            sh.current.children.forEach({
                "World.useFrame": (o, n)=>{
                    const d = M.shards[n], far = 1 + (1 - open) * .6;
                    o.position.set((304 + (d.cx - 304) * far) * u - size.width / 2, size.height / 2 - ((548 + (d.cy - 548) * far) * u - scrollY), 300);
                    o.scale.setScalar(u * Math.min(1, open * 1.5));
                    o.rotation.z = (1 - open) * rnd(n) * 3;
                }
            }["World.useFrame"]);
            const toast = document.getElementById('toast');
            if (toast) {
                const v = travel > .3 ? TOAST[a + 1] : '';
                toast.textContent = v;
                toast.style.opacity = v ? '1' : '0';
            }
        }
    }["World.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                geometry: M.g,
                frustumCulled: false,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                    map: map,
                    vertexColors: true,
                    side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"],
                    toneMapped: false
                }, void 0, false, {
                    fileName: "[project]/components/Scene.tsx",
                    lineNumber: 85,
                    columnNumber: 54
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 85,
                columnNumber: 11
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("lineSegments", {
                ref: line,
                geometry: M.lg,
                frustumCulled: false,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("lineBasicMaterial", {
                    transparent: true
                }, void 0, false, {
                    fileName: "[project]/components/Scene.tsx",
                    lineNumber: 86,
                    columnNumber: 66
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 86,
                columnNumber: 3
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: sh,
                children: M.shards.map((d, n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                        geometry: d.s,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshBasicMaterial", {
                            map: map,
                            toneMapped: false,
                            side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
                        }, void 0, false, {
                            fileName: "[project]/components/Scene.tsx",
                            lineNumber: 87,
                            columnNumber: 69
                        }, this)
                    }, n, false, {
                        fileName: "[project]/components/Scene.tsx",
                        lineNumber: 87,
                        columnNumber: 40
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 87,
                columnNumber: 3
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Scene.tsx",
        lineNumber: 85,
        columnNumber: 9
    }, this);
}
_s(World, "0zoOZHQ45yVz3d8/s3mIb49tSTE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__H__as__useLoader$3e$__["useLoader"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$e51d7528$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__F__as__useFrame$3e$__["useFrame"]
    ];
});
_c4 = World;
function Scene() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stage",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
            flat: true,
            orthographic: true,
            dpr: [
                1,
                2
            ],
            camera: {
                position: [
                    0,
                    0,
                    2000
                ],
                far: 5000
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(World, {}, void 0, false, {
                fileName: "[project]/components/Scene.tsx",
                lineNumber: 88,
                columnNumber: 141
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/Scene.tsx",
            lineNumber: 88,
            columnNumber: 63
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Scene.tsx",
        lineNumber: 88,
        columnNumber: 40
    }, this);
}
_c5 = Scene;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "K$[\n'584,127 730,60 869,126 735,188 586,312 729,400 868,312','262,510 303,483 346,508 304,540 262,588 304,614 346,590',\n'642,689 724,658 815,685 745,718 643,800 744,833 813,797','209,878 300,849 384,874 290,908 210,982 291,1016 383,980',\n'646,1055 728,1027 818,1053 745,1083 647,1152 745,1187 817,1150','207,1224 300,1196 385,1221 290,1255 208,1328 291,1362 384,1325'\n].map");
__turbopack_context__.k.register(_c1, "K");
__turbopack_context__.k.register(_c2, "SHARDS$['188,505 215,468 229,479 196,517','158,515 167,506 178,517 167,527','258,465 264,459 273,476 264,474','334,454 392,461 396,489 340,478','397,504 419,491 436,501 413,517','424,527 468,505 472,517 426,547','384,585 406,563 418,573 391,606','176,546 188,546 222,590 180,570','253,590 268,573 307,605 294,632','314,640 330,628 336,648 320,650','203,607 214,606 218,620 207,617']\n.map");
__turbopack_context__.k.register(_c3, "SHARDS");
__turbopack_context__.k.register(_c4, "World");
__turbopack_context__.k.register(_c5, "Scene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_01haa-lnd8sz-._.js.map