import { L as useAction, rt as useNavigate } from "./auth-CBj-FR_V.js";
import { $t as getUser, d as getMyChildReports, jt as formatTimeLocal, m as getMyUpcomingSessions, p as getMyFamily, u as confirmMySession } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrHydrationKey, ssrLinkClaim, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createEffect, createSignal } from "solid-js";
//#region src/routes/portal/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<main",
	" class=\"page\"><header style=\"",
	"\"><h1 style=\"",
	"\">Parent Portal</h1><!--$-->",
	"<!--/--></header><section class=\"card\" style=\"",
	"\"><h2 style=\"",
	"\">Upcoming sessions</h2><!--$-->",
	"<!--/--></section><section class=\"card\" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Today's summary</h2><a href=\"/portal/today\" class=\"btn\" style=\"",
	"\"",
	">View full day &#8594;</a></div><p class=\"text-muted\" style=\"",
	"\">See meals, sessions, and reports for today on the daily digest page.</p></section><section class=\"card\"><h2 style=\"",
	"\">Recent reports</h2><!--$-->",
	"<!--/--></section><p style=\"",
	"\"><a href=\"/account\"",
	">Account settings</a></p></main>"
];
var _tmpl$2 = [
	"<p",
	" style=\"",
	"\">",
	"</p>"
];
var _tmpl$3 = [
	"<ul",
	" style=\"",
	"\">",
	"</ul>"
];
var _tmpl$4 = ["<p", " class=\"empty-state\">No upcoming sessions.</p>"];
var _tmpl$5 = [
	"<li",
	" style=\"",
	"\"><div><div style=\"",
	"\">",
	"</div><div style=\"",
	"\"><!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--> &#8211; <!--$-->",
	"<!--/--></div></div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></li>"
];
var _tmpl$6 = [
	"<button",
	" type=\"button\" class=\"btn btn-primary\"",
	">",
	"</button>"
];
var _tmpl$7 = [
	"<span",
	" style=\"",
	"\">Confirmed</span>"
];
var _tmpl$8 = ["<p", " class=\"empty-state\">No reports yet.</p>"];
var _tmpl$9 = [
	"<li",
	" style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--> · <!--$-->",
	"<!--/--></div><p style=\"",
	"\">",
	"</p></li>"
];
var _lk$ = { href: "/portal/today" };
var _lk$2 = { href: "/account" };
var _m$ = Symbol();
var _d$ = {
	get() {
		const family = this[_m$];
		return family();
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this[_m$] = _p;
	Object.defineProperty(this, "when", _d$);
	this.children = _p2;
}
_P$.prototype = Object.prototype;
var _d$2 = {
	get() {
		const sessions = this[_m$];
		return sessions();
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
var _d$3 = {
	get() {
		const reports = this[_m$];
		return reports();
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5, _p6) {
	this[_m$] = _p5;
	Object.defineProperty(this, "each", _d$3);
	this.children = _p6;
}
_P$3.prototype = Object.prototype;
function ParentPortal() {
	const navigate = useNavigate();
	const user = createMemo(() => getUser());
	const family = createMemo(() => getMyFamily());
	const sessions = createMemo(() => getMyUpcomingSessions());
	const reports = createMemo(() => getMyChildReports());
	useAction(confirmMySession);
	const [confirmingId, setConfirmingId] = createSignal(null);
	createEffect(() => {
		if (user()?.isOwner) navigate("/", { replace: true });
	});
	var _v$ = ssrHydrationKey(), _v$2 = escape(Show(new _P$(family, (f) => {
		var _v$5, _v$6;
		return _v$5 = ssrHydrationKey(), _v$6 = scope(() => {
			return escape(f().familyName);
		}), ssr(_tmpl$2, _v$5, ssrStyleProperties("color:", "var(--color-text-muted)", "margin:", "0.5rem 0 0"), _v$6);
	}))), _v$3 = scope((() => {
		var _c$ = memo(() => {
			return !!sessions()?.length;
		});
		return () => {
			var _v$7, _v$8, _v$9;
			return _c$() ? (_v$7 = ssrHydrationKey(), _v$8 = escape(For(new _P$2(sessions, (session) => {
				var _v$10, _v$11, _v$12, _v$13, _v$14, _v$15, _v$16;
				return _v$10 = ssrHydrationKey(), _v$11 = scope(() => {
					return escape(session.service.name);
				}), _v$12 = scope(() => {
					return escape(new Date(session.scheduledStart).toLocaleDateString());
				}), _v$13 = scope(() => {
					return escape(formatTimeLocal(session.scheduledStart));
				}), _v$14 = scope(() => {
					return escape(formatTimeLocal(session.scheduledEnd));
				}), _v$15 = scope((() => {
					var _c$3 = memo(() => {
						return !session.isConfirmed;
					});
					return () => {
						var _v$17, _v$18, _v$19;
						return _c$3() ? (_v$17 = ssrHydrationKey(), _v$18 = () => {
							return ssrAttribute("disabled", escape(confirmingId(), true) === escape(session.id, true));
						}, _v$19 = () => {
							return confirmingId() === session.id ? "Confirming…" : "Confirm";
						}, ssr(_tmpl$6, _v$17, _v$18, _v$19)) : void 0;
					};
				})()), _v$16 = scope((() => {
					var _c$4 = memo(() => {
						return !!session.isConfirmed;
					});
					return () => {
						var _v$20;
						return _c$4() ? (_v$20 = ssrHydrationKey(), ssr(_tmpl$7, _v$20, ssrStyleProperties("color:", "var(--color-success)", "font-size:", "0.875rem"))) : void 0;
					};
				})()), ssr(_tmpl$5, _v$10, ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "gap:", "1rem", "padding:", "0.75rem 0", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("font-weight:", "600"), _v$11, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$12, _v$13, _v$14, _v$15, _v$16);
			}))), ssr(_tmpl$3, _v$7, ssrStyleProperties("list-style:", "none", "padding:", 0, "margin:", 0), _v$8)) : (_v$9 = ssrHydrationKey(), ssr(_tmpl$4, _v$9));
		};
	})()), _v$4 = scope((() => {
		var _c$2 = memo(() => {
			return !!reports()?.length;
		});
		return () => {
			var _v$21, _v$22, _v$23;
			return _c$2() ? (_v$21 = ssrHydrationKey(), _v$22 = escape(For(new _P$3(reports, (report) => {
				var _v$24, _v$25, _v$26, _v$27, _v$28, _v$29;
				return _v$24 = ssrHydrationKey(), _v$25 = scope(() => {
					return escape(report.title);
				}), _v$26 = scope(() => {
					return escape(report.child.firstName);
				}), _v$27 = scope(() => {
					return escape(report.child.lastName);
				}), _v$28 = scope(() => {
					return escape(new Date(report.timestamp).toLocaleString());
				}), _v$29 = scope(() => {
					return escape(report.description);
				}), ssr(_tmpl$9, _v$24, ssrStyleProperties("padding:", "0.75rem 0", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("font-weight:", "600"), _v$25, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$26, _v$27, _v$28, ssrStyleProperty("margin:", "0.5rem 0 0"), _v$29);
			}))), ssr(_tmpl$3, _v$21, ssrStyleProperties("list-style:", "none", "padding:", 0, "margin:", 0), _v$22)) : (_v$23 = ssrHydrationKey(), ssr(_tmpl$8, _v$23));
		};
	})());
	return ssr(_tmpl$, _v$, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperty("margin:", 0), _v$2, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperty("margin-top:", 0), _v$3, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "gap:", "1rem"), ssrStyleProperty("margin:", 0), ssrStyleProperty("font-size:", "0.875rem"), ssrLinkClaim(_lk$), ssrStyleProperties("margin:", "0.75rem 0 0", "font-size:", "0.875rem"), ssrStyleProperty("margin-top:", 0), _v$4, ssrStyleProperty("margin-top:", "1.5rem"), ssrLinkClaim(_lk$2));
}
//#endregion
export { ParentPortal as default };
