import { Pt as createFamily, U as getServices, Xt as PageHeader, Yt as PageContent, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrOption, ssrSelect, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, createSignal } from "solid-js";
//#region src/routes/families/new.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = ["<wa-button", " href=\"/families\" appearance=\"plain\" size=\"small\">&#8592; Back to Families</wa-button>"];
var _tmpl$2 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><wa-input label=\"Family Name *\" id=\"familyName\" name=\"familyName\" required placeholder=\"Smith Family\"></wa-input><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Parent/Guardian Information</legend><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name *\" id=\"parentFirstName\" name=\"parentFirstName\" required placeholder=\"John\"></wa-input><wa-input label=\"Last Name *\" id=\"parentLastName\" name=\"parentLastName\" required placeholder=\"Smith\"></wa-input></div><wa-input label=\"Email *\" id=\"email\" name=\"email\" type=\"email\" required placeholder=\"john.smith@example.com\"></wa-input><wa-input label=\"Phone\" id=\"phone\" name=\"phone\" type=\"tel\" placeholder=\"(555) 123-4567\"></wa-input></fieldset><div style=\"",
	"\"><label style=\"",
	"\"><input type=\"checkbox\"",
	" style=\"",
	"\"><span style=\"",
	"\">Add Spouse/Partner Information</span></label></div><!--$-->",
	"<!--/--><div style=\"",
	"\"><label style=\"",
	"\"><input type=\"checkbox\"",
	" style=\"",
	"\"><span style=\"",
	"\">Add Children Information</span></label></div><!--$-->",
	"<!--/--><fieldset style=\"",
	"\"><legend style=\"",
	"\">Services</legend><p style=\"",
	"\">Select which services this family will use. This will default when creating new schedules.</p><!--$-->",
	"<!--/--></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Address Information</legend><wa-input label=\"Street Address\" id=\"address\" name=\"address\" placeholder=\"123 Main St\"></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"City\" id=\"city\" name=\"city\" placeholder=\"City\"></wa-input><wa-input label=\"State\" id=\"state\" name=\"state\" placeholder=\"State\"></wa-input><wa-input label=\"ZIP Code\" id=\"zipCode\" name=\"zipCode\" placeholder=\"12345\"></wa-input></div></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Emergency Contact</legend><wa-input label=\"Emergency Contact Name\" id=\"emergencyContact\" name=\"emergencyContact\" placeholder=\"Jane Doe\"></wa-input><wa-input label=\"Emergency Phone\" id=\"emergencyPhone\" name=\"emergencyPhone\" type=\"tel\" placeholder=\"(555) 123-4567\"></wa-input></fieldset><wa-textarea label=\"Notes\" id=\"notes\" name=\"notes\" rows=\"4\" placeholder=\"Any additional information about the family...\"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"/families\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"success\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3 = [
	"<fieldset",
	" style=\"",
	"\"><legend style=\"",
	"\">Spouse/Partner Information</legend><div style=\"",
	"\"><div><label for=\"spouseFirstName\" style=\"",
	"\">First Name</label><input id=\"spouseFirstName\" name=\"spouseFirstName\" type=\"text\" placeholder=\"Jane\" style=\"",
	"\"></div><div><label for=\"spouseLastName\" style=\"",
	"\">Last Name</label><input id=\"spouseLastName\" name=\"spouseLastName\" type=\"text\" placeholder=\"Smith\" style=\"",
	"\"></div></div><div style=\"",
	"\"><div><label for=\"spouseEmail\" style=\"",
	"\">Email</label><input id=\"spouseEmail\" name=\"spouseEmail\" type=\"email\" placeholder=\"jane.smith@example.com\" style=\"",
	"\"></div><div><label for=\"spousePhone\" style=\"",
	"\">Phone</label><input id=\"spousePhone\" name=\"spousePhone\" type=\"tel\" placeholder=\"(555) 123-4567\" style=\"",
	"\"></div></div><p style=\"",
	"\">Spouse/partner will be added as a family member with pickup authorization enabled by default.</p></fieldset>"
];
var _tmpl$4 = [
	"<fieldset",
	" style=\"",
	"\"><legend style=\"",
	"\">Children Information</legend><!--$-->",
	"<!--/--><button type=\"button\" style=\"",
	"\">+ Add Another Child</button><p style=\"",
	"\">You can add more children later or provide additional information (allergies, medications, etc.) after creating the family.</p></fieldset>"
];
var _tmpl$5 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h3 style=\"",
	"\">Child <!--$-->",
	"<!--/--></h3><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div><label for=\"",
	"\" style=\"",
	"\">First Name *</label><input id=\"",
	"\" name=\"",
	"\" type=\"text\"",
	" placeholder=\"Emma\"",
	" style=\"",
	"\"></div><div><label for=\"",
	"\" style=\"",
	"\">Last Name *</label><input id=\"",
	"\" name=\"",
	"\" type=\"text\"",
	" placeholder=\"Smith\"",
	" style=\"",
	"\"></div></div><div style=\"",
	"\"><div><label for=\"",
	"\" style=\"",
	"\">Date of Birth *</label><input id=\"",
	"\" name=\"",
	"\" type=\"date\"",
	"",
	" style=\"",
	"\"></div><div><label for=\"",
	"\" style=\"",
	"\">Gender</label><select id=\"",
	"\" name=\"",
	"\" style=\"",
	"\"><option value",
	">Select gender...</option><option value=\"MALE\"",
	">Male</option><option value=\"FEMALE\"",
	">Female</option><option value=\"OTHER\"",
	">Other</option><option value=\"PREFER_NOT_TO_SAY\"",
	">Prefer not to say</option></select></div></div></div>"
];
var _tmpl$6 = [
	"<button",
	" type=\"button\" style=\"",
	"\">Remove</button>"
];
var _tmpl$7 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$8 = [
	"<div",
	" style=\"",
	"\">Loading services...</div>"
];
var _tmpl$9 = [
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
var _tmpl$10 = [
	"<span",
	" style=\"",
	"\">($<!--$-->",
	"<!--/-->/hr<!--$-->",
	"<!--/-->)</span>"
];
var _tmpl$11 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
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
		const services = this[_m$];
		return services();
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
		const includeSpouse = this[_m$];
		const includeChildren = this[_m$2];
		const children = this[_m$3];
		const services = this[_m$4];
		const submission = this[_m$5];
		var _v$, _v$2, _v$4, _v$6, _v$7, _v$8, _v$9, _v$10, _v$3, _v$5;
		return [
			(_v$ = ssrHydrationKey(), ssr(_tmpl$, _v$)),
			PageHeader({ title: "Add New Family" }),
			(_v$2 = ssrHydrationKey(), _v$4 = scope((() => {
				var _c$ = memo(() => {
					return !!includeSpouse();
				});
				return () => {
					var _v$11;
					return _c$() ? (_v$11 = ssrHydrationKey(), ssr(_tmpl$3, _v$11, ssrStyleProperties("border:", "1px solid var(--color-border)", "border-radius:", "4px", "padding:", "1.5rem", "margin-bottom:", "1.5rem", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0 0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("margin-top:", "0.75rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"))) : void 0;
				};
			})()), _v$6 = scope((() => {
				var _c$2 = memo(() => {
					return !!includeChildren();
				});
				return () => {
					var _v$12, _v$13;
					return _c$2() ? (_v$12 = ssrHydrationKey(), _v$13 = escape(For(new _P$(children, (child, index) => {
						var _v$14, _v$15, _v$16, _v$17, _g$4, _v$22, _g$3, _v$27, _g$2, _v$32, _s$, _g$, _v$21, _v$26, _v$31;
						return _v$14 = ssrHydrationKey(), _v$15 = () => {
							return escape(index()) + 1;
						}, _v$16 = scope((() => {
							var _c$5 = memo(() => {
								return children().length > 1;
							});
							return () => {
								var _v$35;
								return _c$5() ? (_v$35 = ssrHydrationKey(), ssr(_tmpl$6, _v$35, ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "var(--wa-color-danger-fill-normal)", "color:", "#c53030", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem"))) : void 0;
							};
						})()), _v$17 = () => {
							return `childFirstName_${escape(index(), true)}`;
						}, _g$4 = ssrGroup(() => {
							return [
								`childFirstName_${escape(index(), true)}`,
								`childFirstName_${escape(index(), true)}`,
								ssrAttribute("required", escape(includeChildren(), true))
							];
						}, 3), _v$22 = () => {
							return `childLastName_${escape(index(), true)}`;
						}, _g$3 = ssrGroup(() => {
							return [
								`childLastName_${escape(index(), true)}`,
								`childLastName_${escape(index(), true)}`,
								ssrAttribute("required", escape(includeChildren(), true))
							];
						}, 3), _v$27 = () => {
							return `childDateOfBirth_${escape(index(), true)}`;
						}, _g$2 = ssrGroup(() => {
							return [
								`childDateOfBirth_${escape(index(), true)}`,
								`childDateOfBirth_${escape(index(), true)}`,
								ssrAttribute("required", escape(includeChildren(), true))
							];
						}, 3), _v$32 = () => {
							return `childGender_${escape(index(), true)}`;
						}, _s$ = ssrSelect(child.gender), _g$ = ssrGroup(() => {
							return [`childGender_${escape(index(), true)}`, `childGender_${escape(index(), true)}`];
						}, 2), _v$21 = () => {
							return ssrAttribute("value", escape(child.firstName, true));
						}, _v$26 = () => {
							return ssrAttribute("value", escape(child.lastName, true));
						}, _v$31 = () => {
							return ssrAttribute("value", escape(child.dateOfBirth, true));
						}, ssr(_tmpl$5, _v$14, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "margin-bottom:", "1rem", "background-color:", "var(--color-surface)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "0.75rem"), ssrStyleProperties("color:", "var(--color-text)", "font-size:", "1rem", "margin:", 0), _v$15, _v$16, ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem", "margin-bottom:", "1rem"), _v$17, ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _g$4, _g$4, _g$4, _v$21, ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), _v$22, ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _g$3, _g$3, _g$3, _v$26, ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem"), _v$27, ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _g$2, _g$2, _g$2, _v$31, ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), _v$32, ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _g$, _g$, ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrOption("", _s$), ssrOption("MALE", _s$), ssrOption("FEMALE", _s$), ssrOption("OTHER", _s$), ssrOption("PREFER_NOT_TO_SAY", _s$));
					}))), ssr(_tmpl$4, _v$12, ssrStyleProperties("border:", "1px solid var(--color-border)", "border-radius:", "4px", "padding:", "1.5rem", "margin-bottom:", "1.5rem", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0 0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$13, ssrStyleProperties("padding:", "0.75rem 1.5rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "width:", "100%"), ssrStyleProperties("margin-top:", "0.75rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"))) : void 0;
				};
			})()), _v$7 = scope((() => {
				var _c$3 = memo(() => {
					return !!services();
				});
				return () => {
					var _v$36, _v$37, _v$38;
					return _c$3() ? (_v$36 = ssrHydrationKey(), _v$37 = escape(For(new _P$2(services, (service) => {
						const isDefaultChecked = service.code === "CHILDCARE";
						var _v$39 = ssrHydrationKey(), _v$41 = scope(() => {
							return escape(service.name);
						}), _v$42 = scope((() => {
							var _c$6 = memo(() => {
								return !!service.defaultHourlyRate;
							});
							return () => {
								var _v$43, _v$44, _v$45;
								return _c$6() ? (_v$43 = ssrHydrationKey(), _v$44 = scope(() => {
									return escape(service.defaultHourlyRate);
								}), _v$45 = () => {
									return service.pricingType === "PER_CHILD" ? " per child" : "";
								}, ssr(_tmpl$10, _v$43, ssrStyleProperties("margin-left:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$44, _v$45)) : escape(service.defaultHourlyRate);
							};
						})()), _v$40 = () => {
							return ssrAttribute("value", escape(service.id, true));
						};
						return ssr(_tmpl$9, _v$39, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "cursor:", "pointer", "padding:", "0.5rem", "border-radius:", "4px", "transition:", "background-color 0.2s"), _v$40, ssrAttribute("checked", escape(isDefaultChecked, true)), ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("font-weight:", "500", "color:", "var(--color-text)"), _v$41, _v$42);
					}))), ssr(_tmpl$7, _v$36, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.75rem"), _v$37)) : (_v$38 = ssrHydrationKey(), ssr(_tmpl$8, _v$38, ssrStyleProperties("padding:", "1rem", "color:", "var(--color-text-muted)")));
				};
			})()), _v$8 = scope((() => {
				var _c$4 = memo(() => {
					return !!submission.result;
				});
				return () => {
					var _v$46, _v$47;
					return _c$4() ? (_v$46 = ssrHydrationKey(), _v$47 = scope(() => {
						return escape(submission.result.message);
					}), ssr(_tmpl$11, _v$46, _v$47)) : void 0;
				};
			})()), _v$9 = () => {
				return ssrAttribute("disabled", escape(submission.pending || void 0, true));
			}, _v$10 = () => {
				return submission.pending ? "Creating..." : "Create Family";
			}, _v$3 = () => {
				return ssrAttribute("checked", escape(includeSpouse(), true));
			}, _v$5 = () => {
				return ssrAttribute("checked", escape(includeChildren(), true));
			}, ssr(_tmpl$2, _v$2, ssrAttribute("action", escape(createFamily, true)), ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), ssrStyleProperty("--min-column-size:", "200px"), ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "cursor:", "pointer", "padding:", "0.75rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), _v$3, ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$4, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "cursor:", "pointer", "padding:", "0.75rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), _v$5, ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$6, ssrStyleProperties("border:", "1px solid var(--color-border)", "border-radius:", "4px", "padding:", "1.5rem", "margin-bottom:", "1.5rem"), ssrStyleProperties("padding:", "0 0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("margin-bottom:", "1rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$7, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), ssrStyleProperty("--min-column-size:", "140px"), ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$8, ssrStyleProperty("justify-content:", "flex-end"), _v$9, _v$10))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5, _p6, _p7, _p8, _p9) {
	this[_m$] = _p5;
	this[_m$2] = _p6;
	this[_m$3] = _p7;
	this[_m$4] = _p8;
	this[_m$5] = _p9;
	Object.defineProperty(this, "children", _d$3);
}
_P$3.prototype = Object.prototype;
function NewFamily() {
	const submission = useSubmission(createFamily);
	const services = createMemo(() => getServices());
	const [includeSpouse, setIncludeSpouse] = createSignal(false);
	const [includeChildren, setIncludeChildren] = createSignal(false);
	const [children, setChildren] = createSignal([{
		firstName: "",
		lastName: "",
		dateOfBirth: "",
		gender: ""
	}]);
	return PageContent(new _P$3(includeSpouse, includeChildren, children, services, submission));
}
//#endregion
export { NewFamily as default };
