import { at as useParams } from "./auth-CBj-FR_V.js";
import { D as getCareSession, E as editCareSessionFull, Nt as utcToDatetimeLocal, Wt as getChildren, Xt as PageHeader, Yt as PageContent, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For } from "solid-js";
//#region src/routes/families/[id]/sessions/[sessionId]/edit.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Session</wa-button>"
];
var _tmpl$2 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"sessionId\"",
	"><input type=\"hidden\" name=\"timezoneOffset\"",
	"><wa-input label=\"Scheduled Start Time *\" name=\"scheduledStart\" type=\"datetime-local\" required",
	"></wa-input><wa-input label=\"Scheduled End Time *\" name=\"scheduledEnd\" type=\"datetime-local\" required",
	"></wa-input><wa-select label=\"Status *\" name=\"status\" required",
	"><wa-option value=\"SCHEDULED\">Scheduled</wa-option><wa-option value=\"IN_PROGRESS\">In Progress</wa-option><wa-option value=\"COMPLETED\">Completed</wa-option><wa-option value=\"CANCELLED\">Cancelled</wa-option></wa-select><wa-input label=\"Hourly Rate (optional)\" name=\"hourlyRate\" type=\"number\" step=\"0.01\" min=\"0\"",
	" placeholder=\"Leave empty to use service default\"></wa-input><wa-checkbox name=\"isConfirmed\" value=\"true\"",
	">Session Confirmed</wa-checkbox><!--$-->",
	"<!--/--><wa-textarea label=\"Notes\" name=\"notes\" rows=\"4\"",
	" placeholder=\"Add any notes about this session...\"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3 = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading...</div>"
];
var _tmpl$4 = [
	"<div",
	" class=\"wa-stack wa-gap-s\"><label class=\"wa-heading-s\">Children (select all that apply)</label><div class=\"wa-stack wa-gap-s\" style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$5 = [
	"<wa-checkbox",
	" name=\"",
	"\"",
	"",
	"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></wa-checkbox>"
];
var _tmpl$6 = [
	"<wa-callout",
	" variant=\"danger\">Error: <!--$-->",
	"<!--/--></wa-callout>"
];
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _m$4 = Symbol();
var _m$5 = Symbol();
var _d$ = {
	get() {
		const children = this[_m$];
		return children();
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
		const session = this[_m$];
		const children = this[_m$2];
		const params = this[_m$3];
		const isChildSelected = this[_m$4];
		const editSubmission = this[_m$5];
		return memo(() => {
			var _v$, _v$2, _v$3, _g$2, _v$11, _v$12, _v$13, _g$, _v$16, _v$4, _v$5, _v$17;
			return memo(() => {
				return !!(session() && children());
			})() ? [
				(_v$ = ssrHydrationKey(), _v$2 = () => {
					return `/families/${escape(params.id, true)}/sessions/${escape(params.sessionId, true)}`;
				}, ssr(_tmpl$, _v$, _v$2)),
				PageHeader({
					title: "Edit Care Session",
					description: "Update session details, times, and assigned children"
				}),
				(_v$3 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
					return [
						ssrAttribute("value", session()?.scheduledStart ? escape(utcToDatetimeLocal(session().scheduledStart), true) : ""),
						ssrAttribute("value", session()?.scheduledEnd ? escape(utcToDatetimeLocal(session().scheduledEnd), true) : ""),
						ssrAttribute("value", escape(session()?.status || "SCHEDULED", true)),
						ssrAttribute("value", escape(session()?.hourlyRate?.toString() || "", true)),
						ssrAttribute("checked", escape(session()?.isConfirmed || void 0, true))
					];
				}, 5), _v$11 = scope((() => {
					var _c$ = memo(() => {
						return !!(children() && children().length > 0);
					});
					return () => {
						var _v$18, _v$19;
						return _c$() ? (_v$18 = ssrHydrationKey(), _v$19 = escape(For(new _P$(children, (child) => {
							var _v$20, _g$3, _v$24, _v$25;
							return _v$20 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
								return [
									`child_${escape(child.id, true)}`,
									ssrAttribute("value", escape(child.id, true)),
									ssrAttribute("checked", escape(isChildSelected(child.id) || void 0, true))
								];
							}, 3), _v$24 = scope(() => {
								return escape(child.firstName);
							}), _v$25 = scope(() => {
								return escape(child.lastName);
							}), ssr(_tmpl$5, _v$20, _g$3, _g$3, _g$3, _v$24, _v$25);
						}))), ssr(_tmpl$4, _v$18, ssrStyleProperties("padding:", "var(--wa-space-m)", "background-color:", "var(--wa-color-neutral-95)", "border-radius:", "var(--wa-border-radius-m)"), _v$19)) : void 0;
					};
				})()), _v$12 = () => {
					return ssrAttribute("value", escape(session()?.notes || "", true));
				}, _v$13 = scope((() => {
					var _c$2 = memo(() => {
						return editSubmission.result instanceof Error;
					});
					return () => {
						var _v$26, _v$27;
						return _c$2() ? (_v$26 = ssrHydrationKey(), _v$27 = scope(() => {
							return escape(editSubmission.result.message);
						}), ssr(_tmpl$6, _v$26, _v$27)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}/sessions/${escape(params.sessionId, true)}`, ssrAttribute("disabled", escape(editSubmission.pending || void 0, true))];
				}, 2), _v$16 = () => {
					return editSubmission.pending ? "Saving..." : "Save Changes";
				}, _v$4 = () => {
					return ssrAttribute("value", escape(params.sessionId, true));
				}, _v$5 = () => {
					return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).getTimezoneOffset(), true) * -1);
				}, ssr(_tmpl$2, _v$3, ssrAttribute("action", escape(editCareSessionFull, true)), _v$4, _v$5, _g$2, _g$2, _g$2, _g$2, _g$2, _v$11, _v$12, _v$13, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$16))
			] : (_v$17 = ssrHydrationKey(), ssr(_tmpl$3, _v$17, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-2xl)")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4, _p5, _p6, _p7) {
	this[_m$] = _p3;
	this[_m$2] = _p4;
	this[_m$3] = _p5;
	this[_m$4] = _p6;
	this[_m$5] = _p7;
	Object.defineProperty(this, "children", _d$2);
}
_P$2.prototype = Object.prototype;
function EditCareSession() {
	const params = useParams();
	const session = createMemo(() => getCareSession(params.sessionId));
	const children = createMemo(() => getChildren(params.id));
	const editSubmission = useSubmission(editCareSessionFull);
	const isChildSelected = (childId) => {
		return session()?.children?.some((c) => c.id === childId) || false;
	};
	return PageContent(new _P$2(session, children, params, isChildSelected, editSubmission));
}
//#endregion
export { EditCareSession as default };
