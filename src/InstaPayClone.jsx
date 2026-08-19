import React, { useState, useRef, useEffect, useMemo } from "react";
import { Instagram, Send, MessageCircle, ChevronDown, Search, X, Wallet, Coins } from "lucide-react";
//import logoImg from 'C:\Users\Lenovo\OneDrive\Pictures\Camera Roll';
const COUNTRIES = [
    ["AF", "Afghanistan"], ["AL", "Albania"], ["DZ", "Algeria"], ["AR", "Argentina"], ["AM", "Armenia"],
    ["AU", "Australia"], ["AT", "Austria"], ["AZ", "Azerbaijan"], ["BH", "Bahrain"], ["BD", "Bangladesh"],
    ["BY", "Belarus"], ["BE", "Belgium"], ["BJ", "Benin"], ["BT", "Bhutan"], ["BO", "Bolivia"],
    ["BA", "Bosnia and Herzegovina"], ["BW", "Botswana"], ["BR", "Brazil"], ["BG", "Bulgaria"], ["BF", "Burkina Faso"],
    ["KH", "Cambodia"], ["CM", "Cameroon"], ["CA", "Canada"], ["CL", "Chile"], ["CN", "China"],
    ["CO", "Colombia"], ["CR", "Costa Rica"], ["HR", "Croatia"], ["CU", "Cuba"], ["CY", "Cyprus"],
    ["CZ", "Czech Republic"], ["DK", "Denmark"], ["DO", "Dominican Republic"], ["EC", "Ecuador"], ["EG", "Egypt"],
    ["SV", "El Salvador"], ["EE", "Estonia"], ["ET", "Ethiopia"], ["FI", "Finland"], ["FR", "France"],
    ["GE", "Georgia"], ["DE", "Germany"], ["GH", "Ghana"], ["GR", "Greece"], ["GT", "Guatemala"],
    ["HN", "Honduras"], ["HK", "Hong Kong"], ["HU", "Hungary"], ["IS", "Iceland"], ["IN", "India"],
    ["ID", "Indonesia"], ["IQ", "Iraq"], ["IE", "Ireland"], ["IL", "Israel"], ["IT", "Italy"],
    ["JM", "Jamaica"], ["JP", "Japan"], ["JO", "Jordan"], ["KZ", "Kazakhstan"], ["KE", "Kenya"],
    ["KW", "Kuwait"], ["KG", "Kyrgyzstan"], ["LA", "Laos"], ["LV", "Latvia"], ["LB", "Lebanon"],
    ["LY", "Libya"], ["LT", "Lithuania"], ["LU", "Luxembourg"], ["MO", "Macau"], ["MG", "Madagascar"],
    ["MY", "Malaysia"], ["MV", "Maldives"], ["ML", "Mali"], ["MT", "Malta"], ["MX", "Mexico"],
    ["MD", "Moldova"], ["MC", "Monaco"], ["MN", "Mongolia"], ["ME", "Montenegro"], ["MA", "Morocco"],
    ["MZ", "Mozambique"], ["MM", "Myanmar"], ["NA", "Namibia"], ["NP", "Nepal"], ["NL", "Netherlands"],
    ["NZ", "New Zealand"], ["NI", "Nicaragua"], ["NE", "Niger"], ["NG", "Nigeria"], ["NO", "Norway"],
    ["OM", "Oman"], ["PK", "Pakistan"], ["PA", "Panama"], ["PY", "Paraguay"], ["PE", "Peru"],
    ["PH", "Philippines"], ["PL", "Poland"], ["PT", "Portugal"], ["QA", "Qatar"], ["RO", "Romania"],
    ["RU", "Russia"], ["RW", "Rwanda"], ["SA", "Saudi Arabia"], ["SN", "Senegal"], ["RS", "Serbia"],
    ["SG", "Singapore"], ["SK", "Slovakia"], ["SI", "Slovenia"], ["SO", "Somalia"], ["ZA", "South Africa"],
    ["KR", "South Korea"], ["ES", "Spain"], ["LK", "Sri Lanka"], ["SD", "Sudan"], ["SE", "Sweden"],
    ["CH", "Switzerland"], ["SY", "Syria"], ["TW", "Taiwan"], ["TJ", "Tajikistan"], ["TZ", "Tanzania"],
    ["TH", "Thailand"], ["TG", "Togo"], ["TT", "Trinidad and Tobago"], ["TN", "Tunisia"], ["TR", "Turkey"],
    ["TM", "Turkmenistan"], ["UG", "Uganda"], ["UA", "Ukraine"], ["AE", "United Arab Emirates"],
    ["GB", "United Kingdom"], ["US", "United States"], ["UY", "Uruguay"], ["UZ", "Uzbekistan"],
    ["VE", "Venezuela"], ["VN", "Vietnam"], ["YE", "Yemen"], ["ZM", "Zambia"], ["ZW", "Zimbabwe"],
];

const LANGUAGES = [
    ["GB", "en", "English (UK)"], ["AZ", "az", "Azerbaijani"], ["BJ", "ha", "Hausa"],
    ["BG", "bg", "Bulgarian"], ["CN", "zh", "Chinese"], ["HR", "hr", "Croatian"],
    ["FR", "fr", "French"], ["DE", "de", "German"], ["ES", "es", "Spanish"],
    ["SA", "ar", "Arabic"], ["PT", "pt", "Portuguese"], ["IN", "hi", "Hindi"],
    ["PK", "ur", "Urdu"], ["RU", "ru", "Russian"], ["JP", "ja", "Japanese"],
    ["KR", "ko", "Korean"], ["ID", "id", "Indonesian"], ["TR", "tr", "Turkish"],
];

