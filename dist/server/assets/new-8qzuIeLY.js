import { at as useParams } from "./auth-CBj-FR_V.js";
import { G as createFamilyMember, Xt as PageHeader, Yt as PageContent, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperty } from "@solidjs/web";
//#region src/routes/families/[id]/members/new.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family</wa-button>"
];
var _tmpl$2 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"familyId\"",
	"><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name *\" name=\"firstName\" required placeholder=\"Jane\"></wa-input><wa-input label=\"Last Name *\" name=\"lastName\" required placeholder=\"Doe\"></wa-input></div><wa-select label=\"Relationship *\" name=\"relationship\" required><wa-option value>Select relationship...</wa-option><wa-option value=\"PARENT\">Parent</wa-option><wa-option value=\"GRANDPARENT\">Grandparent</wa-option><wa-option value=\"AUNT_UNCLE\">Aunt/Uncle</wa-option><wa-option value=\"SIBLING\">Sibling</wa-option><wa-option value=\"BABYSITTER\">Babysitter</wa-option><wa-option value=\"NANNY\">Nanny</wa-option><wa-option value=\"OTHER\">Other</wa-option></wa-select><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Email\" name=\"email\" type=\"email\" placeholder=\"jane.doe@example.com\" hint=\"Required if you want to invite them to the app\"></wa-input><wa-input label=\"Phone\" name=\"phone\" type=\"tel\" placeholder=\"(555) 123-4567\"></wa-input></div><wa-textarea label=\"Allergies\" name=\"allergies\" rows=\"2\" placeholder=\"Any known allergies...\" hint=\"Important for caregivers to know about any allergies\"></wa-textarea><wa-checkbox name=\"canPickup\" value=\"true\">Authorized to pick up children</wa-checkbox><p class=\"wa-body-s wa-color-text-quiet\">Check this box if this person is allowed to pick up children from care sessions</p><wa-textarea label=\"Notes\" name=\"notes\" rows=\"4\" placeholder=\"Any additional information about this family member...\"></wa-textarea><!--$-->",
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
var _d$ = {
	get() {
		const params = this[_m$];
		const submission = this[_m$2];
		var _v$, _v$2, _v$3, _v$5, _g$, _v$8, _v$4;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}`;
			}, ssr(_tmpl$, _v$, _v$2)),
			PageHeader({ title: "Add Family Member" }),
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
				return submission.pending ? "Adding..." : "Add Family Member";
			}, _v$4 = () => {
				return ssrAttribute("value", escape(params.id, true));
			}, ssr(_tmpl$2, _v$3, ssrAttribute("action", escape(createFamilyMember, true)), _v$4, ssrStyleProperty("--min-column-size:", "200px"), ssrStyleProperty("--min-column-size:", "200px"), _v$5, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$8))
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
function NewFamilyMember() {
	const params = useParams();
	const submission = useSubmission(createFamilyMember);
	return PageContent(new _P$(params, submission));
}
//#endregion
export { NewFamilyMember as default };
