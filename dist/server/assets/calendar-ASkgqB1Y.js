import { Mt as isSameDay, O as getCareSessionsForRange, Ot as ensureDate, Xt as PageHeader, Yt as PageContent, jt as formatTimeLocal } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrHydrationKey, ssrIn, ssrOption, ssrSelect, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, createMemo, createSignal } from "solid-js";
//#region src/routes/reports/calendar.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<div",
	" class=\"no-print wa-stack wa-gap-m\"><wa-button href=\"/reports\" appearance=\"plain\" size=\"small\">&#8592; Back to Reports</wa-button><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-m\" style=\"",
	"\"><div><label style=\"",
	"\">Month</label><select style=\"",
	"\">",
	"</select></div><div><label style=\"",
	"\">Year</label><select style=\"",
	"\">",
	"</select></div></div></div>"
];
var _tmpl$2 = [
	"<div",
	" style=\"",
	"\" class=\"print-header\"><h1 style=\"",
	"\" class=\"print-title no-print\">Care Sessions Calendar</h1><div style=\"",
	"\" class=\"print-month\">",
	"</div><div style=\"",
	"\" class=\"print-summary\">Total Sessions: <!--$-->",
	"<!--/--> | Total Hours: <!--$-->",
	"<!--/-->h</div></div>"
];
var _tmpl$3 = [
	"<div",
	" style=\"",
	"\" class=\"calendar-container\"><div style=\"",
	"\" class=\"calendar-day-headers\">",
	"</div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$4 = ["<style", ">\n          @media print {\n            .no-print {\n              display: none !important;\n            }\n\n            /* Optimize for landscape orientation - single page */\n            @page {\n              size: landscape;\n              margin: 0.05in 0.2in;\n            }\n\n            * {\n              box-sizing: border-box;\n            }\n\n            html, body {\n              margin: 0 !important;\n              padding: 0 !important;\n              height: 100% !important;\n            }\n\n            /* Container optimization */\n            div[style*=\"max-width\"] {\n              max-width: 100% !important;\n              padding: 0 !important;\n              margin: 0 !important;\n              height: 100% !important;\n            }\n\n            /* Ultra-compact header for single page - override all inline styles */\n            .print-header {\n              page-break-after: avoid;\n              margin-bottom: 0.05rem !important;\n              padding: 0 !important;\n              line-height: 1 !important;\n              height: auto !important;\n              text-align: center !important;\n            }\n\n            /* Hide title in print */\n            .print-header h1.print-title,\n            .print-title {\n              display: none !important;\n            }\n\n            /* Month name - bigger for print */\n            .print-header .print-month,\n            .print-month {\n              font-size: 0.85rem !important;\n              margin: 0 0 0.02rem 0 !important;\n              padding: 0 !important;\n              line-height: 1 !important;\n              display: block !important;\n              font-weight: 600 !important;\n            }\n\n            /* Summary - show in print with appropriate size */\n            .print-header .print-summary,\n            .print-summary {\n              font-size: 0.65rem !important;\n              margin: 0 !important;\n              padding: 0 !important;\n              line-height: 1 !important;\n              display: block !important;\n            }\n\n            /* Calendar container - maximize space */\n            .calendar-container {\n              page-break-inside: avoid;\n              border-radius: 0 !important;\n              border: 1px solid #2d3748 !important;\n              margin-top: 0.02rem !important;\n              height: calc(100% - 0.2in) !important;\n              display: flex !important;\n              flex-direction: column !important;\n            }\n\n            /* Day headers - ultra compact */\n            .calendar-day-headers {\n              padding: 0.08rem 0.06rem !important;\n              border-bottom: 1px solid #2d3748 !important;\n              flex-shrink: 0 !important;\n            }\n\n            .calendar-day-header {\n              padding: 0.08rem 0.06rem !important;\n              font-size: 0.6rem !important;\n              font-weight: 700 !important;\n              line-height: 1 !important;\n            }\n\n            /* Calendar grid - ensure proper layout */\n            .calendar-grid {\n              display: grid !important;\n              grid-template-columns: repeat(7, 1fr) !important;\n              flex: 1 !important;\n              min-height: 0 !important;\n            }\n\n            /* Calendar day cells - fit on single page with header */\n            /* Landscape: 11in - 0.1in margins = 10.9in usable */\n            /* Header ~0.12in + Day headers ~0.12in = 0.24in */\n            /* Remaining ~10.66in / 6 rows = ~1.78in per row, use 1.15in to be safe */\n            .calendar-day-cell {\n              min-height: 0 !important;\n              height: 1.15in !important;\n              max-height: 1.15in !important;\n              padding: 0.08rem 0.08rem !important;\n              border: 1px solid #cbd5e0 !important;\n              overflow: hidden !important;\n              display: flex !important;\n              flex-direction: column !important;\n            }\n\n            /* Date numbers - compact */\n            .calendar-day-number {\n              font-size: 0.7rem !important;\n              margin-bottom: 0.08rem !important;\n              line-height: 1 !important;\n              flex-shrink: 0 !important;\n            }\n\n            /* Sessions container */\n            .calendar-sessions {\n              gap: 0.08rem !important;\n              flex: 1 !important;\n              overflow: hidden !important;\n              min-height: 0 !important;\n            }\n\n            /* Hide \"No sessions\" text in print */\n            .no-sessions-text {\n              display: none !important;\n            }\n\n            /* Session blocks - ultra compact for print */\n            .session-block {\n              padding: 0.1rem 0.15rem !important;\n              margin-bottom: 0.06rem !important;\n              font-size: 0.55rem !important;\n              line-height: 1.1 !important;\n              border-left-width: 1.5px !important;\n            }\n\n            .session-family {\n              font-size: 0.6rem !important;\n              font-weight: 700 !important;\n              margin-bottom: 0.03rem !important;\n              line-height: 1.1 !important;\n            }\n\n            .session-children {\n              font-size: 0.5rem !important;\n              margin-bottom: 0.03rem !important;\n              line-height: 1.1 !important;\n            }\n\n            .session-time {\n              font-size: 0.5rem !important;\n              line-height: 1.1 !important;\n            }\n          }\n        </style>"];
var _tmpl$5 = ["<wa-button", " variant=\"brand\" appearance=\"filled\">Print Calendar</wa-button>"];
var _tmpl$6 = [
	"<option",
	"",
	"",
	">",
	"</option>"
];
var _tmpl$7 = [
	"<div",
	" style=\"",
	"\" class=\"calendar-day-header\">",
	"</div>"
];
var _tmpl$8 = [
	"<div",
	" style=\"",
	"\" class=\"calendar-grid\">",
	"</div>"
];
var _tmpl$9 = [
	"<div",
	" style=\"",
	"\">Loading sessions...</div>"
];
var _tmpl$10 = [
	"<div",
	" style=\"",
	"\" class=\"calendar-day-cell\"><div style=\"",
	"\" class=\"calendar-day-number\">",
	"</div><div style=\"",
	"\" class=\"calendar-sessions\">",
	"</div></div>"
];
var _tmpl$11 = [
	"<div",
	" style=\"",
	"\" class=\"no-sessions-text\">No sessions</div>"
];
var _tmpl$12 = [
	"<div",
	" style=\"",
	"\" class=\"session-block\"><div style=\"",
	"\" class=\"session-family\">",
	"</div><!--$-->",
	"<!--/--><div style=\"",
	"\" class=\"session-time\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--> (<!--$-->",
	"<!--/-->)</div></div>"
];
var _tmpl$13 = [
	"<div",
	" style=\"",
	"\" class=\"session-children\">",
	"</div>"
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
var _d$ = {
	get() {
		const monthName = this[_m$];
		return monthName();
	},
	enumerable: true,
	configurable: true
};
var _d$2 = {
	get() {
		var _v$13 = ssrHydrationKey();
		return ssr(_tmpl$5, _v$13);
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this[_m$] = _p;
	this.title = _p2;
	Object.defineProperty(this, "description", _d$);
	Object.defineProperty(this, "actions", _d$2);
}
_P$.prototype = Object.prototype;
var _d$3 = {
	get() {
		const getSessionsForDay = this[_m$];
		const day = this[_m$2];
		return getSessionsForDay(day);
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4, _p5) {
	this[_m$] = _p3;
	this[_m$2] = _p4;
	Object.defineProperty(this, "each", _d$3);
	this.children = _p5;
}
_P$2.prototype = Object.prototype;
var _d$4 = {
	get() {
		const calendarDays = this[_m$];
		return calendarDays();
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p6, _p7) {
	this[_m$] = _p6;
	Object.defineProperty(this, "each", _d$4);
	this.children = _p7;
}
_P$3.prototype = Object.prototype;
var _d$5 = {
	get() {
		const monthName = this[_m$];
		const selectedMonth = this[_m$2];
		const selectedYear = this[_m$3];
		const today = this[_m$4];
		const totalSessions = this[_m$5];
		const totalHours = this[_m$6];
		const sessions = this[_m$7];
		const calendarDays = this[_m$8];
		const getSessionsForDay = this[_m$9];
		const isCurrentMonth = this[_m$10];
		const formatDuration = this[_m$11];
		const formatTime = this[_m$12];
		var _v$, _v$2, _s$, _v$3, _s$2, _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = escape(PageHeader(new _P$(monthName, "Care Sessions Calendar"))), _s$ = ssrSelect(selectedMonth()), _v$3 = scope(() => {
				return ssrIn(_s$, () => {
					return escape(Array.from({ length: 12 }, (_, i) => {
						var _v$14, _v$15, _v$16;
						return _v$14 = ssrHydrationKey(), _v$15 = () => {
							return ssrOption(i);
						}, _v$16 = scope(() => {
							return escape(new Date(selectedYear(), i, 1).toLocaleDateString("en-US", { month: "long" }));
						}), ssr(_tmpl$6, _v$14, ssrAttribute("value", escape(i, true)), _v$15, _v$16);
					}));
				});
			}), _s$2 = ssrSelect(selectedYear()), _v$4 = scope(() => {
				return ssrIn(_s$2, () => {
					return escape(Array.from({ length: 5 }, (_, i) => {
						const year = today.getFullYear() - i;
						var _v$17 = ssrHydrationKey(), _v$18 = () => {
							return ssrOption(year);
						}, _v$19 = escape(year);
						return ssr(_tmpl$6, _v$17, ssrAttribute("value", escape(year, true)), _v$18, _v$19);
					}));
				});
			}), ssr(_tmpl$, _v$, _v$2, ssrStyleProperty("flex-wrap:", "wrap"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.25rem", "font-size:", "0.875rem", "color:", "var(--color-text)", "font-weight:", "500"), ssrStyleProperties("padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "0.875rem"), _v$3, ssrStyleProperties("display:", "block", "margin-bottom:", "0.25rem", "font-size:", "0.875rem", "color:", "var(--color-text)", "font-weight:", "500"), ssrStyleProperties("padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "0.875rem"), _v$4)),
			(_v$5 = ssrHydrationKey(), _v$6 = scope(() => {
				return escape(monthName());
			}), _v$7 = scope(() => {
				return escape(totalSessions());
			}), _v$8 = scope(() => {
				return escape(totalHours());
			}), ssr(_tmpl$2, _v$5, ssrStyleProperties("margin-bottom:", "1rem", "text-align:", "center"), ssrStyleProperties("font-size:", "1.75rem", "font-weight:", "700", "color:", "var(--color-text)", "margin:", "0 0 0.5rem 0"), ssrStyleProperties("font-size:", "1.125rem", "color:", "var(--color-text)", "margin-bottom:", "0.5rem"), _v$6, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$7, _v$8)),
			(_v$9 = ssrHydrationKey(), _v$10 = escape(For({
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
					var _v$20, _v$21;
					return _v$20 = ssrHydrationKey(), _v$21 = escape(day), ssr(_tmpl$7, _v$20, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$21);
				}
			})), _v$11 = scope((() => {
				var _c$ = memo(() => {
					return sessions() !== void 0;
				});
				return () => {
					var _v$22, _v$23, _v$24;
					return _c$() ? (_v$22 = ssrHydrationKey(), _v$23 = escape(For(new _P$3(calendarDays, (day) => {
						const daySessions = createMemo(() => {
							if (!sessions()) return [];
							return getSessionsForDay(day);
						});
						const isCurrentMonthDay = isCurrentMonth(day);
						const isToday = day.getDate() === today.getDate() && day.getMonth() === today.getMonth() && day.getFullYear() === today.getFullYear();
						var _v$25 = ssrHydrationKey(), _v$26 = scope(() => {
							return escape(day.getDate());
						}), _v$27 = scope((() => {
							var _c$2 = memo(() => {
								return daySessions().length > 0;
							});
							return () => {
								var _v$28;
								return _c$2() ? escape(For(new _P$2(getSessionsForDay, day, (session) => {
									const startTime = ensureDate(session.scheduledStart);
									const endTime = ensureDate(session.scheduledEnd);
									const duration = formatDuration(startTime, endTime);
									var _v$29 = ssrHydrationKey(), _v$30 = scope(() => {
										return escape(session.family.familyName);
									}), _v$31 = scope((() => {
										var _c$3 = memo(() => {
											return !!(session.children && session.children.length > 0);
										});
										return () => {
											var _v$35, _v$36;
											return _c$3() ? (_v$35 = ssrHydrationKey(), _v$36 = scope(() => {
												return escape(session.children.map((c) => `${c.firstName} ${c.lastName}`).join(", "));
											}), ssr(_tmpl$13, _v$35, ssrStyleProperties("font-size:", "0.65rem", "color:", "var(--color-text)", "margin-bottom:", "0.125rem"), _v$36)) : void 0;
										};
									})()), _v$32 = scope(() => {
										return escape(formatTime(startTime));
									}), _v$33 = scope(() => {
										return escape(formatTime(endTime));
									}), _v$34 = escape(duration);
									return ssr(_tmpl$12, _v$29, ssrStyleProperties("padding:", "0.25rem 0.375rem", "background-color:", "var(--wa-color-brand-fill-normal)", "color:", "#2c5282", "border-radius:", "4px", "font-size:", "0.7rem", "line-height:", "1.3", "border-left:", "2px solid #2c5282", "margin-bottom:", "0.2rem"), ssrStyleProperties("font-weight:", "600", "font-size:", "0.7rem", "margin-bottom:", "0.125rem"), _v$30, _v$31, ssrStyleProperties("font-size:", "0.65rem", "color:", "#1a365d", "font-weight:", "500"), _v$32, _v$33, _v$34);
								}))) : (_v$28 = ssrHydrationKey(), ssr(_tmpl$11, _v$28, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "font-style:", "italic")));
							};
						})());
						return ssr(_tmpl$10, _v$25, ssrStyleProperties("minHeight:", "120px", "border:", "1px solid var(--color-border)", "padding:", "0.5rem", "background-color:", isCurrentMonthDay ? "var(--color-surface)" : "var(--color-surface-muted)", "position:", "relative"), ssrStyleProperties("font-weight:", isToday ? "700" : "400", "color:", isCurrentMonthDay ? "var(--color-text)" : "var(--color-text-subtle)", "margin-bottom:", "0.25rem", "font-size:", isToday ? "1rem" : "0.875rem"), _v$26, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.25rem"), _v$27);
					}))), ssr(_tmpl$8, _v$22, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)"), _v$23)) : (_v$24 = ssrHydrationKey(), ssr(_tmpl$9, _v$24, ssrStyleProperties("padding:", "2rem", "text-align:", "center", "color:", "var(--color-text-muted)")));
				};
			})()), ssr(_tmpl$3, _v$9, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)", "background-color:", "var(--color-surface-muted)", "borderBottom:", "2px solid var(--color-border)"), _v$10, _v$11)),
			(_v$12 = ssrHydrationKey(), ssr(_tmpl$4, _v$12))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p8, _p9, _p0, _p1, _p10, _p11, _p12, _p13, _p14, _p15, _p16, _p17) {
	this[_m$] = _p8;
	this[_m$2] = _p9;
	this[_m$3] = _p0;
	this[_m$4] = _p1;
	this[_m$5] = _p10;
	this[_m$6] = _p11;
	this[_m$7] = _p12;
	this[_m$8] = _p13;
	this[_m$9] = _p14;
	this[_m$10] = _p15;
	this[_m$11] = _p16;
	this[_m$12] = _p17;
	Object.defineProperty(this, "children", _d$5);
}
_P$4.prototype = Object.prototype;
function CalendarReport() {
	const today = /* @__PURE__ */ new Date();
	const previousMonth = today.getMonth() === 0 ? 11 : today.getMonth() - 1;
	const previousYear = today.getMonth() === 0 ? today.getFullYear() - 1 : today.getFullYear();
	const [selectedYear, setSelectedYear] = createSignal(previousYear);
	const [selectedMonth, setSelectedMonth] = createSignal(previousMonth);
	const dateRange = createMemo(() => {
		const year = selectedYear();
		const month = selectedMonth();
		return {
			start: new Date(year, month, 1),
			end: new Date(year, month + 1, 0, 23, 59, 59)
		};
	});
	const sessions = createMemo(() => {
		const range = dateRange();
		return getCareSessionsForRange(range.start, range.end);
	});
	const formatTime = (date) => {
		const d = date instanceof Date ? date : new Date(date);
		if (isNaN(d.getTime())) {
			console.error("Invalid date:", date);
			return "Invalid";
		}
		return formatTimeLocal(d);
	};
	const formatDuration = (start, end) => {
		return `${((end.getTime() - start.getTime()) / 36e5).toFixed(1)}h`;
	};
	const calendarDays = createMemo(() => {
		const year = selectedYear();
		const month = selectedMonth();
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
		return days;
	});
	const isCurrentMonth = (date) => {
		return date.getMonth() === selectedMonth() && date.getFullYear() === selectedYear();
	};
	const getSessionsForDay = (date) => {
		const allSessions = sessions();
		if (!allSessions || allSessions.length === 0) return [];
		const targetYear = date.getFullYear();
		const targetMonth = date.getMonth();
		const targetDay = date.getDate();
		return allSessions.filter((session) => {
			const sessionDate = ensureDate(session.scheduledStart);
			if (isNaN(sessionDate.getTime())) return false;
			return isSameDay(sessionDate, new Date(targetYear, targetMonth, targetDay));
		}).sort((a, b) => {
			return ensureDate(a.scheduledStart).getTime() - ensureDate(b.scheduledStart).getTime();
		});
	};
	const monthName = createMemo(() => {
		return new Date(selectedYear(), selectedMonth(), 1).toLocaleDateString("en-US", {
			month: "long",
			year: "numeric"
		});
	});
	const totalHours = createMemo(() => {
		const allSessions = sessions() || [];
		let total = 0;
		for (const session of allSessions) {
			const start = ensureDate(session.scheduledStart).getTime();
			const end = ensureDate(session.scheduledEnd).getTime();
			total += (end - start) / 36e5;
		}
		return total.toFixed(1);
	});
	const totalSessions = createMemo(() => {
		return sessions()?.length || 0;
	});
	return PageContent(new _P$4(monthName, selectedMonth, selectedYear, today, totalSessions, totalHours, sessions, calendarDays, getSessionsForDay, isCurrentMonth, formatDuration, formatTime));
}
//#endregion
export { CalendarReport as default };