const TRANSLATIONS = {
    en: {
        heroTitle: "Get paid instantly, sell, and stream — all from one link.",
        heroSubtitle: "Your socials are now your bank—Receive money straight to your bank, wallet, crypto, or cash pick-up in 180+ countries",
        howTo: "How to Pay Using QR Code:",
        step1: "Choose your preferred social media app or InstaPay App.",
        step2: "Send \u201cHi\u201d to",
        step2b: "and select",
        step3: "Enter the Alphanumeric code",
        step3b: "or Scan the QR Code",
        step4: "Complete your payment.",
        payGuest: "Pay As Guest",
        payCrypto: "Pay with Crypto",
        viewProfile: "View Profile",
        enterAmount: "Enter Amount",
        personal: "Personal Account",
        seeMore: "See More",
    },
    fr: {
        heroTitle: "Soyez payé instantanément, vendez et diffusez — depuis un seul lien.",
        heroSubtitle: "Vos réseaux sociaux sont votre banque — recevez de l'argent directement sur votre banque, portefeuille, crypto ou retrait espèces dans plus de 180 pays",
        howTo: "Comment payer avec le code QR :",
        step1: "Choisissez votre application de réseau social préférée ou l'application InstaPay.",
        step2: "Envoyez \u201cHi\u201d à",
        step2b: "et sélectionnez",
        step3: "Entrez le code alphanumérique",
        step3b: "ou scannez le code QR",
        step4: "Complétez votre paiement.",
        payGuest: "Payer en tant qu'invité",
        payCrypto: "Payer en crypto",
        viewProfile: "Voir le profil",
        enterAmount: "Entrez le montant",
        personal: "Compte personnel",
        seeMore: "Voir plus",
    },
    es: {
        heroTitle: "Cobra al instante, vende y transmite — todo desde un solo enlace.",
        heroSubtitle: "Tus redes sociales ahora son tu banco: recibe dinero directo a tu banco, billetera, cripto o retiro en efectivo en más de 180 países",
        howTo: "Cómo pagar usando el código QR:",
        step1: "Elige tu app de redes sociales favorita o la app de InstaPay.",
        step2: "Envía \u201cHi\u201d a",
        step2b: "y selecciona",
        step3: "Ingresa el código alfanumérico",
        step3b: "o escanea el código QR",
        step4: "Completa tu pago.",
        payGuest: "Pagar como invitado",
        payCrypto: "Pagar con cripto",
        viewProfile: "Ver perfil",
        enterAmount: "Ingresa el monto",
        personal: "Cuenta personal",
        seeMore: "Ver más",
    },
    zh: {
        heroTitle: "即时收款、销售和直播打赏 — 只需一个链接。",
        heroSubtitle: "您的社交账号即是银行 — 可直接收款至银行卡、钱包、加密货币，或在180多个国家/地区现金提取",
        howTo: "如何使用二维码付款：",
        step1: "选择您喜欢的社交媒体应用或 InstaPay 应用。",
        step2: "发送 \u201cHi\u201d 给",
        step2b: "并选择",
        step3: "输入字母数字代码",
        step3b: "或扫描二维码",
        step4: "完成付款。",
        payGuest: "以访客身份付款",
        payCrypto: "使用加密货币付款",
        viewProfile: "查看资料",
        enterAmount: "输入金额",
        personal: "个人账户",
        seeMore: "查看更多",
    },
    ar: {
        heroTitle: "استلم أموالك فورًا، وبِع، وابثّ — كل ذلك من رابط واحد.",
        heroSubtitle: "حساباتك على السوشيال ميديا أصبحت بنكك — استلم الأموال مباشرة إلى بنكك أو محفظتك أو العملات الرقمية أو استلام نقدي في أكثر من 180 دولة",
        howTo: "كيفية الدفع باستخدام رمز QR:",
        step1: "اختر تطبيق التواصل الاجتماعي المفضل لديك أو تطبيق InstaPay.",
        step2: "أرسل \u201cHi\u201d إلى",
        step2b: "واختر",
        step3: "أدخل الرمز الأبجدي الرقمي",
        step3b: "أو امسح رمز QR",
        step4: "أكمل عملية الدفع.",
        payGuest: "الدفع كضيف",
        payCrypto: "الدفع بالعملات الرقمية",
        viewProfile: "عرض الملف الشخصي",
        enterAmount: "أدخل المبلغ",
        personal: "حساب شخصي",
        seeMore: "عرض المزيد",
    },
};

const METHOD_COPY = {
    guest: {
        title: "Checking out as a guest? No account, no problem.",
        subtitle: "Pay Sarfaraz Ahmed directly with a card — no sign-up required, funds land instantly.",
    },
    crypto: {
        title: "Pay with crypto, straight from your wallet.",
        subtitle: "Send BTC, ETH, USDT and more — InstaPay settles it to Sarfaraz Ahmed instantly, no exchange needed.",
    },
};

