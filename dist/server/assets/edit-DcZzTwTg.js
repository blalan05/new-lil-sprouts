import { at as useParams } from "./auth-CBj-FR_V.js";
import { Xt as PageHeader, Yt as PageContent, i as updateUnavailability, n as getUnavailability, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { Show, createEffect, createSignal } from "solid-js";
//#region src/routes/unavailability/[id]/edit.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = ["<wa-button", " href=\"/schedule\" appearance=\"plain\" size=\"small\">&#8592; Back to Schedule</wa-button>"];
var _tmpl$2 = ["<p", " class=\"wa-color-text-quiet\">Loading...</p>"];
var _tmpl$3 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><input type=\"hidden\" name=\"id\"",
	"><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Time Period</legend><wa-checkbox name=\"allDay\" value=\"true\"",
	">All Day Unavailability</wa-checkbox><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Start Date *\" name=\"startDate\" type=\"date\" required",
	"></wa-input><wa-input label=\"End Date *\" name=\"endDate\" type=\"date\" required",
	"></wa-input></div><!--$-->",
	"<!--/--></fieldset><wa-input label=\"Reason\" name=\"reason\"",
	"></wa-input><wa-textarea label=\"Notes\" name=\"notes\" rows=\"4\"",
	"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"/schedule\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"danger\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$4 = [
	"<div",
	" class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Start Time *\" name=\"startTime\" type=\"time\"",
	"",
	"></wa-input><wa-input label=\"End Time *\" name=\"endTime\" type=\"time\"",
	"",
	"></wa-input></div>"
];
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
		const unavailability = this[_m$];
		return unavailability();
	},
	enumerable: true,
	configurable: true
};
var _d$2 = {
	get() {
		var _v$2 = ssrHydrationKey();
		return ssr(_tmpl$2, _v$2);
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this[_m$] = _p;
	Object.defineProperty(this, "when", _d$);
	Object.defineProperty(this, "fallback", _d$2);
	this.children = _p2;
}
_P$.prototype = Object.prototype;
var _d$3 = {
	get() {
		const unavailability = this[_m$];
		const allDay = this[_m$2];
		const submission = this[_m$3];
		var _v$;
		return [
			(_v$ = ssrHydrationKey(), ssr(_tmpl$, _v$)),
			PageHeader({ title: "Edit Blocked Time" }),
			Show(new _P$(unavailability, (item) => {
				var _v$3, _v$5, _g$2, _v$8, _g$, _v$11, _v$12, _v$13, _v$4;
				return _v$3 = ssrHydrationKey(), _v$5 = () => {
					return ssrAttribute("checked", escape(allDay() || void 0, true));
				}, _g$2 = ssrGroup(() => {
					return [ssrAttribute("value", escape(toDateInput(item().startDate), true)), ssrAttribute("value", escape(toDateInput(item().endDate), true))];
				}, 2), _v$8 = scope((() => {
					var _c$ = memo(() => {
						return !allDay();
					});
					return () => {
						var _v$14, _g$3;
						return _c$() ? (_v$14 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
							return [
								ssrAttribute("required", escape(!allDay() || void 0, true)),
								ssrAttribute("value", escape(item().startTime || "", true)),
								ssrAttribute("required", escape(!allDay() || void 0, true)),
								ssrAttribute("value", escape(item().endTime || "", true))
							];
						}, 4), ssr(_tmpl$4, _v$14, ssrStyleProperty("--min-column-size:", "200px"), _g$3, _g$3, _g$3, _g$3)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [ssrAttribute("value", escape(item().reason || "", true)), ssrAttribute("value", escape(item().notes || "", true))];
				}, 2), _v$11 = scope((() => {
					var _c$2 = memo(() => {
						return submission.result instanceof Error;
					});
					return () => {
						var _v$19, _v$20;
						return _c$2() ? (_v$19 = ssrHydrationKey(), _v$20 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$5, _v$19, _v$20)) : void 0;
					};
				})()), _v$12 = () => {
					return ssrAttribute("disabled", escape(submission.pending || void 0, true));
				}, _v$13 = () => {
					return submission.pending ? "Saving..." : "Save Changes";
				}, _v$4 = () => {
					return ssrAttribute("value", escape(item().id, true));
				}, ssr(_tmpl$3, _v$3, ssrAttribute("action", escape(updateUnavailability, true)), _v$4, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$5, ssrStyleProperty("--min-column-size:", "200px"), _g$2, _g$2, _v$8, _g$, _g$, _v$11, ssrStyleProperty("justify-content:", "flex-end"), _v$12, _v$13);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4, _p5) {
	this[_m$] = _p3;
	this[_m$2] = _p4;
	this[_m$3] = _p5;
	Object.defineProperty(this, "children", _d$3);
}
_P$2.prototype = Object.prototype;
function toDateInput(value) {
	return new Date(value).toISOString().split("T")[0];
}
function EditUnavailability() {
	const params = useParams();
	const unavailability = createMemo(() => getUnavailability(params.id));
	const submission = useSubmission(updateUnavailability);
	const [allDay, setAllDay] = createSignal(true);
	createEffect(() => {
		const item = unavailability();
		if (item) setAllDay(item.allDay);
	});
	return PageContent(new _P$2(unavailability, allDay, submission));
}
//#endregion
export { EditUnavailability as default };
