import { rt as useNavigate } from "./auth-CBj-FR_V.js";
import { $t as getUser, f as getMyDailyDigest, gt as hoursDisplay, jt as formatTimeLocal } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrHydrationKey, ssrLinkClaim, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, createEffect, createSignal } from "solid-js";
//#region src/routes/portal/today.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<main",
	" class=\"page\"><header style=\"",
	"\"><p style=\"",
	"\"><a href=\"/portal\"",
	">&#8592; Back to portal</a></p><h1 style=\"",
	"\">",
	"</h1><p class=\"text-muted\" style=\"",
	"\">Meals, sessions, and reports for the selected day.</p></header><div class=\"card\" style=\"",
	"\"><label for=\"digest-date\" class=\"text-muted\" style=\"",
	"\">Date</label><input id=\"digest-date\" type=\"date\" class=\"input-field\"",
	"></div><section class=\"card\" style=\"",
	"\">",
	"</section></main>"
];
var _tmpl$2 = ["<p", " class=\"empty-state\">Nothing scheduled for this day.</p>"];
var _tmpl$3 = [
	"<article",
	" style=\"",
	"\"><div style=\"",
	"\"><!--$-->",
	"<!--/--> &#8211; <!--$-->",
	"<!--/--><span class=\"text-muted\" style=\"",
	"\">(<!--$-->",
	"<!--/--> hrs)</span></div><!--$-->",
	"<!--/--><div class=\"text-muted\" style=\"",
	"\">Meals: B<!--$-->",
	"<!--/--> · AM<!--$-->",
	"<!--/--> · L<!--$-->",
	"<!--/--> · PM<!--$-->",
	"<!--/--> · D<!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></article>"
];
var _tmpl$4 = [
	"<div",
	" class=\"text-muted\" style=\"",
	"\">",
	"</div>"
];
var _tmpl$5 = [
	"<ul",
	" style=\"",
	"\">",
	"</ul>"
];
var _tmpl$6 = [
	"<li",
	"><!--$-->",
	"<!--/--> (<!--$-->",
	"<!--/-->)</li>"
];
var _lk$ = { href: "/portal" };
var _m$ = Symbol();
var _d$ = {
	get() {
		return this[_m$].reports;
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this[_m$] = _p;
	Object.defineProperty(this, "each", _d$);
	this.children = _p2;
}
_P$.prototype = Object.prototype;
var _d$2 = {
	get() {
		const digest = this[_m$];
		return digest();
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4) {
	this[_m$] = _p3;
	Object.defineProperty(this, "each", _d$2);
	this.children = _p4;
}
_P$2.prototype = Object.prototype;
function PortalToday() {
	const navigate = useNavigate();
	const user = createMemo(() => getUser());
	const today = /* @__PURE__ */ new Date();
	const [selectedDate, setSelectedDate] = createSignal(today.toISOString().slice(0, 10));
	createEffect(() => {
		if (user()?.isOwner) navigate("/", { replace: true });
	});
	const digest = createMemo(() => {
		const [y, m, d] = selectedDate().split("-").map(Number);
		return getMyDailyDigest(new Date(y, m - 1, d));
	});
	const isToday = () => selectedDate() === today.toISOString().slice(0, 10);
	var _v$ = ssrHydrationKey(), _v$2 = () => {
		return isToday() ? "Today" : "Daily summary";
	}, _v$4 = scope((() => {
		var _c$ = memo(() => {
			return !!digest()?.length;
		});
		return () => {
			var _v$5;
			return _c$() ? escape(For(new _P$2(digest, (session) => {
				var _v$6, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12, _v$13, _v$14, _v$15, _v$16;
				return _v$6 = ssrHydrationKey(), _v$7 = scope(() => {
					return escape(formatTimeLocal(session.scheduledStart));
				}), _v$8 = scope(() => {
					return escape(formatTimeLocal(session.scheduledEnd));
				}), _v$9 = scope(() => {
					return escape(hoursDisplay(session.hours));
				}), _v$10 = scope((() => {
					var _c$2 = memo(() => {
						return session.children.length > 0;
					});
					return () => {
						var _v$17, _v$18;
						return _c$2() ? (_v$17 = ssrHydrationKey(), _v$18 = scope(() => {
							return escape(session.children.map((c) => `${c.firstName} ${c.lastName}`).join(", "));
						}), ssr(_tmpl$4, _v$17, ssrStyleProperties("font-size:", "0.875rem", "margin-top:", "0.25rem"), _v$18)) : void 0;
					};
				})()), _v$11 = scope(() => {
					return escape(session.mealCounts.breakfast);
				}), _v$12 = scope(() => {
					return escape(session.mealCounts.morningSnack);
				}), _v$13 = scope(() => {
					return escape(session.mealCounts.lunch);
				}), _v$14 = scope(() => {
					return escape(session.mealCounts.afternoonSnack);
				}), _v$15 = scope(() => {
					return escape(session.mealCounts.dinner);
				}), _v$16 = scope((() => {
					var _c$3 = memo(() => {
						return session.reports.length > 0;
					});
					return () => {
						var _v$19, _v$20;
						return _c$3() ? (_v$19 = ssrHydrationKey(), _v$20 = escape(For(new _P$(session, (report) => {
							var _v$21, _v$22, _v$23;
							return _v$21 = ssrHydrationKey(), _v$22 = scope(() => {
								return escape(report.title);
							}), _v$23 = scope(() => {
								return escape(report.child.firstName);
							}), ssr(_tmpl$6, _v$21, _v$22, _v$23);
						}))), ssr(_tmpl$5, _v$19, ssrStyleProperties("margin-top:", "0.5rem", "padding-left:", "1.25rem"), _v$20)) : void 0;
					};
				})()), ssr(_tmpl$3, _v$6, ssrStyleProperties("margin-bottom:", "1rem", "padding-bottom:", "1rem", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("font-weight:", "600"), _v$7, _v$8, ssrStyleProperties("font-weight:", "400", "margin-left:", "0.5rem"), _v$9, _v$10, ssrStyleProperties("font-size:", "0.875rem", "margin-top:", "0.25rem"), _v$11, _v$12, _v$13, _v$14, _v$15, _v$16);
			}))) : (_v$5 = ssrHydrationKey(), ssr(_tmpl$2, _v$5));
		};
	})()), _v$3 = () => {
		return ssrAttribute("value", escape(selectedDate(), true));
	};
	return ssr(_tmpl$, _v$, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperty("margin:", 0), ssrLinkClaim(_lk$), ssrStyleProperty("margin:", "0.5rem 0 0"), _v$2, ssrStyleProperty("margin:", "0.5rem 0 0"), ssrStyleProperties("padding:", "1rem", "margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem"), _v$3, ssrStyleProperty("padding:", "1.25rem"), _v$4);
}
//#endregion
export { PortalToday as default };
