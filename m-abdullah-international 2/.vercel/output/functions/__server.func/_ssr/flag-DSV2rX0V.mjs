import { m as hubs } from "./site-nav-K9KHstmZ.mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as slugify } from "./utils-BYq9y-mj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/flag-DSV2rX0V.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Projection and highlighted-country dots for the homepage route map.
*
* Generated from Natural Earth 1:110m country outlines (public domain) on an
* equirectangular projection. The base land dots live in
* src/assets/route-map-land.svg; destination countries and Bangladesh are kept
* here so the page can highlight them individually.
*/
var MAP_VIEW = {
	lonMin: -20,
	lonMax: 130,
	latMin: -14,
	latMax: 68,
	scale: 10,
	width: 1500,
	height: 820
};
var countryDots = {
	Lithuania: "M425 118.8h0M437.5 118.8h0M450 118.8h0M431.3 131.3h0M443.8 131.3h0M456.3 131.3h0",
	Romania: "M431.3 206.3h0M443.8 206.3h0M456.3 206.3h0M468.8 206.3h0M412.5 218.8h0M425 218.8h0M437.5 218.8h0M450 218.8h0M462.5 218.8h0M475 218.8h0M418.8 231.3h0M431.3 231.3h0M443.8 231.3h0M456.3 231.3h0M468.8 231.3h0M481.3 231.3h0",
	Italy: "M300 218.8h0M312.5 218.8h0M325 218.8h0M268.8 231.3h0M281.3 231.3h0M293.8 231.3h0M306.3 231.3h0M318.8 231.3h0M312.5 243.8h0M325 243.8h0M318.8 256.3h0M331.3 256.3h0M343.8 256.3h0M337.5 268.8h0M350 268.8h0M362.5 268.8h0M293.8 281.3h0M356.3 281.3h0M362.5 293.8h0M331.3 306.3h0M343.8 306.3h0",
	Serbia: "M400 218.8h0M393.8 231.3h0M406.3 231.3h0M400 243.8h0M412.5 243.8h0M425 243.8h0M418.8 256.3h0",
	Kyrgyzstan: "M918.8 256.3h0M931.3 256.3h0M943.8 256.3h0M956.3 256.3h0M968.8 256.3h0M981.3 256.3h0M993.8 256.3h0M925 268.8h0M937.5 268.8h0M950 268.8h0M962.5 268.8h0M975 268.8h0M906.3 281.3h0M918.8 281.3h0M931.3 281.3h0",
	Albania: "M400 268.8h0",
	Libya: "M318.8 356.3h0M331.3 356.3h0M343.8 356.3h0M406.3 356.3h0M418.8 356.3h0M312.5 368.8h0M325 368.8h0M337.5 368.8h0M350 368.8h0M362.5 368.8h0M412.5 368.8h0M425 368.8h0M437.5 368.8h0M306.3 381.3h0M318.8 381.3h0M331.3 381.3h0M343.8 381.3h0M356.3 381.3h0M368.8 381.3h0M381.3 381.3h0M393.8 381.3h0M406.3 381.3h0M418.8 381.3h0M431.3 381.3h0M443.8 381.3h0M300 393.8h0M312.5 393.8h0M325 393.8h0M337.5 393.8h0M350 393.8h0M362.5 393.8h0M375 393.8h0M387.5 393.8h0M400 393.8h0M412.5 393.8h0M425 393.8h0M437.5 393.8h0M306.3 406.3h0M318.8 406.3h0M331.3 406.3h0M343.8 406.3h0M356.3 406.3h0M368.8 406.3h0M381.3 406.3h0M393.8 406.3h0M406.3 406.3h0M418.8 406.3h0M431.3 406.3h0M443.8 406.3h0M300 418.8h0M312.5 418.8h0M325 418.8h0M337.5 418.8h0M350 418.8h0M362.5 418.8h0M375 418.8h0M387.5 418.8h0M400 418.8h0M412.5 418.8h0M425 418.8h0M437.5 418.8h0M306.3 431.3h0M318.8 431.3h0M331.3 431.3h0M343.8 431.3h0M356.3 431.3h0M368.8 431.3h0M381.3 431.3h0M393.8 431.3h0M406.3 431.3h0M418.8 431.3h0M431.3 431.3h0M443.8 431.3h0M325 443.8h0M337.5 443.8h0M350 443.8h0M362.5 443.8h0M375 443.8h0M387.5 443.8h0M400 443.8h0M412.5 443.8h0M425 443.8h0M437.5 443.8h0M381.3 456.3h0M393.8 456.3h0M406.3 456.3h0M418.8 456.3h0M431.3 456.3h0M443.8 456.3h0M412.5 468.8h0M425 468.8h0M437.5 468.8h0",
	Jordan: "M556.3 356.3h0M581.3 356.3h0M562.5 368.8h0M556.3 381.3h0",
	"Saudi Arabia": "M575 368.8h0M587.5 368.8h0M600 368.8h0M612.5 368.8h0M568.8 381.3h0M581.3 381.3h0M593.8 381.3h0M606.3 381.3h0M618.8 381.3h0M631.3 381.3h0M550 393.8h0M562.5 393.8h0M575 393.8h0M587.5 393.8h0M600 393.8h0M612.5 393.8h0M625 393.8h0M637.5 393.8h0M650 393.8h0M662.5 393.8h0M675 393.8h0M568.8 406.3h0M581.3 406.3h0M593.8 406.3h0M606.3 406.3h0M618.8 406.3h0M631.3 406.3h0M643.8 406.3h0M656.3 406.3h0M668.8 406.3h0M681.3 406.3h0M575 418.8h0M587.5 418.8h0M600 418.8h0M612.5 418.8h0M625 418.8h0M637.5 418.8h0M650 418.8h0M662.5 418.8h0M675 418.8h0M687.5 418.8h0M700 418.8h0M581.3 431.3h0M593.8 431.3h0M606.3 431.3h0M618.8 431.3h0M631.3 431.3h0M643.8 431.3h0M656.3 431.3h0M668.8 431.3h0M681.3 431.3h0M693.8 431.3h0M706.3 431.3h0M587.5 443.8h0M600 443.8h0M612.5 443.8h0M625 443.8h0M637.5 443.8h0M650 443.8h0M662.5 443.8h0M675 443.8h0M687.5 443.8h0M700 443.8h0M712.5 443.8h0M593.8 456.3h0M606.3 456.3h0M618.8 456.3h0M631.3 456.3h0M643.8 456.3h0M656.3 456.3h0M668.8 456.3h0M681.3 456.3h0M693.8 456.3h0M706.3 456.3h0M718.8 456.3h0M731.3 456.3h0M743.8 456.3h0M600 468.8h0M612.5 468.8h0M625 468.8h0M637.5 468.8h0M650 468.8h0M662.5 468.8h0M675 468.8h0M687.5 468.8h0M700 468.8h0M712.5 468.8h0M725 468.8h0M737.5 468.8h0M750 468.8h0M606.3 481.3h0M618.8 481.3h0M631.3 481.3h0M643.8 481.3h0M656.3 481.3h0M668.8 481.3h0M681.3 481.3h0M693.8 481.3h0M706.3 481.3h0M718.8 481.3h0M731.3 481.3h0M743.8 481.3h0M625 493.8h0M637.5 493.8h0M650 493.8h0M662.5 493.8h0M675 493.8h0M687.5 493.8h0M631.3 506.3h0M656.3 506.3h0M668.8 506.3h0",
	Oman: "M762.5 418.8h0M762.5 443.8h0M775 443.8h0M756.3 456.3h0M768.8 456.3h0M781.3 456.3h0M793.8 456.3h0M762.5 468.8h0M775 468.8h0M787.5 468.8h0M756.3 481.3h0M768.8 481.3h0M725 493.8h0M737.5 493.8h0M750 493.8h0M762.5 493.8h0M731.3 506.3h0M743.8 506.3h0",
	Bangladesh: "M1087.5 418.8h0M1093.8 431.3h0M1106.3 431.3h0M1118.8 431.3h0M1087.5 443.8h0M1100 443.8h0M1093.8 456.3h0M1118.8 456.3h0",
	"United Arab Emirates": "M756.3 431.3h0M725 443.8h0M737.5 443.8h0M750 443.8h0",
	Malaysia: "M1362.5 618.8h0M1375 618.8h0M1206.3 631.3h0M1218.8 631.3h0M1231.3 631.3h0M1356.3 631.3h0M1368.8 631.3h0M1381.3 631.3h0M1212.5 643.8h0M1225 643.8h0M1337.5 643.8h0M1350 643.8h0M1231.3 656.3h0M1318.8 656.3h0M1331.3 656.3h0M1343.8 656.3h0M1312.5 668.8h0"
};
var aliases = {
	AE: ["UAE"],
	BA: ["Bosnia"],
	BN: ["Brunei Darussalam"],
	CD: [
		"DR Congo",
		"Democratic Republic of the Congo",
		"DRC"
	],
	CG: ["Republic of the Congo", "Congo"],
	CI: ["Ivory Coast"],
	CZ: ["Czech Republic"],
	GB: [
		"UK",
		"Great Britain",
		"Britain",
		"England"
	],
	HK: ["Hong Kong"],
	KR: [
		"Republic of Korea",
		"Korea South",
		"Korea Republic of"
	],
	KP: ["Democratic People's Republic of Korea"],
	LA: ["Lao PDR"],
	MK: ["Macedonia"],
	MM: ["Myanmar", "Burma"],
	MO: ["Macau", "Macao"],
	NL: ["Holland"],
	NZ: ["Aotearoa"],
	PS: ["Palestine"],
	RU: ["Russian Federation"],
	SA: ["KSA"],
	SZ: ["Swaziland"],
	TR: ["Turkey"],
	US: ["United States of America"],
	VN: ["Viet Nam"]
};
var key = (value) => slugify(value.replace(/&/g, " and ")).replaceAll("-", "");
var lookup = /* @__PURE__ */ new Map();
var mapCountryNames = [];
for (const [code, iso3, name, lon, lat] of hubs) {
	if (code === "BD") continue;
	mapCountryNames.push(name);
	const hub = {
		code,
		name,
		location: [lon, lat]
	};
	for (const label of [
		name,
		slugify(name),
		code,
		iso3,
		...aliases[code] ?? []
	]) lookup.set(key(label), hub);
}
/** Staff can keep a custom display name and use an ISO code as the key. */
function countryHub(name, slug = "") {
	return lookup.get(key(name)) ?? lookup.get(key(slug));
}
var destinationRegions = [
	"Gulf",
	"Middle East",
	"North Africa",
	"Europe",
	"Central Asia",
	"Southeast Asia",
	"South Asia",
	"East Asia",
	"Asia",
	"Africa",
	"North America",
	"South America",
	"Oceania"
];
function coordinates([lon, lat]) {
	return [(lon - MAP_VIEW.lonMin) * MAP_VIEW.scale, (MAP_VIEW.latMax - lat) * MAP_VIEW.scale];
}
/** Keep the original frame until a published hub needs more room. All layers
* share one uniform scale so each route still meets its pin after zooming out. */
function routeLayout(destinations) {
	const points = destinations.flatMap((d) => {
		if (!d.active || d.isTarget) return [];
		const hub = countryHub(d.name, d.slug);
		return hub ? [{
			...d,
			hub
		}] : [];
	});
	const { width, height, scale: units } = MAP_VIEW;
	let left = 0, top = 0, right = width, bottom = height;
	for (const { hub } of points) {
		const [x, y] = coordinates(hub.location);
		left = Math.min(left, x - 95);
		top = Math.min(top, y - 95);
		right = Math.max(right, x + 95);
		bottom = Math.max(bottom, y + 95);
	}
	const scale = Math.min(width / (right - left), height / (bottom - top));
	const dx = (width - (left + right) * scale) / 2;
	const dy = (height - (top + bottom) * scale) / 2;
	const project = (location) => {
		const [x, y] = coordinates(location);
		return [dx + x * scale, dy + y * scale];
	};
	const [x, y] = project([-180, 90]);
	return {
		project,
		scale,
		origin: project([90.4, 23.8]),
		world: scale < 1 ? {
			x,
			y,
			width: 360 * units * scale,
			height: 180 * units * scale
		} : null,
		dotTransform: "translate(" + dx + " " + dy + ") scale(" + scale + ")",
		plotted: points.map(({ name, slug, region, hub }) => ({
			name,
			slug,
			region,
			canonical: hub.name,
			point: project(hub.location)
		}))
	};
}
function routeTo([x1, y1], [x2, y2]) {
	const lift = Math.hypot(x2 - x1, y2 - y1) * .28;
	const controlY = Math.max(30, (y1 + y2) / 2 - lift);
	return `M${x1} ${y1} Q${(x1 + x2) / 2} ${controlY} ${x2} ${y2}`;
}
var ae_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAFVBMVEX/AABAViMAcy//v7////9AAAEAAAGXdaJKAAAATklEQVRo3u3NSQ0AMAgAMHb6lzwLPHiQpTXQiKwxS6VfsVgsFovFYrFYLBZ3jtcuJRaLxWKxWCwWi8XiL+JzS4nFYrFYLBaLxWKxuHH8AAElbr8+klS5AAAAAElFTkSuQmCC";
/**
* Keep the original flag artwork and use Unicode flags for additional countries.
*/
var flags = {
	"Saudi Arabia": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAjVBMVEUWXTEjZjwcYTZ6o4pViWkqa0JmlXjx9fNJgF5dj3BynYKivqyZuKU7d1Kyybvl7ehMgmGGq5TE1sru8/CAp4/e6OL+/v6qxLOOsJs0ckxDfFnq8Ozv9PGRsp7N3NPX49u5zsH2+ff5+/kwb0hfkHKlwK/i6+Xz9/S80cT8/f3j6+bQ39bd5+Hp8Oz6+/psu3MvAAAEsElEQVRo3u2Y3XKjOBCFj4QkDAiMGHL4sUGGBOyMk7z/423Jma3d2pqqrWVm52b47lAhn+5Wd6sNsLOzs7Ozs7Oz83sivrcoIwBKGw0ttPpfdGV8QJIisxZ5ocOKPZZwQaxSX2odP6VsZCSQtNARui68oiF7oPwxZRfBnZCdaz1wCAujVdoOsjBesyjJhrxMDQ7M61i4BkB36s1RpvMzYLaHQ/W9o7vAH2ueHgtz3wAtbQJfidj3Bc8xX7CojFHBHuj4xdE5WqWLVWyTPQARLSvmnhmpgP7Y5Cv0xAXIRrRXKdZzxRGRsGxuHAExcWBseF6yG+024aHDSseCac2SVsBMN5lTRPFTBtgVHUuUr185QiKibmhlsNVzVKS6L7xsE7amK45mtjTyWJ8tWl56yMlcsuYGjHyWLIxtyeygEsM8ogmVsJAFpgKNezxv8diayKu3Yr2JrBgvyPPOSzQTjWVTkPeR47WF51jzVNIoOggxNiPfMI5QhtE24ehUGb/EJNe1WnxI2blBd/TSkLTqlbGuJXLOIume6TQbNP5s9cRyOQE9s23CPak8yTtJU89h6VmG8jalqyJA1WVrJPDOFpBscPQwpETG95YSmtU2YaRWZiSh2hwJHx0kF1kjnzyg60jBkw1w40cPHCvcJiC6hvyiZwfEx43CAXWjFNmtz3lTsuqvHekKKugrTc6KM5Ax1NH4hiEY9yxbw5Ghpu8fm2X75eKoFzLOyOrC6QNvtEmoY6Fx4GU6AY4NDS5XGB6AbhwT2jGEv/iM0gba18lGzE9DwW+MyK9Wvr+Fk26+kiFxU5anVS5ETwNzLbqStuMkYJlv0x2ug9aG+ZXklcUYaSMAW6GhNKdgR/UCwLBMGVkKQYcqUWtOixMzuBDvDWgngDGhcPdhjF4TqIcD1iNiG2R9WwdSKviTo8Y19EgxhzoaZyYpt19SgiYUcD4rGqgKEmpuQtH8hVd8QUJLDV+EPVXOBcX1+G64+X4SEU0P5N4bJkDRpWZ+zZGy0n1iP4VdEMZoqeVYoLPCaWYoroZ2o7DoYKp57PthYnILhdm3nnSApwdUaCxrk2oVbCojalM1uLOBokWxomo2htrliMbl4ZVVfAot842hTOwjm9/itH9cuOrhmFvz4WbCISyeNZoIXbYxuUYN96GXmd4czjSQ9cSTCnX71HkuccikTgFJLADz6spLLb0tz+RZI9hiuW0S+KJyw6qXos+Ch4fQt73IC37Jkb+RH4OQ3vamTMJQ8iT1nCv2eF6KXIWb2fC+LbOOH0Z+JV8n8mQw8DR04Vh5DAEU7UpadPPFAIeRcwkU03z+3KrXXrTz1vvY3QXyKrSrWsBliQzpzTn7sw/mSfc5AffkMYRWPxrlY+tpODNOt+l+Q2j590f9vWM7JN/e+bNFavniko2j3s7Ozs7Ozs4PIX/Cb2xBH3/w89Y/UcVih2FwtRts1hTV6NfT+7qu/n6/j1V1KTI7uCg1JrZ9p0Xe/TTlduZ/YuOQ9x26qKnu1a1ogm91HaVpakz6SV3XwyMSRXWdzufH36mfG/F/J456E/U3Xn+18N1X1eifwpeJX8vnJCz3wXZnZ2dnZ2dn53fnD2QQaerXsyKgAAAAAElFTkSuQmCC",
	"United Arab Emirates": ae_default,
	UAE: ae_default,
	Qatar: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAANlBMVEX////o0djKlaSrWHGQIEKNGz369ffhwsvChZikSWTw4eXRpLGzZ36VK0uNHD706ezVrLigQV0SRr9oAAAAzElEQVRo3u2XUQqDMBQE01qrtmrr/S8rgh/5qhbcDEn2XWBg2R2SEH7e7d48WsmFw3t2/YCAt3u9xwkBC1I/D7449b/Bcx1Rf75AuZg5YQKp1lxIudA5CVLPAGxzacE2V0owVi50TlHq6Z8+NpccbHMVHvV+Nf8WFwpscwnBNlfhUZPlQuckSD0DsM2lBdtcKcFYudA5Ran7t6gF21wFg2lz+bcIgG0uIdjmKjxqslzonASpZwC2ubRgmyslGCsXOqcodf8WtWCb64JbAdWFlIV9gwUhAAAAAElFTkSuQmCC",
	Oman: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAgVBMVEXvLSnzZmT////wOTXxUE36x8bvNTHvMS35sa/yWFX++PjxR0T4qaf80M795uX82dj4oZ/zYV7++Pf3l5T+7+/+9PT719b+8fHwQj76wL/84OD3kI70d3X5t7X83d31ioj86Of83Nv96ur95+f0cG71gX3++/vPOil1XyewRygAkCULhGcpAAABcklEQVRo3u3W2U6EMBSA4XKgFLrADNCCLIODjNv7P6Apo4Zo4lz1xOj5L6Dh5gttWRi7UQRhuuX+XTi+nhKeXAcpEiyyTc4lyNwPlMa6Y242r4BC+fstD1jwsao3udnmOLMKbXO51s9xDp3H7B3ero4q549twlja2wTxcTJyYGwwI2MaJsznOLcnVbvezfl9qzBhxrnh1srMmN0Nh4VFHMcxS1xpAICfXYwF93406bptpJVLM9eTlFLy8PDiR4sZSwkA8qScP0MZHp6WZXlYu1yUfqrTKBmqqqomjM2VRvm6jtrP+QXz68R3VwZM+DjJjwttG+F+j49zdpKyz6LCrsh/IDOU/o2lzo8XVLgG020D5aDGg1MN/OOF1Rk4CCR4LEB//maxNIMmQoEHgFLsFlacAGYEeIL9qr6vOOjgsDBasK+JITz8Y/8PpiiKoiiKoiiKoqjvPT2H6Sb88homggkmmGCCCSaYYIIJJphggn8x/AYeKOER43/e/AAAAABJRU5ErkJggg==",
	Kuwait: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAaVBMVEUAQRQAwzoA2UEAAAEADgUAgicAPxT+//4DAwQGBgcHBwgKCgsLCwwNDQ4PDxAQEBETExQWFhcXFxgYGBkbGxz//f0eAwezEiPzGDBhChTnFy5RCBHiFi0YAgapESEXAganECHfFiyjECAKFuOCAAABT0lEQVRo3u3P2U5CQRCE4ZFRjii4gyOLB33/hzQaCByYpSfpqk5k6rIv+svv3NXIZM5f3xjB3ptE/8Im0X+wRfQO5kfvYXr0ASZHH8Hc6AHMjB7CxOhTmBZ9BrOiIzAnOgZTouMwIToB46OTMDo6DXs/RkbnYGh0FkZGF2BcdAmGRZdhULQAxkSLYES0DAZES2H1aDGsHV0B60bXwN53emtwdrdW8KTBLPjOCr5v8L+Hp1bwrMEs+MEKfmwwC366OPi5wSz4xQp+bTALfuu6bj6PP6q918CL96C3CvhjqejKYdXcClg3Vwxr50rh1VrdlcCbT31WAiNyBTAmtwyDckswLLcA43KzcA/MzcHQ3DQMzk3C6NwE3G/hbBQm5MZgSm4E5uSewazcU5iWO4SJuQOYmXsEc3MPMDl3D9Nzd/Dqi+8G5/tvAzYEZ5IbQvgB6taLar4JuCcAAAAASUVORK5CYII=",
	Bahrain: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAV1BMVEX////1z9TicH3QGC3OESb66evmiJLSJTj++Pntp6/XPU7zx8zeYG7PFir54OPlgIvRIjX99PXroKjWOUvywMXdWGf43eDjeITQHDD88vPql6HUL0HgaHVDZaufAAAAxElEQVRo3u3W1w3CUBBE0TE5m2iT+q+TAkD87QzCdxs40sred6W3aUbjSf3o00xn8wwsLZarDCxpvdlmYGnX7jOwdDieMrCk8yUES11/zcDS7f4YFNz1FZfsRz+u0O8UOiCZkxl6JELPYvMs3fEXmAJxwhSIG6ZABgJTIPUwBVIPUyAmmAJxwxSIG6ZArKumQKphCqQepkBMMAXihikQN0yBWFdNgVTDFEg9TIGYYArEDVMgbpgCsa6aAqmGKZB6+K8L5AXurY2g8JBtPwAAAABJRU5ErkJggg==",
	Jordan: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAilBMVEXCAABNAAEAAAH8AADEAAD/Ozv/srL/////Cgr/AwP/YmL/Dg7/nJz/Q0P/dnb/NTX/29v/fX3/TU3/Pj7/GBj/5+f/trb/vLz/oqL/+fn/zc3/ubn/Zmb/ExP/gID/7e3/0dH/Xl7/Wlr/bGz/c3P/IyP/a2v/UVH/Li7EIwBNawAAmQC/JgBBcgBRZENPAAABtUlEQVRo3tXX207DMAwG4IDpWrYBZWzAoLBxPhTe//VQx1Tt0KSJ498BX/TGUj/9VtQ6xhwcJilDdJSENkRp6BWcgl7D+nQLa9MbsC69BWvSO7AevQdr0R2wDt0Ja9AWGE9bYTTtgLG0E0bSPTCO7oVRtAeMob1gBO0Jy9PesDQdAMvSQbAkHQjL0cGwFM2AZWgWLEEz4XiaDcfSETBRNsjZFQXH0JEwn46GubQAzKNFYA4tBIfTYnAo7YILJG2O7e8ZjoCpXYnHJ8CB2+DTM6LynGhyAaJt8HR2OcmvhuU1I7QXbR11Nm/aN8EHzJe2wqPbpl3xXA/aAt/dL377ywdVuHisqqdm0lVVhZ+uuFFTlg9mJSatG35eFtl8CmJd8PiF6PUNxLrg9/YBYN3falja/K/+FoHsf199Ei17idbbRAt9oitMokvbx2cdUWw4jmXDsSwTjmdZsATLgGXYYFiKDYTl2CBYkg2AZVlvWJr1hOVZLxjBesAYthdGsT0wjnXCSNYBY1krjGYtMJ7thDXYDliH3YO12B1Yj92CNdkNWJdtYW12DeuzKzgFW9fm6zsFW9c/FcY4EMARDGkAAAAASUVORK5CYII=",
	Libya: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAnFBMVEXlABPnABN7AAoAAAEDAwQbGxw0NDVJSUqmpqbt7e3///8vLzDExMT09PRsbG1EREVUVFWAgICTk5P4+PgPDxArKyzj4+MsLC0wMDHl5eUfHyC/v79PT1DDw8NAQEEcHB2ioqI6OjuMjIyUlJTd3d3S0tIICAlOTk8qKisLCwyoqKjz8/NmZmeLi4sRERJXV1jr6+sZGRoQSiIjnkYOQURtAAACr0lEQVRo3u2WaXPTMBCGV+Te4jopR1JC29BCgXK18P//G5PEkd89UhJnbM0w0oeMrKz22UsrEcURQtj+hu1vNXC+E4B53BtAz3aXFcbPKE7bzwpMKIIbtBGEu9y5BEsjyXHCeAGzjWm1WgIDxZxIzUOlQ2IVGMnSRmWugu0FgwqSf9WhRXG5SctSDa9lIbYaC87owtJfFH8DoS8Y/Dp/qD2uySAG8Bu9k/g6cyLPJu9opjDNM7DWD+DggYMPVsWpTFeB1kfJZFfnNiiyPWT7JGWAJXF/qKF6ZN0TpkBlzeU6vh5QXPY069o3x6RqQVVT0k2HYlfzVB4Bhs4nqlH0KqwCJ+1OyZDpRbKvRLjqbaJl6oTJc6xTS2giwXn0s/VvcDC5jqGS4ZSXBKla1q0jxkfWCwRaNxDVzPQV9gzMnrKgwSHE9GOAcaaaHhYDtBIU1/uk77LKTVOVYNoTlP1Lch+kC4pBnnd0R3unLbPVXMuZCrfyXh902kpMIPlg50o6DEwa7F7UzsXv2G9i4MibuXyBmPq2zxC4vwCPYFfeI2y+XiQa1Es0MjiDMziDE4D7g+Fw0O8cPBpPmJkn41Gn4LOXzFyMz8tyOrs46w48LZhfzV5XX28GXYGnzPx2rtY6AC8K5st3anH5vn3wFTNf68Xl5KZt8IiZV2Z1yVfro/XhdtEaeMzMc7O6ZJ5d313yXWse9yfMH+3ykjfj031r4Bsn0vefV8WGW3w5WM/R4CEz3+LC1+nDN67G98P1NAL/UO52Ah4w81itdRLqZMWV7DilayDJWmZvnuqSSHYt7h4CP3cRODLIJ4B783Wei4fzsvw1u5g3UtH0sVeuHtfn9nFVNlRwwvP2abF46v55e/LI4AzO4AxuDv6daNCfRCODMziDMziDMziDMziD/2PwX3tEeQT6M+HdAAAAAElFTkSuQmCC",
	Italy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAADFBMVEUAkkb////OLDjOKzeVtMbaAAAARUlEQVRo3u3NOQEAAAgEIJ/+na1wowMUoCrUodlM+orFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi5/GB85/N+en4QZ7AAAAAElFTkSuQmCC",
	Romania: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAADFBMVEUAMZwCM5v/3gDeIRAL3+K6AAAARUlEQVRo3u3NOQEAAAgEIJ/+na1wowMUoCrTE9pQ+IrFYrFYLBaLxWKxWCwWi8VisVgsFovFYrFYLBaLxWKxWCwWi7/GB++5RqttgPghAAAAAElFTkSuQmCC",
	Serbia: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAABWVBMVEXFNjy7Ojm6RzfGeDG3VTTFiC3Rmi2FPEGSdDWlODw1T1xtbU1VT1C5RkrBZ2vGc3a5Y2WTb3DEbXS9VFi5TlK5eHnKlJXJtqfJsZK9pXGyjk6RiHDLyMfJqae6PULDR0y5k3bJuLepZy2xaC6nUDGodyvMsmvSyLS8kiqrWTDKh4mqnJGrgSq1eS3X0M+7cjLYxsaviYa4lTnWx5u4hyzMrFTi4NzHmCvWpiy6ZjGujDXARTeub022VkfHVFnz6erSmZurWECwb2mpbDLMoTCXgjlzZjyRTTfLjjPhrS0bSHYMQHYfT4GTa4HkxcfTpqfVtrfCS1DBO0D+/v7j2tq2sbDm5uXU0M3BWjTptS3CbjHY19bKfoHf4N6tUlW0XWCaUlOoPkGpc3S5mJfXv8CzfoCMa4PNXGJ/bYf23+DGlGbimZzotbjSiYvtv8HWb3PmqKrQWV7w2NRHXjNcAAAF+0lEQVRo3u3Z3VfbxhIA8LEs+0KpbNcfiqFriDGyjeMPQWRWpuClxO0lTYsEI0bABic1yeW2TUra//+hR3J7DnnIxz3OkvvAHJ+jtR/804x2V2ML4C7u4i5uPRLaZ4K1ZOKzuHoqnfo8Gf9rbv7zuF8sfHnrqJHJ5r5aWFjI5nMF49bUYsm8Vy4vLn3N5srlRbNSyS3fgrqSu18tL63W1taseqO5pq+vWouNsllU7bYqDxbvteNhp95txoNevbxkb6ilG4ubtfpD62+44cSDWr/hOPV7OYVupd4BcLY2tSn8kMc7iPWwroO+2VCY8/16DyBZLse1btcfujoADDYbmwCJ7XsKMy6Um9+AtlRuRpnWNjfb0dGqx3WobyiEwawPAFZ5OwE7sMbdmra7m7Cit7BdHqqEd9qrRmnVsRxd6Nya4529rFVzat/uJ6wdlS6Abj1qONbcKHV/nbe/487+t9z6ni/dtzqq71Tfz+2s19yaltK0JNe0lF5znNWdR3P/VuxC4lGn02umkzx9MOI85fDUKD1w1mqqXYAaf+y6fOS63HV5MxqNuMtvoSXQnGaTc+72R5y7oxHn3HGcjnoX5hdG/dFA532+8MN2n/d03h99p/wKR/AX2/1Rpzfqu9tzo76b6vG+++WtdAS1dNppO5w3m7zZbDrtNk87n+SLn7wrNvJvRTaOm5+0fnwyQ7wb/ik6rUIGQNs59DLTsyyavjlIwFHuGACGCmEPA0i67oMTQd4QWjaGDzZHbqKFwVAp7CG24PTs8ShEZEOoEIr647MDWBEojhTCQ0Q0IHGuDZYQsQA+YqOnDbT4jDyFsB/DsL7esRqIewVEnHNq61MYC8pgA5GwFc2p09M9xMMsotg9jfqg44AQTWVwPoLFSjydI9REtKeT20SUaCuDPSRE9GMqj4jdf+AMRqeEBVWwjVIQoRnV1sZpROv5SKAkJMyogoNQSCLEPBx7giRDKSUN4fgwGiDDp4rgr9iJvIgAkdkgJuNgxAo+kpQYntCGslKzgCQyiRvj8Xj87OQkPj4XESwuQswrg6tRbbcYlaBlZgqI3lFr7+hnEZLsMmKYVQgTyi5jE6OSsyO4ZZZa84wkVW1SmPFhVQokxsIJZItTuJU9mg+rUtgRrCxjvxqgIJI4Wa4WqzGcv8zOU1wHCtUtJ68qkSSRmCz7vh/BWdvLz9OFRCIZ4jNVcIWJaMUGclIcj40colccj4vPuzIkSV1GRWUZh/IilBhWHuCNOHmBcSVOSNmWuUcyJMItf+MtuIs2YShJKMu4RYTRy594nuf5iEF03JDCJiRBgbrbIgVTeP/mBjJPZBMKQb4yuDCFL7znb20gXbLjUnjK4GVBRALD0subG8j4ZWALQkktdT1XQFFql1n5840NZPLCrFIE59XBhzFs+N2J71f/3kD2L/GoQoQBDRV2mRHMMsTssQERDAljgtKfTndj+IMa+D/gIW2RaRIx+x940hUsKETrCZevFMH/jeCul8EGs/3Sy2cCL59d5lGGW17OxgCXc7O4TwDfFb+Aj+QZpX43qLSAXbATFmbBFnLxVyOHNhq/4SzxbhhXbLM7hKSVM40VYLJKjBXAaOV2HA1elETulSr4dU7f1QbNVEcDKEjGJJNRk73qWAfarr5bEKrg37VeMn12rkU/Wnwp5QWRiB4MaLp7lnT065nc98Fi2OO9FAzOASDu+wiZAaCl4NRJOzBbpd8H4xtdT50nzs40OKaQsZBCKgEcnJ2Dq9f+mM19LyyuNK6fph8PvtkjDKJWKxTGafJsoDtJ+F0hjIegn7uplJsUEoUUQhLuu03uHmja6xnd98P4Jnom4IBWYdRlITFGRa2X0jT4Y7Yp/UEYr0GzOvoQfQz8C/S7uJfotAew8ues7odgvIZeMuGh3UVfoI+2MPS0Npzd/SCMrwGW0UYffSQbq9F/E9cz1/ljYDwcHpsm+ljFQIqKN1yZcQF/NIz46gqMo2zuaSZjwNWbT5HuR8KIv7x5ejW8fv3bq09wcf8nWEHcwXfwHXwH38F38P8f/BcKC3h1anQBuQAAAABJRU5ErkJggg==",
	Lithuania: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAD1BMVEX9uRPcrxoAakSnMDDBJy3UUZhZAAAAQElEQVRo3u3NOQEAIBADsPL414wExt6QGEgCAADAXKsku0QsFovFYrFYLBaLxZPjU5JbIhaLxWKxWCwWi8XivwdGBlRh3tL3jgAAAABJRU5ErkJggg==",
	Albania: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAXVBMVEX/AADDAACWAADXAADGAABnAAHmAABVAAEAAAE1AAF4AACoAADPAAAWAAGHAAC1AADcAAAnAAHQAACyAADIAADoAADbAABIAAG5AAC8AAD1AAD7AADyAADtAADkAADTcfm9AAAEC0lEQVRo3u1YYZOjKhAcMYQGMigxkU3U/P+feQWYbPZdvWSvam4/XNlfVLRspxlmGok2bNiwYcOGDRu+jUap9utIq9Tu73BpVY97arQBAOv8oQ4dvLN5xOiG9nVIaSneFigR7XmnAqPrGYjHeu8YAe4HcFAnPueRHTAKEe8BLu9qjA4GYABpJT4klAETtGnywMjAXkxqgD/KWeeK1BmXfH25XxnX1QcYEJOarjmsdJn2ap5OKhWm5PMdXy+MOk2z2k+X8uBVjJhIZXnBYD0SLa6weSJfTtxCNGpGfUYJ0g49TSrxKupINBQ+ovIFA9G4TgAnNVE/iCkNLrousb5eEal8DOH5CohLUZ8xSTFbwAY/+DXmQDTxPat4IgrrqR+8i4AVk7qNeIav31KRWfyX21FqGWexvTbGKfuImD4jpkfEVjljtBcTmiZdSgONa+Dcnd1ngO7c8ZdQGy1FfQX0pR803kIP/UUDYgt5jS/Z17Q2rRqIaU3KRutGehOzptHZaCUrSMGY3iltWwGaZyTjD4N5R1vK2nDwJokR16zVt/iaNd70Y4XJoMnLc5nfSp3mJS/4RlbvU3zHC8STMKfvlAH0u6zWuTN3Xo69NlpP7jWxo9pG5OY4+yw3Zxv3GjuaXfZfclrvsplt+E12Jc5pdRD22FcHM74mHg2CpN+iKWmnGXpK+P+gEyNNGqydTlLdqdgN9qTA/Qf0CHxZWREYNS49Q9XsYrGO3Ojc3i/glhROR5jTM/HB4HiCopZxyZZBCxcQDz7QEiNptOGZOLTQFONCBy6uSBDX5Zade0M+wgeEKz8T8zUgeMSBmuzzb4tcgtUp7bKNDeR+KySOvMu+S1FXJ12MONTkotHl6Zsyb/TFjlifP8rlbGpcTzW5gpzWo/LzeroUKjtXF69otuUzlvX27JWgu73txvN6Wu0A7+lOTPs64fc6eR53NzHiY4Jd12bZNZXkLaUkPez8umGaIsxRLuRZm9QWnTWvdLt7X6i7CtZF7TYZPQsQVnTRnOnEzlmwUZ7Rfm7g8katBXtlGNY5PtHZxE6G9+Q4am0YcOWPy9ETLZ97p4XIF3EPDmCjdWQnZgUmpUz6CNakmrLdUwXhGt+YjA0fySglt3fKP0E4T+ZiOV4XGxn20SaiRYx2mSPbPLk7FvwFQpNN9+3BOFLpkA+XbUovzOMVKlm5kM+/rczn3eJ/793O337xH2L0Fml1nDrBesFa9Qr7zHfXOist+EftNW6+px1CBGLAjnovVyPfoXNsc9k2ZNkJlYvv4MrgPjsxnnoWtFjvsfhzTWxH50dH/CGsP9XEt/9v8YHVD/04ynoSLI/fxpyT64fnt2KAtI3+LpLgfvSPsP+hSrlhw4YNGzZs+NfwC9TOSp27KsQGAAAAAElFTkSuQmCC",
	Kyrgyzstan: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAXVBMVEX/AAD/FQD/RwD/NwD/VwD/KAD/hgD/ZgD/xwD/yAD/sgD/zwD//AD/qAD/lQD/twD/dAD/rAD/vAD/ugD/9QD/1wD/+wD/2gD/8AD/7gD/5gD/wAD/4wD/6gD/1QBGa+MHAAAE60lEQVRo3u1Zi4rjOBCs1jOJK4qUyLJsx/P/n3nImZ2ZnT0OjlN24UhByAvc7lY/qsvACy+88MILL7zwwr+EtJe8f/idRhUArd8//C7jptlTgDGP9934s2GbpwbQDvAecBow+v2PZ0I37w6APgLOAUe9f4XSTzS6H+VJgEHDUnAOEFroAZALnnnWsb0CEBKEBtcbDAWp/RLf/34OlAMka3haMGAcEQhLD50FcM/JsT15Th5IIywDyoRaMRGBFlMCYsJzcswJYLOBokPNMtOSlrPUCkcFUywg7gkuS0tgVxSWoq+MI9U8K06eqy53qOJaqvdOr/16unrIUrXjMTK4LQ3HlINjHOh0XQS+avTO7dgSxzDAcFE5+4UfuPua1UaDwL2ldc5td7KA41WODC6T5eqMMsZdC1lc4FFWOsCeup+yz05w5aTWSo5GoH2MXkPMSNZV3XmDuOx72rT70ZmyeZmYNm4eOuVHoHPS8BuXxEn8lluwobvVlDpFAVTlUZ0LB7FKzKU0u+ViRFkZyLM6sipA4qVjI5GQk4JdeFh4AkKtZyVu3pyolGsATlyuXCxUyp0PWY+8OxUqB/iTEXPjW5vII29K/MVg4ByUWzj2m1JiHtdyhdlxEyv+WIK1UZSSaO25XL1Y2egyy+6uKNOnls1hCN5CH2uhx3UOVqc3gaQkkPFsbagneJZ6sNA+vK2mX6ATmdfoOcJYnUoS2CUCcbGQUzlrazDSxzWTqS8lsKGSC40UJms9jKgWai0G3uoLq3guZHXdSkmU0toKIN6RElsNWdjJACEAZrLQrbK8FDovELFamS6HrNyxlew8BV5xbTb2mZ8c4BKgAjzJE1a6qbb7Orhu0RYVJrLSIZMRoSiBUSLKQFQJcOQMxzs5BtV7NFqVaIRMiMVgTcDlAlwa74pIJDzPqiMBEa28O9/GyvlIZXkXxYhL1iLWWtG53YiSO8XwWJmn9eyi0f/d7e+GtWxp5zqHAzBcH/4uoprhw8bt7RKcVx0M/xxqBJybFYdUtIgq53YTspxxhmcyvbmemJZcGx1E0ch8QGw9rPUrj2ERQyVwzOQUOrXLL+U0Ol6B4YSQrc0t3nS4VWtLwOUIrAxvWxvTQxeGLcaoRwOJgUUsrabDMItqd6OlrgjUmva9gUCs1apfTdmQ95aJiFsLrcfUDI+ILfQnRPhWxjX0PeU2JOpjSEAz4j62QDdE3Cc4WmCij7e565D4GIu5jcWYxdNIfRie9y+lOVzmtkWacDz0GYvfiQAMhvsPh5vL2wqDr0QAul9mN+qzvFOfPdjbB59/BHpgDcrde1IffJA9vfC6kz0n5nOTUBLfyd6mG9kLHZvWB70dVGr0Fojlh91G4Ru9TR/09tSN3v5M6JdG6FsvW8dx3ftUI/Rn3sUspTOhx9cV5tBWGP8RT/ETOd/UxLWtMN3lCHexQHgsbbH1xdUZY4xb+VjaBrkxADZ15vP7murp4LnoPPn7Z3Itvma9ND5E331NfV/Mzedi7kJui/niAuORztZW4E9YzL9KEfddipio6qw4Rl4171BtZ9LDM5Sub+JL/Sa+qPwk8eVv5Ka5YiofcpO/4GmS5h8R2PCrpHj7Iin6Z0qKv4io508R9YQnC+Z/RDbGnxTK8XePBvot4v+Mnx6GmD/wJOa3P/554YUXXnjhhRf+J/gLcHJKU8m09sAAAAAASUVORK5CYII=",
	Malaysia: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAnFBMVEUSAV3MAAAAAGXpkpL///89ME1zXDeNcS2YeSmKbi5hTj8zKVEsI1TxwQb/zADougkYE1zyv7+mhSPdsQ1IOkgjHFdoUzwQDWDsvQjSqBH9ygH7yQJ7YzRWREP1xASDaTH5xwK7lRvEnRfJoRXwtbXarg/3xgM6Lk70wwTlfHywjSCyjh743d1gTUDcU1NmFkzUJyfRFhbbS0vibm7krESRAAACk0lEQVRo3u2ZW7OaMBSF7WqBiJwkhSAQjQq22mrv/f//rRO8HAlnnM4k6IxmPfAAM/ncl7WTjKORhd5ZaAQLebAHDwZ+byEr8AcLefB9wUEYETKOJ7cFJ+SFHsUifhX80UImmKctMhuLHOCTqSiugB36WJQaW4leGgYGTyWldDbvvMv1Q+lnwYcCK81dGOHyKYC5frkcKuJkpePtpbnOgTQEBBkKXOn6hp1o9SNsgIaAM3F+5RYca+66m+YoB3IaoqyRlgAmy8su/2ShC3CmwUai88/zAtUmoEzJFJw0HXe5GSBBa6Sej8pMLSmjkkk1LatuX7sBRxo8N8GYvNA2FVRmNDP85Abc6NW3l+sGYpsXEJvD/JSS5eD5ViSOwe2E7g5IkW7oin05je6SSVpGieuI9dILM9FF3Eh6lmzizi/7aqEzuGhj6pUYfPcKNjcrNz7Wka1MrNrPLiKmq1S4BzO9ciekSVRVdUrKE7Yiu6Zaz7lj8L43Pw71HL+WWB2S7xg812v39gGEtDxWOV2tjLnmBpzrYjLzwBHPCCe0pos1neb7RTAAGLUOa2o0V50ALOOyShY1INadA+A3C12At62hOu2V6KoGMgDbIZzpT+ryu5sBArTnvH2vylEE1GOgUeYXV+Ci3Q0ic/l9AZAYyMlQYCTsjc5O9MYR6q76PhgYk5a87hxm2z4X/NXYQ4DB29aW5Ny8xQH29o3ih4V6Vxh12PYzEioVL8dbXJEjH58kUna8OpEAuCFYZzZQanv9wjYM+D/lwTcDO/SxB3uwQ/BPC/2ykNX/ClY+9uDHB9t0plVX23jRysce7MGDgX/fSU84uTz4ZuA/d9ITDhAPfnzw8w0QD3588N876QkHiAc/PPgf45oaoobBFNQAAAAASUVORK5CYII=",
	Seychelles: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAABaCAMAAABE3mLdAAAAnFBMVEUAPYg6YX382VXtjUHZIiOqpmXwnEXZJCQgUIL511b0rEnaKCWOlmv2u03cLicORobu0Ff4xlDdOCl0hXH6z1LfRC0EP4fexlviVDFXc3bmZTXGt2DpdDlzhHHiUzHwm0TiVVb1xMTt0Fj///8DP4fbxVyNlWzpczlyg3Hl8euq071mr4gijFMAejnshz8fUIH0q0nbwVumfl6krpkS1llqAAACzElEQVRo3r3UV3bCQBBEURwwxjnbgHPEAcf9780HCaEJ3T3VLY1qA/fUz+v1sK2sYltbBwe6vT7mbgxahjeHkLu1jboovAO5u3uwC8L7B4h7eIS7IHyMuCenCheDz84Bd3ihcTF4hBweq1wMngDupc6FYCQecDg0MBAPPBwKGIiHIhwKOB0PTThwOB0PVThw+Crl6sIBw8l4DK8tbhpOxkMZDhhOxUMbDhROxUMdDhROxONGHQ4QTsTDEA4QluNhCQcGy/EwhQODxXjYwgHBYjyM4YBgMR7GcECwFA9rOBBYioc5HAgsxMMeDgAW4tEgHADMx6NJOMrd3gnxuM8SjpJ9eDDEo1k4SlaAH5/yhKNkBZiNR6NwVKwAc/FoEo6a5WEuHg3C4bI8zMTDHg6fZWEmHuZwhCwLP7cajpjlYDoexnBQLAeT8bCFg2YZmIyHKRwcy8BkPAzh4FkGpuKhD4fE0jAVD3U4ZJaGiXhow5FiSZiIhzIcaZaE43jowoGwFBzHQxUOjKXgKB6acKAsAUfxUIQDZwk4igccDg1LwGE8XrKwMRzGAwyHlo3hIB5YOPRsBAfxgMJhYSPYjwcSDhsbwn48gHBY2RCe6sJhZwPYi0cyHHb29e39g4/HOA87R2ez2YyNx0sGtkJD2I3HWtusi4awEw8pHHo2RAPYicfWoDWWQgO4jgcfDh3LoT5cx4MNh4aVUB+epsKBsynUg5fxYMKBsgjqwSMxHBiLoh48EcKBsBrUhat4fFpYLerCfS4cKdaCOvAiHlE4ZNaKOvAzGQ6JbYLWcBmPIBw82xSt4WkcDo5tA13CRTy8cNBsW+gSHgXhoNg20SU88cIRs22jFbzihiNkc6AV3K/D4bO50AX8NVz9HkRsTnQB7yzCUbO50RLevy/CUbFdoCU8nYejZLtCC/jx57pgu0QLeDS+vesaLeDfv+7R+f4Bc5aR3/0eA8gAAAAASUVORK5CYII="
};
/**
* Flag badge shown over a country photograph, as in the Figma designs: a small
* 4:3 flag with a hairline white edge so it reads against a bright image.
* The localized country name beside each flag is its accessible label.
*
* `size` is the badge width; height follows the 4:3 ratio.
*/
function Flag({ country, size = 40, className = "" }) {
	const hub = countryHub(country);
	const src = Object.hasOwn(flags, country) ? flags[country] : hub ? flags[hub.name] : void 0;
	if (!src) {
		if (!hub) return null;
		const flag = String.fromCodePoint(...Array.from(hub.code, (letter) => 127462 + letter.charCodeAt(0) - 65));
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			dir: "ltr",
			className: "inline-flex shrink-0 items-center justify-center overflow-hidden leading-none " + className,
			style: {
				fontSize: size * .8,
				width: size,
				height: Math.round(size * .75)
			},
			children: flag
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt: "",
		width: size,
		height: Math.round(size * .75),
		style: {
			width: size,
			height: Math.round(size * .75)
		},
		className: `shrink-0 rounded-[5px] object-cover ring-1 ring-white/55 shadow-[0_2px_6px_rgba(0,0,0,0.3)] ${className}`
	});
}
//#endregion
export { destinationRegions as a, routeTo as c, countryHub as i, MAP_VIEW as n, mapCountryNames as o, countryDots as r, routeLayout as s, Flag as t };
