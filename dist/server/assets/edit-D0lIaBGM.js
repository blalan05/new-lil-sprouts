import { at as useParams } from "./auth-CBj-FR_V.js";
import { Lt as getFamily, Rt as updateFamily, U as getServices, Xt as PageHeader, Yt as PageContent, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show } from "solid-js";
//#region src/routes/families/[id]/edit.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family Details</wa-button>"
];
var _tmpl$2 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><input type=\"hidden\" name=\"id\"",
	"><wa-input label=\"Family Name *\" id=\"familyName\" name=\"familyName\" required",
	" placeholder=\"Smith Family\"></wa-input><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Parent/Guardian Information</legend><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name *\" id=\"parentFirstName\" name=\"parentFirstName\" required",
	" placeholder=\"John\"></wa-input><wa-input label=\"Last Name *\" id=\"parentLastName\" name=\"parentLastName\" required",
	" placeholder=\"Smith\"></wa-input></div><wa-input label=\"Email *\" id=\"email\" name=\"email\" type=\"email\" required",
	" placeholder=\"john.smith@example.com\"></wa-input><wa-input label=\"Phone\" id=\"phone\" name=\"phone\" type=\"tel\"",
	" placeholder=\"(555) 123-4567\"></wa-input></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Address Information</legend><wa-input label=\"Street Address\" id=\"address\" name=\"address\"",
	" placeholder=\"123 Main St\"></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"City\" id=\"city\" name=\"city\"",
	" placeholder=\"City\"></wa-input><wa-input label=\"State\" id=\"state\" name=\"state\"",
	" placeholder=\"State\"></wa-input><wa-input label=\"ZIP Code\" id=\"zipCode\" name=\"zipCode\"",
	" placeholder=\"12345\"></wa-input></div></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Emergency Contact</legend><wa-input label=\"Emergency Contact Name\" id=\"emergencyContact\" name=\"emergencyContact\"",
	" placeholder=\"Jane Doe\"></wa-input><wa-input label=\"Emergency Phone\" id=\"emergencyPhone\" name=\"emergencyPhone\" type=\"tel\"",
	" placeholder=\"(555) 123-4567\"></wa-input></fieldset><fieldset style=\"",
	"\"><legend style=\"",
	"\">Services</legend><p style=\"",
	"\">Select which services this family uses. This will default when creating new schedules.</p><!--$-->",
	"<!--/--></fieldset><wa-textarea label=\"Notes\" id=\"notes\" name=\"notes\" rows=\"4\"",
	" placeholder=\"Any additional information about the family...\"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$4 = [
	"<div",
	" style=\"",
	"\">Loading services...</div>"
];
var _tmpl$5 = [
	"<label",
	" style=\"",
	"\"><input type=\"checkbox\" name=\"serviceIds\"",
	"",
	" style=\"",
	"\"><div style=\"",
	"\"><span style=\"",
	"\">",
	"</span><!--$-->",
	"<!--/--></div></label>"
];
var _tmpl$6 = [
	"<span",
	" style=\"",
	"\">($<!--$-->",
	"<!--/-->/hr<!--$-->",
	"<!--/-->)</span>"
];
var _tmpl$7 = [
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
		const services = this[_m$];
		return services();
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
		const services = this[_m$3];
		const submission = this[_m$4];
		var _v$, _v$2;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}`;
			}, ssr(_tmpl$, _v$, _v$2)),
			PageHeader({ title: "Edit Family" }),
			Show(new _P$2(family, (familyData) => {
				var _v$3, _v$5, _g$4, _v$10, _g$3, _g$2, _v$16, _v$17, _v$18, _g$, _v$21, _v$4;
				return _v$3 = ssrHydrationKey(), _v$5 = () => {
					return ssrAttribute("value", escape(familyData().familyName, true));
				}, _g$4 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(familyData().parentFirstName, true)),
						ssrAttribute("value", escape(familyData().parentLastName, true)),
						ssrAttribute("value", escape(familyData().email, true)),
						ssrAttribute("value", escape(familyData().phone || "", true))
					];
				}, 4), _v$10 = () => {
					return ssrAttribute("value", escape(familyData().address || "", true));
				}, _g$3 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(familyData().city || "", true)),
						ssrAttribute("value", escape(familyData().state || "", true)),
						ssrAttribute("value", escape(familyData().zipCode || "", true))
					];
				}, 3), _g$2 = ssrGroup(() => {
					return [ssrAttribute("value", escape(familyData().emergencyContact || "", true)), ssrAttribute("value", escape(familyData().emergencyPhone || "", true))];
				}, 2), _v$16 = scope((() => {
					var _c$ = memo(() => {
						return !!services();
					});
					return () => {
						var _v$22, _v$23, _v$24;
						return _c$() ? (_v$22 = ssrHydrationKey(), _v$23 = escape(For(new _P$(services, (service) => {
							const isAssigned = familyData().services?.some((fs) => fs.service.id === service.id);
							var _v$25 = ssrHydrationKey(), _v$27 = scope(() => {
								return escape(service.name);
							}), _v$28 = scope((() => {
								var _c$3 = memo(() => {
									return !!service.defaultHourlyRate;
								});
								return () => {
									var _v$29, _v$30, _v$31;
									return _c$3() ? (_v$29 = ssrHydrationKey(), _v$30 = scope(() => {
										return escape(service.defaultHourlyRate);
									}), _v$31 = () => {
										return service.pricingType === "PER_CHILD" ? " per child" : "";
									}, ssr(_tmpl$6, _v$29, ssrStyleProperties("margin-left:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$30, _v$31)) : escape(service.defaultHourlyRate);
								};
							})()), _v$26 = () => {
								return ssrAttribute("value", escape(service.id, true));
							};
							return ssr(_tmpl$5, _v$25, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "cursor:", "pointer", "padding:", "0.5rem", "border-radius:", "4px", "transition:", "background-color 0.2s"), _v$26, ssrAttribute("checked", escape(isAssigned, true)), ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("font-weight:", "500", "color:", "var(--color-text)"), _v$27, _v$28);
						}))), ssr(_tmpl$3, _v$22, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.75rem"), _v$23)) : (_v$24 = ssrHydrationKey(), ssr(_tmpl$4, _v$24, ssrStyleProperties("padding:", "1rem", "color:", "var(--color-text-muted)")));
					};
				})()), _v$17 = () => {
					return ssrAttribute("value", escape(familyData().notes || "", true));
				}, _v$18 = scope((() => {
					var _c$2 = memo(() => {
						return !!submission.result;
					});
					return () => {
						var _v$32, _v$33;
						return _c$2() ? (_v$32 = ssrHydrationKey(), _v$33 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$7, _v$32, _v$33)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}`, ssrAttribute("disabled", escape(submission.pending || void 0, true))];
				}, 2), _v$21 = () => {
					return submission.pending ? "Saving..." : "Save Changes";
				}, _v$4 = () => {
					return ssrAttribute("value", escape(familyData().id, true));
				}, ssr(_tmpl$2, _v$3, ssrAttribute("action", escape(updateFamily, true)), _v$4, _v$5, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), ssrStyleProperty("--min-column-size:", "200px"), _g$4, _g$4, _g$4, _g$4, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$10, ssrStyleProperty("--min-column-size:", "140px"), _g$3, _g$3, _g$3, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _g$2, _g$2, ssrStyleProperties("border:", "1px solid var(--color-border)", "border-radius:", "4px", "padding:", "1.5rem", "margin-bottom:", "1.5rem"), ssrStyleProperties("padding:", "0 0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("margin-bottom:", "1rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$16, _v$17, _v$18, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$21);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5, _p6, _p7, _p8) {
	this[_m$] = _p5;
	this[_m$2] = _p6;
	this[_m$3] = _p7;
	this[_m$4] = _p8;
	Object.defineProperty(this, "children", _d$3);
}
_P$3.prototype = Object.prototype;
function EditFamily() {
	const params = useParams();
	const family = createMemo(() => getFamily(params.id));
	const services = createMemo(() => getServices());
	const submission = useSubmission(updateFamily);
	return PageContent(new _P$3(params, family, services, submission));
}
//#endregion
export { EditFamily as default };
