import { rt as useNavigate } from "./auth-CBj-FR_V.js";
import { Bt as EmptyState, Ft as formatParentNames, Ht as getAllChildren, It as getFamilies, Xt as PageHeader, Yt as PageContent, Zt as useConfirm, _t as moneyDisplay, ct as matchesQuery, ht as formatMoneyDisplay, it as compareSort, lt as moneyNumber, vt as allergyLabel, zt as ListToolbar } from "../server.js";
import { t as useListQuery } from "./use-list-query-C7hTJ7LC.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrLinkClaim, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createEffect, createMemo, createSignal } from "solid-js";
//#region src/routes/families/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<div",
	" class=\"wa-stack wa-gap-m\"><a href=\"/\" class=\"wa-body-s wa-color-text-quiet\"",
	">&#8592; Back to Dashboard</a><!--$-->",
	"<!--/--></div>"
];
var _tmpl$2 = [
	"<div",
	" class=\"wa-cluster wa-gap-xs\"><wa-button",
	"",
	">Families</wa-button><wa-button",
	"",
	">All Children</wa-button></div>"
];
var _tmpl$3 = [
	"<a",
	" href=\"/families/new\"",
	"><wa-button variant=\"brand\" appearance=\"filled\">+ Add New Family</wa-button></a>"
];
var _tmpl$4 = [
	"<a",
	" href=\"/families\"",
	"><wa-button variant=\"brand\" appearance=\"filled\">+ Add Child (via Families)</wa-button></a>"
];
var _tmpl$5 = [
	"<div",
	" style=\"",
	"\">Loading families...</div>"
];
var _tmpl$6 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Last</th><th style=\"",
	"\">Parents</th><th style=\"",
	"\">Children Names</th><th style=\"",
	"\">Amount Owed</th><th style=\"",
	"\">Watched Since</th><th style=\"",
	"\">Actions</th></tr></thead><tbody>",
	"</tbody></table></div></div>"
];
var _tmpl$7 = [
	"<tr",
	" style=\"",
	"\" tabindex=\"0\" role=\"link\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div style=\"",
	"\" data-dropdown-container><button data-dropdown-button style=\"",
	"\">Actions<span style=\"",
	"\">&#9660;</span></button><!--$-->",
	"<!--/--></div></td></tr>"
];
var _tmpl$8 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></a>"
];
var _tmpl$9 = [
	"<span",
	"",
	"",
	"> (allergy)</span>"
];
var _tmpl$10 = [
	"<span",
	" style=\"",
	"\">None</span>"
];
var _tmpl$11 = [
	"<span",
	" style=\"",
	"\">",
	"</span>"
];
var _tmpl$12 = [
	"<span",
	" style=\"",
	"\">$0.00</span>"
];
var _tmpl$13 = [
	"<div",
	" style=\"",
	"\">(<!--$-->",
	"<!--/--> unpaid)</div>"
];
var _tmpl$14 = [
	"<div",
	" data-dropdown-menu style=\"",
	"\"><a href=\"",
	"\" style=\"",
	"\"",
	"><span>&#128065;&#65039;</span><span>View</span></a><a href=\"",
	"\" style=\"",
	"\"",
	"><span>&#9999;&#65039;</span><span>Edit</span></a><wa-button variant=\"danger\" appearance=\"plain\" style=\"",
	"\">&#128465;&#65039; Delete</wa-button></div>"
];
var _tmpl$15 = [
	"<div",
	" style=\"",
	"\">Loading children...</div>"
];
var _tmpl$16 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Last</th><th style=\"",
	"\">First</th><th style=\"",
	"\">Age/Birthday</th><th style=\"",
	"\">Gender</th><th style=\"",
	"\">Watched Since</th><th style=\"",
	"\">Actions</th></tr></thead><tbody>",
	"</tbody></table></div></div>"
];
var _tmpl$17 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div style=\"",
	"\"><span>",
	"</span><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></td><td style=\"",
	"\"><!--$-->",
	"<!--/--> (<!--$-->",
	"<!--/-->)</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div style=\"",
	"\" data-dropdown-container><button data-dropdown-button style=\"",
	"\">Actions<span style=\"",
	"\">&#9660;</span></button><!--$-->",
	"<!--/--></div></td></tr>"
];
var _tmpl$18 = [
	"<span",
	" style=\"",
	"\" title=\"Has allergies\">&#9888;&#65039;</span>"
];
var _tmpl$19 = [
	"<span",
	" style=\"",
	"\" title=\"Has medications\">&#128138;</span>"
];
var _tmpl$20 = [
	"<span",
	" style=\"",
	"\" title=\"Has special needs\">&#9855;</span>"
];
var _lk$ = { href: "/" };
var _lk$2 = { href: "/families/new" };
var _lk$3 = { href: "/families" };
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _m$4 = Symbol();
var _m$5 = Symbol();
var _m$6 = Symbol();
var _m$7 = Symbol();
var _m$8 = Symbol();
var _m$9 = Symbol();
var _m$10 = Symbol();
var _d$ = {
	get() {
		const view = this[_m$];
		return view() === "families";
	},
	enumerable: true,
	configurable: true
};
var _d$2 = {
	get() {
		var _v$9 = ssrHydrationKey();
		return ssr(_tmpl$4, _v$9, ssrLinkClaim(_lk$3));
	},
	enumerable: true,
	configurable: true
};
var _d$3 = {
	get() {
		var _v$8;
		return _v$8 = ssrHydrationKey(), ssr(_tmpl$3, _v$8, ssrLinkClaim(_lk$2));
	},
	enumerable: true,
	configurable: true
};
function _P$(_p) {
	this[_m$] = _p;
	Object.defineProperty(this, "when", _d$);
	Object.defineProperty(this, "fallback", _d$2);
	Object.defineProperty(this, "children", _d$3);
}
_P$.prototype = Object.prototype;
var _d$4 = {
	get() {
		const view = this[_m$];
		return view() === "families" ? "Manage Families" : "All Children";
	},
	enumerable: true,
	configurable: true
};
var _d$5 = {
	get() {
		const view = this[_m$];
		return Show(new _P$(view));
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p2) {
	this[_m$] = _p2;
	Object.defineProperty(this, "title", _d$4);
	Object.defineProperty(this, "actions", _d$5);
}
_P$2.prototype = Object.prototype;
var _d$6 = {
	get() {
		const view = this[_m$];
		return view() === "families" ? "Search name, email, phone, city, or child" : "Search name, family, allergies, or school";
	},
	enumerable: true,
	configurable: true
};
var _d$7 = {
	get() {
		const view = this[_m$];
		const families = this[_m$2];
		return memo(() => {
			return view() === "children";
		})() ? families() ?? [] : void 0;
	},
	enumerable: true,
	configurable: true
};
var _d$8 = {
	get() {
		const view = this[_m$];
		return view() === "families" ? FAMILY_SORTS : CHILD_SORTS;
	},
	enumerable: true,
	configurable: true
};
var _d$9 = {
	get() {
		const view = this[_m$];
		const list = this[_m$3];
		return memo(() => {
			return !!(view() === "families" ? FAMILY_SORTS : CHILD_SORTS).some((option) => option.value === list.sort());
		})() ? list.sort() : "name";
	},
	enumerable: true,
	configurable: true
};
var _d$10 = {
	get() {
		const view = this[_m$];
		const families = this[_m$2];
		const children = this[_m$4];
		return memo(() => {
			return view() === "families";
		})() ? families()?.length ?? 0 : children()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$11 = {
	get() {
		const view = this[_m$];
		const filteredFamilies = this[_m$5];
		const filteredChildren = this[_m$6];
		return memo(() => {
			return view() === "families";
		})() ? filteredFamilies().length : filteredChildren().length;
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p3, _p4, _p5, _p6, _p7, _p8, _p9) {
	this[_m$] = _p3;
	this[_m$2] = _p4;
	this[_m$3] = _p5;
	this[_m$4] = _p6;
	this[_m$5] = _p7;
	this[_m$6] = _p8;
	this.query = _p9;
	Object.defineProperty(this, "searchPlaceholder", _d$6);
	Object.defineProperty(this, "families", _d$7);
	Object.defineProperty(this, "sortOptions", _d$8);
	Object.defineProperty(this, "sortValue", _d$9);
	Object.defineProperty(this, "total", _d$10);
	Object.defineProperty(this, "visible", _d$11);
}
_P$3.prototype = Object.prototype;
var _d$12 = {
	get() {
		return this[_m$].children;
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p0, _p1) {
	this[_m$] = _p0;
	Object.defineProperty(this, "each", _d$12);
	this.children = _p1;
}
_P$4.prototype = Object.prototype;
var _d$13 = {
	get() {
		const openDropdown = this[_m$];
		const family = this[_m$2];
		const dropdownPosition = this[_m$3];
		return memo(() => {
			return openDropdown() === family.id;
		})() && dropdownPosition();
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p10, _p11, _p12, _p13) {
	this[_m$] = _p10;
	this[_m$2] = _p11;
	this[_m$3] = _p12;
	Object.defineProperty(this, "when", _d$13);
	this.children = _p13;
}
_P$5.prototype = Object.prototype;
var _d$14 = {
	get() {
		const filteredFamilies = this[_m$];
		return filteredFamilies();
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p14, _p15) {
	this[_m$] = _p14;
	Object.defineProperty(this, "each", _d$14);
	this.children = _p15;
}
_P$6.prototype = Object.prototype;
var _d$15 = {
	get() {
		const families = this[_m$];
		return (families()?.length ?? 0) === 0 ? "No families yet. Add a family to get started." : "No families match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$16 = {
	get() {
		const families = this[_m$];
		const list = this[_m$2];
		return (families()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p16, _p17, _p18) {
	this[_m$] = _p16;
	this[_m$2] = _p17;
	Object.defineProperty(this, "message", _d$15);
	Object.defineProperty(this, "actionLabel", _d$16);
	this.onAction = _p18;
}
_P$7.prototype = Object.prototype;
var _d$17 = {
	get() {
		const view = this[_m$];
		return view() === "families";
	},
	enumerable: true,
	configurable: true
};
var _d$18 = {
	get() {
		const families = this[_m$2];
		const filteredFamilies = this[_m$3];
		const formatDate = this[_m$4];
		const openDropdown = this[_m$5];
		const dropdownPosition = this[_m$6];
		const list = this[_m$7];
		return memo(() => {
			var _v$10;
			return memo(() => {
				return !!families();
			})() ? memo(() => {
				var _v$11, _v$12;
				return memo(() => {
					return !!filteredFamilies()?.length;
				})() ? (_v$11 = ssrHydrationKey(), _v$12 = escape(For(new _P$6(filteredFamilies, (family, index) => {
					var _v$13, _v$14, _v$15, _v$16, _v$17, _v$18, _v$19, _v$20, _v$21;
					return _v$13 = ssrHydrationKey(), _v$14 = () => {
						return ssrStyleProperties("borderBottom:", "1px solid var(--color-border)", "cursor:", "pointer", "transition:", "background-color 0.2s", "background-color:", index() % 2 === 0 ? "var(--color-surface)" : "var(--color-surface-muted)");
					}, _v$15 = scope(() => {
						return escape(family.familyName);
					}), _v$16 = scope(() => {
						return escape(formatParentNames(family.parentFirstName, family.parentLastName, family.familyMembers));
					}), _v$17 = escape(For(new _P$4(family, (child) => {
						var _lv$, _v$22, _v$23, _v$24, _v$25, _v$26, _v$27;
						return _v$22 = ssrHydrationKey(), _v$23 = () => {
							return escape(_lv$ = `/families/${family.id}/children/${child.id}`, true);
						}, _v$24 = () => {
							return ssrLinkClaim({ href: _lv$ });
						}, _v$25 = scope(() => {
							return escape(child.firstName);
						}), _v$26 = scope(() => {
							return escape(child.lastName);
						}), _v$27 = scope((() => {
							var _c$3 = memo(() => {
								return !!child.allergies;
							});
							return () => {
								var _v$28, _g$2;
								return _c$3() ? (_v$28 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
									return [ssrAttribute("aria-label", escape(allergyLabel(child.allergies), true)), ssrAttribute("title", escape(allergyLabel(child.allergies), true))];
								}, 2), ssr(_tmpl$9, _v$28, _g$2, _g$2)) : escape(child.allergies);
							};
						})()), ssr(_tmpl$8, _v$22, _v$23, ssrStyleProperties("color:", "var(--color-primary)", "text-decoration:", "none", "font-size:", "0.8125rem"), _v$24, _v$25, _v$26, _v$27);
					}))), _v$18 = scope((() => {
						var _c$ = memo(() => {
							return !!(!family.children || family.children.length === 0);
						});
						return () => {
							var _v$31;
							return _c$() ? (_v$31 = ssrHydrationKey(), ssr(_tmpl$10, _v$31, ssrStyleProperties("color:", "var(--color-text-subtle)", "font-size:", "0.8125rem"))) : escape(!family.children || family.children.length === 0);
						};
					})()), _v$19 = scope((() => {
						var _c$2 = memo(() => {
							return family.amountOwed !== void 0;
						});
						return () => {
							var _v$32, _v$33, _v$34, _v$35;
							return _c$2() ? escape([(_v$32 = ssrHydrationKey(), _v$33 = () => {
								return ssrStyleProperties("font-weight:", "700", "color:", Number(moneyDisplay(family.amountOwed)) > 0 ? "#c53030" : "#276749");
							}, _v$34 = scope(() => {
								return escape(formatMoneyDisplay(family.amountOwed));
							}), ssr(_tmpl$11, _v$32, _v$33, _v$34)), memo(() => {
								var _v$36, _v$37;
								return memo(() => {
									return family.unpaidSessionCount > 0;
								})() && (_v$36 = ssrHydrationKey(), _v$37 = scope(() => {
									return escape(family.unpaidSessionCount);
								}), ssr(_tmpl$13, _v$36, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.75rem", "margin-top:", "0.125rem"), _v$37));
							})]) : (_v$35 = ssrHydrationKey(), ssr(_tmpl$12, _v$35, ssrStyleProperty("color:", "var(--color-text-subtle)")));
						};
					})()), _v$20 = scope(() => {
						return escape(formatDate(family.createdAt));
					}), _v$21 = escape(Show(new _P$5(openDropdown, family, dropdownPosition, (pos) => {
						var _lv$2, _lv$3, _v$38, _g$4, _g$3, _v$43;
						return _v$38 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
							return [ssrStyleProperties("position:", "fixed", "top:", `${escape(pos().top, true)}px`, "right:", `${escape(pos().right, true)}px`, "background-color:", "var(--color-surface)", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "box-shadow:", "0 4px 6px rgba(0, 0, 0, 0.1)", "z-index:", 1e3, "min-width:", "120px"), escape(_lv$2 = `/families/${family.id}`, true)];
						}, 2), _g$3 = ssrGroup(() => {
							return [ssrLinkClaim({ href: _lv$2 }), escape(_lv$3 = `/families/${family.id}/edit`, true)];
						}, 2), _v$43 = () => {
							return ssrLinkClaim({ href: _lv$3 });
						}, ssr(_tmpl$14, _v$38, _g$4, _g$4, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem 0.75rem", "color:", "var(--color-text)", "text-decoration:", "none", "font-size:", "0.875rem", "transition:", "background-color 0.2s"), _g$3, _g$3, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem 0.75rem", "color:", "var(--color-text)", "text-decoration:", "none", "font-size:", "0.875rem", "transition:", "background-color 0.2s"), _v$43, ssrStyleProperties("width:", "100%", "justify-content:", "flex-start"));
					}))), ssr(_tmpl$7, _v$13, _v$14, ssrStyleProperties("padding:", "0.75rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$15, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$16, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("display:", "flex", "flex-wrap:", "wrap", "gap:", "0.25rem"), _v$17, _v$18, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-size:", "0.875rem"), _v$19, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$20, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center"), ssrStyleProperties("position:", "relative", "display:", "inline-block"), ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.75rem", "display:", "flex", "align-items:", "center", "gap:", "0.25rem"), ssrStyleProperty("font-size:", "0.625rem"), _v$21);
				}))), ssr(_tmpl$6, _v$11, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "borderBottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$12)) : EmptyState(new _P$7(families, list, () => list.clearFilters()));
			}) : (_v$10 = ssrHydrationKey(), ssr(_tmpl$5, _v$10, ssrStyleProperties("text-align:", "center", "padding:", "2rem")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p19, _p20, _p21, _p22, _p23, _p24, _p25) {
	this[_m$] = _p19;
	this[_m$2] = _p20;
	this[_m$3] = _p21;
	this[_m$4] = _p22;
	this[_m$5] = _p23;
	this[_m$6] = _p24;
	this[_m$7] = _p25;
	Object.defineProperty(this, "when", _d$17);
	Object.defineProperty(this, "children", _d$18);
}
_P$8.prototype = Object.prototype;
var _d$19 = {
	get() {
		const openDropdown = this[_m$];
		const child = this[_m$2];
		const dropdownPosition = this[_m$3];
		return memo(() => {
			return openDropdown() === child.id;
		})() && dropdownPosition();
	},
	enumerable: true,
	configurable: true
};
function _P$9(_p26, _p27, _p28, _p29) {
	this[_m$] = _p26;
	this[_m$2] = _p27;
	this[_m$3] = _p28;
	Object.defineProperty(this, "when", _d$19);
	this.children = _p29;
}
_P$9.prototype = Object.prototype;
var _d$20 = {
	get() {
		const filteredChildren = this[_m$];
		return filteredChildren();
	},
	enumerable: true,
	configurable: true
};
function _P$10(_p30, _p31) {
	this[_m$] = _p30;
	Object.defineProperty(this, "each", _d$20);
	this.children = _p31;
}
_P$10.prototype = Object.prototype;
var _d$21 = {
	get() {
		const children = this[_m$];
		return (children()?.length ?? 0) === 0 ? "No children yet. Add children from a family." : "No children match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$22 = {
	get() {
		const children = this[_m$];
		const list = this[_m$2];
		return (children()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$11(_p32, _p33, _p34) {
	this[_m$] = _p32;
	this[_m$2] = _p33;
	Object.defineProperty(this, "message", _d$21);
	Object.defineProperty(this, "actionLabel", _d$22);
	this.onAction = _p34;
}
_P$11.prototype = Object.prototype;
var _d$23 = {
	get() {
		const view = this[_m$];
		return view() === "children";
	},
	enumerable: true,
	configurable: true
};
var _d$24 = {
	get() {
		const children = this[_m$2];
		const filteredChildren = this[_m$3];
		const calculateAge = this[_m$4];
		const formatDate = this[_m$5];
		const openDropdown = this[_m$6];
		const dropdownPosition = this[_m$7];
		const list = this[_m$8];
		return memo(() => {
			var _v$44;
			return memo(() => {
				return !!children();
			})() ? memo(() => {
				var _v$45, _v$46;
				return memo(() => {
					return !!filteredChildren()?.length;
				})() ? (_v$45 = ssrHydrationKey(), _v$46 = escape(For(new _P$10(filteredChildren, (child, index) => {
					var _v$47, _v$48, _v$49, _v$50, _v$51, _v$52, _v$53, _v$54, _v$55, _v$56, _v$57, _v$58;
					return _v$47 = ssrHydrationKey(), _v$48 = () => {
						return ssrStyleProperties("borderBottom:", "1px solid var(--color-border)", "cursor:", "pointer", "transition:", "background-color 0.2s", "background-color:", index() % 2 === 0 ? "var(--color-surface)" : "var(--color-surface-muted)");
					}, _v$49 = scope(() => {
						return escape(child.lastName);
					}), _v$50 = scope(() => {
						return escape(child.firstName);
					}), _v$51 = scope((() => {
						var _c$4 = memo(() => {
							return !!child.allergies;
						});
						return () => {
							var _v$59;
							return _c$4() ? (_v$59 = ssrHydrationKey(), ssr(_tmpl$18, _v$59, ssrStyleProperty("color:", "#c53030"))) : void 0;
						};
					})()), _v$52 = scope((() => {
						var _c$5 = memo(() => {
							return !!child.medications;
						});
						return () => {
							var _v$60;
							return _c$5() ? (_v$60 = ssrHydrationKey(), ssr(_tmpl$19, _v$60, ssrStyleProperty("color:", "#7c2d12"))) : void 0;
						};
					})()), _v$53 = scope((() => {
						var _c$6 = memo(() => {
							return !!child.specialNeeds;
						});
						return () => {
							var _v$61;
							return _c$6() ? (_v$61 = ssrHydrationKey(), ssr(_tmpl$20, _v$61, ssrStyleProperty("color:", "#2c5282"))) : void 0;
						};
					})()), _v$54 = scope(() => {
						return escape(calculateAge(child.dateOfBirth));
					}), _v$55 = scope(() => {
						return escape(formatDate(child.dateOfBirth));
					}), _v$56 = scope(() => {
						return escape(child.gender?.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase()) || "-");
					}), _v$57 = scope(() => {
						return escape(formatDate(child.createdAt));
					}), _v$58 = escape(Show(new _P$9(openDropdown, child, dropdownPosition, (pos) => {
						var _lv$4, _lv$5, _v$62, _g$6, _g$5, _v$67;
						return _v$62 = ssrHydrationKey(), _g$6 = ssrGroup(() => {
							return [ssrStyleProperties("position:", "fixed", "top:", `${escape(pos().top, true)}px`, "right:", `${escape(pos().right, true)}px`, "background-color:", "var(--color-surface)", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "box-shadow:", "0 4px 6px rgba(0, 0, 0, 0.1)", "z-index:", 1e3, "min-width:", "120px"), escape(_lv$4 = `/families/${child.familyId}/children/${child.id}`, true)];
						}, 2), _g$5 = ssrGroup(() => {
							return [ssrLinkClaim({ href: _lv$4 }), escape(_lv$5 = `/families/${child.familyId}/children/${child.id}/edit`, true)];
						}, 2), _v$67 = () => {
							return ssrLinkClaim({ href: _lv$5 });
						}, ssr(_tmpl$14, _v$62, _g$6, _g$6, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem 0.75rem", "color:", "var(--color-text)", "text-decoration:", "none", "font-size:", "0.875rem", "transition:", "background-color 0.2s"), _g$5, _g$5, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem 0.75rem", "color:", "var(--color-text)", "text-decoration:", "none", "font-size:", "0.875rem", "transition:", "background-color 0.2s"), _v$67, ssrStyleProperties("width:", "100%", "justify-content:", "flex-start"));
					}))), ssr(_tmpl$17, _v$47, _v$48, ssrStyleProperties("padding:", "0.75rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$49, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.25rem"), _v$50, _v$51, _v$52, _v$53, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$54, _v$55, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$56, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$57, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center"), ssrStyleProperties("position:", "relative", "display:", "inline-block"), ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.75rem", "display:", "flex", "align-items:", "center", "gap:", "0.25rem"), ssrStyleProperty("font-size:", "0.625rem"), _v$58);
				}))), ssr(_tmpl$16, _v$45, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "borderBottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$46)) : EmptyState(new _P$11(children, list, () => list.clearFilters()));
			}) : (_v$44 = ssrHydrationKey(), ssr(_tmpl$15, _v$44, ssrStyleProperties("text-align:", "center", "padding:", "2rem")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$12(_p35, _p36, _p37, _p38, _p39, _p40, _p41, _p42) {
	this[_m$] = _p35;
	this[_m$2] = _p36;
	this[_m$3] = _p37;
	this[_m$4] = _p38;
	this[_m$5] = _p39;
	this[_m$6] = _p40;
	this[_m$7] = _p41;
	this[_m$8] = _p42;
	Object.defineProperty(this, "when", _d$23);
	Object.defineProperty(this, "children", _d$24);
}
_P$12.prototype = Object.prototype;
var _d$25 = {
	get() {
		const view = this[_m$];
		const families = this[_m$2];
		const list = this[_m$3];
		const children = this[_m$4];
		const filteredFamilies = this[_m$5];
		const filteredChildren = this[_m$6];
		const formatDate = this[_m$7];
		const openDropdown = this[_m$8];
		const dropdownPosition = this[_m$9];
		const calculateAge = this[_m$10];
		var _v$, _v$2, _v$3, _g$;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = escape(PageHeader(new _P$2(view))), ssr(_tmpl$, _v$, ssrLinkClaim(_lk$), _v$2)),
			(_v$3 = ssrHydrationKey(), _g$ = ssrGroup(() => {
				return [
					ssrAttribute("appearance", view() === "families" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "families" ? "brand" : "neutral"),
					ssrAttribute("appearance", view() === "children" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "children" ? "brand" : "neutral")
				];
			}, 4), ssr(_tmpl$2, _v$3, _g$, _g$, _g$, _g$)),
			ListToolbar(new _P$3(view, families, list, children, filteredFamilies, filteredChildren, list)),
			Show(new _P$8(view, families, filteredFamilies, formatDate, openDropdown, dropdownPosition, list)),
			Show(new _P$12(view, children, filteredChildren, calculateAge, formatDate, openDropdown, dropdownPosition, list))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$13(_p43, _p44, _p45, _p46, _p47, _p48, _p49, _p50, _p51, _p52) {
	this[_m$] = _p43;
	this[_m$2] = _p44;
	this[_m$3] = _p45;
	this[_m$4] = _p46;
	this[_m$5] = _p47;
	this[_m$6] = _p48;
	this[_m$7] = _p49;
	this[_m$8] = _p50;
	this[_m$9] = _p51;
	this[_m$10] = _p52;
	Object.defineProperty(this, "children", _d$25);
}
_P$13.prototype = Object.prototype;
var FAMILY_SORTS = [
	{
		value: "name",
		label: "Name"
	},
	{
		value: "children",
		label: "Children"
	},
	{
		value: "owed",
		label: "Amount owed"
	},
	{
		value: "since",
		label: "Watched since"
	}
];
var CHILD_SORTS = [
	{
		value: "name",
		label: "Name"
	},
	{
		value: "birthday",
		label: "Birthday"
	},
	{
		value: "family",
		label: "Family"
	}
];
function FamiliesPage() {
	useNavigate();
	const { confirm } = useConfirm();
	const list = useListQuery({
		sort: "name",
		dir: "asc",
		view: "families"
	});
	const view = () => list.view() === "children" ? "children" : "families";
	const families = createMemo(() => getFamilies());
	const children = createMemo(() => getAllChildren());
	const [openDropdown, setOpenDropdown] = createSignal(null);
	const [dropdownPosition, setDropdownPosition] = createSignal(null);
	const filteredFamilies = () => {
		const rows = (families() ?? []).filter((family) => matchesQuery(list.q(), [
			family.familyName,
			family.email,
			family.parentFirstName,
			family.parentLastName,
			family.phone,
			family.city,
			family.state,
			family.zipCode,
			...(family.children ?? []).flatMap((child) => [
				child.firstName,
				child.lastName,
				`${child.firstName} ${child.lastName}`
			])
		]));
		const field = FAMILY_SORTS.some((option) => option.value === list.sort()) ? list.sort() : "name";
		const dir = list.dir();
		return [...rows].sort((a, b) => {
			if (field === "children") return compareSort(a.children?.length ?? 0, b.children?.length ?? 0, dir);
			if (field === "owed") return compareSort(moneyNumber(a.amountOwed), moneyNumber(b.amountOwed), dir);
			if (field === "since") return compareSort(new Date(a.createdAt).getTime(), new Date(b.createdAt).getTime(), dir);
			return compareSort(a.familyName.toLowerCase(), b.familyName.toLowerCase(), dir);
		});
	};
	const filteredChildren = () => {
		let rows = children() ?? [];
		if (list.family()) rows = rows.filter((child) => child.familyId === list.family());
		rows = rows.filter((child) => matchesQuery(list.q(), [
			child.firstName,
			child.lastName,
			`${child.firstName} ${child.lastName}`,
			child.family?.familyName,
			child.allergies,
			child.schoolName,
			child.schoolGrade
		]));
		const field = CHILD_SORTS.some((option) => option.value === list.sort()) ? list.sort() : "name";
		const dir = list.dir();
		return [...rows].sort((a, b) => {
			if (field === "birthday") return compareSort(new Date(a.dateOfBirth).getTime(), new Date(b.dateOfBirth).getTime(), dir);
			if (field === "family") return compareSort((a.family?.familyName ?? "").toLowerCase(), (b.family?.familyName ?? "").toLowerCase(), dir);
			return compareSort(`${a.lastName} ${a.firstName}`.toLowerCase(), `${b.lastName} ${b.firstName}`.toLowerCase(), dir);
		});
	};
	const calculateAge = (dateOfBirth) => {
		const today = /* @__PURE__ */ new Date();
		const birthDate = new Date(dateOfBirth);
		let age = today.getFullYear() - birthDate.getFullYear();
		const monthDiff = today.getMonth() - birthDate.getMonth();
		if (monthDiff < 0 || monthDiff === 0 && today.getDate() < birthDate.getDate()) age--;
		return age;
	};
	const formatDate = (date) => {
		return new Date(date).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric"
		});
	};
	createEffect(() => {
		if (openDropdown() !== null) {
			const handleClickOutside = (e) => {
				const target = e.target;
				const container = target.closest("[data-dropdown-container]");
				const isButton = target.closest("button[data-dropdown-button]");
				const isDropdown = target.closest("[data-dropdown-menu]");
				if (!container && !isButton && !isDropdown) {
					setOpenDropdown(null);
					setDropdownPosition(null);
				}
			};
			const timeoutId = setTimeout(() => {
				window.addEventListener("click", handleClickOutside, true);
			}, 10);
			return () => {
				clearTimeout(timeoutId);
				window.removeEventListener("click", handleClickOutside, true);
			};
		} else setDropdownPosition(null);
	});
	return PageContent(new _P$13(view, families, list, children, filteredFamilies, filteredChildren, formatDate, openDropdown, dropdownPosition, calculateAge));
}
//#endregion
export { FamiliesPage as default };
