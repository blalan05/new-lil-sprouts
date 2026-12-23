import { at as useParams } from "./auth-CBj-FR_V.js";
import { Vt as createChild, Xt as PageHeader, Yt as PageContent, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
//#region src/routes/families/[id]/children/new.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family</wa-button>"
];
var _tmpl$2 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><input type=\"hidden\" name=\"familyId\"",
	"><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Basic Information</legend><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name *\" name=\"firstName\" required placeholder=\"Emma\"></wa-input><wa-input label=\"Last Name *\" name=\"lastName\" required placeholder=\"Smith\"></wa-input></div><wa-input label=\"Date of Birth *\" name=\"dateOfBirth\" type=\"date\" required></wa-input><wa-select label=\"Gender\" name=\"gender\"><wa-option value>Select gender...</wa-option><wa-option value=\"MALE\">Male</wa-option><wa-option value=\"FEMALE\">Female</wa-option><wa-option value=\"OTHER\">Other</wa-option><wa-option value=\"PREFER_NOT_TO_SAY\">Prefer not to say</wa-option></wa-select></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">School Information</legend><wa-input label=\"School Name\" name=\"schoolName\" placeholder=\"Lincoln Elementary School\"></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Grade\" name=\"schoolGrade\" placeholder=\"3rd Grade\"></wa-input><wa-input label=\"Teacher Name\" name=\"schoolTeacher\" placeholder=\"Ms. Johnson\"></wa-input></div></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Medical Information</legend><wa-textarea label=\"Allergies\" name=\"allergies\" rows=\"2\" placeholder=\"Peanuts, tree nuts, dairy, etc.\" hint=\"List any known allergies\"></wa-textarea><wa-textarea label=\"Medications\" name=\"medications\" rows=\"2\" placeholder=\"List any regular medications...\"></wa-textarea><wa-textarea label=\"Special Needs\" name=\"specialNeeds\" rows=\"2\" placeholder=\"Any special needs or accommodations...\"></wa-textarea></fieldset><wa-textarea label=\"Additional Notes\" name=\"notes\" rows=\"4\" placeholder=\"Any additional information about the child...\"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"success\" appearance=\"filled\"",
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
var _d$ = {
	get() {
		const params = this[_m$];
		const submission = this[_m$2];
		var _v$, _v$2, _v$3, _v$5, _g$, _v$8, _v$4;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}`;
			}, ssr(_tmpl$, _v$, _v$2)),
			PageHeader({ title: "Add Child" }),
			(_v$3 = ssrHydrationKey(), _v$5 = scope((() => {
				var _c$ = memo(() => {
					return !!submission.result;
				});
				return () => {
					var _v$9, _v$10;
					return _c$() ? (_v$9 = ssrHydrationKey(), _v$10 = scope(() => {
						return escape(submission.result.message);
					}), ssr(_tmpl$3, _v$9, _v$10)) : void 0;
				};
			})()), _g$ = ssrGroup(() => {
				return [`/families/${escape(params.id, true)}`, ssrAttribute("disabled", escape(submission.pending || void 0, true))];
			}, 2), _v$8 = () => {
				return submission.pending ? "Adding..." : "Add Child";
			}, _v$4 = () => {
				return ssrAttribute("value", escape(params.id, true));
			}, ssr(_tmpl$2, _v$3, ssrAttribute("action", escape(createChild, true)), _v$4, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), ssrStyleProperty("--min-column-size:", "200px"), ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), ssrStyleProperty("--min-column-size:", "200px"), ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$5, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$8))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this[_m$] = _p;
	this[_m$2] = _p2;
	Object.defineProperty(this, "children", _d$);
}
_P$.prototype = Object.prototype;
function NewChild() {
	const params = useParams();
	const submission = useSubmission(createChild);
	return PageContent(new _P$(params, submission));
}
//#endregion
export { NewChild as default };
