import { Xt as PageHeader, Yt as PageContent, Zt as useConfirm, r as getUpcomingUnavailabilities } from "../server.js";
import { escape, memo, scope, ssr, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For } from "solid-js";
//#region src/routes/unavailability/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-card",
	">",
	"</wa-card>"
];
var _tmpl$2 = ["<wa-button", " href=\"/unavailability/new\" variant=\"danger\" appearance=\"filled\">+ Block Time</wa-button>"];
var _tmpl$3 = [
	"<div",
	" class=\"wa-stack wa-gap-s\">",
	"</div>"
];
var _tmpl$4 = [
	"<div",
	" class=\"wa-stack wa-gap-m\" style=\"",
	"\"><p class=\"wa-body-l wa-color-text-quiet\">No unavailable times set</p><p class=\"wa-body-m wa-color-text-quiet\">Block out vacation days, holidays, or specific times when you&apos;re unavailable</p><wa-button href=\"/unavailability/new\" variant=\"danger\" appearance=\"filled\">Block Your First Time</wa-button></div>"
];
var _tmpl$5 = [
	"<div",
	" class=\"wa-flank wa-gap-m\" style=\"",
	"\"><div class=\"wa-stack wa-gap-xs\" style=\"",
	"\"><div class=\"wa-cluster wa-gap-s\"><h3 class=\"wa-heading-m\">",
	"</h3><wa-badge variant=\"danger\" appearance=\"filled-outlined\" pill>",
	"</wa-badge></div><div class=\"wa-cluster wa-gap-l\"><div><span class=\"wa-body-s wa-color-text-quiet\">From: </span><span class=\"wa-body-s\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></div><div><span class=\"wa-body-s wa-color-text-quiet\">To: </span><span class=\"wa-body-s\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></div></div><!--$-->",
	"<!--/--></div><div class=\"wa-cluster wa-gap-s\"><wa-button href=\"",
	"\" appearance=\"outlined\" size=\"small\">Edit</wa-button><wa-button variant=\"danger\" appearance=\"outlined\" size=\"small\">Delete</wa-button></div></div>"
];
var _tmpl$6 = [
	"<p",
	" class=\"wa-body-s wa-color-text-quiet\">",
	"</p>"
];
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _d$ = {
	get() {
		var _v$3 = ssrHydrationKey();
		return ssr(_tmpl$2, _v$3);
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
		const unavailabilities = this[_m$];
		return unavailabilities();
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
		const unavailabilities = this[_m$];
		const formatDate = this[_m$2];
		const formatTime = this[_m$3];
		var _v$, _v$2;
		return [PageHeader(new _P$("Unavailable Times", "Manage days and times when care is not available")), (_v$ = ssrHydrationKey(), _v$2 = scope((() => {
			var _c$ = memo(() => {
				return !!unavailabilities()?.length;
			});
			return () => {
				var _v$4, _v$5, _v$6;
				return _c$() ? (_v$4 = ssrHydrationKey(), _v$5 = escape(For(new _P$2(unavailabilities, (unavailability) => {
					var _v$7, _v$8, _v$9, _v$10, _v$11, _v$12, _v$13, _v$14, _v$15;
					return _v$7 = ssrHydrationKey(), _v$8 = scope(() => {
						return escape(unavailability.reason || "Time Off");
					}), _v$9 = () => {
						return unavailability.allDay ? "All Day" : "Specific Hours";
					}, _v$10 = scope(() => {
						return escape(formatDate(unavailability.startDate));
					}), _v$11 = scope((() => {
						var _c$2 = memo(() => {
							return !!(!unavailability.allDay && unavailability.startTime);
						});
						return () => {
							return _c$2() ? ` at ${escape(formatTime(unavailability.startTime))}` : !unavailability.allDay && escape(unavailability.startTime);
						};
					})()), _v$12 = scope(() => {
						return escape(formatDate(unavailability.endDate));
					}), _v$13 = scope((() => {
						var _c$3 = memo(() => {
							return !!(!unavailability.allDay && unavailability.endTime);
						});
						return () => {
							return _c$3() ? ` at ${escape(formatTime(unavailability.endTime))}` : !unavailability.allDay && escape(unavailability.endTime);
						};
					})()), _v$14 = scope((() => {
						var _c$4 = memo(() => {
							return !!unavailability.notes;
						});
						return () => {
							var _v$16, _v$17;
							return _c$4() ? (_v$16 = ssrHydrationKey(), _v$17 = scope(() => {
								return escape(unavailability.notes);
							}), ssr(_tmpl$6, _v$16, _v$17)) : void 0;
						};
					})()), _v$15 = () => {
						return `/unavailability/${escape(unavailability.id, true)}/edit`;
					}, ssr(_tmpl$5, _v$7, ssrStyleProperties("padding:", "var(--wa-space-m)", "border-bottom:", "1px solid var(--wa-color-neutral-90)"), ssrStyleProperty("flex:", "1"), _v$8, _v$9, _v$10, _v$11, _v$12, _v$13, _v$14, _v$15);
				}))), ssr(_tmpl$3, _v$4, _v$5)) : (_v$6 = ssrHydrationKey(), ssr(_tmpl$4, _v$6, ssrStyleProperties("padding:", "var(--wa-space-xl)", "text-align:", "center")));
			};
		})()), ssr(_tmpl$, _v$, _v$2))];
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5, _p6, _p7) {
	this[_m$] = _p5;
	this[_m$2] = _p6;
	this[_m$3] = _p7;
	Object.defineProperty(this, "children", _d$3);
}
_P$3.prototype = Object.prototype;
function UnavailabilityList() {
	const { confirm } = useConfirm();
	const unavailabilities = createMemo(() => getUpcomingUnavailabilities());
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
	return PageContent(new _P$3(unavailabilities, formatDate, formatTime));
}
//#endregion
export { UnavailabilityList as default };
