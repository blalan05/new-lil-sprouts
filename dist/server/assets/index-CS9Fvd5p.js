import { $t as getUser, C as getRecentReports, It as getFamilies, Lt as getFamily, Mt as isSameDay, N as createCareSchedule, Ot as ensureDate, Q as SessionStatusBadge, Qt as Dialog, U as getServices, Xt as PageHeader, Yt as PageContent, _t as moneyDisplay, b as getStatsForPeriod, gt as hoursDisplay, ht as formatMoneyDisplay, j as getUpcomingSessions, jt as formatTimeLocal, k as getSessionsForDay, rn as useSubmission, x as getWeeklyStats, y as getDashboardStats } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrLinkClaim, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createEffect, createMemo, createSignal } from "solid-js";
//#region src/routes/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-callout",
	" variant=\"brand\">View your family&apos;s schedule, sessions, and updates on the <a href=\"",
	"\"",
	">family page</a>.</wa-callout>"
];
var _tmpl$2 = [
	"<wa-card",
	" style=\"",
	"\"><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><wa-button appearance=\"outlined\" size=\"small\">&#8592;</wa-button><h3 class=\"wa-heading-s\" style=\"",
	"\">",
	"</h3><wa-button appearance=\"outlined\" size=\"small\">&#8594;</wa-button></div><div class=\"calendar-grid\"><div class=\"calendar-grid-inner\" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div></wa-card>"
];
var _tmpl$3 = [
	"<div",
	" class=\"wa-grid wa-gap-m grid-responsive\" style=\"",
	"\"><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Yesterday</h2><wa-badge variant=\"neutral\" appearance=\"filled-outlined\" pill>",
	"</wa-badge></div><!--$-->",
	"<!--/--></wa-card><wa-card style=\"",
	"\"><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Today</h2><wa-badge variant=\"brand\" appearance=\"filled-outlined\" pill>",
	"</wa-badge></div><!--$-->",
	"<!--/--></wa-card><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Tomorrow</h2><wa-badge variant=\"neutral\" appearance=\"filled-outlined\" pill>",
	"</wa-badge></div><!--$-->",
	"<!--/--></wa-card></div>"
];
var _tmpl$4 = [
	"<div",
	" class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><div class=\"wa-heading-m\">Hours</div><div class=\"wa-cluster wa-gap-xs\"><wa-button size=\"small\"",
	"",
	">Last Week</wa-button><wa-button size=\"small\"",
	"",
	">Week</wa-button><wa-button size=\"small\"",
	"",
	">Month</wa-button><wa-button size=\"small\"",
	"",
	">YTD</wa-button></div></div><!--$-->",
	"<!--/--></wa-card><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><div class=\"wa-heading-m\">Money</div><div class=\"wa-cluster wa-gap-xs\"><wa-button size=\"small\"",
	"",
	">Last Week</wa-button><wa-button size=\"small\"",
	"",
	">Week</wa-button><wa-button size=\"small\"",
	"",
	">Month</wa-button><wa-button size=\"small\"",
	"",
	">YTD</wa-button></div></div><!--$-->",
	"<!--/--></wa-card></div>"
];
var _tmpl$5 = [
	"<div",
	" class=\"wa-grid wa-gap-m\" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><wa-card><div class=\"wa-body-s wa-color-text-quiet\">Upcoming Sessions</div><div class=\"wa-heading-xl\" style=\"",
	"\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\">Next 7 days</div></wa-card><!--$-->",
	"<!--/--></div>"
];
var _tmpl$6 = [
	"<div",
	" class=\"wa-grid wa-gap-m grid-responsive\" style=\"",
	"\"><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Upcoming Sessions</h2><a href=\"/schedule\"",
	">View All &#8594;</a></div><!--$-->",
	"<!--/--></wa-card><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Recent Incidents & Reports</h2><a href=\"/reports/activity\"",
	">View All &#8594;</a></div><!--$-->",
	"<!--/--></wa-card></div>"
];
var _tmpl$7 = [
	"<form",
	"",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"recurrence\" value=\"ONCE\"><input type=\"hidden\" name=\"timezoneOffset\"",
	"><!--$-->",
	"<!--/--><wa-select label=\"Family *\" name=\"familyId\" required",
	"><wa-option value>Select a family...</wa-option><!--$-->",
	"<!--/--></wa-select><!--$-->",
	"<!--/--><wa-input label=\"Date *\" name=\"startDate\" type=\"date\" required",
	"></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Start Time *\" name=\"startTime\" type=\"time\" required",
	"></wa-input><wa-input label=\"End Time *\" name=\"endTime\" type=\"time\" required></wa-input></div><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button type=\"button\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"success\" appearance=\"filled\"",
	">",
	"</wa-button></div></form>"
];
var _tmpl$8 = ["<wa-button", " variant=\"success\" appearance=\"filled\">+ Add Care Session</wa-button>"];
var _tmpl$9 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$10 = [
	"<button",
	" style=\"",
	"\">",
	"</button>"
];
var _tmpl$11 = [
	"<p",
	" style=\"",
	"\">No sessions</p>"
];
var _tmpl$12 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></div><div style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></a>"
];
var _tmpl$13 = [
	"<div",
	" class=\"wa-heading-xl\">",
	"</div>"
];
var _tmpl$14 = [
	"<div",
	" class=\"wa-heading-xl\" style=\"",
	"\">",
	"</div>"
];
var _tmpl$15 = [
	"<wa-card",
	"><div class=\"wa-body-s wa-color-text-quiet\">Hours This Month</div><div class=\"wa-heading-xl\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\"><!--$-->",
	"<!--/--> earned</div></wa-card>"
];
var _tmpl$16 = [
	"<wa-card",
	"><div class=\"wa-body-s wa-color-text-quiet\">Care Hours This Month</div><div class=\"wa-heading-xl\">",
	"</div></wa-card>"
];
var _tmpl$17 = [
	"<a",
	" href=\"/payments?queue=unpaid\" style=\"",
	"\"",
	"><wa-card><div class=\"wa-body-s wa-color-text-quiet\">Unpaid Sessions</div><div class=\"wa-heading-xl\" style=\"",
	"\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\">View unpaid sessions</div></wa-card></a>"
];
var _tmpl$18 = [
	"<wa-card",
	"><div class=\"wa-body-s wa-color-text-quiet\">Active Families</div><div class=\"wa-heading-xl\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\">This month</div></wa-card>"
];
var _tmpl$19 = [
	"<wa-card",
	"><div class=\"wa-body-s wa-color-text-quiet\">Avg Hourly Rate</div><div class=\"wa-heading-xl\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\">This month</div></wa-card>"
];
var _tmpl$20 = [
	"<div",
	" style=\"",
	"\">Loading...</div>"
];
var _tmpl$21 = [
	"<div",
	" style=\"",
	"\">No upcoming sessions scheduled</div>"
];
var _tmpl$22 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><div style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><h3 class=\"wa-heading-s\">",
	"</h3><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\">",
	"</div></div></div></a>"
];
var _tmpl$23 = ["<wa-badge", " variant=\"success\" appearance=\"filled-outlined\" pill>&#10003; Confirmed</wa-badge>"];
var _tmpl$24 = [
	"<div",
	" style=\"",
	"\">No recent incidents or reports</div>"
];
var _tmpl$25 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><div style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><span style=\"",
	"\">",
	"</span><h3 style=\"",
	"\">",
	"</h3><span style=\"",
	"\">",
	"</span><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--> &#8226; <!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\">",
	"</div></div></div></a>"
];
var _tmpl$26 = [
	"<span",
	" style=\"",
	"\">Follow-up Needed</span>"
];
var _tmpl$27 = [
	"<wa-select",
	" label=\"Service *\" name=\"serviceId\" required",
	">",
	"</wa-select>"
];
var _tmpl$28 = [
	"<p",
	" class=\"wa-body-s wa-color-text-quiet\">No services assigned to this family. <a href=\"",
	"\"",
	">Assign services</a> to default this selection.</p>"
];
var _tmpl$29 = ["<div", " class=\"wa-color-text-quiet\">Loading services...</div>"];
var _tmpl$30 = ["<wa-option", " value>Select a service...</wa-option>"];
var _tmpl$31 = [
	"<wa-option",
	"",
	"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></wa-option>"
];
var _tmpl$32 = [
	"<wa-option",
	"",
	">",
	"</wa-option>"
];
var _tmpl$33 = [
	"<div",
	" style=\"",
	"\"><label style=\"",
	"\">",
	"</label><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$34 = [
	"<label",
	" style=\"",
	"\"><input type=\"checkbox\" name=\"childIds\"",
	" style=\"",
	"\"><span><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></label>"
];
var _tmpl$35 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _lk$ = { href: "/schedule" };
var _lk$2 = { href: "/reports/activity" };
var _lk$3 = { href: "/payments?queue=unpaid" };
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _m$4 = Symbol();
var _m$5 = Symbol();
var _m$6 = Symbol();
var _m$7 = Symbol();
var _m$8 = Symbol();
var _m$9 = Symbol();
var _m$10 = Symbol();
var _m$11 = Symbol();
var _m$12 = Symbol();
var _m$13 = Symbol();
var _m$14 = Symbol();
var _m$15 = Symbol();
var _m$16 = Symbol();
var _m$17 = Symbol();
var _m$18 = Symbol();
var _m$19 = Symbol();
var _m$20 = Symbol();
var _m$21 = Symbol();
var _m$22 = Symbol();
var _m$23 = Symbol();
var _m$24 = Symbol();
var _m$25 = Symbol();
var _m$26 = Symbol();
var _d$ = {
	get() {
		const isOwner = this[_m$];
		return isOwner();
	},
	enumerable: true,
	configurable: true
};
var _d$2 = {
	get() {
		var _v$53;
		return _v$53 = ssrHydrationKey(), ssr(_tmpl$8, _v$53);
	},
	enumerable: true,
	configurable: true
};
function _P$(_p) {
	this[_m$] = _p;
	Object.defineProperty(this, "when", _d$);
	Object.defineProperty(this, "children", _d$2);
}
_P$.prototype = Object.prototype;
var _d$3 = {
	get() {
		const user = this[_m$];
		return memo(() => {
			return !!user();
		})() ? `Welcome back, ${user()?.firstName || user()?.username}` : void 0;
	},
	enumerable: true,
	configurable: true
};
var _d$4 = {
	get() {
		const isOwner = this[_m$2];
		return Show(new _P$(isOwner));
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p2, _p3, _p4) {
	this[_m$] = _p2;
	this[_m$2] = _p3;
	this.title = _p4;
	Object.defineProperty(this, "description", _d$3);
	Object.defineProperty(this, "actions", _d$4);
}
_P$2.prototype = Object.prototype;
var _d$5 = {
	get() {
		const user = this[_m$];
		const isOwner = this[_m$2];
		return memo(() => {
			return !!(user() && !isOwner());
		})() ? user().familyId : user() && !isOwner();
	},
	enumerable: true,
	configurable: true
};
var _d$6 = {
	get() {
		const user = this[_m$];
		var _v$, _g$, _lv$;
		return _v$ = ssrHydrationKey(), _g$ = ssrGroup(() => {
			return [escape(_lv$ = `/families/${user().familyId}`, true), ssrLinkClaim({ href: _lv$ })];
		}, 2), ssr(_tmpl$, _v$, _g$, _g$);
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5, _p6) {
	this[_m$] = _p5;
	this[_m$2] = _p6;
	Object.defineProperty(this, "when", _d$5);
	Object.defineProperty(this, "children", _d$6);
}
_P$3.prototype = Object.prototype;
var _d$7 = {
	get() {
		const getCalendarDays = this[_m$];
		return getCalendarDays();
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p7, _p8) {
	this[_m$] = _p7;
	Object.defineProperty(this, "each", _d$7);
	this.children = _p8;
}
_P$4.prototype = Object.prototype;
var _d$8 = {
	get() {
		const yesterdaySessions = this[_m$];
		return yesterdaySessions();
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p9, _p0) {
	this[_m$] = _p9;
	Object.defineProperty(this, "each", _d$8);
	this.children = _p0;
}
_P$5.prototype = Object.prototype;
var _d$9 = {
	get() {
		const todaySessions = this[_m$];
		return todaySessions();
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p1, _p10) {
	this[_m$] = _p1;
	Object.defineProperty(this, "each", _d$9);
	this.children = _p10;
}
_P$6.prototype = Object.prototype;
var _d$10 = {
	get() {
		const tomorrowSessions = this[_m$];
		return tomorrowSessions();
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p11, _p12) {
	this[_m$] = _p11;
	Object.defineProperty(this, "each", _d$10);
	this.children = _p12;
}
_P$7.prototype = Object.prototype;
var _d$11 = {
	get() {
		const isOwner = this[_m$];
		return isOwner();
	},
	enumerable: true,
	configurable: true
};
var _d$12 = {
	get() {
		const hoursPeriod = this[_m$2];
		const hoursStats = this[_m$3];
		const moneyPeriod = this[_m$4];
		const moneyStats = this[_m$5];
		var _v$15, _g$3, _v$24, _g$2, _v$33;
		return _v$15 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
			return [
				ssrAttribute("appearance", hoursPeriod() === "lastWeek" ? "filled" : "outlined"),
				ssrAttribute("variant", hoursPeriod() === "lastWeek" ? "brand" : "neutral"),
				ssrAttribute("appearance", hoursPeriod() === "thisWeek" ? "filled" : "outlined"),
				ssrAttribute("variant", hoursPeriod() === "thisWeek" ? "brand" : "neutral"),
				ssrAttribute("appearance", hoursPeriod() === "month" ? "filled" : "outlined"),
				ssrAttribute("variant", hoursPeriod() === "month" ? "brand" : "neutral"),
				ssrAttribute("appearance", hoursPeriod() === "ytd" ? "filled" : "outlined"),
				ssrAttribute("variant", hoursPeriod() === "ytd" ? "brand" : "neutral")
			];
		}, 8), _v$24 = scope((() => {
			var _c$4 = memo(() => {
				return !!hoursStats();
			});
			return () => {
				var _v$92, _v$93;
				return _c$4() ? (_v$92 = ssrHydrationKey(), _v$93 = scope(() => {
					return escape(hoursDisplay(hoursStats()?.hours));
				}), ssr(_tmpl$13, _v$92, _v$93)) : void 0;
			};
		})()), _g$2 = ssrGroup(() => {
			return [
				ssrAttribute("appearance", moneyPeriod() === "lastWeek" ? "filled" : "outlined"),
				ssrAttribute("variant", moneyPeriod() === "lastWeek" ? "brand" : "neutral"),
				ssrAttribute("appearance", moneyPeriod() === "thisWeek" ? "filled" : "outlined"),
				ssrAttribute("variant", moneyPeriod() === "thisWeek" ? "brand" : "neutral"),
				ssrAttribute("appearance", moneyPeriod() === "month" ? "filled" : "outlined"),
				ssrAttribute("variant", moneyPeriod() === "month" ? "brand" : "neutral"),
				ssrAttribute("appearance", moneyPeriod() === "ytd" ? "filled" : "outlined"),
				ssrAttribute("variant", moneyPeriod() === "ytd" ? "brand" : "neutral")
			];
		}, 8), _v$33 = scope((() => {
			var _c$5 = memo(() => {
				return !!moneyStats();
			});
			return () => {
				var _v$94, _v$95;
				return _c$5() ? (_v$94 = ssrHydrationKey(), _v$95 = scope(() => {
					return escape(formatMoneyDisplay(moneyStats()?.money));
				}), ssr(_tmpl$14, _v$94, ssrStyleProperty("color:", "var(--wa-color-success-40)"), _v$95)) : void 0;
			};
		})()), ssr(_tmpl$4, _v$15, ssrStyleProperty("--min-column-size:", "280px"), ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), _g$3, _g$3, _g$3, _g$3, _g$3, _g$3, _g$3, _g$3, _v$24, ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), _g$2, _g$2, _g$2, _g$2, _g$2, _g$2, _g$2, _g$2, _v$33);
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p13, _p14, _p15, _p16, _p17) {
	this[_m$] = _p13;
	this[_m$2] = _p14;
	this[_m$3] = _p15;
	this[_m$4] = _p16;
	this[_m$5] = _p17;
	Object.defineProperty(this, "when", _d$11);
	Object.defineProperty(this, "children", _d$12);
}
_P$8.prototype = Object.prototype;
var _d$13 = {
	get() {
		const dashboardStats = this[_m$];
		return Number(moneyDisplay(dashboardStats()?.averageHourlyRate)) > 0;
	},
	enumerable: true,
	configurable: true
};
var _d$14 = {
	get() {
		const dashboardStats = this[_m$];
		var _v$105, _v$106;
		return _v$105 = ssrHydrationKey(), _v$106 = scope(() => {
			return escape(formatMoneyDisplay(dashboardStats()?.averageHourlyRate));
		}), ssr(_tmpl$19, _v$105, _v$106);
	},
	enumerable: true,
	configurable: true
};
function _P$9(_p18) {
	this[_m$] = _p18;
	Object.defineProperty(this, "when", _d$13);
	Object.defineProperty(this, "children", _d$14);
}
_P$9.prototype = Object.prototype;
var _d$15 = {
	get() {
		const dashboardStats = this[_m$];
		return dashboardStats();
	},
	enumerable: true,
	configurable: true
};
var _d$16 = {
	get() {
		const isOwner = this[_m$2];
		const dashboardStats = this[_m$];
		var _v$34, _v$35, _v$36, _v$37, _v$38;
		return _v$34 = ssrHydrationKey(), _v$35 = scope((() => {
			var _c$6 = memo(() => {
				return !!isOwner();
			});
			return () => {
				var _v$96, _v$97, _v$98;
				return _c$6() ? (_v$96 = ssrHydrationKey(), _v$97 = scope(() => {
					return escape(hoursDisplay(dashboardStats()?.thisMonthHours));
				}), _v$98 = scope(() => {
					return escape(formatMoneyDisplay(dashboardStats()?.thisMonthMoney));
				}), ssr(_tmpl$15, _v$96, _v$97, _v$98)) : void 0;
			};
		})()), _v$36 = scope((() => {
			var _c$7 = memo(() => {
				return !isOwner();
			});
			return () => {
				var _v$99, _v$100;
				return _c$7() ? (_v$99 = ssrHydrationKey(), _v$100 = scope(() => {
					return escape(hoursDisplay(dashboardStats()?.thisMonthHours));
				}), ssr(_tmpl$16, _v$99, _v$100)) : void 0;
			};
		})()), _v$37 = scope(() => {
			return escape(dashboardStats()?.upcomingSessions || 0);
		}), _v$38 = scope((() => {
			var _c$8 = memo(() => {
				return !!isOwner();
			});
			return () => {
				var _v$101, _v$102, _v$103, _v$104;
				return _c$8() ? escape([
					(_v$101 = ssrHydrationKey(), _v$102 = scope(() => {
						return escape(dashboardStats()?.unpaidSessions || 0);
					}), ssr(_tmpl$17, _v$101, ssrStyleProperties("text-decoration:", "none", "color:", "inherit"), ssrLinkClaim(_lk$3), ssrStyleProperty("color:", "var(--wa-color-warning-40)"), _v$102)),
					(_v$103 = ssrHydrationKey(), _v$104 = scope(() => {
						return escape(dashboardStats()?.activeFamilies || 0);
					}), ssr(_tmpl$18, _v$103, _v$104)),
					Show(new _P$9(dashboardStats))
				]) : void 0;
			};
		})()), ssr(_tmpl$5, _v$34, ssrStyleProperty("--min-column-size:", "180px"), _v$35, _v$36, ssrStyleProperty("color:", "var(--wa-color-brand-50)"), _v$37, _v$38);
	},
	enumerable: true,
	configurable: true
};
function _P$10(_p19, _p20) {
	this[_m$] = _p19;
	this[_m$2] = _p20;
	Object.defineProperty(this, "when", _d$15);
	Object.defineProperty(this, "children", _d$16);
}
_P$10.prototype = Object.prototype;
var _d$17 = {
	get() {
		return this[_m$].status;
	},
	enumerable: true,
	configurable: true
};
function _P$11(_p21) {
	this[_m$] = _p21;
	Object.defineProperty(this, "status", _d$17);
}
_P$11.prototype = Object.prototype;
var _d$18 = {
	get() {
		const upcomingSessions = this[_m$];
		return upcomingSessions();
	},
	enumerable: true,
	configurable: true
};
function _P$12(_p22, _p23) {
	this[_m$] = _p22;
	Object.defineProperty(this, "each", _d$18);
	this.children = _p23;
}
_P$12.prototype = Object.prototype;
var _d$19 = {
	get() {
		const recentIncidents = this[_m$];
		return recentIncidents();
	},
	enumerable: true,
	configurable: true
};
function _P$13(_p24, _p25) {
	this[_m$] = _p24;
	Object.defineProperty(this, "each", _d$19);
	this.children = _p25;
}
_P$13.prototype = Object.prototype;
var _d$20 = {
	get() {
		const selectedFamily = this[_m$];
		return selectedFamily()?.services || [];
	},
	enumerable: true,
	configurable: true
};
function _P$14(_p26, _p27) {
	this[_m$] = _p26;
	Object.defineProperty(this, "each", _d$20);
	this.children = _p27;
}
_P$14.prototype = Object.prototype;
var _d$21 = {
	get() {
		const services = this[_m$];
		return services();
	},
	enumerable: true,
	configurable: true
};
function _P$15(_p28, _p29) {
	this[_m$] = _p28;
	Object.defineProperty(this, "each", _d$21);
	this.children = _p29;
}
_P$15.prototype = Object.prototype;
var _d$22 = {
	get() {
		const selectedFamilyId = this[_m$];
		const selectedFamily = this[_m$2];
		return memo(() => {
			return !!selectedFamilyId();
		})() ? !selectedFamily()?.services || selectedFamily().services.length === 0 : selectedFamilyId();
	},
	enumerable: true,
	configurable: true
};
var _d$23 = {
	get() {
		const selectedFamilyId = this[_m$];
		var _v$143, _g$4, _lv$7;
		return _v$143 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
			return [escape(_lv$7 = `/families/${selectedFamilyId()}/edit`, true), ssrLinkClaim({ href: _lv$7 })];
		}, 2), ssr(_tmpl$28, _v$143, _g$4, _g$4);
	},
	enumerable: true,
	configurable: true
};
function _P$16(_p30, _p31) {
	this[_m$] = _p30;
	this[_m$2] = _p31;
	Object.defineProperty(this, "when", _d$22);
	Object.defineProperty(this, "children", _d$23);
}
_P$16.prototype = Object.prototype;
var _d$24 = {
	get() {
		const families = this[_m$];
		return families();
	},
	enumerable: true,
	configurable: true
};
function _P$17(_p32, _p33) {
	this[_m$] = _p32;
	Object.defineProperty(this, "each", _d$24);
	this.children = _p33;
}
_P$17.prototype = Object.prototype;
var _d$25 = {
	get() {
		const selectedFamilyId = this[_m$];
		const selectedFamily = this[_m$2];
		return (selectedFamilyId() && selectedFamily()).children;
	},
	enumerable: true,
	configurable: true
};
function _P$18(_p34, _p35, _p36) {
	this[_m$] = _p34;
	this[_m$2] = _p35;
	Object.defineProperty(this, "each", _d$25);
	this.children = _p36;
}
_P$18.prototype = Object.prototype;
var _d$26 = {
	get() {
		const showQuickAddModal = this[_m$];
		return showQuickAddModal();
	},
	enumerable: true,
	configurable: true
};
var _d$27 = {
	get() {
		const services = this[_m$2];
		const serviceId = this[_m$3];
		const selectedFamily = this[_m$4];
		const selectedFamilyId = this[_m$5];
		const families = this[_m$6];
		const getCurrentDate = this[_m$7];
		const getCurrentTime = this[_m$8];
		const submission = this[_m$9];
		var _v$42, _v$44, _v$45, _v$46, _v$47, _v$48, _v$49, _v$50, _v$51, _v$52, _v$43;
		return _v$42 = ssrHydrationKey(), _v$44 = scope((() => {
			var _c$11 = memo(() => {
				return !!services();
			});
			return () => {
				var _v$140, _v$141, _v$142, _v$146;
				return _c$11() ? escape([(_v$140 = ssrHydrationKey(), _v$141 = () => {
					return ssrAttribute("value", escape(serviceId(), true));
				}, _v$142 = scope((() => {
					var _c$20 = memo(() => {
						return !!(selectedFamily()?.services && selectedFamily().services.length > 0);
					});
					return () => {
						var _v$147;
						return _c$20() ? escape(For(new _P$14(selectedFamily, (fs) => {
							var _v$148, _v$149, _v$150, _v$151;
							return _v$148 = ssrHydrationKey(), _v$149 = () => {
								return ssrAttribute("value", escape(fs.service.id, true));
							}, _v$150 = scope(() => {
								return escape(fs.service.name);
							}), _v$151 = scope((() => {
								var _c$21 = memo(() => {
									return !!fs.service.defaultHourlyRate;
								});
								return () => {
									return _c$21() ? ` ($${escape(fs.service.defaultHourlyRate)}/hr${fs.service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(fs.service.defaultHourlyRate);
								};
							})()), ssr(_tmpl$31, _v$148, _v$149, _v$150, _v$151);
						}))) : escape([(_v$147 = ssrHydrationKey(), ssr(_tmpl$30, _v$147)), For(new _P$15(services, (service) => {
							var _v$152, _v$153, _v$154, _v$155;
							return _v$152 = ssrHydrationKey(), _v$153 = () => {
								return ssrAttribute("value", escape(service.id, true));
							}, _v$154 = scope(() => {
								return escape(service.name);
							}), _v$155 = scope((() => {
								var _c$22 = memo(() => {
									return !!service.defaultHourlyRate;
								});
								return () => {
									return _c$22() ? ` ($${escape(service.defaultHourlyRate)}/hr${service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(service.defaultHourlyRate);
								};
							})()), ssr(_tmpl$31, _v$152, _v$153, _v$154, _v$155);
						}))]);
					};
				})()), ssr(_tmpl$27, _v$140, _v$141, _v$142)), Show(new _P$16(selectedFamilyId, selectedFamily))]) : (_v$146 = ssrHydrationKey(), ssr(_tmpl$29, _v$146));
			};
		})()), _v$45 = () => {
			return ssrAttribute("value", escape(selectedFamilyId(), true));
		}, _v$46 = escape(For(new _P$17(families, (family) => {
			var _v$156, _v$157, _v$158;
			return _v$156 = ssrHydrationKey(), _v$157 = () => {
				return ssrAttribute("value", escape(family.id, true));
			}, _v$158 = scope(() => {
				return escape(family.familyName);
			}), ssr(_tmpl$32, _v$156, _v$157, _v$158);
		}))), _v$47 = scope((() => {
			var _c$12 = memo(() => {
				return !!(selectedFamilyId() && selectedFamily());
			});
			return () => {
				return _c$12() ? escape(memo(() => {
					var _v$159, _v$160, _v$161;
					return memo(() => {
						return !!(() => {
							return !(services()?.find((s) => s.id === serviceId()))?.requiresChildren || (selectedFamilyId() && selectedFamily()).children.length > 0;
						})();
					})() ? (_v$159 = ssrHydrationKey(), _v$160 = scope(() => {
						return (() => {
							return (services()?.find((s) => s.id === serviceId()))?.requiresChildren ? "Children *" : "Student (optional)";
						})();
					}), _v$161 = escape(For(new _P$18(selectedFamilyId, selectedFamily, (child) => {
						var _v$162, _v$164, _v$165, _v$166, _v$163;
						return _v$162 = ssrHydrationKey(), _v$164 = scope(() => {
							return escape(child.firstName);
						}), _v$165 = scope(() => {
							return escape(child.lastName);
						}), _v$166 = scope(() => {
							return child.allergies && " ⚠️";
						}), _v$163 = () => {
							return ssrAttribute("value", escape(child.id, true));
						}, ssr(_tmpl$34, _v$162, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "cursor:", "pointer", "padding:", "0.5rem", "border-radius:", "4px", "transition:", "background-color 0.2s"), _v$163, ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), _v$164, _v$165, _v$166);
					}))), ssr(_tmpl$33, _v$159, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$160, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$161)) : void 0;
				})) : void 0;
			};
		})()), _v$48 = () => {
			return ssrAttribute("value", escape(getCurrentDate(), true));
		}, _v$49 = () => {
			return ssrAttribute("value", escape(getCurrentTime(), true));
		}, _v$50 = scope((() => {
			var _c$13 = memo(() => {
				return submission.result instanceof Error;
			});
			return () => {
				var _v$167, _v$168;
				return _c$13() ? (_v$167 = ssrHydrationKey(), _v$168 = scope(() => {
					return escape(submission.result.message);
				}), ssr(_tmpl$35, _v$167, _v$168)) : void 0;
			};
		})()), _v$51 = () => {
			return ssrAttribute("disabled", escape(submission.pending || void 0, true));
		}, _v$52 = () => {
			return submission.pending ? "Creating..." : "Create Session";
		}, _v$43 = () => {
			return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).getTimezoneOffset(), true) * -1);
		}, ssr(_tmpl$7, _v$42, ssrAttribute("action", escape(createCareSchedule, true)), _v$43, _v$44, _v$45, _v$46, _v$47, _v$48, ssrStyleProperty("--min-column-size:", "140px"), _v$49, _v$50, ssrStyleProperty("justify-content:", "flex-end"), _v$51, _v$52);
	},
	enumerable: true,
	configurable: true
};
function _P$19(_p37, _p38, _p39, _p40, _p41, _p42, _p43, _p44, _p45, _p46, _p47) {
	this[_m$] = _p37;
	this[_m$2] = _p38;
	this[_m$3] = _p39;
	this[_m$4] = _p40;
	this[_m$5] = _p41;
	this[_m$6] = _p42;
	this[_m$7] = _p43;
	this[_m$8] = _p44;
	this[_m$9] = _p45;
	Object.defineProperty(this, "open", _d$26);
	this.title = _p46;
	this.onClose = _p47;
	Object.defineProperty(this, "children", _d$27);
}
_P$19.prototype = Object.prototype;
var _d$28 = {
	get() {
		const isOwner = this[_m$];
		return isOwner();
	},
	enumerable: true,
	configurable: true
};
var _d$29 = {
	get() {
		const showQuickAddModal = this[_m$2];
		const services = this[_m$3];
		const serviceId = this[_m$4];
		const selectedFamily = this[_m$5];
		const selectedFamilyId = this[_m$6];
		const families = this[_m$7];
		const getCurrentDate = this[_m$8];
		const getCurrentTime = this[_m$9];
		const submission = this[_m$10];
		const handleCloseModal = this[_m$11];
		return Dialog(new _P$19(showQuickAddModal, services, serviceId, selectedFamily, selectedFamilyId, families, getCurrentDate, getCurrentTime, submission, "Quick Add Session", handleCloseModal));
	},
	enumerable: true,
	configurable: true
};
function _P$20(_p48, _p49, _p50, _p51, _p52, _p53, _p54, _p55, _p56, _p57, _p58) {
	this[_m$] = _p48;
	this[_m$2] = _p49;
	this[_m$3] = _p50;
	this[_m$4] = _p51;
	this[_m$5] = _p52;
	this[_m$6] = _p53;
	this[_m$7] = _p54;
	this[_m$8] = _p55;
	this[_m$9] = _p56;
	this[_m$10] = _p57;
	this[_m$11] = _p58;
	Object.defineProperty(this, "when", _d$28);
	Object.defineProperty(this, "children", _d$29);
}
_P$20.prototype = Object.prototype;
var _d$30 = {
	get() {
		const user = this[_m$];
		const isOwner = this[_m$2];
		const calendarMonth = this[_m$3];
		const getCalendarDays = this[_m$4];
		const isCurrentMonth = this[_m$5];
		const isToday = this[_m$6];
		const yesterdaySessions = this[_m$7];
		const todaySessions = this[_m$8];
		const tomorrowSessions = this[_m$9];
		const hoursPeriod = this[_m$10];
		const hoursStats = this[_m$11];
		const moneyPeriod = this[_m$12];
		const moneyStats = this[_m$13];
		const dashboardStats = this[_m$14];
		const upcomingSessions = this[_m$15];
		const recentIncidents = this[_m$16];
		const showQuickAddModal = this[_m$17];
		const services = this[_m$18];
		const serviceId = this[_m$19];
		const selectedFamily = this[_m$20];
		const selectedFamilyId = this[_m$21];
		const families = this[_m$22];
		const getCurrentDate = this[_m$23];
		const getCurrentTime = this[_m$24];
		const submission = this[_m$25];
		const handleCloseModal = this[_m$26];
		var _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12, _v$13, _v$14, _v$39, _v$40, _v$41;
		return [
			PageHeader(new _P$2(user, isOwner, "Dashboard")),
			Show(new _P$3(user, isOwner)),
			(_v$4 = ssrHydrationKey(), _v$5 = scope(() => {
				return escape(calendarMonth().toLocaleDateString("en-US", {
					month: "long",
					year: "numeric"
				}));
			}), _v$6 = escape(For({
				each: [
					"Sun",
					"Mon",
					"Tue",
					"Wed",
					"Thu",
					"Fri",
					"Sat"
				],
				children: (day) => {
					var _v$54, _v$55;
					return _v$54 = ssrHydrationKey(), _v$55 = escape(day), ssr(_tmpl$9, _v$54, ssrStyleProperties("padding:", "0.25rem", "text-align:", "center", "font-size:", "0.75rem", "font-weight:", "600", "color:", "var(--color-text-muted)"), _v$55);
				}
			})), _v$7 = escape(For(new _P$4(getCalendarDays, (day) => {
				const isCurrentMonthDay = isCurrentMonth(day);
				const isTodayDay = isToday(day);
				var _v$56 = ssrHydrationKey(), _v$57 = () => {
					return ssrStyleProperties("padding:", "0.5rem", "background-color:", isTodayDay ? "var(--wa-color-brand-fill-normal)" : isCurrentMonthDay ? "var(--color-surface)" : "var(--color-surface-muted)", "color:", isCurrentMonthDay ? "var(--color-text)" : "var(--color-text-subtle)", "border:", isTodayDay ? "2px solid var(--color-primary)" : "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", isOwner() ? "pointer" : "default", "font-size:", "0.75rem", "font-weight:", isTodayDay ? "700" : "400", "transition:", "all 0.2s", "min-height:", "32px", "display:", "flex", "align-items:", "center", "justify-content:", "center");
				}, _v$58 = scope(() => {
					return escape(day.getDate());
				});
				return ssr(_tmpl$10, _v$56, _v$57, _v$58);
			}))), ssr(_tmpl$2, _v$4, ssrStyleProperty("max-width:", "350px"), ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), ssrStyleProperties("margin:", 0, "flex:", 1, "text-align:", "center"), _v$5, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)", "gap:", "0.25rem"), _v$6, _v$7)),
			(_v$8 = ssrHydrationKey(), _v$9 = scope(() => {
				return escape(yesterdaySessions()?.length || 0);
			}), _v$10 = scope((() => {
				var _c$ = memo(() => {
					return !!(yesterdaySessions() && yesterdaySessions().length > 0);
				});
				return () => {
					var _v$59, _v$60, _v$61;
					return _c$() ? (_v$59 = ssrHydrationKey(), _v$60 = escape(For(new _P$5(yesterdaySessions, (session) => {
						var _lv$2, _v$62, _v$63, _v$64, _v$65, _v$66, _v$67, _v$68, _v$69;
						return _v$62 = ssrHydrationKey(), _v$63 = () => {
							return escape(_lv$2 = `/families/${session.family.id}/sessions/${session.id}`, true);
						}, _v$64 = () => {
							return ssrLinkClaim({ href: _lv$2 });
						}, _v$65 = scope(() => {
							return escape(session.family.familyName);
						}), _v$66 = scope(() => {
							return escape(formatTimeLocal(session.scheduledStart));
						}), _v$67 = scope(() => {
							return escape(formatTimeLocal(session.scheduledEnd));
						}), _v$68 = scope(() => {
							return escape(session.service.name);
						}), _v$69 = (() => {
							var _c$14 = memo(() => {
								return session.children.length > 0;
							});
							return () => {
								return _c$14() && ` • ${escape(session.children.length)} child${session.children.length > 1 ? "ren" : ""}`;
							};
						})(), ssr(_tmpl$12, _v$62, _v$63, ssrStyleProperties("padding:", "0.5rem 0.75rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)", "text-decoration:", "none", "color:", "inherit", "transition:", "all 0.2s"), _v$64, ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.125rem", "font-size:", "0.875rem"), _v$65, ssrStyleProperties("font-size:", "0.8125rem", "color:", "var(--color-text-muted)"), _v$66, _v$67, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "margin-top:", "0.125rem"), _v$68, _v$69);
					}))), ssr(_tmpl$9, _v$59, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.375rem"), _v$60)) : (_v$61 = ssrHydrationKey(), ssr(_tmpl$11, _v$61, ssrStyleProperties("color:", "var(--color-text-subtle)", "font-size:", "0.875rem", "text-align:", "center", "padding:", "0.75rem")));
				};
			})()), _v$11 = scope(() => {
				return escape(todaySessions()?.length || 0);
			}), _v$12 = scope((() => {
				var _c$2 = memo(() => {
					return !!(todaySessions() && todaySessions().length > 0);
				});
				return () => {
					var _v$70, _v$71, _v$72;
					return _c$2() ? (_v$70 = ssrHydrationKey(), _v$71 = escape(For(new _P$6(todaySessions, (session) => {
						var _lv$3, _v$73, _v$74, _v$75, _v$76, _v$77, _v$78, _v$79, _v$80;
						return _v$73 = ssrHydrationKey(), _v$74 = () => {
							return escape(_lv$3 = `/families/${session.family.id}/sessions/${session.id}`, true);
						}, _v$75 = () => {
							return ssrLinkClaim({ href: _lv$3 });
						}, _v$76 = scope(() => {
							return escape(session.family.familyName);
						}), _v$77 = scope(() => {
							return escape(formatTimeLocal(session.scheduledStart));
						}), _v$78 = scope(() => {
							return escape(formatTimeLocal(session.scheduledEnd));
						}), _v$79 = scope(() => {
							return escape(session.service.name);
						}), _v$80 = (() => {
							var _c$15 = memo(() => {
								return session.children.length > 0;
							});
							return () => {
								return _c$15() && ` • ${escape(session.children.length)} child${session.children.length > 1 ? "ren" : ""}`;
							};
						})(), ssr(_tmpl$12, _v$73, _v$74, ssrStyleProperties("padding:", "0.5rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)", "text-decoration:", "none", "color:", "inherit", "transition:", "all 0.2s"), _v$75, ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.125rem", "font-size:", "0.875rem"), _v$76, ssrStyleProperties("font-size:", "0.8125rem", "color:", "var(--color-text-muted)"), _v$77, _v$78, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "margin-top:", "0.125rem"), _v$79, _v$80);
					}))), ssr(_tmpl$9, _v$70, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$71)) : (_v$72 = ssrHydrationKey(), ssr(_tmpl$11, _v$72, ssrStyleProperties("color:", "var(--color-text-subtle)", "font-size:", "0.875rem", "text-align:", "center", "padding:", "0.75rem")));
				};
			})()), _v$13 = scope(() => {
				return escape(tomorrowSessions()?.length || 0);
			}), _v$14 = scope((() => {
				var _c$3 = memo(() => {
					return !!(tomorrowSessions() && tomorrowSessions().length > 0);
				});
				return () => {
					var _v$81, _v$82, _v$83;
					return _c$3() ? (_v$81 = ssrHydrationKey(), _v$82 = escape(For(new _P$7(tomorrowSessions, (session) => {
						var _lv$4, _v$84, _v$85, _v$86, _v$87, _v$88, _v$89, _v$90, _v$91;
						return _v$84 = ssrHydrationKey(), _v$85 = () => {
							return escape(_lv$4 = `/families/${session.family.id}/sessions/${session.id}`, true);
						}, _v$86 = () => {
							return ssrLinkClaim({ href: _lv$4 });
						}, _v$87 = scope(() => {
							return escape(session.family.familyName);
						}), _v$88 = scope(() => {
							return escape(formatTimeLocal(session.scheduledStart));
						}), _v$89 = scope(() => {
							return escape(formatTimeLocal(session.scheduledEnd));
						}), _v$90 = scope(() => {
							return escape(session.service.name);
						}), _v$91 = (() => {
							var _c$16 = memo(() => {
								return session.children.length > 0;
							});
							return () => {
								return _c$16() && ` • ${escape(session.children.length)} child${session.children.length > 1 ? "ren" : ""}`;
							};
						})(), ssr(_tmpl$12, _v$84, _v$85, ssrStyleProperties("padding:", "0.5rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)", "text-decoration:", "none", "color:", "inherit", "transition:", "all 0.2s"), _v$86, ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.125rem", "font-size:", "0.875rem"), _v$87, ssrStyleProperties("font-size:", "0.8125rem", "color:", "var(--color-text-muted)"), _v$88, _v$89, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "margin-top:", "0.125rem"), _v$90, _v$91);
					}))), ssr(_tmpl$9, _v$81, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$82)) : (_v$83 = ssrHydrationKey(), ssr(_tmpl$11, _v$83, ssrStyleProperties("color:", "var(--color-text-subtle)", "font-size:", "0.875rem", "text-align:", "center", "padding:", "0.75rem")));
				};
			})()), ssr(_tmpl$3, _v$8, ssrStyleProperty("--min-column-size:", "280px"), ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), _v$9, _v$10, ssrStyleProperty("border:", "2px solid var(--wa-color-brand-50)"), ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), _v$11, _v$12, ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), _v$13, _v$14)),
			Show(new _P$8(isOwner, hoursPeriod, hoursStats, moneyPeriod, moneyStats)),
			Show(new _P$10(dashboardStats, isOwner)),
			(_v$39 = ssrHydrationKey(), _v$40 = scope((() => {
				var _c$9 = memo(() => {
					return !!(!upcomingSessions.loading && upcomingSessions());
				});
				return () => {
					var _v$107;
					return _c$9() ? escape(memo(() => {
						var _v$108, _v$109, _v$110;
						return memo(() => {
							return !!upcomingSessions()?.length;
						})() ? (_v$108 = ssrHydrationKey(), _v$109 = escape(For(new _P$12(upcomingSessions, (session) => {
							var _lv$5;
							const sessionDate = ensureDate(session.scheduledStart);
							const today = /* @__PURE__ */ new Date();
							const tomorrow = new Date(today);
							tomorrow.setDate(tomorrow.getDate() + 1);
							const isToday = isSameDay(sessionDate, today);
							const isTomorrow = isSameDay(sessionDate, tomorrow);
							var _v$111 = ssrHydrationKey(), _v$112 = () => {
								return escape(_lv$5 = `/families/${session.familyId}/sessions/${session.id}`, true);
							}, _v$113 = () => {
								return ssrLinkClaim({ href: _lv$5 });
							}, _v$114 = scope(() => {
								return escape(session.family.familyName);
							}), _v$115 = escape(SessionStatusBadge(new _P$11(session))), _v$116 = scope((() => {
								var _c$17 = memo(() => {
									return !!session.isConfirmed;
								});
								return () => {
									var _v$120;
									return _c$17() ? (_v$120 = ssrHydrationKey(), ssr(_tmpl$23, _v$120)) : escape(session.isConfirmed);
								};
							})()), _v$117 = scope(() => {
								return escape(session.children.map((c) => c.firstName).join(", "));
							}), _v$118 = scope(() => {
								return isToday ? "Today" : isTomorrow ? "Tomorrow" : escape(sessionDate.toLocaleDateString("en-US", {
									weekday: "short",
									month: "short",
									day: "numeric"
								}));
							}), _v$119 = scope(() => {
								return escape(formatTimeLocal(sessionDate));
							});
							return ssr(_tmpl$22, _v$111, _v$112, ssrStyleProperties("padding:", "0.75rem", "background-color:", "var(--color-surface-muted)", "border:", "1px solid var(--color-border)", "border-radius:", "6px", "text-decoration:", "none", "color:", "inherit", "display:", "block", "transition:", "all 0.2s"), _v$113, ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "start", "margin-bottom:", "0.375rem"), ssrStyleProperty("flex:", 1), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.25rem"), _v$114, _v$115, _v$116, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text)"), _v$117, ssrStyleProperty("text-align:", "right"), ssrStyleProperties("font-size:", "0.875rem", "font-weight:", "600", "color:", isToday ? "#e53e3e" : isTomorrow ? "#ed8936" : "var(--color-text)"), _v$118, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$119);
						}))), ssr(_tmpl$9, _v$108, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$109)) : (_v$110 = ssrHydrationKey(), ssr(_tmpl$21, _v$110, ssrStyleProperties("text-align:", "center", "padding:", "1.5rem", "color:", "var(--color-text-muted)")));
					})) : (_v$107 = ssrHydrationKey(), ssr(_tmpl$20, _v$107, ssrStyleProperties("text-align:", "center", "padding:", "1.5rem", "color:", "var(--color-text-muted)")));
				};
			})()), _v$41 = scope((() => {
				var _c$10 = memo(() => {
					return !!(!recentIncidents.loading && recentIncidents());
				});
				return () => {
					var _v$121;
					return _c$10() ? escape(memo(() => {
						var _v$122, _v$123, _v$124;
						return memo(() => {
							return !!recentIncidents()?.length;
						})() ? (_v$122 = ssrHydrationKey(), _v$123 = escape(For(new _P$13(recentIncidents, (report) => {
							var _lv$6;
							const severityColors = {
								INFO: {
									bg: "#e6fffa",
									color: "#234e52",
									icon: "ℹ️"
								},
								MINOR: {
									bg: "#feebc8",
									color: "#7c2d12",
									icon: "⚠️"
								},
								MODERATE: {
									bg: "#fed7aa",
									color: "#7c2d12",
									icon: "⚡"
								},
								SEVERE: {
									bg: "var(--wa-color-danger-fill-normal)",
									color: "#c53030",
									icon: "🚨"
								}
							}[report.severity] || {
								bg: "var(--color-border)",
								color: "var(--color-text)",
								icon: "📝"
							};
							const typeLabels = {
								INCIDENT: "Incident",
								ACCIDENT: "Accident",
								BEHAVIOR: "Behavior",
								MEAL: "Meal",
								NAP: "Nap",
								ACTIVITY: "Activity",
								MEDICATION: "Medication",
								MILESTONE: "Milestone",
								GENERAL: "General"
							};
							const reportDate = new Date(report.timestamp);
							const isToday = reportDate.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
							var _v$125 = ssrHydrationKey(), _v$126 = () => {
								return escape(_lv$6 = `/families/${report.careSession.family.id}/sessions/${report.careSessionId}`, true);
							}, _v$127 = () => {
								return ssrLinkClaim({ href: _lv$6 });
							}, _v$128 = scope(() => {
								return escape(severityColors.icon);
							}), _v$129 = scope(() => {
								return escape(report.title);
							}), _v$130 = () => {
								return ssrStyleProperties("padding:", "0.125rem 0.5rem", "border-radius:", "9999px", "background-color:", escape(severityColors.bg, true), "color:", escape(severityColors.color, true), "font-size:", "0.75rem", "font-weight:", "600");
							}, _v$131 = scope(() => {
								return escape(typeLabels[report.type] || report.type);
							}), _v$132 = scope((() => {
								var _c$18 = memo(() => {
									return !!report.followUpNeeded;
								});
								return () => {
									var _v$139;
									return _c$18() ? (_v$139 = ssrHydrationKey(), ssr(_tmpl$26, _v$139, ssrStyleProperties("padding:", "0.125rem 0.5rem", "border-radius:", "9999px", "background-color:", "var(--wa-color-danger-fill-normal)", "color:", "#c53030", "font-size:", "0.75rem", "font-weight:", "600"))) : escape(report.followUpNeeded);
								};
							})()), _v$133 = scope(() => {
								return escape(report.child.firstName);
							}), _v$134 = scope(() => {
								return escape(report.child.lastName);
							}), _v$135 = scope(() => {
								return escape(report.careSession.family.familyName);
							}), _v$136 = scope((() => {
								var _c$19 = memo(() => {
									return report.description.length > 100;
								});
								return () => {
									return _c$19() ? `${escape(report.description.substring(0, 100))}...` : escape(report.description);
								};
							})()), _v$137 = scope(() => {
								return isToday ? "Today" : escape(reportDate.toLocaleDateString("en-US", {
									month: "short",
									day: "numeric"
								}));
							}), _v$138 = scope(() => {
								return escape(formatTimeLocal(reportDate));
							});
							return ssr(_tmpl$25, _v$125, _v$126, ssrStyleProperties("padding:", "0.75rem", "background-color:", "var(--color-surface-muted)", "border:", "1px solid var(--color-border)", "border-radius:", "6px", "text-decoration:", "none", "color:", "inherit", "display:", "block", "transition:", "all 0.2s"), _v$127, ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "start", "margin-bottom:", "0.375rem"), ssrStyleProperty("flex:", 1), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.25rem"), ssrStyleProperty("font-size:", "1.25rem"), _v$128, ssrStyleProperties("font-size:", "1rem", "color:", "var(--color-text)", "margin:", 0, "font-weight:", "600"), _v$129, _v$130, _v$131, _v$132, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text)"), _v$133, _v$134, _v$135, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-top:", "0.25rem"), _v$136, ssrStyleProperty("text-align:", "right"), ssrStyleProperties("font-size:", "0.875rem", "color:", isToday ? "#e53e3e" : "var(--color-text-muted)", "font-weight:", isToday ? "600" : "400"), _v$137, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)"), _v$138);
						}))), ssr(_tmpl$9, _v$122, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$123)) : (_v$124 = ssrHydrationKey(), ssr(_tmpl$24, _v$124, ssrStyleProperties("text-align:", "center", "padding:", "1.5rem", "color:", "var(--color-text-muted)")));
					})) : (_v$121 = ssrHydrationKey(), ssr(_tmpl$20, _v$121, ssrStyleProperties("text-align:", "center", "padding:", "1.5rem", "color:", "var(--color-text-muted)")));
				};
			})()), ssr(_tmpl$6, _v$39, ssrStyleProperty("--min-column-size:", "280px"), ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), ssrLinkClaim(_lk$), _v$40, ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), ssrLinkClaim(_lk$2), _v$41)),
			Show(new _P$20(isOwner, showQuickAddModal, services, serviceId, selectedFamily, selectedFamilyId, families, getCurrentDate, getCurrentTime, submission, handleCloseModal))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$21(_p59, _p60, _p61, _p62, _p63, _p64, _p65, _p66, _p67, _p68, _p69, _p70, _p71, _p72, _p73, _p74, _p75, _p76, _p77, _p78, _p79, _p80, _p81, _p82, _p83, _p84) {
	this[_m$] = _p59;
	this[_m$2] = _p60;
	this[_m$3] = _p61;
	this[_m$4] = _p62;
	this[_m$5] = _p63;
	this[_m$6] = _p64;
	this[_m$7] = _p65;
	this[_m$8] = _p66;
	this[_m$9] = _p67;
	this[_m$10] = _p68;
	this[_m$11] = _p69;
	this[_m$12] = _p70;
	this[_m$13] = _p71;
	this[_m$14] = _p72;
	this[_m$15] = _p73;
	this[_m$16] = _p74;
	this[_m$17] = _p75;
	this[_m$18] = _p76;
	this[_m$19] = _p77;
	this[_m$20] = _p78;
	this[_m$21] = _p79;
	this[_m$22] = _p80;
	this[_m$23] = _p81;
	this[_m$24] = _p82;
	this[_m$25] = _p83;
	this[_m$26] = _p84;
	Object.defineProperty(this, "children", _d$30);
}
_P$21.prototype = Object.prototype;
function Home() {
	const user = createMemo(() => getUser());
	const isOwner = () => user()?.isOwner ?? false;
	const upcomingSessions = createMemo(() => getUpcomingSessions(10));
	const recentIncidents = createMemo(() => getRecentReports(10));
	const families = createMemo(() => getFamilies());
	const services = createMemo(() => getServices());
	createMemo(() => getWeeklyStats());
	const dashboardStats = createMemo(() => getDashboardStats());
	const [hoursPeriod, setHoursPeriod] = createSignal("thisWeek");
	const [moneyPeriod, setMoneyPeriod] = createSignal("thisWeek");
	const hoursStats = createMemo(() => getStatsForPeriod(hoursPeriod()));
	const moneyStats = createMemo(() => getStatsForPeriod(moneyPeriod()));
	const [showQuickAddModal, setShowQuickAddModal] = createSignal(false);
	const [selectedFamilyId, setSelectedFamilyId] = createSignal("");
	const [selectedDate, setSelectedDate] = createSignal("");
	const [calendarMonth, setCalendarMonth] = createSignal(/* @__PURE__ */ new Date());
	const today = /* @__PURE__ */ new Date();
	const yesterday = new Date(today);
	yesterday.setDate(yesterday.getDate() - 1);
	const tomorrow = new Date(today);
	tomorrow.setDate(tomorrow.getDate() + 1);
	const yesterdaySessions = createMemo(() => getSessionsForDay(yesterday));
	const todaySessions = createMemo(() => getSessionsForDay(today));
	const tomorrowSessions = createMemo(() => getSessionsForDay(tomorrow));
	const selectedFamily = createMemo(() => {
		const id = selectedFamilyId();
		return id ? getFamily(id) : null;
	});
	const defaultServiceId = () => {
		const family = selectedFamily();
		if (family?.services && family.services.length > 0) return family.services[0].service.id;
		const allServices = services();
		if (allServices && allServices.length > 0) return allServices[0].id;
		return "";
	};
	const [serviceId, setServiceId] = createSignal("");
	createEffect(() => {
		const family = selectedFamily();
		const allServices = services();
		const currentServiceId = serviceId();
		if (allServices && allServices.length > 0) {
			const defaultId = defaultServiceId();
			if (!currentServiceId || currentServiceId === "" || family && defaultId && defaultId !== currentServiceId) {
				if (defaultId) setServiceId(defaultId);
				else if (allServices.length > 0) setServiceId(allServices[0].id);
			}
		}
	});
	const submission = useSubmission(createCareSchedule);
	const getCurrentDate = () => {
		return selectedDate() || (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
	};
	const getCurrentTime = () => {
		const now = /* @__PURE__ */ new Date();
		return `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
	};
	const handleCloseModal = () => {
		setShowQuickAddModal(false);
		setSelectedFamilyId("");
		setSelectedDate("");
	};
	const getCalendarDays = () => {
		const month = calendarMonth();
		const year = month.getFullYear();
		const monthIndex = month.getMonth();
		const firstDay = new Date(year, monthIndex, 1);
		new Date(year, monthIndex + 1, 0);
		const startDate = new Date(firstDay);
		startDate.setDate(startDate.getDate() - startDate.getDay());
		const days = [];
		const current = new Date(startDate);
		for (let i = 0; i < 42; i++) {
			days.push(new Date(current));
			current.setDate(current.getDate() + 1);
		}
		return days;
	};
	const isToday = (date) => {
		const today = /* @__PURE__ */ new Date();
		return date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
	};
	const isCurrentMonth = (date) => {
		const month = calendarMonth();
		return date.getMonth() === month.getMonth();
	};
	createEffect(() => {
		if (submission.result && !(submission.result instanceof Error)) {
			handleCloseModal();
			window.location.reload();
		}
	});
	return PageContent(new _P$21(user, isOwner, calendarMonth, getCalendarDays, isCurrentMonth, isToday, yesterdaySessions, todaySessions, tomorrowSessions, hoursPeriod, hoursStats, moneyPeriod, moneyStats, dashboardStats, upcomingSessions, recentIncidents, showQuickAddModal, services, serviceId, selectedFamily, selectedFamilyId, families, getCurrentDate, getCurrentTime, submission, handleCloseModal));
}
//#endregion
export { Home as default };