const FLAGS = {
    US: { stripes: "h", colors: ["#B22234", "#fff", "#B22234", "#fff", "#B22234", "#fff", "#B22234"], canton: "#3C3B6E" },
    GB: { stripes: "solid", colors: ["#00247D"], cross: "#fff", diagCross: "#C8102E" },
    CA: { stripes: "v", colors: ["#FF0000", "#fff", "#FF0000"], circle: { color: "#FF0000", r: 0.14 } },
    FR: { stripes: "v", colors: ["#0055A4", "#fff", "#EF4135"] },
    DE: { stripes: "h", colors: ["#000", "#DD0000", "#FFCE00"] },
    IT: { stripes: "v", colors: ["#009246", "#fff", "#CE2B37"] },
    ES: { stripes: "h", colors: ["#AA151B", "#F1BF00", "#AA151B"] },
    PT: { stripes: "v", colors: ["#006600", "#FF0000"] },
    NL: { stripes: "h", colors: ["#AE1C28", "#fff", "#21468B"] },
    BE: { stripes: "v", colors: ["#000", "#FAE042", "#ED2939"] },
    IE: { stripes: "v", colors: ["#169B62", "#fff", "#FF883E"] },
    AT: { stripes: "h", colors: ["#ED2939", "#fff", "#ED2939"] },
    CH: { stripes: "solid", colors: ["#D52B1E"], cross: "#fff" },
    SE: { stripes: "solid", colors: ["#006AA7"], cross: "#FECC00" },
    NO: { stripes: "solid", colors: ["#EF2B2D"], cross: "#fff", crossInner: "#002868" },
    DK: { stripes: "solid", colors: ["#C60C30"], cross: "#fff" },
    FI: { stripes: "solid", colors: ["#fff"], cross: "#003580" },
    PL: { stripes: "h", colors: ["#fff", "#DC143C"] },
    RU: { stripes: "h", colors: ["#fff", "#0039A6", "#D52B1E"] },
    UA: { stripes: "h", colors: ["#0057B7", "#FFD700"] },
    RO: { stripes: "v", colors: ["#002B7F", "#FCD116", "#CE1126"] },
    BG: { stripes: "h", colors: ["#fff", "#00966E", "#D62612"] },
    GR: { stripes: "h", colors: ["#0D5EAF", "#fff", "#0D5EAF", "#fff", "#0D5EAF"], canton: "#0D5EAF" },
    HR: { stripes: "h", colors: ["#FF0000", "#fff", "#171796"] },
    RS: { stripes: "h", colors: ["#C6363C", "#0C4076", "#fff"] },
    HU: { stripes: "h", colors: ["#CE2939", "#fff", "#477050"] },
    CZ: { stripes: "h", colors: ["#fff", "#D7141A"], triangle: "#11457E" },
    SK: { stripes: "h", colors: ["#fff", "#0B4EA2", "#EE1C25"] },
    SI: { stripes: "h", colors: ["#fff", "#005CE7", "#ED1C24"] },
    EE: { stripes: "h", colors: ["#0072CE", "#000", "#fff"] },
    LV: { stripes: "h", colors: ["#9E3039", "#fff", "#9E3039"] },
    LT: { stripes: "h", colors: ["#FDB913", "#006A44", "#C1272D"] },
    IS: { stripes: "solid", colors: ["#02529C"], cross: "#fff", crossInner: "#DC1E35" },
    TR: { stripes: "solid", colors: ["#E30A17"], circle: { color: "#fff", r: 0.12, offset: -0.08 } },
    PK: { stripes: "solid", colors: ["#01411C"], special: "pakistan" },
    IN: { stripes: "h", colors: ["#FF9933", "#fff", "#138808"], circle: { color: "#000080", r: 0.09 } },
    CN: { stripes: "solid", colors: ["#DE2910"], circle: { color: "#FFDE00", r: 0.09, offset: -0.22 } },
    JP: { stripes: "solid", colors: ["#fff"], circle: { color: "#BC002D", r: 0.16 } },
    KR: { stripes: "solid", colors: ["#fff"], circle: { color: "#C60C30", r: 0.13 } },
    ID: { stripes: "h", colors: ["#FF0000", "#fff"] },
    MY: { stripes: "h", colors: ["#CC0001", "#fff", "#CC0001", "#fff"], canton: "#010066" },
    SG: { stripes: "h", colors: ["#ED2939", "#fff"], circle: { color: "#fff", r: 0.1, offset: -0.2 } },
    TH: { stripes: "h", colors: ["#A51931", "#F4F5F8", "#2D2A4A", "#F4F5F8", "#A51931"] },
    VN: { stripes: "solid", colors: ["#DA251D"], circle: { color: "#FFFF00", r: 0.12 } },
    PH: { stripes: "h", colors: ["#0038A8", "#CE1126"] },
    BD: { stripes: "solid", colors: ["#006A4E"], circle: { color: "#F42A41", r: 0.13, offset: -0.05 } },
    LK: { stripes: "solid", colors: ["#FFB700"], canton: "#8D153A" },
    NP: { stripes: "solid", colors: ["#DC143C"] },
    SA: { stripes: "solid", colors: ["#006C35"] },
    AE: { stripes: "h", colors: ["#00732F", "#fff", "#000"], canton: "#FF0000" },
    QA: { stripes: "solid", colors: ["#8D1B3D"] },
    KW: { stripes: "h", colors: ["#007A3D", "#fff", "#CE1126"] },
    BH: { stripes: "h", colors: ["#fff", "#CE1126"] },
    OM: { stripes: "h", colors: ["#fff", "#C8102E", "#008000"], canton: "#C8102E" },
    JO: { stripes: "h", colors: ["#000", "#fff", "#007A3D"], triangle: "#CE1126" },
    IQ: { stripes: "h", colors: ["#CE1126", "#fff", "#000"] },
    SY: { stripes: "h", colors: ["#CE1126", "#fff", "#000"] },
    LB: { stripes: "h", colors: ["#ED1C24", "#fff", "#ED1C24"] },
    YE: { stripes: "h", colors: ["#CE1126", "#fff", "#000"] },
    IL: { stripes: "h", colors: ["#fff", "#0038B8", "#fff", "#0038B8", "#fff"] },
    EG: { stripes: "h", colors: ["#CE1126", "#fff", "#000"] },
    ZA: { stripes: "h", colors: ["#DE3831", "#fff", "#007A4D", "#fff", "#001489"] },
    NG: { stripes: "v", colors: ["#008751", "#fff", "#008751"] },
    GH: { stripes: "h", colors: ["#CE1126", "#FCD116", "#006B3F"] },
    KE: { stripes: "h", colors: ["#000", "#FCD116", "#BB0000", "#FCD116", "#006600"] },
    ET: { stripes: "h", colors: ["#009A44", "#FCDD09", "#DA121A"], circle: { color: "#0F47AF", r: 0.12 } },
    TZ: { stripes: "h", colors: ["#1EB53A", "#000", "#00A3DD"] },
    UG: { stripes: "h", colors: ["#000", "#FCDC04", "#D90000", "#000", "#FCDC04", "#D90000"] },
    RW: { stripes: "h", colors: ["#00A1DE", "#FAD201", "#20603D"] },
    SN: { stripes: "v", colors: ["#00853F", "#FDEF42", "#E31B23"] },
    ML: { stripes: "v", colors: ["#14B53A", "#FCD116", "#CE1126"] },
    TG: { stripes: "h", colors: ["#006A4E", "#FFCE00", "#006A4E", "#FFCE00", "#006A4E"] },
    BF: { stripes: "h", colors: ["#EF2B2D", "#009E49"] },
    BJ: { stripes: "v", colors: ["#008751", "#FCD116", "#E8112D"], special: "benin" },
    CM: { stripes: "v", colors: ["#007A5E", "#CE1126", "#FCD116"] },
    CI: { stripes: "v", colors: ["#F77F00", "#fff", "#009E60"] },
    MA: { stripes: "solid", colors: ["#C1272D"] },
    DZ: { stripes: "v", colors: ["#006233", "#fff"] },
    TN: { stripes: "solid", colors: ["#E70013"], circle: { color: "#fff", r: 0.13 } },
    LY: { stripes: "h", colors: ["#E70013", "#000", "#009A00"] },
    SD: { stripes: "h", colors: ["#D21034", "#fff", "#000"] },
    ZM: { stripes: "solid", colors: ["#198A00"] },
    ZW: { stripes: "h", colors: ["#006400", "#FDD116", "#D40000", "#000", "#D40000", "#FDD116", "#006400"] },
    NA: { stripes: "h", colors: ["#003580", "#fff", "#009543"] },
    BW: { stripes: "h", colors: ["#75AADB", "#fff", "#000", "#fff", "#75AADB"] },
    MZ: { stripes: "h", colors: ["#009739", "#000", "#FCE100"] },
    MG: { stripes: "v", colors: ["#fff", "#FC3D32", "#007E3A"] },
    SO: { stripes: "solid", colors: ["#4189DD"], circle: { color: "#fff", r: 0.14 } },
    BR: { stripes: "solid", colors: ["#009C3B"], special: "brazil" },
    AR: { stripes: "h", colors: ["#74ACDF", "#fff", "#74ACDF"], circle: { color: "#F6B40E", r: 0.08 } },
    CL: { stripes: "h", colors: ["#fff", "#D52B1E"], canton: "#0039A6", star: true },
    CO: { stripes: "h", colors: ["#FCD116", "#003893", "#CE1126"], weighted: [2, 1, 1] },
    VE: { stripes: "h", colors: ["#FFCC00", "#00247D", "#CF142B"] },
    PE: { stripes: "v", colors: ["#D91023", "#fff", "#D91023"] },
    EC: { stripes: "h", colors: ["#FFDD00", "#0072CE", "#EF3340"], weighted: [2, 1, 1] },
    BO: { stripes: "h", colors: ["#DA291C", "#FFD100", "#007934"] },
    PY: { stripes: "h", colors: ["#D52B1E", "#fff", "#0038A8"] },
    UY: { stripes: "h", colors: ["#0038A8", "#fff", "#0038A8", "#fff", "#0038A8"] },
    MX: { stripes: "v", colors: ["#006847", "#fff", "#CE1126"] },
    GT: { stripes: "v", colors: ["#4997D0", "#fff", "#4997D0"] },
    HN: { stripes: "h", colors: ["#0073CF", "#fff", "#0073CF"] },
    NI: { stripes: "h", colors: ["#0067C6", "#fff", "#0067C6"] },
    CR: { stripes: "h", colors: ["#002B7F", "#fff", "#CE1126", "#fff", "#002B7F"], weighted: [1, 1, 2, 1, 1] },
    PA: { stripes: "solid", colors: ["#fff"] },
    CU: { stripes: "h", colors: ["#002A8F", "#fff", "#002A8F", "#fff", "#002A8F"], triangle: "#CF142B", star: true },
    DO: { stripes: "h", colors: ["#002D62", "#CE1126"] },
    JM: { stripes: "solid", colors: ["#009B3A"] },
    TT: { stripes: "solid", colors: ["#CE1126"] },
    AU: { stripes: "solid", colors: ["#00247D"] },
    NZ: { stripes: "solid", colors: ["#00247D"] },
    PG: { stripes: "solid", colors: ["#000"] },
    FJ: { stripes: "solid", colors: ["#68BFE5"] },
    KZ: { stripes: "solid", colors: ["#00AFCA"], circle: { color: "#FEC50C", r: 0.14 } },
    UZ: { stripes: "h", colors: ["#1EB53A", "#fff", "#0099B5"] },
    TM: { stripes: "solid", colors: ["#00843D"] },
    TJ: { stripes: "h", colors: ["#CC0000", "#fff", "#006600"] },
    KG: { stripes: "solid", colors: ["#E8112D"], circle: { color: "#FFEF00", r: 0.14 } },
    MN: { stripes: "v", colors: ["#C4272F", "#0066B3", "#C4272F"] },
    AF: { stripes: "v", colors: ["#000", "#D32011", "#007A36"] },
    IR: { stripes: "h", colors: ["#239F40", "#fff", "#DA0000"] },
    GE: { stripes: "solid", colors: ["#fff"], cross: "#FF0000" },
    AM: { stripes: "h", colors: ["#D90012", "#0033A0", "#F2A800"] },
    AZ: { stripes: "h", colors: ["#00B9E4", "#E4002B", "#00AF66"] },
    BY: { stripes: "h", colors: ["#C8313E", "#4AA657"], weighted: [2, 1] },
    MD: { stripes: "v", colors: ["#003DA5", "#FFD200", "#CC092F"] },
    AL: { stripes: "solid", colors: ["#E41E20"] },
    MT: { stripes: "v", colors: ["#fff", "#CF142B"] },
    CY: { stripes: "solid", colors: ["#fff"] },
    LU: { stripes: "h", colors: ["#ED2939", "#fff", "#00A1DE"] },
    MC: { stripes: "h", colors: ["#CE1126", "#fff"] },
    ME: { stripes: "solid", colors: ["#C40308"] },
    MK: { stripes: "solid", colors: ["#D20000"], circle: { color: "#FFE600", r: 0.1 } },
    BA: { stripes: "solid", colors: ["#002395"], triangle: "#FECB00" },
    BN: { stripes: "solid", colors: ["#FDEF42"] },
    KH: { stripes: "h", colors: ["#032EA1", "#E00025", "#032EA1"], weighted: [1, 2, 1] },
    LA: { stripes: "h", colors: ["#CE1126", "#002868", "#CE1126"], weighted: [1, 2, 1], circle: { color: "#fff", r: 0.14 } },
    MM: { stripes: "h", colors: ["#FECB00", "#34B233", "#EA2839"] },
    MV: { stripes: "solid", colors: ["#D21034"], canton: "#007E3A" },
    BT: { stripes: "solid", colors: ["#FFCC33"] },
    HK: { stripes: "solid", colors: ["#DE2910"] },
    MO: { stripes: "solid", colors: ["#00785E"] },
    TW: { stripes: "solid", colors: ["#FE0000"], canton: "#000095" },
};

