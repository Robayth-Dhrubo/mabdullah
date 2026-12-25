import { d as saveLanguage, i as isLocale, o as localeNames, r as direction, s as localePath, t as allLocales } from "./language-GJ7Ijbtb.mjs";
import { i as useLocale, n as useDeviceStatus, o as useT } from "./i18n-C_OfvFpK.mjs";
import { m as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { N as Earth, f as RotateCw } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/language-picker-j4PQV0qS.js
var import_jsx_runtime = require_jsx_runtime();
function LanguagePicker({ compact = false }) {
	const locale = useLocale();
	const t = useT();
	const path = useRouterState({ select: (state) => state.location.pathname + state.location.searchStr });
	const label = t("Language");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "relative inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-current/25 px-3 text-sm font-semibold hover:underline focus-within:ring-2 focus-within:ring-cyan " + (compact ? "border-0 px-2" : ""),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, {
				"aria-hidden": true,
				className: "size-4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				lang: locale,
				children: compact ? locale.toUpperCase() : localeNames[locale]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				translate: "no",
				"aria-label": label,
				title: label,
				className: "absolute inset-0 h-full w-full cursor-pointer opacity-0",
				value: locale,
				onChange: (event) => {
					const code = event.currentTarget.value;
					if (!isLocale(code)) return;
					saveLanguage(code);
					location.assign(localePath(path, code) + location.hash);
				},
				children: allLocales.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: code,
					lang: code,
					dir: "auto",
					children: localeNames[code]
				}, code))
			})
		]
	});
}
var notices = {
	en: [
		"Download the browser’s language pack to translate this page",
		"Some text is in the original language. Use your browser’s Translate option for the rest.",
		"Automatic translation. Check the original circular before applying."
	],
	bn: [
		"অনুবাদের জন্য ব্রাউজারের ভাষা প্যাক ডাউনলোড করুন",
		"কিছু লেখা মূল ভাষায় আছে। বাকি অংশের জন্য ব্রাউজারের অনুবাদ সুবিধা ব্যবহার করুন।",
		"স্বয়ংক্রিয় অনুবাদ। আবেদনের আগে মূল বিজ্ঞপ্তি যাচাই করুন।"
	],
	ar: [
		"نزّل حزمة اللغة في المتصفح للترجمة",
		"بعض النصوص بلغتها الأصلية. استخدم الترجمة في المتصفح لقراءة بقية الصفحة.",
		"ترجمة آلية. راجع الإعلان الأصلي قبل التقديم."
	],
	fr: [
		"Télécharger le module linguistique du navigateur",
		"Une partie du texte reste dans la langue d’origine. Utilisez la traduction du navigateur pour la suite.",
		"Traduction automatique. Consultez l’offre originale avant de postuler."
	],
	ja: [
		"ブラウザの言語パックをダウンロード",
		"一部は原文で表示されています。ブラウザの翻訳機能をご利用ください。",
		"自動翻訳です。応募前に元の求人情報をご確認ください。"
	],
	pt: [
		"Baixar o pacote de idiomas do navegador",
		"Parte do texto está no idioma original. Use a tradução do navegador para ler o restante.",
		"Tradução automática. Confira a vaga original antes de se candidatar."
	],
	es: [
		"Descargar el paquete de idioma del navegador",
		"Parte del texto está en el idioma original. Usa el traductor del navegador para leer el resto.",
		"Traducción automática. Consulta la oferta original antes de postularte."
	],
	sw: [
		"Pakua kifurushi cha lugha cha kivinjari",
		"Baadhi ya maandishi yako katika lugha asili. Tumia tafsiri ya kivinjari kusoma yaliyobaki.",
		"Tafsiri ya kiotomatiki. Hakiki tangazo asili kabla ya kutuma ombi."
	],
	hi: [
		"ब्राउज़र का भाषा पैक डाउनलोड करें",
		"कुछ पाठ मूल भाषा में है। बाकी पढ़ने के लिए ब्राउज़र के अनुवाद का उपयोग करें।",
		"स्वचालित अनुवाद। आवेदन से पहले मूल विज्ञापन जाँचें।"
	],
	ur: [
		"براؤزر کا زبان پیک ڈاؤن لوڈ کریں",
		"کچھ متن اصل زبان میں ہے۔ باقی پڑھنے کے لیے براؤزر کا ترجمہ استعمال کریں۔",
		"خودکار ترجمہ۔ درخواست سے پہلے اصل اشتہار دیکھیں۔"
	]
};
function TranslationNotice() {
	const { status, download } = useDeviceStatus();
	const locale = useLocale();
	const t = useT();
	if (status === "idle" || status === "working") return null;
	const showButton = status === "pack" || status === "retry";
	const index = showButton ? 0 : status === "fallback" ? 1 : 2;
	const message = notices[locale]?.[index] ?? t(notices.en[index]);
	const language = message === notices.en[index] ? "en" : locale;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-ink px-4 py-2 text-center text-xs leading-relaxed text-white",
		lang: language,
		dir: direction(language),
		role: "status",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
				lang: locale,
				children: localeNames[locale]
			}),
			" · ",
			showButton ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "font-semibold text-cyan underline underline-offset-2",
				onClick: download,
				children: [status === "retry" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, {
					className: "me-1 inline size-3.5",
					"aria-hidden": true
				}), message]
			}) : message
		]
	});
}
//#endregion
export { TranslationNotice as n, LanguagePicker as t };
