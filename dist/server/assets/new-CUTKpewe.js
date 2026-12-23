import { at as useParams } from "./auth-CBj-FR_V.js";
import { Lt as getFamily, N as createCareSchedule, U as getServices, Xt as PageHeader, Yt as PageContent, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrIn, ssrLinkClaim, ssrOption, ssrSelect, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createEffect, createSignal } from "solid-js";
//#region src/routes/families/[id]/schedules/new.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family</wa-button>"
];
var _tmpl$2 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><input type=\"hidden\" name=\"familyId\"",
	"><input type=\"hidden\" name=\"serviceId\"",
	"><input type=\"hidden\" name=\"timezoneOffset\"",
	"><fieldset style=\"",
	"\"><legend style=\"",
	"\">Schedule Type</legend><div style=\"",
	"\"><label for=\"serviceId\" style=\"",
	"\">Service *</label><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><label for=\"recurrence\" style=\"",
	"\">How often? *</label><select id=\"recurrence\" name=\"recurrence\" required style=\"",
	"\"><option value=\"ONCE\"",
	">One-time session</option><option value=\"WEEKLY\"",
	">Recurring weekly</option><option value=\"BIWEEKLY\"",
	">Recurring bi-weekly</option><option value=\"MONTHLY\"",
	">Recurring monthly</option></select></div><!--$-->",
	"<!--/--></fieldset><fieldset style=\"",
	"\"><legend style=\"",
	"\">",
	"</legend><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></fieldset><!--$-->",
	"<!--/--><fieldset style=\"",
	"\"><legend style=\"",
	"\">Children<!--$-->",
	"<!--/--></legend><!--$-->",
	"<!--/--></fieldset><div style=\"",
	"\"><label for=\"hourlyRate\" style=\"",
	"\">Hourly Rate</label><div style=\"",
	"\"><span style=\"",
	"\">$</span><input id=\"hourlyRate\" name=\"hourlyRate\" type=\"number\" step=\"0.01\" min=\"0\" placeholder=\"0.00\" style=\"",
	"\"></div><p style=\"",
	"\">Optional: Set an hourly rate for billing</p></div><wa-textarea label=\"Notes\" id=\"notes\" name=\"notes\" rows=\"4\" placeholder=\"Any special instructions or notes...\"></wa-textarea><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3 = [
	"<select",
	" id=\"serviceId\" name=\"serviceId\" required style=\"",
	"\">",
	"</select>"
];
var _tmpl$4 = [
	"<p",
	" style=\"",
	"\">No services assigned to this family. <a href=\"",
	"\"",
	">Assign services</a> to default this selection.</p>"
];
var _tmpl$5 = [
	"<div",
	" style=\"",
	"\">Loading services...</div>"
];
var _tmpl$6 = [
	"<option",
	" value",
	">Select a service...</option>"
];
var _tmpl$7 = [
	"<option",
	"",
	"",
	"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></option>"
];
var _tmpl$8 = [
	"<div",
	" style=\"",
	"\"><label for=\"name\" style=\"",
	"\">Schedule Name *</label><input id=\"name\" name=\"name\" type=\"text\"",
	" placeholder=\"e.g., Regular Weekday Care\" style=\"",
	"\"></div>"
];
var _tmpl$9 = [
	"<div",
	"><label style=\"",
	"\">Days of Week *</label><div style=\"",
	"\"><label style=\"",
	"\"><input type=\"checkbox\" name=\"day_MONDAY\" value=\"true\" checked style=\"",
	"\"><span style=\"",
	"\">Monday</span></label><label style=\"",
	"\"><input type=\"checkbox\" name=\"day_TUESDAY\" value=\"true\" style=\"",
	"\"><span style=\"",
	"\">Tuesday</span></label><label style=\"",
	"\"><input type=\"checkbox\" name=\"day_WEDNESDAY\" value=\"true\" checked style=\"",
	"\"><span style=\"",
	"\">Wednesday</span></label><label style=\"",
	"\"><input type=\"checkbox\" name=\"day_THURSDAY\" value=\"true\" style=\"",
	"\"><span style=\"",
	"\">Thursday</span></label><label style=\"",
	"\"><input type=\"checkbox\" name=\"day_FRIDAY\" value=\"true\" checked style=\"",
	"\"><span style=\"",
	"\">Friday</span></label><label style=\"",
	"\"><input type=\"checkbox\" name=\"day_SATURDAY\" value=\"true\" style=\"",
	"\"><span style=\"",
	"\">Saturday</span></label><label style=\"",
	"\"><input type=\"checkbox\" name=\"day_SUNDAY\" value=\"true\" style=\"",
	"\"><span style=\"",
	"\">Sunday</span></label></div><p style=\"",
	"\">Default is Mon/Wed/Fri - adjust as needed</p></div>"
];
var _tmpl$10 = [
	"<div",
	" style=\"",
	"\"><label for=\"startDate\" style=\"",
	"\">Date *</label><input id=\"startDate\" name=\"startDate\" type=\"date\" required",
	" style=\"",
	"\"></div>"
];
var _tmpl$11 = [
	"<div",
	" style=\"",
	"\"><div><label for=\"startTime\" style=\"",
	"\">Start Time *</label><input id=\"startTime\" name=\"startTime\" type=\"time\" required value=\"06:00\" style=\"",
	"\"></div><div><label for=\"endTime\" style=\"",
	"\">End Time *</label><input id=\"endTime\" name=\"endTime\" type=\"time\" required value=\"14:30\" style=\"",
	"\"></div></div>"
];
var _tmpl$12 = [
	"<p",
	" style=\"",
	"\">Default is 6:00 AM - 2:30 PM</p>"
];
var _tmpl$13 = [
	"<fieldset",
	" style=\"",
	"\"><legend style=\"",
	"\">Schedule Duration</legend><div style=\"",
	"\"><div><label for=\"recurringStartDate\" style=\"",
	"\">Start Date *</label><input id=\"recurringStartDate\" name=\"startDate\" type=\"date\" required",
	" style=\"",
	"\"></div><div><label for=\"endDate\" style=\"",
	"\">End Date (Optional)</label><input id=\"endDate\" name=\"endDate\" type=\"date\" style=\"",
	"\"></div></div><p style=\"",
	"\">Leave end date empty for ongoing schedules</p></fieldset>"
];
var _tmpl$14 = [
	"<span",
	" style=\"",
	"\">* (at least one required)</span>"
];
var _tmpl$15 = [
	"<input",
	" type=\"hidden\" name=\"childIds\" value required data-validate-children=\"true\" style=\"",
	"\">"
];
var _tmpl$16 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$17 = [
	"<p",
	" style=\"",
	"\">Select which children will attend <!--$-->",
	"<!--/--></p>"
];
var _tmpl$18 = [
	"<div",
	" style=\"",
	"\"><p style=\"",
	"\">No children found. Please add children to the family first.</p><wa-button href=\"",
	"\" variant=\"success\" appearance=\"filled\">Add First Child</wa-button></div>"
];
var _tmpl$19 = [
	"<label",
	" style=\"",
	"\"><input type=\"checkbox\" name=\"childIds\"",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></div><div style=\"",
	"\">Age: <!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div></label>"
];
var _tmpl$20 = [
	"<span",
	" style=\"",
	"\">&#9888;&#65039; Has allergies</span>"
];
var _tmpl$21 = [
	"<div",
	" style=\"",
	"\"><p style=\"",
	"\"><strong>&#128197; Note:</strong> After creating this schedule, you'll be able to generate session instances for specific date ranges. Sessions will need to be confirmed by the family before they're finalized.</p></div>"
];
var _tmpl$22 = [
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
var _m$9 = Symbol();
var _d$ = {
	get() {
		const recurrence = this[_m$];
		const family = this[_m$2];
		return `Create a ${recurrence() === "ONCE" ? "one-time" : "recurring"} care schedule for ${family()?.familyName ?? "this family"}`;
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2, _p3) {
	this[_m$] = _p;
	this[_m$2] = _p2;
	this.title = _p3;
	Object.defineProperty(this, "description", _d$);
}
_P$.prototype = Object.prototype;
var _d$2 = {
	get() {
		const familyData = this[_m$];
		return familyData().services;
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p4, _p5) {
	this[_m$] = _p4;
	Object.defineProperty(this, "each", _d$2);
	this.children = _p5;
}
_P$2.prototype = Object.prototype;
var _d$3 = {
	get() {
		const services = this[_m$];
		return services();
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p6, _p7) {
	this[_m$] = _p6;
	Object.defineProperty(this, "each", _d$3);
	this.children = _p7;
}
_P$3.prototype = Object.prototype;
var _d$4 = {
	get() {
		const familyData = this[_m$];
		return !familyData().services || familyData().services.length === 0;
	},
	enumerable: true,
	configurable: true
};
var _d$5 = {
	get() {
		const params = this[_m$2];
		var _v$23, _g$2, _lv$;
		return _v$23 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
			return [escape(_lv$ = `/families/${params.id}/edit`, true), ssrLinkClaim({ href: _lv$ })];
		}, 2), ssr(_tmpl$4, _v$23, ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _g$2, _g$2);
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p8, _p9) {
	this[_m$] = _p8;
	this[_m$2] = _p9;
	Object.defineProperty(this, "when", _d$4);
	Object.defineProperty(this, "children", _d$5);
}
_P$4.prototype = Object.prototype;
var _d$6 = {
	get() {
		const requiresChildren = this[_m$];
		return requiresChildren();
	},
	enumerable: true,
	configurable: true
};
var _d$7 = {
	get() {
		var _v$47;
		return _v$47 = ssrHydrationKey(), ssr(_tmpl$15, _v$47, ssrStyleProperty("display:", "none"));
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p0) {
	this[_m$] = _p0;
	Object.defineProperty(this, "when", _d$6);
	Object.defineProperty(this, "children", _d$7);
}
_P$5.prototype = Object.prototype;
var _d$8 = {
	get() {
		const familyData = this[_m$];
		return familyData().children;
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p1, _p10) {
	this[_m$] = _p1;
	Object.defineProperty(this, "each", _d$8);
	this.children = _p10;
}
_P$6.prototype = Object.prototype;
var _d$9 = {
	get() {
		const family = this[_m$];
		return family();
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p11, _p12) {
	this[_m$] = _p11;
	Object.defineProperty(this, "when", _d$9);
	this.children = _p12;
}
_P$7.prototype = Object.prototype;
var _d$10 = {
	get() {
		const params = this[_m$];
		const recurrence = this[_m$2];
		const family = this[_m$3];
		const services = this[_m$4];
		const serviceId = this[_m$5];
		const isRecurring = this[_m$6];
		const today = this[_m$7];
		const requiresChildren = this[_m$8];
		const submission = this[_m$9];
		var _v$, _v$2;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}`;
			}, ssr(_tmpl$, _v$, _v$2)),
			PageHeader(new _P$(recurrence, family, "Schedule Care Session")),
			Show(new _P$7(family, (familyData) => {
				var _v$3, _v$7, _v$8, _s$, _v$9, _v$10, _v$11, _v$12, _v$13, _v$14, _v$15, _v$16, _v$17, _g$, _v$20, _v$4, _v$5, _v$6;
				return _v$3 = ssrHydrationKey(), _v$7 = scope((() => {
					var _c$ = memo(() => {
						return !!services();
					});
					return () => {
						var _v$21, _s$2, _v$22, _v$26;
						return _c$() ? escape([(_v$21 = ssrHydrationKey(), _s$2 = ssrSelect(serviceId()), _v$22 = scope(ssrIn(_s$2, () => {
							return (() => {
								var _c$11 = memo(() => {
									return !!(familyData().services && familyData().services.length > 0);
								});
								return () => {
									var _v$27;
									return _c$11() ? escape(For(new _P$2(familyData, (fs) => {
										var _v$28, _v$30, _v$31, _v$32, _v$29;
										return _v$28 = ssrHydrationKey(), _v$30 = () => {
											return ssrOption(fs.service.id);
										}, _v$31 = scope(() => {
											return escape(fs.service.name);
										}), _v$32 = scope((() => {
											var _c$12 = memo(() => {
												return !!fs.service.defaultHourlyRate;
											});
											return () => {
												return _c$12() ? ` ($${escape(fs.service.defaultHourlyRate)}/hr${fs.service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(fs.service.defaultHourlyRate);
											};
										})()), _v$29 = () => {
											return ssrAttribute("value", escape(fs.service.id, true));
										}, ssr(_tmpl$7, _v$28, _v$29, _v$30, _v$31, _v$32);
									}))) : escape([(_v$27 = ssrHydrationKey(), ssr(_tmpl$6, _v$27, ssrOption(""))), For(new _P$3(services, (service) => {
										var _v$33, _v$35, _v$36, _v$37, _v$34;
										return _v$33 = ssrHydrationKey(), _v$35 = () => {
											return ssrOption(service.id);
										}, _v$36 = scope(() => {
											return escape(service.name);
										}), _v$37 = scope((() => {
											var _c$13 = memo(() => {
												return !!service.defaultHourlyRate;
											});
											return () => {
												return _c$13() ? ` ($${escape(service.defaultHourlyRate)}/hr${service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(service.defaultHourlyRate);
											};
										})()), _v$34 = () => {
											return ssrAttribute("value", escape(service.id, true));
										}, ssr(_tmpl$7, _v$33, _v$34, _v$35, _v$36, _v$37);
									}))]);
								};
							})();
						})), ssr(_tmpl$3, _v$21, ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), _v$22)), Show(new _P$4(familyData, params))]) : (_v$26 = ssrHydrationKey(), ssr(_tmpl$5, _v$26, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text-muted)")));
					};
				})()), _v$8 = () => {
					return ssrStyleProperty("margin-bottom:", isRecurring() ? "1rem" : "0");
				}, _s$ = ssrSelect(recurrence()), _v$9 = scope((() => {
					var _c$2 = memo(() => {
						return !!isRecurring();
					});
					return () => {
						var _v$38, _v$39, _v$40;
						return _c$2() ? escape([(_v$38 = ssrHydrationKey(), _v$39 = () => {
							return ssrAttribute("required", escape(isRecurring(), true));
						}, ssr(_tmpl$8, _v$38, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$39, ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"))), (_v$40 = ssrHydrationKey(), ssr(_tmpl$9, _v$40, ssrStyleProperties("display:", "block", "margin-bottom:", "0.75rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(2, 1fr)", "gap:", "0.5rem"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", "pointer", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("width:", "1rem", "height:", "1rem", "cursor:", "pointer"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", "pointer", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("width:", "1rem", "height:", "1rem", "cursor:", "pointer"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", "pointer", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("width:", "1rem", "height:", "1rem", "cursor:", "pointer"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", "pointer", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("width:", "1rem", "height:", "1rem", "cursor:", "pointer"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", "pointer", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("width:", "1rem", "height:", "1rem", "cursor:", "pointer"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", "pointer", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("width:", "1rem", "height:", "1rem", "cursor:", "pointer"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", "pointer", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("width:", "1rem", "height:", "1rem", "cursor:", "pointer"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)")))]) : void 0;
					};
				})()), _v$10 = () => {
					return recurrence() === "ONCE" ? "Session Date &amp; Time" : "Session Times";
				}, _v$11 = scope((() => {
					var _c$3 = memo(() => {
						return recurrence() === "ONCE";
					});
					return () => {
						var _v$41, _v$42, _v$43;
						return _c$3() ? escape([(_v$41 = ssrHydrationKey(), ssr(_tmpl$10, _v$41, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrAttribute("value", escape(today, true)), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"))), (_v$42 = ssrHydrationKey(), ssr(_tmpl$11, _v$42, ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem")))]) : (_v$43 = ssrHydrationKey(), ssr(_tmpl$11, _v$43, ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem")));
					};
				})()), _v$12 = scope((() => {
					var _c$4 = memo(() => {
						return !!isRecurring();
					});
					return () => {
						var _v$44;
						return _c$4() ? (_v$44 = ssrHydrationKey(), ssr(_tmpl$12, _v$44, ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"))) : void 0;
					};
				})()), _v$13 = scope((() => {
					var _c$5 = memo(() => {
						return !!isRecurring();
					});
					return () => {
						var _v$45;
						return _c$5() ? (_v$45 = ssrHydrationKey(), ssr(_tmpl$13, _v$45, ssrStyleProperties("border:", "1px solid var(--color-border)", "border-radius:", "4px", "padding:", "1.5rem", "margin-bottom:", "1.5rem"), ssrStyleProperties("padding:", "0 0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrAttribute("value", escape(today, true)), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"))) : void 0;
					};
				})()), _v$14 = scope((() => {
					var _c$6 = memo(() => {
						return !!requiresChildren();
					});
					return () => {
						var _v$46;
						return _c$6() ? (_v$46 = ssrHydrationKey(), ssr(_tmpl$14, _v$46, ssrStyleProperties("color:", "#e53e3e", "font-size:", "0.875rem", "margin-left:", "0.5rem"))) : void 0;
					};
				})()), _v$15 = scope((() => {
					var _c$7 = memo(() => {
						return !!familyData().children?.length;
					});
					return () => {
						var _v$48, _v$49, _v$50, _v$51, _v$52, _v$53;
						return _c$7() ? escape([
							Show(new _P$5(requiresChildren)),
							(_v$48 = ssrHydrationKey(), _v$49 = escape(For(new _P$6(familyData, (child) => {
								var _v$54, _v$56, _v$57, _v$58, _v$59, _v$55;
								return _v$54 = ssrHydrationKey(), _v$56 = scope(() => {
									return escape(child.firstName);
								}), _v$57 = scope(() => {
									return escape(child.lastName);
								}), _v$58 = () => {
									return escape((/* @__PURE__ */ new Date()).getFullYear()) - escape(new Date(child.dateOfBirth).getFullYear());
								}, _v$59 = scope((() => {
									var _c$14 = memo(() => {
										return !!child.allergies;
									});
									return () => {
										var _v$60;
										return _c$14() ? (_v$60 = ssrHydrationKey(), ssr(_tmpl$20, _v$60, ssrStyleProperties("margin-left:", "0.5rem", "color:", "#c53030"))) : escape(child.allergies);
									};
								})()), _v$55 = () => {
									return ssrAttribute("value", escape(child.id, true));
								}, ssr(_tmpl$19, _v$54, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.75rem", "padding:", "0.75rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", "pointer", "background-color:", "var(--color-surface-muted)"), _v$55, ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$56, _v$57, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$58, _v$59);
							}))), ssr(_tmpl$16, _v$48, ssrStyleProperties("display:", "grid", "gap:", "0.75rem"), _v$49)),
							(_v$50 = ssrHydrationKey(), _v$51 = () => {
								return recurrence() === "ONCE" ? "this session" : "these sessions";
							}, ssr(_tmpl$17, _v$50, ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$51))
						]) : (_v$52 = ssrHydrationKey(), _v$53 = () => {
							return `/families/${escape(params.id, true)}/children/new`;
						}, ssr(_tmpl$18, _v$52, ssrStyleProperties("text-align:", "center", "padding:", "2rem"), ssrStyleProperties("color:", "var(--color-text-muted)", "margin-bottom:", "1rem"), _v$53));
					};
				})()), _v$16 = scope((() => {
					var _c$8 = memo(() => {
						return !!isRecurring();
					});
					return () => {
						var _v$61;
						return _c$8() ? (_v$61 = ssrHydrationKey(), ssr(_tmpl$21, _v$61, ssrStyleProperties("padding:", "1rem", "background-color:", "#ebf8ff", "border:", "1px solid var(--wa-color-brand-fill-normal)", "border-radius:", "4px", "margin-bottom:", "1.5rem"), ssrStyleProperties("margin:", 0, "color:", "#2c5282", "font-size:", "0.875rem"))) : void 0;
					};
				})()), _v$17 = scope((() => {
					var _c$9 = memo(() => {
						return !!submission.result;
					});
					return () => {
						var _v$62, _v$63;
						return _c$9() ? (_v$62 = ssrHydrationKey(), _v$63 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$22, _v$62, _v$63)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}`, ssrAttribute("disabled", escape(submission.pending || !familyData().children?.length || void 0, true))];
				}, 2), _v$20 = (() => {
					var _c$10 = memo(() => {
						return !!submission.pending;
					});
					return () => {
						return _c$10() ? "Creating..." : recurrence() === "ONCE" ? "Schedule Session" : "Create Schedule";
					};
				})(), _v$4 = () => {
					return ssrAttribute("value", escape(params.id, true));
				}, _v$5 = () => {
					return ssrAttribute("value", escape(serviceId(), true));
				}, _v$6 = () => {
					return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).getTimezoneOffset(), true) * -1);
				}, ssr(_tmpl$2, _v$3, ssrAttribute("action", escape(createCareSchedule, true)), _v$4, _v$5, _v$6, ssrStyleProperties("border:", "1px solid var(--color-border)", "border-radius:", "4px", "padding:", "1.5rem", "margin-bottom:", "1.5rem"), ssrStyleProperties("padding:", "0 0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$7, _v$8, ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrOption("ONCE", _s$), ssrOption("WEEKLY", _s$), ssrOption("BIWEEKLY", _s$), ssrOption("MONTHLY", _s$), _v$9, ssrStyleProperties("border:", "1px solid var(--color-border)", "border-radius:", "4px", "padding:", "1.5rem", "margin-bottom:", "1.5rem"), ssrStyleProperties("padding:", "0 0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$10, _v$11, _v$12, _v$13, ssrStyleProperties("border:", "1px solid var(--color-border)", "border-radius:", "4px", "padding:", "1.5rem", "margin-bottom:", "1.5rem"), ssrStyleProperties("padding:", "0 0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$14, _v$15, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperty("position:", "relative"), ssrStyleProperties("position:", "absolute", "left:", "0.75rem", "top:", "50%", "transform:", "translateY(-50%)", "color:", "var(--color-text-muted)", "font-size:", "1rem"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem 0.75rem 0.75rem 1.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$16, _v$17, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$20);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p13, _p14, _p15, _p16, _p17, _p18, _p19, _p20, _p21) {
	this[_m$] = _p13;
	this[_m$2] = _p14;
	this[_m$3] = _p15;
	this[_m$4] = _p16;
	this[_m$5] = _p17;
	this[_m$6] = _p18;
	this[_m$7] = _p19;
	this[_m$8] = _p20;
	this[_m$9] = _p21;
	Object.defineProperty(this, "children", _d$10);
}
_P$8.prototype = Object.prototype;
function NewCareSchedule() {
	const params = useParams();
	const family = createMemo(() => getFamily(params.id));
	const services = createMemo(() => getServices());
	const submission = useSubmission(createCareSchedule);
	const [recurrence, setRecurrence] = createSignal("ONCE");
	const defaultServiceId = () => {
		const familyData = family();
		if (familyData?.services && familyData.services.length > 0) return familyData.services[0].service.id;
		const allServices = services();
		if (allServices && allServices.length > 0) return allServices[0].id;
		return "";
	};
	const [serviceId, setServiceId] = createSignal(defaultServiceId());
	createEffect(() => {
		const familyData = family();
		const allServices = services();
		if (familyData && allServices) {
			const defaultId = defaultServiceId();
			if (defaultId) setServiceId(defaultId);
		}
	});
	const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
	const isRecurring = () => recurrence() !== "ONCE";
	const selectedService = () => {
		const id = serviceId();
		const allServices = services();
		if (!id || !allServices) return null;
		return allServices.find((s) => s.id === id);
	};
	const requiresChildren = () => selectedService()?.requiresChildren ?? false;
	return PageContent(new _P$8(params, recurrence, family, services, serviceId, isRecurring, today, requiresChildren, submission));
}
//#endregion
export { NewCareSchedule as default };