function hashHue(code) {
    let h = 0;
    for (let i = 0; i < code.length; i++) h = (h * 31 + code.charCodeAt(i)) % 360;
    return h;
}

function starPoints(cx, cy, rOuter, rInner, points = 5, rotationDeg = -90) {
    const pts = [];
    const step = Math.PI / points;
    const rotation = (rotationDeg * Math.PI) / 180;
    for (let i = 0; i < points * 2; i++) {
        const r = i % 2 === 0 ? rOuter : rInner;
        const angle = rotation + i * step;
        pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
    }
    return pts.join(" ");
}

function Flag({ code, className = "" }) {
    const w = 24, h = 18;
    const design = FLAGS[code];
    const bands = design && design.stripes !== "solid" ? design.colors : null;
    const weights = design && design.weighted ? design.weighted : bands ? bands.map(() => 1) : null;

    let content;
    if (!design) {
        const hue = hashHue(code);
        content = (
            <>
                <rect width={w} height={h} fill={`hsl(${hue},55%,45%)`} />
                <rect y={h / 3} width={w} height={h / 3} fill={`hsl(${(hue + 40) % 360},55%,60%)`} />
            </>
        );
    } else if (bands) {
        const total = weights.reduce((a, b) => a + b, 0);
        let pos = 0;
        content = bands.map((c, i) => {
            const size = ((weights[i] / total) * (design.stripes === "h" ? h : w));
            const rect =
                design.stripes === "h" ? (
                    <rect key={i} x={0} y={pos} width={w} height={size} fill={c} />
                ) : (
                    <rect key={i} x={pos} y={0} width={size} height={h} fill={c} />
                );
            pos += size;
            return rect;
        });
    } else {
        content = <rect width={w} height={h} fill={design.colors[0]} />;
    }

    return (
        <svg
            viewBox={`0 0 ${w} ${h}`}
            width={20}
            height={15}
            className={`inline-block rounded-xs shadow-sm shrink-0 align-middle overflow-hidden ${className}`}
            style={{ border: "1px solid rgba(0,0,0,0.08)" }}
        >
            {content}
            {design?.canton && <rect x={0} y={0} width={w * 0.42} height={h * 0.55} fill={design.canton} />}
            {design?.triangle && <polygon points={`0,0 ${w * 0.38},${h / 2} 0,${h}`} fill={design.triangle} />}
            {design?.cross && (
                <>
                    <rect x={w * 0.32} y={0} width={w * 0.16} height={h} fill={design.cross} />
                    <rect x={0} y={h * 0.42} width={w} height={h * 0.16} fill={design.cross} />
                    {design.crossInner && (
                        <>
                            <rect x={w * 0.36} y={0} width={w * 0.08} height={h} fill={design.crossInner} />
                            <rect x={0} y={h * 0.46} width={w} height={h * 0.08} fill={design.crossInner} />
                        </>
                    )}
                </>
            )}
            {design?.circle && (
                <circle
                    cx={w / 2 + (design.circle.offset || 0) * w}
                    cy={h / 2}
                    r={design.circle.r * w}
                    fill={design.circle.color}
                />
            )}
            {design?.special === "benin" && (
                <>
                    <rect x={0} y={0} width={w * 0.33} height={h} fill="#008751" />
                    <rect x={w * 0.33} y={0} width={w * 0.67} height={h / 2} fill="#FCD116" />
                    <rect x={w * 0.33} y={h / 2} width={w * 0.67} height={h / 2} fill="#E8112D" />
                </>
            )}
            {design?.special === "pakistan" && (
                <>
                    <rect x={0} y={0} width={w * 0.25} height={h} fill="#fff" />
                    <circle cx={w * 0.63} cy={h * 0.5} r={h * 0.28} fill="#fff" />
                    <circle cx={w * 0.63 + h * 0.075} cy={h * 0.5 - h * 0.03} r={h * 0.23} fill="#01411C" />
                    <polygon
                        points={starPoints(w * 0.63 + h * 0.05, h * 0.5 - h * 0.11, h * 0.09, h * 0.037, 5, -18)}
                        fill="#fff"
                    />
                </>
            )}
            {design?.special === "brazil" && (
                <>
                    <polygon points={`${w / 2},${h * 0.12} ${w * 0.92},${h / 2} ${w / 2},${h * 0.88} ${w * 0.08},${h / 2}`} fill="#FEDF00" />
                    <circle cx={w / 2} cy={h / 2} r={h * 0.22} fill="#002776" />
                </>
            )}
        </svg>
    );
}

