import { A as getUnavailabilitiesForRange, Bt as EmptyState, It as getFamilies, Lt as getFamily, Mt as isSameDay, N as createCareSchedule, O as getCareSessionsForRange, Ot as ensureDate, Q as SessionStatusBadge, Qt as Dialog, U as getServices, Xt as PageHeader, Yt as PageContent, Zt as useConfirm, a as ClientTime, at as compareStatus, ct as matchesQuery, dt as parseDateParam, it as compareSort, mt as sessionSearchParts, nt as SESSION_STATUS_OPTIONS, ot as formatDateInput, r as getUpcomingUnavailabilities, rn as useSubmission, rt as SESSION_STATUS_ORDER, zt as ListToolbar } from "../server.js";
import { t as useListQuery } from "./use-list-query-C7hTJ7LC.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrLinkClaim, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createEffect, createMemo, createSignal } from "solid-js";
//#region src/routes/schedule/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<div",
	" class=\"wa-flank wa-gap-m calendar-controls flex-row-mobile\" style=\"",
	"\"><div class=\"wa-cluster wa-gap-s calendar-view-buttons\"><wa-button",
	"",
	">Month</wa-button><wa-button",
	"",
	">Week</wa-button><wa-button",
	"",
	">Day</wa-button><wa-button",
	"",
	">List</wa-button></div><div class=\"wa-cluster wa-gap-s\"><wa-button appearance=\"outlined\">&#8592;</wa-button><wa-button variant=\"brand\" appearance=\"filled\">Today</wa-button><wa-button appearance=\"outlined\">&#8594;</wa-button><span class=\"wa-body-m\">",
	"</span><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$2 = [
	"<wa-card",
	"><div class=\"wa-flank wa-gap-m\" style=\"",
	"\"><h2 class=\"wa-heading-l\">Upcoming Unavailable Times</h2><wa-button href=\"/unavailability/new\" variant=\"danger\" appearance=\"filled\" size=\"small\">+ Add New</wa-button></div><!--$-->",
	"<!--/--></wa-card>"
];
var _tmpl$3 = [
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
var _tmpl$4 = [
	"<div",
	" class=\"wa-cluster wa-gap-s calendar-view-buttons\"><wa-button",
	"",
	"><!--$-->",
	"<!--/--> Unavailability</wa-button><wa-button variant=\"success\" appearance=\"filled\">+ Add Care Session</wa-button><wa-button href=\"/unavailability/new\" variant=\"danger\" appearance=\"filled\">+ Block Time</wa-button></div>"
];
var _tmpl$5 = ["<span", " class=\"wa-body-s wa-color-text-quiet\">List uses this month</span>"];
var _tmpl$6 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$7 = [
	"<p",
	" style=\"",
	"\">No upcoming unavailable times. Click \"+ Add New\" to block out time.</p>"
];
var _tmpl$8 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><h3 style=\"",
	"\">",
	"</h3><span style=\"",
	"\">",
	"</span></div><div style=\"",
	"\"><div><span style=\"",
	"\">From: </span><span style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></div><div><span style=\"",
	"\">To: </span><span style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></div></div><!--$-->",
	"<!--/--></div><div class=\"wa-cluster wa-gap-s\"><wa-button href=\"",
	"\" appearance=\"outlined\" size=\"small\">Edit</wa-button><wa-button variant=\"danger\" appearance=\"outlined\" size=\"small\">Delete</wa-button></div></div>"
];
var _tmpl$9 = [
	"<p",
	" style=\"",
	"\">",
	"</p>"
];
var _tmpl$10 = [
	"<div",
	" style=\"",
	"\">Loading schedule...</div>"
];
var _tmpl$11 = [
	"<wa-select",
	" label=\"Service *\" name=\"serviceId\" required",
	">",
	"</wa-select>"
];
var _tmpl$12 = [
	"<p",
	" class=\"wa-body-s wa-color-text-quiet\">No services assigned to this family. <a href=\"",
	"\"",
	">Assign services</a> to default this selection.</p>"
];
var _tmpl$13 = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading services...</div>"
];
var _tmpl$14 = ["<wa-option", " value>Select a service...</wa-option>"];
var _tmpl$15 = [
	"<wa-option",
	"",
	"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></wa-option>"
];
var _tmpl$16 = [
	"<wa-option",
	"",
	">",
	"</wa-option>"
];
var _tmpl$17 = [
	"<div",
	" style=\"",
	"\"><label style=\"",
	"\">",
	"</label><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$18 = [
	"<label",
	" style=\"",
	"\"><input type=\"checkbox\" name=\"childIds\"",
	" style=\"",
	"\"><span><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></label>"
];
var _tmpl$19 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _tmpl$20 = [
	"<wa-card",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\">",
	"</div></div></wa-card>"
];
var _tmpl$21 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><div style=\"",
	"\"><div style=\"",
	"\"><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div></div><!--$-->",
	"<!--/--></div></a>"
];
var _tmpl$22 = ["<wa-badge", " variant=\"success\" appearance=\"filled-outlined\" pill>&#10003; Confirmed</wa-badge>"];
var _tmpl$23 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\">Rate</div><div style=\"",
	"\">$<!--$-->",
	"<!--/-->/hr</div></div>"
];
var _tmpl$24 = [
	"<div",
	" class=\"calendar-grid\" style=\"",
	"\"><div class=\"calendar-grid-inner\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\">",
	"</div></div></div>"
];
var _tmpl$25 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$26 = [
	"<div",
	" style=\"",
	"\"",
	">",
	"</div>"
];
var _tmpl$27 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\" title=\"",
	"\"",
	"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></a>"
];
var _tmpl$28 = [
	"<div",
	" style=\"",
	"\">+<!--$-->",
	"<!--/--> more</div>"
];
var _tmpl$29 = [
	"<div",
	" class=\"calendar-grid\" style=\"",
	"\"><div class=\"calendar-grid-inner calendar-week-grid\" style=\"",
	"\"><div style=\"",
	"\">Time</div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$30 = [
	"<div",
	" style=\"",
	"\"><div>",
	"</div><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$31 = [
	"<div",
	" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$32 = [
	"<div",
	" style=\"",
	"\"></div>"
];
var _tmpl$33 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\" title=\"",
	"\"",
	"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></a>"
];
var _tmpl$34 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\">Time</div><div style=\"",
	"\">",
	"</div><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$35 = [
	"<div",
	" style=\"",
	"\"",
	"></div>"
];
var _tmpl$36 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\" title=\"",
	"\"",
	"><div style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div></a>"
];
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
var _d$ = {
	get() {
		const showUnavailabilityPanel = this[_m$];
		var _v$25 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
			return [ssrAttribute("appearance", showUnavailabilityPanel() ? "filled" : "outlined"), ssrAttribute("variant", showUnavailabilityPanel() ? "brand" : "neutral")];
		}, 2), _v$28 = () => {
			return showUnavailabilityPanel() ? "Hide" : "Show";
		};
		return ssr(_tmpl$4, _v$25, _g$2, _g$2, _v$28);
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this[_m$] = _p;
	this.title = _p2;
	Object.defineProperty(this, "actions", _d$);
}
_P$.prototype = Object.prototype;
var _d$2 = {
	get() {
		const upcomingUnavailabilities = this[_m$];
		return upcomingUnavailabilities();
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
		const showUnavailabilityPanel = this[_m$];
		return showUnavailabilityPanel();
	},
	enumerable: true,
	configurable: true
};
var _d$4 = {
	get() {
		const upcomingUnavailabilities = this[_m$2];
		const formatDate = this[_m$3];
		const formatTime = this[_m$4];
		var _v$12, _v$13;
		return _v$12 = ssrHydrationKey(), _v$13 = scope((() => {
			var _c$2 = memo(() => {
				return !!upcomingUnavailabilities()?.length;
			});
			return () => {
				var _v$30, _v$31, _v$32;
				return _c$2() ? (_v$30 = ssrHydrationKey(), _v$31 = escape(For(new _P$2(upcomingUnavailabilities, (unavailability) => {
					var _v$33, _v$34, _v$35, _v$36, _v$37, _v$38, _v$39, _v$40, _v$41;
					return _v$33 = ssrHydrationKey(), _v$34 = scope(() => {
						return escape(unavailability.reason || "Time Off");
					}), _v$35 = () => {
						return unavailability.allDay ? "All Day" : "Specific Hours";
					}, _v$36 = scope(() => {
						return escape(formatDate(unavailability.startDate));
					}), _v$37 = scope((() => {
						var _c$6 = memo(() => {
							return !!(!unavailability.allDay && unavailability.startTime);
						});
						return () => {
							return _c$6() ? ` at ${escape(formatTime(unavailability.startTime))}` : !unavailability.allDay && escape(unavailability.startTime);
						};
					})()), _v$38 = scope(() => {
						return escape(formatDate(unavailability.endDate));
					}), _v$39 = scope((() => {
						var _c$7 = memo(() => {
							return !!(!unavailability.allDay && unavailability.endTime);
						});
						return () => {
							return _c$7() ? ` at ${escape(formatTime(unavailability.endTime))}` : !unavailability.allDay && escape(unavailability.endTime);
						};
					})()), _v$40 = scope((() => {
						var _c$8 = memo(() => {
							return !!unavailability.notes;
						});
						return () => {
							var _v$42, _v$43;
							return _c$8() ? (_v$42 = ssrHydrationKey(), _v$43 = scope(() => {
								return escape(unavailability.notes);
							}), ssr(_tmpl$9, _v$42, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin:", "0.5rem 0 0 0"), _v$43)) : void 0;
						};
					})()), _v$41 = () => {
						return `/unavailability/${escape(unavailability.id, true)}/edit`;
					}, ssr(_tmpl$8, _v$33, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--wa-color-danger-fill-quiet)", "border:", "1px solid #feb2b2", "border-radius:", "4px", "display:", "flex", "justify-content:", "space-between", "align-items:", "start"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.75rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", 0, "font-size:", "1rem"), _v$34, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "9999px", "background-color:", "var(--wa-color-danger-fill-normal)", "color:", "#c53030", "font-size:", "0.75rem", "font-weight:", "600"), _v$35, ssrStyleProperties("display:", "flex", "gap:", "2rem", "font-size:", "0.875rem"), ssrStyleProperty("color:", "var(--color-text-muted)"), ssrStyleProperties("color:", "var(--color-text)", "font-weight:", "500"), _v$36, _v$37, ssrStyleProperty("color:", "var(--color-text-muted)"), ssrStyleProperties("color:", "var(--color-text)", "font-weight:", "500"), _v$38, _v$39, _v$40, _v$41);
				}))), ssr(_tmpl$6, _v$30, ssrStyleProperties("display:", "grid", "gap:", "0.5rem"), _v$31)) : (_v$32 = ssrHydrationKey(), ssr(_tmpl$7, _v$32, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})()), ssr(_tmpl$2, _v$12, ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), _v$13);
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5, _p6, _p7, _p8) {
	this[_m$] = _p5;
	this[_m$2] = _p6;
	this[_m$3] = _p7;
	this[_m$4] = _p8;
	Object.defineProperty(this, "when", _d$3);
	Object.defineProperty(this, "children", _d$4);
}
_P$3.prototype = Object.prototype;
var _d$5 = {
	get() {
		const families = this[_m$];
		return families() ?? [];
	},
	enumerable: true,
	configurable: true
};
var _d$6 = {
	get() {
		const services = this[_m$2];
		return services() ?? [];
	},
	enumerable: true,
	configurable: true
};
var _d$7 = {
	get() {
		const sessions = this[_m$3];
		return sessions()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$8 = {
	get() {
		const filteredSessions = this[_m$4];
		return filteredSessions().length;
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p9, _p0, _p1, _p10, _p11, _p12, _p13, _p14) {
	this[_m$] = _p9;
	this[_m$2] = _p0;
	this[_m$3] = _p1;
	this[_m$4] = _p10;
	this.query = _p11;
	this.searchPlaceholder = _p12;
	Object.defineProperty(this, "families", _d$5);
	Object.defineProperty(this, "services", _d$6);
	this.chipGroups = _p13;
	this.sortOptions = _p14;
	Object.defineProperty(this, "total", _d$7);
	Object.defineProperty(this, "visible", _d$8);
}
_P$4.prototype = Object.prototype;
var _d$9 = {
	get() {
		const sessions = this[_m$];
		const view = this[_m$2];
		return memo(() => {
			return (sessions()?.length ?? 0) === 0;
		})() ? memo(() => {
			return view() === "week";
		})() ? "No sessions this week." : view() === "day" ? "No sessions on this day." : "No sessions in this month." : "No sessions match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$10 = {
	get() {
		const sessions = this[_m$];
		return (sessions()?.length ?? 0) > 0 ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p15, _p16, _p17) {
	this[_m$] = _p15;
	this[_m$2] = _p16;
	Object.defineProperty(this, "message", _d$9);
	Object.defineProperty(this, "actionLabel", _d$10);
	this.onAction = _p17;
}
_P$5.prototype = Object.prototype;
var _d$11 = {
	get() {
		const filteredSessions = this[_m$];
		const sessions = this[_m$2];
		const view = this[_m$3];
		return memo(() => {
			return filteredSessions().length === 0;
		})() && ((sessions()?.length ?? 0) > 0 || view() === "list");
	},
	enumerable: true,
	configurable: true
};
var _d$12 = {
	get() {
		const sessions = this[_m$2];
		const view = this[_m$3];
		const list = this[_m$4];
		return EmptyState(new _P$5(sessions, view, () => list.clearFilters()));
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p18, _p19, _p20, _p21) {
	this[_m$] = _p18;
	this[_m$2] = _p19;
	this[_m$3] = _p20;
	this[_m$4] = _p21;
	Object.defineProperty(this, "when", _d$11);
	Object.defineProperty(this, "children", _d$12);
}
_P$6.prototype = Object.prototype;
var _d$13 = {
	get() {
		const currentDate = this[_m$];
		return currentDate();
	},
	enumerable: true,
	configurable: true
};
var _d$14 = {
	get() {
		const filteredSessions = this[_m$2];
		return filteredSessions();
	},
	enumerable: true,
	configurable: true
};
var _d$15 = {
	get() {
		const unavailabilities = this[_m$3];
		return unavailabilities() || [];
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p22, _p23, _p24, _p25) {
	this[_m$] = _p22;
	this[_m$2] = _p23;
	this[_m$3] = _p24;
	Object.defineProperty(this, "currentDate", _d$13);
	Object.defineProperty(this, "sessions", _d$14);
	Object.defineProperty(this, "unavailabilities", _d$15);
	this.onDateClick = _p25;
}
_P$7.prototype = Object.prototype;
var _d$16 = {
	get() {
		const currentDate = this[_m$];
		return currentDate();
	},
	enumerable: true,
	configurable: true
};
var _d$17 = {
	get() {
		const filteredSessions = this[_m$2];
		return filteredSessions();
	},
	enumerable: true,
	configurable: true
};
var _d$18 = {
	get() {
		const unavailabilities = this[_m$3];
		return unavailabilities() || [];
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p26, _p27, _p28) {
	this[_m$] = _p26;
	this[_m$2] = _p27;
	this[_m$3] = _p28;
	Object.defineProperty(this, "currentDate", _d$16);
	Object.defineProperty(this, "sessions", _d$17);
	Object.defineProperty(this, "unavailabilities", _d$18);
}
_P$8.prototype = Object.prototype;
var _d$19 = {
	get() {
		const currentDate = this[_m$];
		return currentDate();
	},
	enumerable: true,
	configurable: true
};
var _d$20 = {
	get() {
		const filteredSessions = this[_m$2];
		return filteredSessions();
	},
	enumerable: true,
	configurable: true
};
var _d$21 = {
	get() {
		const unavailabilities = this[_m$3];
		return unavailabilities() || [];
	},
	enumerable: true,
	configurable: true
};
function _P$9(_p29, _p30, _p31) {
	this[_m$] = _p29;
	this[_m$2] = _p30;
	this[_m$3] = _p31;
	Object.defineProperty(this, "currentDate", _d$19);
	Object.defineProperty(this, "sessions", _d$20);
	Object.defineProperty(this, "unavailabilities", _d$21);
}
_P$9.prototype = Object.prototype;
var _d$22 = {
	get() {
		const sortedSessions = this[_m$];
		return sortedSessions();
	},
	enumerable: true,
	configurable: true
};
function _P$10(_p32) {
	this[_m$] = _p32;
	Object.defineProperty(this, "sessions", _d$22);
}
_P$10.prototype = Object.prototype;
var _d$23 = {
	get() {
		const sessions = this[_m$];
		const unavailabilities = this[_m$2];
		return memo(() => {
			return !!sessions();
		})() ? unavailabilities() : sessions();
	},
	enumerable: true,
	configurable: true
};
var _d$24 = {
	get() {
		var _v$44 = ssrHydrationKey();
		return ssr(_tmpl$10, _v$44, ssrStyleProperties("text-align:", "center", "padding:", "3rem"));
	},
	enumerable: true,
	configurable: true
};
var _d$25 = {
	get() {
		const filteredSessions = this[_m$3];
		const sessions = this[_m$];
		const view = this[_m$4];
		const list = this[_m$5];
		const currentDate = this[_m$6];
		const unavailabilities = this[_m$2];
		const handleDateClick = this[_m$7];
		const sortedSessions = this[_m$8];
		return [
			Show(new _P$6(filteredSessions, sessions, view, list)),
			memo(() => {
				return memo(() => {
					return view() === "month";
				})() && MonthView(new _P$7(currentDate, filteredSessions, unavailabilities, handleDateClick));
			}),
			memo(() => {
				return memo(() => {
					return view() === "week";
				})() && WeekView(new _P$8(currentDate, filteredSessions, unavailabilities));
			}),
			memo(() => {
				return memo(() => {
					return view() === "day";
				})() && DayView(new _P$9(currentDate, filteredSessions, unavailabilities));
			}),
			memo(() => {
				return memo(() => {
					return !!(view() === "list" && filteredSessions().length > 0);
				})() ? ListView(new _P$10(sortedSessions)) : view() === "list" && filteredSessions().length > 0;
			})
		];
	},
	enumerable: true,
	configurable: true
};
function _P$11(_p33, _p34, _p35, _p36, _p37, _p38, _p39, _p40) {
	this[_m$] = _p33;
	this[_m$2] = _p34;
	this[_m$3] = _p35;
	this[_m$4] = _p36;
	this[_m$5] = _p37;
	this[_m$6] = _p38;
	this[_m$7] = _p39;
	this[_m$8] = _p40;
	Object.defineProperty(this, "when", _d$23);
	Object.defineProperty(this, "fallback", _d$24);
	Object.defineProperty(this, "children", _d$25);
}
_P$11.prototype = Object.prototype;
var _d$26 = {
	get() {
		const selectedFamily = this[_m$];
		return selectedFamily()?.services || [];
	},
	enumerable: true,
	configurable: true
};
function _P$12(_p41, _p42) {
	this[_m$] = _p41;
	Object.defineProperty(this, "each", _d$26);
	this.children = _p42;
}
_P$12.prototype = Object.prototype;
var _d$27 = {
	get() {
		const services = this[_m$];
		return services();
	},
	enumerable: true,
	configurable: true
};
function _P$13(_p43, _p44) {
	this[_m$] = _p43;
	Object.defineProperty(this, "each", _d$27);
	this.children = _p44;
}
_P$13.prototype = Object.prototype;
var _d$28 = {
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
var _d$29 = {
	get() {
		const selectedFamilyId = this[_m$];
		var _v$48, _g$3, _lv$;
		return _v$48 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
			return [escape(_lv$ = `/families/${selectedFamilyId()}/edit`, true), ssrLinkClaim({ href: _lv$ })];
		}, 2), ssr(_tmpl$12, _v$48, _g$3, _g$3);
	},
	enumerable: true,
	configurable: true
};
function _P$14(_p45, _p46) {
	this[_m$] = _p45;
	this[_m$2] = _p46;
	Object.defineProperty(this, "when", _d$28);
	Object.defineProperty(this, "children", _d$29);
}
_P$14.prototype = Object.prototype;
var _d$30 = {
	get() {
		const families = this[_m$];
		return families();
	},
	enumerable: true,
	configurable: true
};
function _P$15(_p47, _p48) {
	this[_m$] = _p47;
	Object.defineProperty(this, "each", _d$30);
	this.children = _p48;
}
_P$15.prototype = Object.prototype;
var _d$31 = {
	get() {
		const selectedFamilyId = this[_m$];
		const selectedFamily = this[_m$2];
		return (selectedFamilyId() && selectedFamily()).children;
	},
	enumerable: true,
	configurable: true
};
function _P$16(_p49, _p50, _p51) {
	this[_m$] = _p49;
	this[_m$2] = _p50;
	Object.defineProperty(this, "each", _d$31);
	this.children = _p51;
}
_P$16.prototype = Object.prototype;
var _d$32 = {
	get() {
		const showAddSessionModal = this[_m$];
		return showAddSessionModal();
	},
	enumerable: true,
	configurable: true
};
var _d$33 = {
	get() {
		const services = this[_m$2];
		const serviceId = this[_m$3];
		const selectedFamily = this[_m$4];
		const selectedFamilyId = this[_m$5];
		const families = this[_m$6];
		const getCurrentDate = this[_m$7];
		const getCurrentTime = this[_m$8];
		const submission = this[_m$9];
		var _v$14, _v$16, _v$17, _v$18, _v$19, _v$20, _v$21, _v$22, _v$23, _v$24, _v$15;
		return _v$14 = ssrHydrationKey(), _v$16 = scope((() => {
			var _c$3 = memo(() => {
				return !!services();
			});
			return () => {
				var _v$45, _v$46, _v$47, _v$51;
				return _c$3() ? escape([(_v$45 = ssrHydrationKey(), _v$46 = () => {
					return ssrAttribute("value", escape(serviceId(), true));
				}, _v$47 = scope((() => {
					var _c$9 = memo(() => {
						return !!(selectedFamily()?.services && selectedFamily().services.length > 0);
					});
					return () => {
						var _v$52;
						return _c$9() ? escape(For(new _P$12(selectedFamily, (fs) => {
							var _v$53, _v$54, _v$55, _v$56;
							return _v$53 = ssrHydrationKey(), _v$54 = () => {
								return ssrAttribute("value", escape(fs.service.id, true));
							}, _v$55 = scope(() => {
								return escape(fs.service.name);
							}), _v$56 = scope((() => {
								var _c$10 = memo(() => {
									return !!fs.service.defaultHourlyRate;
								});
								return () => {
									return _c$10() ? ` ($${escape(fs.service.defaultHourlyRate)}/hr${fs.service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(fs.service.defaultHourlyRate);
								};
							})()), ssr(_tmpl$15, _v$53, _v$54, _v$55, _v$56);
						}))) : escape([(_v$52 = ssrHydrationKey(), ssr(_tmpl$14, _v$52)), For(new _P$13(services, (service) => {
							var _v$57, _v$58, _v$59, _v$60;
							return _v$57 = ssrHydrationKey(), _v$58 = () => {
								return ssrAttribute("value", escape(service.id, true));
							}, _v$59 = scope(() => {
								return escape(service.name);
							}), _v$60 = scope((() => {
								var _c$11 = memo(() => {
									return !!service.defaultHourlyRate;
								});
								return () => {
									return _c$11() ? ` ($${escape(service.defaultHourlyRate)}/hr${service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(service.defaultHourlyRate);
								};
							})()), ssr(_tmpl$15, _v$57, _v$58, _v$59, _v$60);
						}))]);
					};
				})()), ssr(_tmpl$11, _v$45, _v$46, _v$47)), Show(new _P$14(selectedFamilyId, selectedFamily))]) : (_v$51 = ssrHydrationKey(), ssr(_tmpl$13, _v$51, ssrStyleProperty("padding:", "0.75rem")));
			};
		})()), _v$17 = () => {
			return ssrAttribute("value", escape(selectedFamilyId(), true));
		}, _v$18 = escape(For(new _P$15(families, (family) => {
			var _v$61, _v$62, _v$63;
			return _v$61 = ssrHydrationKey(), _v$62 = () => {
				return ssrAttribute("value", escape(family.id, true));
			}, _v$63 = scope(() => {
				return escape(family.familyName);
			}), ssr(_tmpl$16, _v$61, _v$62, _v$63);
		}))), _v$19 = scope((() => {
			var _c$4 = memo(() => {
				return !!(selectedFamilyId() && selectedFamily());
			});
			return () => {
				return _c$4() ? escape(memo(() => {
					var _v$64, _v$65, _v$66;
					return memo(() => {
						return !!(() => {
							return !(services()?.find((s) => s.id === serviceId()))?.requiresChildren || (selectedFamilyId() && selectedFamily()).children.length > 0;
						})();
					})() ? (_v$64 = ssrHydrationKey(), _v$65 = scope(() => {
						return (() => {
							return (services()?.find((s) => s.id === serviceId()))?.requiresChildren ? "Children *" : "Student (optional)";
						})();
					}), _v$66 = escape(For(new _P$16(selectedFamilyId, selectedFamily, (child) => {
						var _v$67, _v$69, _v$70, _v$71, _v$68;
						return _v$67 = ssrHydrationKey(), _v$69 = scope(() => {
							return escape(child.firstName);
						}), _v$70 = scope(() => {
							return escape(child.lastName);
						}), _v$71 = scope(() => {
							return child.allergies && " ⚠️";
						}), _v$68 = () => {
							return ssrAttribute("value", escape(child.id, true));
						}, ssr(_tmpl$18, _v$67, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "cursor:", "pointer", "padding:", "0.5rem", "border-radius:", "4px", "transition:", "background-color 0.2s"), _v$68, ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), _v$69, _v$70, _v$71);
					}))), ssr(_tmpl$17, _v$64, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$65, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$66)) : void 0;
				})) : void 0;
			};
		})()), _v$20 = () => {
			return ssrAttribute("value", escape(getCurrentDate(), true));
		}, _v$21 = () => {
			return ssrAttribute("value", escape(getCurrentTime(), true));
		}, _v$22 = scope((() => {
			var _c$5 = memo(() => {
				return submission.result instanceof Error;
			});
			return () => {
				var _v$72, _v$73;
				return _c$5() ? (_v$72 = ssrHydrationKey(), _v$73 = scope(() => {
					return escape(submission.result.message);
				}), ssr(_tmpl$19, _v$72, _v$73)) : void 0;
			};
		})()), _v$23 = () => {
			return ssrAttribute("disabled", escape(submission.pending || void 0, true));
		}, _v$24 = () => {
			return submission.pending ? "Creating..." : "Create Session";
		}, _v$15 = () => {
			return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).getTimezoneOffset(), true) * -1);
		}, ssr(_tmpl$3, _v$14, ssrAttribute("action", escape(createCareSchedule, true)), _v$15, _v$16, _v$17, _v$18, _v$19, _v$20, ssrStyleProperty("--min-column-size:", "140px"), _v$21, _v$22, ssrStyleProperty("justify-content:", "flex-end"), _v$23, _v$24);
	},
	enumerable: true,
	configurable: true
};
function _P$17(_p52, _p53, _p54, _p55, _p56, _p57, _p58, _p59, _p60, _p61, _p62) {
	this[_m$] = _p52;
	this[_m$2] = _p53;
	this[_m$3] = _p54;
	this[_m$4] = _p55;
	this[_m$5] = _p56;
	this[_m$6] = _p57;
	this[_m$7] = _p58;
	this[_m$8] = _p59;
	this[_m$9] = _p60;
	Object.defineProperty(this, "open", _d$32);
	this.title = _p61;
	this.onClose = _p62;
	Object.defineProperty(this, "children", _d$33);
}
_P$17.prototype = Object.prototype;
var _d$34 = {
	get() {
		const showUnavailabilityPanel = this[_m$];
		const view = this[_m$2];
		const formatDateHeader = this[_m$3];
		const upcomingUnavailabilities = this[_m$4];
		const formatDate = this[_m$5];
		const formatTime = this[_m$6];
		const families = this[_m$7];
		const services = this[_m$8];
		const sessions = this[_m$9];
		const filteredSessions = this[_m$10];
		const list = this[_m$11];
		const unavailabilities = this[_m$12];
		const currentDate = this[_m$13];
		const handleDateClick = this[_m$14];
		const sortedSessions = this[_m$15];
		const showAddSessionModal = this[_m$16];
		const serviceId = this[_m$17];
		const selectedFamily = this[_m$18];
		const selectedFamilyId = this[_m$19];
		const getCurrentDate = this[_m$20];
		const getCurrentTime = this[_m$21];
		const submission = this[_m$22];
		const handleCloseModal = this[_m$23];
		var _v$, _g$, _v$10, _v$11;
		return [
			PageHeader(new _P$(showUnavailabilityPanel, "Schedule")),
			(_v$ = ssrHydrationKey(), _g$ = ssrGroup(() => {
				return [
					ssrAttribute("appearance", view() === "month" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "month" ? "brand" : "neutral"),
					ssrAttribute("appearance", view() === "week" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "week" ? "brand" : "neutral"),
					ssrAttribute("appearance", view() === "day" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "day" ? "brand" : "neutral"),
					ssrAttribute("appearance", view() === "list" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "list" ? "brand" : "neutral")
				];
			}, 8), _v$10 = scope(() => {
				return escape(formatDateHeader());
			}), _v$11 = scope((() => {
				var _c$ = memo(() => {
					return view() === "list";
				});
				return () => {
					var _v$29;
					return _c$() ? (_v$29 = ssrHydrationKey(), ssr(_tmpl$5, _v$29)) : void 0;
				};
			})()), ssr(_tmpl$, _v$, ssrStyleProperties("margin-top:", "var(--wa-space-m)", "flex-wrap:", "wrap"), _g$, _g$, _g$, _g$, _g$, _g$, _g$, _g$, _v$10, _v$11)),
			Show(new _P$3(showUnavailabilityPanel, upcomingUnavailabilities, formatDate, formatTime)),
			ListToolbar(new _P$4(families, services, sessions, filteredSessions, list, "Search family, child, service, or status", [{
				param: "status",
				label: "Status",
				options: SESSION_STATUS_OPTIONS
			}], [
				{
					value: "date",
					label: "Date"
				},
				{
					value: "family",
					label: "Family"
				},
				{
					value: "status",
					label: "Status"
				}
			])),
			Show(new _P$11(sessions, unavailabilities, filteredSessions, view, list, currentDate, handleDateClick, sortedSessions)),
			Dialog(new _P$17(showAddSessionModal, services, serviceId, selectedFamily, selectedFamilyId, families, getCurrentDate, getCurrentTime, submission, "Add Care Session", handleCloseModal))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$18(_p63, _p64, _p65, _p66, _p67, _p68, _p69, _p70, _p71, _p72, _p73, _p74, _p75, _p76, _p77, _p78, _p79, _p80, _p81, _p82, _p83, _p84, _p85) {
	this[_m$] = _p63;
	this[_m$2] = _p64;
	this[_m$3] = _p65;
	this[_m$4] = _p66;
	this[_m$5] = _p67;
	this[_m$6] = _p68;
	this[_m$7] = _p69;
	this[_m$8] = _p70;
	this[_m$9] = _p71;
	this[_m$10] = _p72;
	this[_m$11] = _p73;
	this[_m$12] = _p74;
	this[_m$13] = _p75;
	this[_m$14] = _p76;
	this[_m$15] = _p77;
	this[_m$16] = _p78;
	this[_m$17] = _p79;
	this[_m$18] = _p80;
	this[_m$19] = _p81;
	this[_m$20] = _p82;
	this[_m$21] = _p83;
	this[_m$22] = _p84;
	this[_m$23] = _p85;
	Object.defineProperty(this, "children", _d$34);
}
_P$18.prototype = Object.prototype;
var _d$35 = {
	get() {
		return this[_m$].status;
	},
	enumerable: true,
	configurable: true
};
function _P$19(_p86) {
	this[_m$] = _p86;
	Object.defineProperty(this, "status", _d$35);
}
_P$19.prototype = Object.prototype;
var _d$36 = {
	get() {
		return this[_m$].scheduledStart;
	},
	enumerable: true,
	configurable: true
};
function _P$20(_p87) {
	this[_m$] = _p87;
	Object.defineProperty(this, "date", _d$36);
}
_P$20.prototype = Object.prototype;
var _d$37 = {
	get() {
		return this[_m$].scheduledEnd;
	},
	enumerable: true,
	configurable: true
};
function _P$21(_p88) {
	this[_m$] = _p88;
	Object.defineProperty(this, "date", _d$37);
}
_P$21.prototype = Object.prototype;
var _d$38 = {
	get() {
		return this[_m$].sessions;
	},
	enumerable: true,
	configurable: true
};
function _P$22(_p89, _p90) {
	this[_m$] = _p89;
	Object.defineProperty(this, "each", _d$38);
	this.children = _p90;
}
_P$22.prototype = Object.prototype;
var _d$39 = {
	get() {
		return this[_m$].scheduledStart;
	},
	enumerable: true,
	configurable: true
};
function _P$23(_p91) {
	this[_m$] = _p91;
	Object.defineProperty(this, "date", _d$39);
}
_P$23.prototype = Object.prototype;
var _d$40 = {
	get() {
		return this[_m$].slice(0, 3);
	},
	enumerable: true,
	configurable: true
};
function _P$24(_p92, _p93) {
	this[_m$] = _p92;
	Object.defineProperty(this, "each", _d$40);
	this.children = _p93;
}
_P$24.prototype = Object.prototype;
var _d$41 = {
	get() {
		return this[_m$].scheduledStart;
	},
	enumerable: true,
	configurable: true
};
function _P$25(_p94) {
	this[_m$] = _p94;
	Object.defineProperty(this, "date", _d$41);
}
_P$25.prototype = Object.prototype;
var _d$42 = {
	get() {
		return this[_m$].scheduledEnd;
	},
	enumerable: true,
	configurable: true
};
function _P$26(_p95) {
	this[_m$] = _p95;
	Object.defineProperty(this, "date", _d$42);
}
_P$26.prototype = Object.prototype;
function SchedulePage() {
	const { confirm } = useConfirm();
	const list = useListQuery({
		view: "month",
		sort: "date",
		dir: "asc"
	});
	const view = () => {
		const value = list.view();
		if (value === "week" || value === "day" || value === "list" || value === "month") return value;
		return "month";
	};
	const [currentDate, setCurrentDate] = createSignal(parseDateParam(list.date()) ?? /* @__PURE__ */ new Date());
	createEffect(() => {
		const parsed = parseDateParam(list.date());
		if (!parsed) return;
		if (formatDateInput(parsed) !== formatDateInput(currentDate())) setCurrentDate(parsed);
	});
	const services = createMemo(() => getServices());
	const getDateRange = () => {
		const date = currentDate();
		const year = date.getFullYear();
		const month = date.getMonth();
		const day = date.getDate();
		if (view() === "month" || view() === "list") return {
			start: new Date(year, month, 1),
			end: new Date(year, month + 1, 0, 23, 59, 59)
		};
		else if (view() === "week") {
			const dayOfWeek = date.getDay();
			const start = new Date(year, month, day - dayOfWeek);
			start.setHours(0, 0, 0, 0);
			const end = new Date(start);
			end.setDate(start.getDate() + 6);
			end.setHours(23, 59, 59, 999);
			return {
				start,
				end
			};
		} else {
			const start = new Date(year, month, day);
			start.setHours(0, 0, 0, 0);
			const end = new Date(year, month, day);
			end.setHours(23, 59, 59, 999);
			return {
				start,
				end
			};
		}
	};
	const dateRangeSource = createMemo(() => {
		const date = currentDate();
		const currentView = view();
		const range = getDateRange();
		return {
			start: range.start,
			end: range.end,
			key: `${date.getTime()}-${currentView}`
		};
	});
	const sessions = createMemo(() => {
		const source = dateRangeSource();
		return getCareSessionsForRange(source.start, source.end);
	});
	const unavailabilities = createMemo(() => {
		const source = dateRangeSource();
		return getUnavailabilitiesForRange(source.start, source.end);
	});
	const upcomingUnavailabilities = createMemo(() => getUpcomingUnavailabilities());
	const [showUnavailabilityPanel, setShowUnavailabilityPanel] = createSignal(false);
	const [showAddSessionModal, setShowAddSessionModal] = createSignal(false);
	const [selectedDate, setSelectedDate] = createSignal("");
	const [selectedFamilyId, setSelectedFamilyId] = createSignal("");
	const families = createMemo(() => getFamilies());
	const submission = useSubmission(createCareSchedule);
	const selectedFamily = createMemo(() => {
		const id = selectedFamilyId();
		return id ? getFamily(id) : null;
	});
	const [serviceId, setServiceId] = createSignal("");
	const defaultServiceId = () => {
		const family = selectedFamily();
		if (family?.services && family.services.length > 0) return family.services[0].service.id;
		const allServices = services();
		if (allServices && allServices.length > 0) return allServices[0].id;
		return "";
	};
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
	const getCurrentDate = () => {
		return selectedDate() || (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
	};
	const getCurrentTime = () => {
		const now = /* @__PURE__ */ new Date();
		return `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
	};
	const handleCloseModal = () => {
		setShowAddSessionModal(false);
		setSelectedFamilyId("");
		setSelectedDate("");
	};
	const handleDateClick = (date) => {
		const dateStr = date.toISOString().split("T")[0];
		setSelectedDate(dateStr);
		setShowAddSessionModal(true);
	};
	createEffect(() => {
		if (submission.result && !(submission.result instanceof Error)) {
			handleCloseModal();
			window.location.reload();
		}
	});
	const formatDateHeader = () => {
		const date = currentDate();
		if (view() === "month" || view() === "list") return date.toLocaleDateString("en-US", {
			month: "long",
			year: "numeric"
		});
		else if (view() === "week") {
			const range = getDateRange();
			return `${range.start.toLocaleDateString("en-US", {
				month: "short",
				day: "numeric"
			})} - ${range.end.toLocaleDateString("en-US", {
				month: "short",
				day: "numeric",
				year: "numeric"
			})}`;
		} else return date.toLocaleDateString("en-US", {
			weekday: "long",
			month: "long",
			day: "numeric",
			year: "numeric"
		});
	};
	const formatDate = (date) => {
		return new Date(date).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric"
		});
	};
	const formatTime = (time) => {
		const [hours, minutes] = time.split(":");
		const hour = parseInt(hours);
		const ampm = hour >= 12 ? "PM" : "AM";
		return `${hour % 12 || 12}:${minutes} ${ampm}`;
	};
	const filteredSessions = () => {
		return (sessions() ?? []).filter((session) => {
			if (list.family() && session.familyId !== list.family() && session.family?.id !== list.family()) return false;
			if (list.service() && session.service?.id !== list.service()) return false;
			if (list.status() && session.status !== list.status()) return false;
			return matchesQuery(list.q(), sessionSearchParts(session));
		});
	};
	const sortedSessions = () => {
		const field = list.sort() === "family" || list.sort() === "status" ? list.sort() : "date";
		const dir = list.dir();
		return [...filteredSessions()].sort((a, b) => {
			if (field === "family") return compareSort((a.family?.familyName || "").toLowerCase(), (b.family?.familyName || "").toLowerCase(), dir);
			if (field === "status") return compareStatus(a.status || "", b.status || "", dir, SESSION_STATUS_ORDER);
			return compareSort(new Date(a.scheduledStart).getTime(), new Date(b.scheduledStart).getTime(), dir);
		});
	};
	return PageContent(new _P$18(showUnavailabilityPanel, view, formatDateHeader, upcomingUnavailabilities, formatDate, formatTime, families, services, sessions, filteredSessions, list, unavailabilities, currentDate, handleDateClick, sortedSessions, showAddSessionModal, serviceId, selectedFamily, selectedFamilyId, getCurrentDate, getCurrentTime, submission, handleCloseModal));
}
function ListView(props) {
	const formatDate = (date) => {
		return new Date(date).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric"
		});
	};
	const formatDuration = (start, end) => {
		return `${((end.getTime() - start.getTime()) / 36e5).toFixed(1)}h`;
	};
	var _v$74 = ssrHydrationKey(), _v$75 = escape(For(new _P$22(props, (session) => {
		var _lv$2;
		const startTime = new Date(session.scheduledStart);
		const endTime = new Date(session.scheduledEnd);
		const isPast = endTime < /* @__PURE__ */ new Date();
		var _v$76 = ssrHydrationKey(), _v$77 = () => {
			return escape(_lv$2 = `/families/${session.familyId}/sessions/${session.id}`, true);
		}, _v$78 = () => {
			return ssrLinkClaim({ href: _lv$2 });
		}, _v$79 = escape(SessionStatusBadge(new _P$19(session))), _v$80 = scope((() => {
			var _c$12 = memo(() => {
				return !!session.isConfirmed;
			});
			return () => {
				var _v$88;
				return _c$12() ? (_v$88 = ssrHydrationKey(), ssr(_tmpl$22, _v$88)) : escape(session.isConfirmed);
			};
		})()), _v$81 = scope(() => {
			return escape(session.family?.familyName || "Unknown Family");
		}), _v$82 = scope(() => {
			return escape(session.children?.map((c) => `${c.firstName} ${c.lastName}`).join(", ") || "No children");
		}), _v$83 = scope(() => {
			return escape(formatDate(session.scheduledStart));
		}), _v$84 = escape(ClientTime(new _P$20(session))), _v$85 = escape(ClientTime(new _P$21(session))), _v$86 = scope(() => {
			return escape(formatDuration(startTime, endTime));
		}), _v$87 = scope((() => {
			var _c$13 = memo(() => {
				return !!session.hourlyRate;
			});
			return () => {
				var _v$89, _v$90;
				return _c$13() ? (_v$89 = ssrHydrationKey(), _v$90 = scope(() => {
					return escape(session.hourlyRate);
				}), ssr(_tmpl$23, _v$89, ssrStyleProperties("min-width:", "100px", "text-align:", "right"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$90)) : void 0;
			};
		})());
		return ssr(_tmpl$21, _v$76, _v$77, ssrStyleProperties("display:", "block", "padding:", "1rem 1.5rem", "border-bottom:", "1px solid var(--color-border)", "text-decoration:", "none", "color:", "inherit", "transition:", "background-color 0.2s", "opacity:", isPast ? .7 : 1), _v$78, ssrStyleProperties("display:", "flex", "gap:", "1rem", "align-items:", "flex-start", "flex-wrap:", "wrap"), ssrStyleProperties("flex:", "1", "min-width:", "200px"), ssrStyleProperty("margin-bottom:", "0.25rem"), _v$79, _v$80, ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)", "font-size:", "1.125rem"), _v$81, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-top:", "0.25rem"), _v$82, ssrStyleProperty("min-width:", "150px"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$83, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-top:", "0.25rem"), _v$84, _v$85, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$86, _v$87);
	})));
	return ssr(_tmpl$20, _v$74, ssrStyleProperties("overflow:", "hidden", "padding:", 0), ssrStyleProperties("max-height:", "70vh", "overflow:", "auto"), ssrStyleProperties("display:", "flex", "flex-direction:", "column"), _v$75);
}
function MonthView(props) {
	const year = props.currentDate.getFullYear();
	const month = props.currentDate.getMonth();
	const firstDay = new Date(year, month, 1);
	new Date(year, month + 1, 0);
	const startDate = new Date(firstDay);
	startDate.setDate(startDate.getDate() - startDate.getDay());
	const days = [];
	const current = new Date(startDate);
	for (let i = 0; i < 42; i++) {
		days.push(new Date(current));
		current.setDate(current.getDate() + 1);
	}
	const isToday = (date) => {
		const today = /* @__PURE__ */ new Date();
		return date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
	};
	const isCurrentMonth = (date) => {
		return date.getMonth() === month;
	};
	const getSessionsForDay = (date) => {
		return props.sessions.filter((session) => {
			return isSameDay(session.scheduledStart, date);
		});
	};
	const getUnavailabilitiesForDay = (date) => {
		return props.unavailabilities.filter((unav) => {
			const unavStart = ensureDate(unav.startDate);
			const unavEnd = ensureDate(unav.endDate);
			const checkDate = new Date(date);
			checkDate.setHours(12, 0, 0, 0);
			return checkDate >= unavStart && checkDate <= unavEnd;
		});
	};
	var _v$91 = ssrHydrationKey(), _v$92 = escape(For({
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
			var _v$94, _v$95;
			return _v$94 = ssrHydrationKey(), _v$95 = escape(day), ssr(_tmpl$6, _v$94, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)"), _v$95);
		}
	})), _v$93 = escape(For({
		each: days,
		children: (day) => {
			const daySessions = getSessionsForDay(day);
			const dayUnavailabilities = getUnavailabilitiesForDay(day);
			const isCurrentMonthDay = isCurrentMonth(day);
			const isTodayDay = isToday(day);
			var _v$96 = ssrHydrationKey(), _v$97 = () => {
				return ssrStyleProperties("minHeight:", "120px", "border:", "1px solid var(--color-border)", "padding:", "0.5rem", "background-color:", isCurrentMonthDay ? "var(--color-surface)" : "var(--color-surface-muted)", "position:", "relative", "cursor:", props.onDateClick ? "pointer" : "default", "transition:", "background-color 0.2s");
			}, _v$98 = scope(() => {
				return escape(day.getDate());
			}), _v$99 = escape(For({
				each: dayUnavailabilities,
				children: (unav) => {
					var _v$102, _v$103, _v$104;
					return _v$102 = ssrHydrationKey(), _v$103 = () => {
						return ssrAttribute("title", escape(unav.reason || "Unavailable", true));
					}, _v$104 = () => {
						return unav.allDay ? "🚫 Unavailable" : "🚫 Busy";
					}, ssr(_tmpl$26, _v$102, ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", "var(--wa-color-danger-fill-normal)", "color:", "#c53030", "border-radius:", "4px", "font-size:", "0.75rem", "font-weight:", "600"), _v$103, _v$104);
				}
			})), _v$100 = escape(For(new _P$24(daySessions, (session) => {
				var _lv$3;
				const statusColors = {
					SCHEDULED: {
						bg: "var(--wa-color-brand-fill-normal)",
						color: "#2c5282"
					},
					IN_PROGRESS: {
						bg: "#feebc8",
						color: "#7c2d12"
					},
					COMPLETED: {
						bg: "#c6f6d5",
						color: "#276749"
					},
					CANCELLED: {
						bg: "var(--wa-color-danger-fill-normal)",
						color: "#c53030"
					}
				}[session.status] || {
					bg: "var(--color-border)",
					color: "var(--color-text)"
				};
				const isConfirmed = session.isConfirmed;
				const isRecurring = !!session.scheduleId;
				var _v$105 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
					return [
						escape(_lv$3 = `/families/${session.familyId}/sessions/${session.id}`, true),
						ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", isConfirmed ? escape(statusColors.bg, true) : "transparent", "color:", escape(statusColors.color, true), "border:", isConfirmed ? `2px solid ${escape(statusColors.color, true)}` : `2px dashed ${escape(statusColors.color, true)}`, "border-radius:", "4px", "font-size:", "0.75rem", "text-decoration:", "none", "display:", "block", "opacity:", isConfirmed ? 1 : .7, "font-weight:", isConfirmed ? "600" : "400"),
						`${escape(session.family.familyName, true)}${isConfirmed ? " ✓ Confirmed" : isRecurring ? " (Planned)" : ""}`,
						ssrLinkClaim({ href: _lv$3 })
					];
				}, 4), _v$110 = isConfirmed && "✓ ", _v$111 = escape(ClientTime(new _P$23(session))), _v$112 = scope(() => {
					return escape(session.family.familyName);
				});
				return ssr(_tmpl$27, _v$105, _g$4, _g$4, _g$4, _g$4, _v$110, _v$111, _v$112);
			}))), _v$101 = scope((() => {
				var _c$14 = memo(() => {
					return daySessions.length > 3;
				});
				return () => {
					var _v$113, _v$114;
					return _c$14() && (_v$113 = ssrHydrationKey(), _v$114 = () => {
						return escape(daySessions.length) - 3;
					}, ssr(_tmpl$28, _v$113, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-muted)", "padding:", "0.25rem"), _v$114));
				};
			})());
			return ssr(_tmpl$25, _v$96, _v$97, ssrStyleProperties("font-weight:", isTodayDay ? "700" : "400", "color:", isCurrentMonthDay ? "var(--color-text)" : "var(--color-text-subtle)", "margin-bottom:", "0.25rem", "font-size:", isTodayDay ? "1rem" : "0.875rem"), _v$98, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.25rem"), _v$99, _v$100, _v$101);
		}
	}));
	return ssr(_tmpl$24, _v$91, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)", "background-color:", "var(--color-surface-muted)", "borderBottom:", "2px solid var(--color-border)"), _v$92, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)"), _v$93);
}
function WeekView(props) {
	const date = props.currentDate;
	const dayOfWeek = date.getDay();
	const startDate = new Date(date);
	startDate.setDate(date.getDate() - dayOfWeek);
	const days = [];
	for (let i = 0; i < 7; i++) {
		const day = new Date(startDate);
		day.setDate(startDate.getDate() + i);
		days.push(day);
	}
	const hours = Array.from({ length: 24 }, (_, i) => i);
	const getSessionsForDayAndHour = (day, hour) => {
		return props.sessions.filter((session) => {
			if (!isSameDay(session.scheduledStart, day)) return false;
			return ensureDate(session.scheduledStart).getHours() === hour;
		});
	};
	const getUnavailabilitiesForDay = (day) => {
		return props.unavailabilities.filter((unav) => {
			const unavStart = ensureDate(unav.startDate);
			const unavEnd = ensureDate(unav.endDate);
			const checkDate = new Date(day);
			checkDate.setHours(12, 0, 0, 0);
			return checkDate >= unavStart && checkDate <= unavEnd;
		});
	};
	const formatTime = (hour) => {
		const ampm = hour >= 12 ? "PM" : "AM";
		return `${hour % 12 || 12}:00 ${ampm}`;
	};
	var _v$115 = ssrHydrationKey(), _v$116 = escape(For({
		each: days,
		children: (day) => {
			var _v$118, _v$119, _v$120;
			return _v$118 = ssrHydrationKey(), _v$119 = scope(() => {
				return escape(day.toLocaleDateString("en-US", { weekday: "short" }));
			}), _v$120 = scope(() => {
				return escape(day.getDate());
			}), ssr(_tmpl$30, _v$118, ssrStyleProperties("padding:", "1rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)", "borderLeft:", "1px solid var(--color-border)"), _v$119, ssrStyleProperties("font-size:", "1.25rem", "margin-top:", "0.25rem"), _v$120);
		}
	})), _v$117 = escape(For({
		each: hours,
		children: (hour) => {
			var _v$121, _v$122;
			return [(_v$121 = ssrHydrationKey(), _v$122 = scope(() => {
				return escape(formatTime(hour));
			}), ssr(_tmpl$6, _v$121, ssrStyleProperties("padding:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)", "borderTop:", "1px solid var(--color-border)"), _v$122)), For({
				each: days,
				children: (day) => {
					const daySessions = getSessionsForDayAndHour(day, hour);
					const dayUnavailabilities = getUnavailabilitiesForDay(day);
					var _v$123 = ssrHydrationKey(), _v$124 = escape(For({
						each: dayUnavailabilities,
						children: (unav) => {
							if (unav.allDay || unav.startTime && hour >= parseInt(unav.startTime.split(":")[0])) {
								var _v$126 = ssrHydrationKey();
								return ssr(_tmpl$32, _v$126, ssrStyleProperties("position:", "absolute", "top:", 0, "left:", 0, "right:", 0, "bottom:", 0, "background-color:", "var(--wa-color-danger-fill-normal)", "opacity:", .3, "z-index:", 1));
							}
						}
					})), _v$125 = escape(For({
						each: daySessions,
						children: (session) => {
							var _lv$4;
							const statusColors = {
								SCHEDULED: {
									bg: "var(--wa-color-brand-fill-normal)",
									color: "#2c5282"
								},
								IN_PROGRESS: {
									bg: "#feebc8",
									color: "#7c2d12"
								},
								COMPLETED: {
									bg: "#c6f6d5",
									color: "#276749"
								},
								CANCELLED: {
									bg: "var(--wa-color-danger-fill-normal)",
									color: "#c53030"
								}
							}[session.status] || {
								bg: "var(--color-border)",
								color: "var(--color-text)"
							};
							const isConfirmed = session.isConfirmed;
							const isRecurring = !!session.scheduleId;
							var _v$127 = ssrHydrationKey(), _g$5 = ssrGroup(() => {
								return [
									escape(_lv$4 = `/families/${session.familyId}/sessions/${session.id}`, true),
									ssrStyleProperties("display:", "block", "padding:", "0.25rem 0.5rem", "background-color:", isConfirmed ? escape(statusColors.bg, true) : "transparent", "color:", escape(statusColors.color, true), "border:", isConfirmed ? `2px solid ${escape(statusColors.color, true)}` : `2px dashed ${escape(statusColors.color, true)}`, "border-radius:", "4px", "font-size:", "0.75rem", "text-decoration:", "none", "margin-bottom:", "0.25rem", "z-index:", 2, "position:", "relative", "opacity:", isConfirmed ? 1 : .7, "font-weight:", isConfirmed ? "600" : "400"),
									`${escape(session.family.familyName, true)}${isConfirmed ? " ✓ Confirmed" : isRecurring ? " (Planned)" : ""}`,
									ssrLinkClaim({ href: _lv$4 })
								];
							}, 4), _v$132 = isConfirmed && "✓ ", _v$133 = scope(() => {
								return escape(session.family.familyName);
							});
							return ssr(_tmpl$33, _v$127, _g$5, _g$5, _g$5, _g$5, _v$132, _v$133);
						}
					}));
					return ssr(_tmpl$31, _v$123, ssrStyleProperties("minHeight:", "60px", "borderTop:", "1px solid var(--color-border)", "borderLeft:", "1px solid var(--color-border)", "padding:", "0.25rem", "position:", "relative"), _v$124, _v$125);
				}
			})];
		}
	}));
	return ssr(_tmpl$29, _v$115, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "auto"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "80px repeat(7, 1fr)"), ssrStyleProperties("padding:", "1rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$116, _v$117);
}
function DayView(props) {
	const date = props.currentDate;
	const intervals = Array.from({ length: 48 }, (_, i) => i * 30);
	const getSessionsForInterval = (minutes) => {
		const hour = Math.floor(minutes / 60);
		const minute = minutes % 60;
		const intervalStart = new Date(date);
		intervalStart.setHours(hour, minute, 0, 0);
		const intervalEnd = new Date(intervalStart);
		intervalEnd.setMinutes(intervalEnd.getMinutes() + 30);
		return props.sessions.filter((session) => {
			const sessionStart = ensureDate(session.scheduledStart);
			if (!isSameDay(sessionStart, date)) return false;
			return sessionStart >= intervalStart && sessionStart < intervalEnd;
		});
	};
	const getUnavailabilitiesForInterval = (minutes) => {
		const hour = Math.floor(minutes / 60);
		return props.unavailabilities.filter((unav) => {
			if (unav.allDay) return true;
			if (!unav.startTime || !unav.endTime) return false;
			const startHour = parseInt(unav.startTime.split(":")[0]);
			const endHour = parseInt(unav.endTime.split(":")[0]);
			return hour >= startHour && hour < endHour;
		});
	};
	const formatTime = (minutes) => {
		const hour = Math.floor(minutes / 60);
		const minute = minutes % 60;
		const ampm = hour >= 12 ? "PM" : "AM";
		return `${hour % 12 || 12}:${minute.toString().padStart(2, "0")} ${ampm}`;
	};
	var _v$134 = ssrHydrationKey(), _v$135 = scope(() => {
		return escape(date.toLocaleDateString("en-US", {
			weekday: "long",
			month: "long",
			day: "numeric",
			year: "numeric"
		}));
	}), _v$136 = escape(For({
		each: intervals,
		children: (intervalMinutes) => {
			var _v$137, _v$138, _v$139, _v$140, _v$141;
			const intervalSessions = getSessionsForInterval(intervalMinutes);
			const intervalUnavailabilities = getUnavailabilitiesForInterval(intervalMinutes);
			return [(_v$137 = ssrHydrationKey(), _v$138 = scope(() => {
				return escape(formatTime(intervalMinutes));
			}), ssr(_tmpl$6, _v$137, ssrStyleProperties("padding:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)", "borderTop:", "1px solid var(--color-border)", "min-height:", "60px"), _v$138)), (_v$139 = ssrHydrationKey(), _v$140 = escape(For({
				each: intervalUnavailabilities,
				children: (unav) => {
					var _v$142, _v$143;
					return _v$142 = ssrHydrationKey(), _v$143 = () => {
						return ssrAttribute("title", escape(unav.reason || "Unavailable", true));
					}, ssr(_tmpl$35, _v$142, ssrStyleProperties("position:", "absolute", "top:", 0, "left:", 0, "right:", 0, "bottom:", 0, "background-color:", "var(--wa-color-danger-fill-normal)", "opacity:", .3, "z-index:", 1), _v$143);
				}
			})), _v$141 = escape(For({
				each: intervalSessions,
				children: (session) => {
					var _lv$5;
					const statusColors = {
						SCHEDULED: {
							bg: "var(--wa-color-brand-fill-normal)",
							color: "#2c5282"
						},
						IN_PROGRESS: {
							bg: "#feebc8",
							color: "#7c2d12"
						},
						COMPLETED: {
							bg: "#c6f6d5",
							color: "#276749"
						},
						CANCELLED: {
							bg: "var(--wa-color-danger-fill-normal)",
							color: "#c53030"
						}
					}[session.status] || {
						bg: "var(--color-border)",
						color: "var(--color-text)"
					};
					const isConfirmed = session.isConfirmed;
					const isRecurring = !!session.scheduleId;
					const startTime = ensureDate(session.scheduledStart);
					const duration = (ensureDate(session.scheduledEnd).getTime() - startTime.getTime()) / 6e4;
					const height = Math.max(60, duration / 30 * 60);
					var _v$144 = ssrHydrationKey(), _g$6 = ssrGroup(() => {
						return [
							escape(_lv$5 = `/families/${session.familyId}/sessions/${session.id}`, true),
							ssrStyleProperties("display:", "block", "padding:", "0.5rem", "background-color:", isConfirmed ? escape(statusColors.bg, true) : "transparent", "color:", escape(statusColors.color, true), "border:", isConfirmed ? `2px solid ${escape(statusColors.color, true)}` : `2px dashed ${escape(statusColors.color, true)}`, "border-radius:", "4px", "font-size:", "0.875rem", "text-decoration:", "none", "margin-bottom:", "0.25rem", "z-index:", 2, "position:", "relative", "min-height:", `${escape(height, true)}px`, "opacity:", isConfirmed ? 1 : .7),
							`${escape(session.family.familyName, true)}${isConfirmed ? " ✓ Confirmed" : isRecurring ? " (Planned Recurring)" : ""}`,
							ssrLinkClaim({ href: _lv$5 })
						];
					}, 4), _v$149 = isConfirmed && "✓ ", _v$150 = scope(() => {
						return escape(session.family.familyName);
					}), _v$151 = !isConfirmed && isRecurring && " (Planned)", _v$152 = escape(ClientTime(new _P$25(session))), _v$153 = escape(ClientTime(new _P$26(session))), _v$154 = scope(() => {
						return escape(session.children.map((c) => c.firstName).join(", "));
					});
					return ssr(_tmpl$36, _v$144, _g$6, _g$6, _g$6, _g$6, ssrStyleProperty("font-weight:", isConfirmed ? "700" : "500"), _v$149, _v$150, _v$151, ssrStyleProperties("font-size:", "0.75rem", "margin-top:", "0.25rem"), _v$152, _v$153, ssrStyleProperties("font-size:", "0.75rem", "margin-top:", "0.25rem"), _v$154);
				}
			})), ssr(_tmpl$31, _v$139, ssrStyleProperties("padding:", "0.5rem", "borderTop:", "1px solid var(--color-border)", "min-height:", "60px", "position:", "relative"), _v$140, _v$141))];
		}
	}));
	return ssr(_tmpl$34, _v$134, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "auto"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "120px 1fr"), ssrStyleProperties("padding:", "1rem", "font-weight:", "600", "color:", "var(--color-text)", "borderBottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "1rem", "font-weight:", "600", "color:", "var(--color-text)", "borderBottom:", "2px solid var(--color-border)", "text-align:", "center"), _v$135, _v$136);
}
//#endregion
export { SchedulePage as default };
