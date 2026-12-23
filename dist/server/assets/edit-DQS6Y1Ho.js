import { at as useParams } from "./auth-CBj-FR_V.js";
import { Gt as updateChild, Ut as getChild, Xt as PageHeader, Yt as PageContent, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { Show } from "solid-js";
//#region src/routes/families/[id]/children/[childId]/edit.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Child Details</wa-button>"
];
var _tmpl$2 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><input type=\"hidden\" name=\"id\"",
	"><input type=\"hidden\" name=\"familyId\"",
	"><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Basic Information</legend><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name *\" name=\"firstName\" required",
	" placeholder=\"Emma\"></wa-input><wa-input label=\"Last Name *\" name=\"lastName\" required",
	" placeholder=\"Smith\"></wa-input></div><wa-input label=\"Date of Birth *\" name=\"dateOfBirth\" type=\"date\" required",
	"></wa-input><wa-select label=\"Gender\" name=\"gender\"",
	"><wa-option value>Select gender...</wa-option><wa-option value=\"MALE\">Male</wa-option><wa-option value=\"FEMALE\">Female</wa-option><wa-option value=\"OTHER\">Other</wa-option><wa-option value=\"PREFER_NOT_TO_SAY\">Prefer not to say</wa-option></wa-select></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">School Information</legend><wa-input label=\"School Name\" name=\"schoolName\"",
	" placeholder=\"Lincoln Elementary School\"></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Grade\" name=\"schoolGrade\"",
	" placeholder=\"3rd Grade\"></wa-input><wa-input label=\"Teacher Name\" name=\"schoolTeacher\"",
	" placeholder=\"Ms. Johnson\"></wa-input></div></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Medical Information</legend><wa-textarea label=\"Allergies\" name=\"allergies\" rows=\"2\"",
	" placeholder=\"Peanuts, tree nuts, dairy, etc.\" hint=\"List any known allergies\"></wa-textarea><wa-textarea label=\"Medications\" name=\"medications\" rows=\"2\"",
	" placeholder=\"List any regular medications...\"></wa-textarea><wa-textarea label=\"Special Needs\" name=\"specialNeeds\" rows=\"2\"",
	" placeholder=\"Any special needs or accommodations...\"></wa-textarea></fieldset><wa-textarea label=\"Additional Notes\" name=\"notes\" rows=\"4\"",
	" placeholder=\"Any additional information about the child...\"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _m$4 = Symbol();
var _d$ = {
	get() {
		const child = this[_m$];
		return child();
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
		const params = this[_m$];
		const child = this[_m$2];
		const formatDateForInput = this[_m$3];
		const submission = this[_m$4];
		var _v$, _v$2;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}/children/${escape(params.childId, true)}`;
			}, ssr(_tmpl$, _v$, _v$2)),
			PageHeader({ title: "Edit Child" }),
			Show(new _P$(child, (childData) => {
				var _v$3, _g$4, _v$10, _g$3, _g$2, _v$17, _g$, _v$20, _v$4, _v$5;
				return _v$3 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(childData().firstName, true)),
						ssrAttribute("value", escape(childData().lastName, true)),
						ssrAttribute("value", escape(formatDateForInput(childData().dateOfBirth), true)),
						ssrAttribute("value", escape(childData().gender || "", true))
					];
				}, 4), _v$10 = () => {
					return ssrAttribute("value", escape(childData().schoolName || "", true));
				}, _g$3 = ssrGroup(() => {
					return [ssrAttribute("value", escape(childData().schoolGrade || "", true)), ssrAttribute("value", escape(childData().schoolTeacher || "", true))];
				}, 2), _g$2 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(childData().allergies || "", true)),
						ssrAttribute("value", escape(childData().medications || "", true)),
						ssrAttribute("value", escape(childData().specialNeeds || "", true)),
						ssrAttribute("value", escape(childData().notes || "", true))
					];
				}, 4), _v$17 = scope((() => {
					var _c$ = memo(() => {
						return !!submission.result;
					});
					return () => {
						var _v$21, _v$22;
						return _c$() ? (_v$21 = ssrHydrationKey(), _v$22 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$3, _v$21, _v$22)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}/children/${escape(params.childId, true)}`, ssrAttribute("disabled", escape(submission.pending || void 0, true))];
				}, 2), _v$20 = () => {
					return submission.pending ? "Saving..." : "Save Changes";
				}, _v$4 = () => {
					return ssrAttribute("value", escape(childData().id, true));
				}, _v$5 = () => {
					return ssrAttribute("value", escape(childData().familyId, true));
				}, ssr(_tmpl$2, _v$3, ssrAttribute("action", escape(updateChild, true)), _v$4, _v$5, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), ssrStyleProperty("--min-column-size:", "200px"), _g$4, _g$4, _g$4, _g$4, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$10, ssrStyleProperty("--min-column-size:", "200px"), _g$3, _g$3, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _g$2, _g$2, _g$2, _g$2, _v$17, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$20);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4, _p5, _p6) {
	this[_m$] = _p3;
	this[_m$2] = _p4;
	this[_m$3] = _p5;
	this[_m$4] = _p6;
	Object.defineProperty(this, "children", _d$2);
}
_P$2.prototype = Object.prototype;
function EditChild() {
	const params = useParams();
	const child = createMemo(() => getChild(params.childId));
	const submission = useSubmission(updateChild);
	const formatDateForInput = (date) => {
		return new Date(date).toISOString().split("T")[0];
	};
	return PageContent(new _P$2(params, child, formatDateForInput, submission));
}
//#endregion
export { EditChild as default };