function QrGraphic({ seed, size = 168, cells = 21 }) {
    const cellPx = size / cells;
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    const rand = () => {
        h ^= h << 13; h >>>= 0;
        h ^= h >> 17;
        h ^= h << 5; h >>>= 0;
        return (h % 1000) / 1000;
    };
    const cellsArr = [];
    for (let y = 0; y < cells; y++) {
        for (let x = 0; x < cells; x++) {
            const inFinder =
                (x < 7 && y < 7) || (x > cells - 8 && y < 7) || (x < 7 && y > cells - 8);
            if (inFinder) continue;
            if (rand() > 0.56) cellsArr.push([x, y]);
        }
    }
    const finder = (fx, fy) => (
        <g key={`f-${fx}-${fy}`}>
            <rect x={fx * cellPx} y={fy * cellPx} width={cellPx * 7} height={cellPx * 7} fill="#2b1055" rx={2} />
            <rect x={(fx + 1) * cellPx} y={(fy + 1) * cellPx} width={cellPx * 5} height={cellPx * 5} fill="#fff" rx={2} />
            <rect x={(fx + 2) * cellPx} y={(fy + 2) * cellPx} width={cellPx * 3} height={cellPx * 3} fill="#2b1055" rx={1} />
        </g>
    );
    return (
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="block">
            <rect width={size} height={size} fill="#fff" />
            {cellsArr.map(([x, y], i) => (
                <rect key={i} x={x * cellPx} y={y * cellPx} width={cellPx} height={cellPx} fill="#2b1055" />
            ))}
            {finder(0, 0)}
            {finder(cells - 7, 0)}
            {finder(0, cells - 7)}
        </svg>
    );
}

