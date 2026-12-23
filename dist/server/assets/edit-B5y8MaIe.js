import { at as useParams } from "./auth-CBj-FR_V.js";
import { J as updateFamilyMember, K as getFamilyMember, Xt as PageHeader, Yt as PageContent, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperty } from "@solidjs/web";
import { Show } from "solid-js";
//#region src/routes/families/[id]/members/[memberId]/edit.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family</wa-button>"
];
var _tmpl$2 = ["<p", " class=\"wa-color-text-quiet\">Loading...</p>"];
var _tmpl$3 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"id\"",
	"><input type=\"hidden\" name=\"familyId\"",
	"><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name *\" name=\"firstName\" required",
	"></wa-input><wa-input label=\"Last Name *\" name=\"lastName\" required",
	"></wa-input></div><wa-select label=\"Relationship *\" name=\"relationship\" required",
	"><wa-option value=\"PARENT\">Parent</wa-option><wa-option value=\"GRANDPARENT\">Grandparent</wa-option><wa-option value=\"AUNT_UNCLE\">Aunt/Uncle</wa-option><wa-option value=\"SIBLING\">Sibling</wa-option><wa-option value=\"BABYSITTER\">Babysitter</wa-option><wa-option value=\"NANNY\">Nanny</wa-option><wa-option value=\"OTHER\">Other</wa-option></wa-select><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Email\" name=\"email\" type=\"email\"",
	"></wa-input><wa-input label=\"Phone\" name=\"phone\" type=\"tel\"",
	"></wa-input></div><wa-textarea label=\"Allergies\" name=\"allergies\" rows=\"2\"",
	"></wa-textarea><wa-checkbox name=\"canPickup\" value=\"true\"",
	">Authorized to pick up children</wa-checkbox><wa-textarea label=\"Notes\" name=\"notes\" rows=\"4\"",
	"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$4 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _d$ = {
	get() {
		const member = this[_m$];
		return member();
	},
	enumerable: true,
	configurable: true
};
var _d$2 = {
	get() {
		var _v$3 = ssrHydrationKey();
		return ssr(_tmpl$2, _v$3);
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
		const params = this[_m$];
		const member = this[_m$2];
		const submission = this[_m$3];
		var _v$, _v$2;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}`;
			}, ssr(_tmpl$, _v$, _v$2)),
			PageHeader({ title: "Edit Family Member" }),
			Show(new _P$(member, (m) => {
				var _v$4, _g$3, _g$2, _v$15, _g$, _v$18, _v$5, _v$6;
				return _v$4 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(m().firstName, true)),
						ssrAttribute("value", escape(m().lastName, true)),
						ssrAttribute("value", escape(m().relationship, true))
					];
				}, 3), _g$2 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(m().email || "", true)),
						ssrAttribute("value", escape(m().phone || "", true)),
						ssrAttribute("value", escape(m().allergies || "", true)),
						ssrAttribute("checked", escape(m().canPickup || void 0, true)),
						ssrAttribute("value", escape(m().notes || "", true))
					];
				}, 5), _v$15 = scope((() => {
					var _c$ = memo(() => {
						return submission.result instanceof Error;
					});
					return () => {
						var _v$19, _v$20;
						return _c$() ? (_v$19 = ssrHydrationKey(), _v$20 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$4, _v$19, _v$20)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}`, ssrAttribute("disabled", escape(submission.pending || void 0, true))];
				}, 2), _v$18 = () => {
					return submission.pending ? "Saving..." : "Save Changes";
				}, _v$5 = () => {
					return ssrAttribute("value", escape(m().id, true));
				}, _v$6 = () => {
					return ssrAttribute("value", escape(params.id, true));
				}, ssr(_tmpl$3, _v$4, ssrAttribute("action", escape(updateFamilyMember, true)), _v$5, _v$6, ssrStyleProperty("--min-column-size:", "200px"), _g$3, _g$3, _g$3, ssrStyleProperty("--min-column-size:", "200px"), _g$2, _g$2, _g$2, _g$2, _g$2, _v$15, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$18);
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
function EditFamilyMember() {
	const params = useParams();
	const member = createMemo(() => getFamilyMember(params.memberId));
	const submission = useSubmission(updateFamilyMember);
	return PageContent(new _P$2(params, member, submission));
}
//#endregion
export { EditFamilyMember as default };
