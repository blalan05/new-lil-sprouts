import { Bt as EmptyState, X as ReportSeverityBadge, Xt as PageHeader, Yt as PageContent, Z as ReportTypeBadge, ct as matchesQuery, et as REPORT_SEVERITY_OPTIONS, it as compareSort, pt as reportSearchParts, tt as REPORT_TYPE_OPTIONS, w as getReportLog, zt as ListToolbar } from "../server.js";
import { t as useListQuery } from "./use-list-query-C7hTJ7LC.js";
import { escape, memo, scope, ssr, ssrGroup, ssrHydrationKey, ssrLinkClaim, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createMemo } from "solid-js";
//#region src/routes/reports/activity.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<a",
	" href=\"/reports\"",
	"><wa-button appearance=\"outlined\">Back to reports</wa-button></a>"
];
var _tmpl$2 = [
	"<p",
	" class=\"wa-body-m wa-color-text-quiet\" style=\"",
	"\">Loading reports...</p>"
];
var _tmpl$3 = [
	"<wa-card",
	" style=\"",
	"\"><div style=\"",
	"\" class=\"table-responsive\"><table style=\"",
	"\"><thead style=\"",
	"\"><tr><th style=\"",
	"\">When</th><th style=\"",
	"\">Child</th><th style=\"",
	"\">Family</th><th style=\"",
	"\">Type</th><th style=\"",
	"\">Severity</th><th style=\"",
	"\">Title</th></tr></thead><tbody>",
	"</tbody></table></div></wa-card>"
];
var _tmpl$4 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></td></tr>"
];
var _tmpl$5 = [
	"<a",
	" href=\"",
	"\"",
	">",
	"</a>"
];
var _tmpl$6 = [
	"<span",
	">",
	"</span>"
];
var _tmpl$7 = ["<div", " class=\"wa-body-s wa-color-text-quiet\">Follow-up needed</div>"];
var _lk$ = { href: "/reports" };
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _m$4 = Symbol();
var _d$ = {
	get() {
		var _v$ = ssrHydrationKey();
		return ssr(_tmpl$, _v$, ssrLinkClaim(_lk$));
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this.title = _p;
	this.description = _p2;
	Object.defineProperty(this, "actions", _d$);
}
_P$.prototype = Object.prototype;
var _d$2 = {
	get() {
		const reports = this[_m$];
		return reports()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$3 = {
	get() {
		const filtered = this[_m$2];
		return filtered().length;
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4, _p5, _p6, _p7, _p8) {
	this[_m$] = _p3;
	this[_m$2] = _p4;
	this.query = _p5;
	this.searchPlaceholder = _p6;
	this.chipGroups = _p7;
	this.sortOptions = _p8;
	Object.defineProperty(this, "total", _d$2);
	Object.defineProperty(this, "visible", _d$3);
}
_P$2.prototype = Object.prototype;
var _d$4 = {
	get() {
		return this[_m$].type;
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p9) {
	this[_m$] = _p9;
	Object.defineProperty(this, "type", _d$4);
}
_P$3.prototype = Object.prototype;
var _d$5 = {
	get() {
		return this[_m$].severity;
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p0) {
	this[_m$] = _p0;
	Object.defineProperty(this, "severity", _d$5);
}
_P$4.prototype = Object.prototype;
var _d$6 = {
	get() {
		const filtered = this[_m$];
		return filtered();
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p1, _p10) {
	this[_m$] = _p1;
	Object.defineProperty(this, "each", _d$6);
	this.children = _p10;
}
_P$5.prototype = Object.prototype;
var _d$7 = {
	get() {
		const reports = this[_m$];
		return (reports()?.length ?? 0) === 0 ? "No session reports yet." : "No reports match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$8 = {
	get() {
		const reports = this[_m$];
		return (reports()?.length ?? 0) > 0 ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p11, _p12) {
	this[_m$] = _p11;
	Object.defineProperty(this, "message", _d$7);
	Object.defineProperty(this, "actionLabel", _d$8);
	this.onAction = _p12;
}
_P$6.prototype = Object.prototype;
var _d$9 = {
	get() {
		const reports = this[_m$];
		return reports();
	},
	enumerable: true,
	configurable: true
};
var _d$10 = {
	get() {
		var _v$2 = ssrHydrationKey();
		return ssr(_tmpl$2, _v$2, ssrStyleProperty("text-align:", "center"));
	},
	enumerable: true,
	configurable: true
};
var _d$11 = {
	get() {
		const filtered = this[_m$2];
		const formatWhen = this[_m$3];
		const reports = this[_m$];
		const list = this[_m$4];
		return memo(() => {
			var _v$3, _v$4;
			return memo(() => {
				return filtered().length > 0;
			})() ? (_v$3 = ssrHydrationKey(), _v$4 = escape(For(new _P$5(filtered, (report) => {
				var _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12, _v$13;
				return _v$5 = ssrHydrationKey(), _v$6 = scope(() => {
					return escape(formatWhen(report.timestamp));
				}), _v$7 = scope(() => {
					return escape(report.child.firstName);
				}), _v$8 = scope(() => {
					return escape(report.child.lastName);
				}), _v$9 = scope(() => {
					return escape(report.careSession.family?.familyName ?? "—");
				}), _v$10 = escape(ReportTypeBadge(new _P$3(report))), _v$11 = escape(ReportSeverityBadge(new _P$4(report))), _v$12 = scope((() => {
					var _c$ = memo(() => {
						return !!report.careSession.family;
					});
					return () => {
						var _lv$, _v$14, _g$, _v$17, _v$18, _v$19;
						return _c$() ? (_v$14 = ssrHydrationKey(), _g$ = ssrGroup(() => {
							return [escape(_lv$ = `/families/${report.careSession.family?.id}/sessions/${report.careSessionId}`, true), ssrLinkClaim({ href: _lv$ })];
						}, 2), _v$17 = scope(() => {
							return escape(report.title);
						}), ssr(_tmpl$5, _v$14, _g$, _g$, _v$17)) : (_v$18 = ssrHydrationKey(), _v$19 = scope(() => {
							return escape(report.title);
						}), ssr(_tmpl$6, _v$18, _v$19));
					};
				})()), _v$13 = scope((() => {
					var _c$2 = memo(() => {
						return !!report.followUpNeeded;
					});
					return () => {
						var _v$20;
						return _c$2() ? (_v$20 = ssrHydrationKey(), ssr(_tmpl$7, _v$20)) : void 0;
					};
				})()), ssr(_tmpl$4, _v$5, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$6, ssrStyleProperty("padding:", "0.75rem"), _v$7, _v$8, ssrStyleProperty("padding:", "0.75rem"), _v$9, ssrStyleProperty("padding:", "0.75rem"), _v$10, ssrStyleProperty("padding:", "0.75rem"), _v$11, ssrStyleProperty("padding:", "0.75rem"), _v$12, _v$13);
			}))), ssr(_tmpl$3, _v$3, ssrStyleProperties("overflow:", "hidden", "padding:", 0), ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), _v$4)) : EmptyState(new _P$6(reports, () => list.clearFilters()));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p13, _p14, _p15, _p16) {
	this[_m$] = _p13;
	this[_m$2] = _p14;
	this[_m$3] = _p15;
	this[_m$4] = _p16;
	Object.defineProperty(this, "when", _d$9);
	Object.defineProperty(this, "fallback", _d$10);
	Object.defineProperty(this, "children", _d$11);
}
_P$7.prototype = Object.prototype;
var _d$12 = {
	get() {
		const reports = this[_m$];
		const filtered = this[_m$2];
		const list = this[_m$3];
		const formatWhen = this[_m$4];
		return [
			PageHeader(new _P$("Session reports", "Incidents, meals, naps, and other notes logged during care.")),
			ListToolbar(new _P$2(reports, filtered, list, "Search child, family, title, type, or severity", [{
				param: "status",
				label: "Type",
				options: REPORT_TYPE_OPTIONS
			}, {
				param: "severity",
				label: "Severity",
				options: REPORT_SEVERITY_OPTIONS
			}], [
				{
					value: "date",
					label: "Date"
				},
				{
					value: "child",
					label: "Child"
				},
				{
					value: "type",
					label: "Type"
				},
				{
					value: "severity",
					label: "Severity"
				}
			])),
			Show(new _P$7(reports, filtered, formatWhen, list))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p17, _p18, _p19, _p20) {
	this[_m$] = _p17;
	this[_m$2] = _p18;
	this[_m$3] = _p19;
	this[_m$4] = _p20;
	Object.defineProperty(this, "children", _d$12);
}
_P$8.prototype = Object.prototype;
function ReportActivity() {
	const list = useListQuery({
		sort: "date",
		dir: "desc"
	});
	const reports = createMemo(() => getReportLog());
	const filtered = () => {
		const rows = (reports() ?? []).filter((report) => {
			if (list.status() && report.type !== list.status()) return false;
			if (list.param("severity") && report.severity !== list.param("severity")) return false;
			return matchesQuery(list.q(), reportSearchParts(report));
		});
		const dir = list.dir();
		const field = list.sort() === "severity" || list.sort() === "type" || list.sort() === "child" ? list.sort() : "date";
		return [...rows].sort((a, b) => {
			if (field === "severity") return compareSort(a.severity, b.severity, dir);
			if (field === "type") return compareSort(a.type, b.type, dir);
			if (field === "child") return compareSort(`${a.child.lastName} ${a.child.firstName}`.toLowerCase(), `${b.child.lastName} ${b.child.firstName}`.toLowerCase(), dir);
			return compareSort(new Date(a.timestamp).getTime(), new Date(b.timestamp).getTime(), dir);
		});
	};
	const formatWhen = (value) => new Date(value).toLocaleString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
	return PageContent(new _P$8(reports, filtered, list, formatWhen));
}
//#endregion
export { ReportActivity as default };