function PayButton({ active, icon, label, onMouseEnter, onMouseLeave, onClick }) {
    return (
        <button
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onClick={onClick}
            className="w-full flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold border border-slate-200 bg-white transition-colors duration-150"
            style={{ color: active ? "#2563eb" : "#000000" }}
        >
            <span className="w-7 h-7 rounded-lg flex items-center justify-center bg-violet-100 transition-colors duration-150">
                {React.cloneElement(icon, { style: { color: "#7c3aed" } })}
            </span>
            <span style={{ color: active ? "#2563eb" : "#000000" }}>{label}</span>
        </button>
    );
}

function Toast({ message, onDone }) {
    useEffect(() => {
        if (!message) return;
        const t = setTimeout(onDone, 2400);
        return () => clearTimeout(t);
    }, [message, onDone]);
    if (!message) return null;
    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1b1030] text-white text-sm px-4 py-2.5 rounded-xl shadow-2xl border border-white/10 animate-[fadeIn_.2s_ease-out]">
            {message}
        </div>
    );
}

export default function InstaPayClone() {
    const [country, setCountry] = useState("BJ");
    const [countryOpen, setCountryOpen] = useState(false);
    const [countryQuery, setCountryQuery] = useState("");

    const [language, setLanguage] = useState("en");
    const [languageOpen, setLanguageOpen] = useState(false);
    const [showAllLanguages, setShowAllLanguages] = useState(false);

    const [amount, setAmount] = useState("1.00");
    const [hoverMethod, setHoverMethod] = useState(null);
    const [toast, setToast] = useState("");

    const countryRef = useRef(null);
    const languageRef = useRef(null);

    useEffect(() => {
        function onClick(e) {
            if (countryRef.current && !countryRef.current.contains(e.target)) setCountryOpen(false);
            if (languageRef.current && !languageRef.current.contains(e.target)) {
                setLanguageOpen(false);
                setShowAllLanguages(false);
            }
        }
        document.addEventListener("mousedown", onClick);
        return () => document.removeEventListener("mousedown", onClick);
    }, []);

    const t = TRANSLATIONS[language] || TRANSLATIONS.en;
    const selectedCountry = COUNTRIES.find((c) => c[0] === country) || COUNTRIES[0];
    const selectedLanguage = LANGUAGES.find((l) => l[1] === language) || LANGUAGES[0];

    const filteredCountries = useMemo(() => {
        const q = countryQuery.trim().toLowerCase();
        if (!q) return COUNTRIES;
        return COUNTRIES.filter(([, name]) => name.toLowerCase().includes(q));
    }, [countryQuery]);

    const visibleLanguages = showAllLanguages ? LANGUAGES : LANGUAGES.slice(0, 6);

    const hero = hoverMethod ? METHOD_COPY[hoverMethod] : { title: t.heroTitle, subtitle: t.heroSubtitle };
    const heroKey = hoverMethod ? `method-${hoverMethod}` : `lang-${language}`;

    const [displayedHero, setDisplayedHero] = useState(hero);
    const [heroBlurred, setHeroBlurred] = useState(false);
    const heroKeyRef = useRef(heroKey);
    const heroTimerRef = useRef(null);

    useEffect(() => {
        if (heroKeyRef.current === heroKey) return;
        heroKeyRef.current = heroKey;
        setHeroBlurred(true);
        clearTimeout(heroTimerRef.current);
        heroTimerRef.current = setTimeout(() => {
            setDisplayedHero(hero);
            setHeroBlurred(false);
        }, 220);
        return () => clearTimeout(heroTimerRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [heroKey]);

    const openSocial = (name, url) => {
        setToast(`Opening ${name}\u2026`);
        window.open(url, "_blank", "noopener,noreferrer");
    };

    const handlePay = (method) => {
        setToast(
            method === "guest"
                ? `Redirecting to guest checkout for PKR ${amount || "0.00"}\u2026`
                : `Opening crypto wallet connect for PKR ${amount || "0.00"}\u2026`
        );
    };

return (
    <div
        className=" flex items-center  min-h-screen w-full py-10 pl-8 ov overflow-x-hidden"
        style={{
            background:
                "radial-gradient(1200px 600px at 20% 20%, #2a1454 0%, #120a24 45%, #0a0714 100%)",
            fontFamily:
                "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            direction: language === "ar" ? "rtl" : "ltr",
        }}
    >

        <div className="grid grid-cols-6 grid-rows-5 gap-4 ">
            {/*LEFT: profile card (tall) */}
            <div className=" bg-white rounded-3xl !w-100 shadow-xl overflow-hidden flex flex-col justify-between col-span-2 row-span-4">
                <div
                    className="h-28 relative shrink-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "linear-gradient(135deg, rgba(236,31,143,0.55) 0%, rgba(90,47,168,0.55) 70%, rgba(58,31,122,0.6) 100%), url('/bgf.jpg')",
                    }}
                >
                    <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 130" preserveAspectRatio="xMidYMid slice">
                        <circle cx="90" cy="30" r="1.6" fill="#fff" />
                        <circle cx="150" cy="55" r="1.6" fill="#fff" />
                        <circle cx="210" cy="20" r="1.6" fill="#fff" />
                        <circle cx="260" cy="70" r="1.6" fill="#fff" />
                        <circle cx="320" cy="35" r="1.6" fill="#fff" />
                        <circle cx="60" cy="80" r="1.6" fill="#fff" />
                        <circle cx="180" cy="90" r="1.6" fill="#fff" />
                        <circle cx="290" cy="15" r="1.6" fill="#fff" />
                    </svg>
                    <div className="absolute -bottom-10 left-6 rounded-4xl shadow-xl overflow-hidden ring-4 ring-white" style={{ width: 120, height: 110 }}>
                        <img
                            src="/profile.jpg"
                            alt="Sarfaraz Ahmed"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <div className="pt-13 px-5 pb-5 flex-1 flex flex-col">
                    <span className="self-start bg-emerald-500 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md mt-2 mb-2">
                        {t.personal}
                    </span>

                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
                        Sarfaraz Ahmed
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#7c3aed"><path d="M12 2l2.4 2.1 3.1-.5 1 3 2.9 1.4-.9 3.1 1.6 2.6-2.3 2.2.4 3.1-3.1.4-1.6 2.7-2.9-1.2-2.9 1.2-1.6-2.7-3.1-.4.4-3.1-2.3-2.2 1.6-2.6-.9-3.1 2.9-1.4 1-3 3.1.5z" /><path d="M9.8 12.2l1.7 1.7 3.2-3.4" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </h2>
                    <p className="text-slate-400 text-sm mb-2.5">@ahmed</p>

                    {/* Country Badge (Static) */}
                    <div className="inline-flex items-center gap-1.5 bg-slate-100 rounded-lg px-2.5 py-1 text-sm font-medium text-slate-700 mb-3.5 select-none w-fit">
                        <Flag code={selectedCountry[0]} />
                        {selectedCountry[1]}
                    </div>

                    <button
                        onClick={() => setToast("Opening Sarfaraz's full profile\u2026")}
                        className="w-full py-2.5 rounded-xl font-semibold text-white text-sm mb-4 transition-colors bg-violet-600 hover:bg-violet-700"
                    >
                        {t.viewProfile}
                    </button>

                    <div className="flex items-center justify-between border border-slate-200 rounded-xl px-3 py-2.5 mb-2">
                        <span className="flex items-center gap-1.5 bg-violet-100 text-violet-700 text-xs font-bold px-2 py-1 rounded-md">
                            Rs PKR
                        </span>
                        <input
                            value={amount}
                            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
                            placeholder="0.00"
                            className="text-right outline-none text-slate-500 text-sm w-24 bg-transparent"
                            aria-label={t.enterAmount}
                        />
                    </div>
                    <div className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                        PKR {amount || "0.00"}
                    </div>

                    <div className="mt-auto space-y-2.5">
                        <PayButton
                            active={hoverMethod === "guest"}
                            onMouseEnter={() => setHoverMethod("guest")}
                            onMouseLeave={() => setHoverMethod(null)}
                            onClick={() => handlePay("guest")}
                            icon={<Wallet size={15} />}
                            label={t.payGuest}
                        />
                        <PayButton
                            active={hoverMethod === "crypto"}
                            onMouseEnter={() => setHoverMethod("crypto")}
                            onMouseLeave={() => setHoverMethod(null)}
                            onClick={() => handlePay("crypto")}
                            icon={<Coins size={15} />}
                            label={t.payCrypto}
                        />
                    </div>
                </div>
            </div>

            {/* ---------------- RIGHT: payment info card (compact, h-fit) ---------------- */}
            <div className="bg-white rounded-3xl !w-[1000px] -ml-15 shadow-xl p-6 relative overflow-visible   col-span-4 row-span-3 col-start-3">
                <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="max-w-3xl">
                        <h1
                            className="text-lg font-bold text-violet-700 leading-snug"
                            style={{
                                filter: heroBlurred ? "blur(9px)" : "blur(0px)",
                                opacity: heroBlurred ? 0 : 1,
                                transform: heroBlurred ? "translateY(-4px)" : "translateY(0px)",
                                transition:
                                    "filter 260ms cubic-bezier(.4,0,.2,1), opacity 260ms cubic-bezier(.4,0,.2,1), transform 260ms cubic-bezier(.4,0,.2,1)",
                            }}
                        >
                            {displayedHero.title}
                        </h1>
                        <p
                            className="text-slate-400 text-xs mt-1.5"
                            style={{
                                filter: heroBlurred ? "blur(9px)" : "blur(0px)",
                                opacity: heroBlurred ? 0 : 1,
                                transform: heroBlurred ? "translateY(-4px)" : "translateY(0px)",
                                transition:
                                    "filter 260ms cubic-bezier(.4,0,.2,1) 40ms, opacity 260ms cubic-bezier(.4,0,.2,1) 40ms, transform 260ms cubic-bezier(.4,0,.2,1) 40ms",
                            }}
                        >
                            {displayedHero.subtitle}
                        </p>
                    </div>

                    {/* Logo Image Here */}
                    <div className="flex items-center shrink-0">
                        <img 
                            src="https://my.insta-pay.ch/assets/instapay_black-DpLr2rI2.svg" 
                            alt="InstaPay Logo" 
                            className="h-8 w-auto object-contain size-7 w-0.5" 
                        />
                    </div>
                </div>

                <div className="mb-4">
                    <h3 className="text-2xl font-bold text-slate-900">Hello Sarfaraz Ahmed</h3>
                    <p className="text-slate-500 text-sm mt-1">Pay via QR, guest checkout, or crypto — settles instantly.</p>
                </div>

                <div className="flex flex-col md:flex-row gap-5">
                    <div className="shrink-0 w-fit">
                        <div className="border border-violet-200 rounded-xl p-2.5 pb-0 overflow-hidden">
                            <QrGraphic seed={`LOLOLOL1-${country}-${amount}`} size={150} />
                        </div>
                        <div className="bg-violet-600 text-white text-center text-[11px] font-bold py-1.5">LOLOLOL1</div>
                        <div className="border border-t-0 border-violet-200 rounded-b-xl text-center text-[11px] font-semibold text-slate-700 py-1.5">
                            ahmed
                        </div>
                    </div>

                    <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 text-base mb-3">{t.howTo}</h4>
                        <ol className="space-y-3 text-sm leading-relaxed text-slate-600">
                            <li>1. {t.step1}</li>
                            <li>
                                <div className="mb-2">
                                    2. {t.step2} <span className="font-bold text-slate-900">“ Hi ”</span> {t.step2b}{" "}
                                    <span className="font-bold text-slate-900">@instapay_swiss</span> and select{" "}
                                    <span className="font-bold text-slate-900">QR QuickPay</span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => openSocial("Instagram", "https://instagram.com/instapay_swiss")}
                                        className="flex items-center gap-1.5 bg-violet-600 hover:bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                                    >
                                        <Instagram size={13} /> Open Instagram
                                    </button>
                                    <button
                                        onClick={() => openSocial("Telegram", "https://t.me/instapay_swiss")}
                                        className="flex items-center gap-1.5 bg-violet-600 hover:bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                                    >
                                        <Send size={13} /> Open Telegram
                                    </button>
                                   <button
    disabled
    type="button"
    tabIndex={-1}
    className="flex items-center gap-1.5 bg-violet-300 text-white text-xs font-semibold px-3 py-1.5 rounded-lg pointer-events-none select-none"
>
    <MessageCircle size={13} /> Open Whatsapp
</button>
                                </div>
                            </li>
                            <li>
                                3. {t.step3} <span className="font-bold text-slate-900">Alphanumeric code LOLOLOL1</span> {t.step3b}{" "}
                                <span className="font-bold text-slate-900">Scan the QR Code</span>
                            </li>
                            <li>4. {t.step4}</li>
                        </ol>
                    </div>
                </div>
                {/* Language selector */}
                <div className="absolute top-4 right-4 md:static md:mt-5 md:flex md:justify-end" ref={languageRef}>
                    <div className="relative">
                        <button
                            onClick={() => setLanguageOpen((v) => !v)}
                            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 transition-colors rounded-full px-3 py-1.5 text-[11px] font-semibold text-slate-600"
                        >
                            <Flag code={selectedLanguage[0]} />
                            {selectedLanguage[1].toUpperCase()}-{selectedLanguage[0]}
                        </button>

                        {languageOpen && (
                            <div className="absolute z-30 top-full mt-2 right-0 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2.5">
                                <button
                                    onClick={() => {
                                        setLanguage(selectedLanguage[1]);
                                        setLanguageOpen(false);
                                    }}
                                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl mb-1 text-sm font-semibold text-white"
                                    style={{ background: "linear-gradient(135deg,#5a2fa8,#ec1f8f)" }}
                                >
                                    <Flag code={selectedLanguage[0]} />
                                    {selectedLanguage[2]}
                                </button>
                                {visibleLanguages
                                    .filter((l) => l[1] !== selectedLanguage[1])
                                    .map(([flagCode, code, name]) => (
                                        <button
                                            key={code}
                                            onClick={() => {
                                                setLanguage(code);
                                                setLanguageOpen(false);
                                                setShowAllLanguages(false);
                                            }}
                                            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-slate-100 transition-colors"
                                        >
                                            <Flag code={flagCode} />
                                            {name}
                                        </button>
                                    ))}
                                {!showAllLanguages && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setShowAllLanguages(true);
                                        }}
                                        className="w-full text-center text-violet-600 text-sm font-semibold py-2 hover:underline"
                                    >
                                        {t.seeMore} →
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>

        <Toast message={toast} onDone={() => setToast("")} />
    </div>
);


}