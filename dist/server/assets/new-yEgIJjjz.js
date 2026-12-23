import { Xt as PageHeader, Yt as PageContent, rn as useSubmission, t as createUnavailability } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { createSignal } from "solid-js";
//#region src/routes/unavailability/new.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = ["<wa-button", " href=\"/schedule\" appearance=\"plain\" size=\"small\">&#8592; Back to Schedule</wa-button>"];
var _tmpl$2 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Time Period</legend><wa-checkbox name=\"allDay\" value=\"true\"",
	">All Day Unavailability &#8212; entire day(s) are blocked out</wa-checkbox><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Start Date *\" name=\"startDate\" type=\"date\" required",
	"></wa-input><wa-input label=\"End Date *\" name=\"endDate\" type=\"date\" required",
	"></wa-input></div><!--$-->",
	"<!--/--></fieldset><wa-input label=\"Reason\" name=\"reason\" placeholder=\"e.g., Vacation, Holiday, Personal\" hint=\"Optional: Add a reason for your records\"></wa-input><wa-textarea label=\"Notes\" name=\"notes\" rows=\"4\" placeholder=\"Any additional details...\"></wa-textarea><wa-callout variant=\"warning\"><strong>Note:</strong> Blocking time will prevent new sessions from being scheduled during this period. Existing sessions will not be automatically cancelled.</wa-callout><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"/schedule\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"danger\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3 = [
	"<div",
	" class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Start Time *\" name=\"startTime\" type=\"time\"",
	"></wa-input><wa-input label=\"End Time *\" name=\"endTime\" type=\"time\"",
	"></wa-input></div>"
];
var _tmpl$4 = ["<p", " class=\"wa-body-s wa-color-text-quiet\">Only block specific hours within these dates</p>"];
var _tmpl$5 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _d$ = {
	get() {
		const allDay = this[_m$];
		const submission = this[_m$2];
		const today = this[_m$3];
		var _v$, _v$2, _v$3, _v$4, _v$5, _v$6, _v$7;
		return [
			(_v$ = ssrHydrationKey(), ssr(_tmpl$, _v$)),
			PageHeader({
				title: "Block Out Time",
				description: "Mark days or times when you're unavailable for care sessions"
			}),
			(_v$2 = ssrHydrationKey(), _v$3 = () => {
				return ssrAttribute("checked", escape(allDay() || void 0, true));
			}, _v$4 = scope((() => {
				var _c$ = memo(() => {
					return !allDay();
				});
				return () => {
					var _v$8, _g$, _v$11;
					return _c$() ? escape([(_v$8 = ssrHydrationKey(), _g$ = ssrGroup(() => {
						return [ssrAttribute("required", escape(!allDay() || void 0, true)), ssrAttribute("required", escape(!allDay() || void 0, true))];
					}, 2), ssr(_tmpl$3, _v$8, ssrStyleProperty("--min-column-size:", "200px"), _g$, _g$)), (_v$11 = ssrHydrationKey(), ssr(_tmpl$4, _v$11))]) : void 0;
				};
			})()), _v$5 = scope((() => {
				var _c$2 = memo(() => {
					return !!submission.result;
				});
				return () => {
					var _v$12, _v$13;
					return _c$2() ? (_v$12 = ssrHydrationKey(), _v$13 = scope(() => {
						return escape(submission.result.message);
					}), ssr(_tmpl$5, _v$12, _v$13)) : void 0;
				};
			})()), _v$6 = () => {
				return ssrAttribute("disabled", escape(submission.pending || void 0, true));
			}, _v$7 = () => {
				return submission.pending ? "Blocking..." : "Block Time";
			}, ssr(_tmpl$2, _v$2, ssrAttribute("action", escape(createUnavailability, true)), ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$3, ssrStyleProperty("--min-column-size:", "200px"), ssrAttribute("value", escape(today, true)), ssrAttribute("value", escape(today, true)), _v$4, _v$5, ssrStyleProperty("justify-content:", "flex-end"), _v$6, _v$7))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2, _p3) {
	this[_m$] = _p;
	this[_m$2] = _p2;
	this[_m$3] = _p3;
	Object.defineProperty(this, "children", _d$);
}
_P$.prototype = Object.prototype;
function NewUnavailability() {
	const submission = useSubmission(createUnavailability);
	const [allDay, setAllDay] = createSignal(true);
	const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
	return PageContent(new _P$(allDay, submission, today));
}
//#endregion
export { NewUnavailability as default };
