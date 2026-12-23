import { at as useParams } from "./auth-CBj-FR_V.js";
import { Lt as getFamily, S as createSessionReport, Xt as PageHeader, Yt as PageContent, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createSignal } from "solid-js";
//#region src/routes/families/[id]/sessions/[sessionId]/reports/new.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Session</wa-button>"
];
var _tmpl$2 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><input type=\"hidden\" name=\"careSessionId\"",
	"><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Report Type</legend><wa-select label=\"What happened? *\" name=\"type\" required",
	"><wa-option value=\"GENERAL\">General Update</wa-option><wa-option value=\"ACTIVITY\">Activity/Play</wa-option><wa-option value=\"MEAL\">Meal/Snack</wa-option><wa-option value=\"NAP\">Nap/Rest</wa-option><wa-option value=\"BEHAVIOR\">Behavior Note</wa-option><wa-option value=\"MILESTONE\">Milestone Achieved</wa-option><wa-option value=\"INCIDENT\">Minor Incident</wa-option><wa-option value=\"ACCIDENT\">Accident/Injury</wa-option><wa-option value=\"MEDICATION\">Medication Given</wa-option></wa-select><wa-select label=\"Severity *\" name=\"severity\" required",
	"><wa-option value=\"INFO\">Info - FYI only</wa-option><wa-option value=\"MINOR\">Minor - No action needed</wa-option><wa-option value=\"MODERATE\">Moderate - May need follow-up</wa-option><wa-option value=\"SEVERE\">Severe - Requires attention</wa-option></wa-select></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Which Child?</legend><!--$-->",
	"<!--/--></fieldset><div class=\"wa-stack wa-gap-s\"><label class=\"wa-heading-s\">When did this happen? *</label><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input type=\"date\" name=\"timestampDate\" required",
	"></wa-input><wa-input type=\"time\" name=\"timestampTime\" required",
	"></wa-input></div><input type=\"hidden\" name=\"timestamp\" value=\"",
	"\"></div><wa-input label=\"Brief Summary *\" name=\"title\" required",
	"></wa-input><wa-textarea label=\"Details *\" name=\"description\" rows=\"6\" required",
	"></wa-textarea><!--$-->",
	"<!--/--><wa-checkbox name=\"followUpNeeded\" value=\"true\">Follow-up Needed &#8212; check if parents need to take action or be contacted</wa-checkbox><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3 = [
	"<div",
	" class=\"wa-stack wa-gap-s\">",
	"</div>"
];
var _tmpl$4 = [
	"<p",
	" class=\"wa-color-text-quiet\" style=\"",
	"\">No children for this family</p>"
];
var _tmpl$5 = [
	"<label",
	" style=\"",
	"\"><input type=\"radio\" name=\"childId\"",
	" required><div><div class=\"wa-heading-s\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div></label>"
];
var _tmpl$6 = [
	"<div",
	" class=\"wa-body-s\" style=\"",
	"\">Allergies: <!--$-->",
	"<!--/--></div>"
];
var _tmpl$7 = ["<wa-textarea", " label=\"Action Taken\" name=\"actionTaken\" rows=\"3\" placeholder=\"What did you do in response? First aid applied? Comfort given?\"></wa-textarea>"];
var _tmpl$8 = [
	"<wa-callout",
	" variant=\"danger\"><strong>Important:</strong> Parents will be notified of this <!--$-->",
	"<!--/-->. Make sure to include all relevant details.</wa-callout>"
];
var _tmpl$9 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _m$4 = Symbol();
var _m$5 = Symbol();
var _m$6 = Symbol();
var _m$7 = Symbol();
var _m$8 = Symbol();
var _d$ = {
	get() {
		const familyData = this[_m$];
		return familyData().children;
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
		const family = this[_m$];
		return family();
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4) {
	this[_m$] = _p3;
	Object.defineProperty(this, "when", _d$2);
	this.children = _p4;
}
_P$2.prototype = Object.prototype;
var _d$3 = {
	get() {
		const params = this[_m$];
		const family = this[_m$2];
		const reportType = this[_m$3];
		const getDefaultSeverity = this[_m$4];
		const isIncidentType = this[_m$5];
		const submission = this[_m$6];
		const currentDate = this[_m$7];
		const currentTime = this[_m$8];
		var _v$, _v$2;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}/sessions/${escape(params.sessionId, true)}`;
			}, ssr(_tmpl$, _v$, _v$2)),
			PageHeader({
				title: "Add Session Report",
				description: "Document an incident, activity, meal, or update during this care session"
			}),
			Show(new _P$2(family, (familyData) => {
				var _v$3, _g$3, _v$7, _g$2, _v$10, _v$11, _v$12, _g$, _v$15, _v$4;
				return _v$3 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
					return [ssrAttribute("value", escape(reportType(), true)), ssrAttribute("value", escape(getDefaultSeverity(), true))];
				}, 2), _v$7 = scope((() => {
					var _c$ = memo(() => {
						return !!familyData().children?.length;
					});
					return () => {
						var _v$16, _v$17, _v$18;
						return _c$() ? (_v$16 = ssrHydrationKey(), _v$17 = escape(For(new _P$(familyData, (child) => {
							var _v$19, _v$21, _v$22, _v$23, _v$20;
							return _v$19 = ssrHydrationKey(), _v$21 = scope(() => {
								return escape(child.firstName);
							}), _v$22 = scope(() => {
								return escape(child.lastName);
							}), _v$23 = scope((() => {
								var _c$5 = memo(() => {
									return !!child.allergies;
								});
								return () => {
									var _v$24, _v$25;
									return _c$5() ? (_v$24 = ssrHydrationKey(), _v$25 = scope(() => {
										return escape(child.allergies);
									}), ssr(_tmpl$6, _v$24, ssrStyleProperty("color:", "var(--wa-color-danger-40)"), _v$25)) : void 0;
								};
							})()), _v$20 = () => {
								return ssrAttribute("value", escape(child.id, true));
							}, ssr(_tmpl$5, _v$19, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "var(--wa-space-s)", "padding:", "var(--wa-space-s)", "border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "cursor:", "pointer"), _v$20, _v$21, _v$22, _v$23);
						}))), ssr(_tmpl$3, _v$16, _v$17)) : (_v$18 = ssrHydrationKey(), ssr(_tmpl$4, _v$18, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-m)")));
					};
				})()), _g$2 = ssrGroup(() => {
					return [ssrAttribute("placeholder", reportType() === "MEAL" ? "e.g., Lunch - ate most of meal" : reportType() === "NAP" ? "e.g., Afternoon nap - 1.5 hours" : reportType() === "INCIDENT" ? "e.g., Minor bump on playground" : "Brief description..."), ssrAttribute("placeholder", reportType() === "MEAL" ? "What did they eat? How much? Any issues?" : reportType() === "NAP" ? "How long did they sleep? Any difficulty falling asleep?" : reportType() === "INCIDENT" ? "What happened? Where? How did the child react?" : "Provide detailed information about what happened...")];
				}, 2), _v$10 = scope((() => {
					var _c$2 = memo(() => {
						return !!isIncidentType();
					});
					return () => {
						var _v$26;
						return _c$2() ? (_v$26 = ssrHydrationKey(), ssr(_tmpl$7, _v$26)) : void 0;
					};
				})()), _v$11 = scope((() => {
					var _c$3 = memo(() => {
						return !!isIncidentType();
					});
					return () => {
						var _v$27, _v$28;
						return _c$3() ? (_v$27 = ssrHydrationKey(), _v$28 = scope(() => {
							return escape(reportType().toLowerCase());
						}), ssr(_tmpl$8, _v$27, _v$28)) : void 0;
					};
				})()), _v$12 = scope((() => {
					var _c$4 = memo(() => {
						return !!submission.result;
					});
					return () => {
						var _v$29, _v$30;
						return _c$4() ? (_v$29 = ssrHydrationKey(), _v$30 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$9, _v$29, _v$30)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}/sessions/${escape(params.sessionId, true)}`, ssrAttribute("disabled", escape(submission.pending || void 0, true))];
				}, 2), _v$15 = () => {
					return submission.pending ? "Saving..." : "Save Report";
				}, _v$4 = () => {
					return ssrAttribute("value", escape(params.sessionId, true));
				}, ssr(_tmpl$2, _v$3, ssrAttribute("action", escape(createSessionReport, true)), _v$4, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _g$3, _g$3, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$7, ssrStyleProperty("--min-column-size:", "200px"), ssrAttribute("value", escape(currentDate, true)), ssrAttribute("value", escape(currentTime, true)), `${escape(currentDate, true)}T${escape(currentTime, true)}`, _g$2, _g$2, _v$10, _v$11, _v$12, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$15);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5, _p6, _p7, _p8, _p9, _p0, _p1, _p10) {
	this[_m$] = _p5;
	this[_m$2] = _p6;
	this[_m$3] = _p7;
	this[_m$4] = _p8;
	this[_m$5] = _p9;
	this[_m$6] = _p0;
	this[_m$7] = _p1;
	this[_m$8] = _p10;
	Object.defineProperty(this, "children", _d$3);
}
_P$3.prototype = Object.prototype;
function NewSessionReport() {
	const params = useParams();
	const family = createMemo(() => getFamily(params.id));
	const submission = useSubmission(createSessionReport);
	const [reportType, setReportType] = createSignal("GENERAL");
	const now = /* @__PURE__ */ new Date();
	const currentDate = now.toISOString().split("T")[0];
	const currentTime = now.toTimeString().slice(0, 5);
	const isIncidentType = () => {
		const type = reportType();
		return type === "INCIDENT" || type === "ACCIDENT";
	};
	const getDefaultSeverity = () => {
		switch (reportType()) {
			case "ACCIDENT": return "SEVERE";
			case "INCIDENT": return "MODERATE";
			case "BEHAVIOR": return "MINOR";
			default: return "INFO";
		}
	};
	return PageContent(new _P$3(params, family, reportType, getDefaultSeverity, isIncidentType, submission, currentDate, currentTime));
}
//#endregion
export { NewSessionReport as default };
