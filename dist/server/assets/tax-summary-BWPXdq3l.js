import { c as getAnnualTaxSummary, o as getAllFamiliesForReports } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrHydrationKey, ssrIn, ssrLinkClaim, ssrOption, ssrSelect, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createSignal } from "solid-js";
//#region src/routes/reports/tax-summary.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<main",
	" class=\"page\"><header style=\"",
	"\"><p style=\"",
	"\"><a href=\"/reports\"",
	">&#8592; Back to reports</a></p><h1 class=\"page-title\" style=\"",
	"\">Annual tax summary</h1><p class=\"text-muted\" style=\"",
	"\">Cash-basis gross income, expenses by category, and net income for tax planning.</p></header><div class=\"card\" style=\"",
	"\"><div><label for=\"tax-year\" class=\"text-muted\" style=\"",
	"\">Tax year</label><select id=\"tax-year\" class=\"input-field\">",
	"</select></div><div style=\"",
	"\"><label for=\"tax-family\" class=\"text-muted\" style=\"",
	"\">Family (optional)</label><select id=\"tax-family\" class=\"input-field\"><option value",
	">All families</option><!--$-->",
	"<!--/--></select></div></div><!--$-->",
	"<!--/--></main>"
];
var _tmpl$2 = [
	"<option",
	"",
	"",
	">",
	"</option>"
];
var _tmpl$3 = ["<p", " class=\"empty-state\">Loading tax summary&#8230;</p>"];
var _tmpl$4 = [
	"<div",
	" style=\"",
	"\"><div class=\"stat-card stat-card--success\"><div class=\"text-muted stat-label\">Gross income</div><div class=\"stat-value\">",
	"</div></div><div class=\"stat-card stat-card--danger\"><div class=\"text-muted stat-label\">Total expenses</div><div class=\"stat-value\">",
	"</div></div><div class=\"stat-card\"><div class=\"text-muted stat-label\">Net income</div><div class=\"stat-value\">",
	"</div></div><div class=\"stat-card\"><div class=\"text-muted stat-label\">Payments</div><div class=\"stat-value\">",
	"</div></div></div>"
];
var _tmpl$5 = [
	"<section",
	" class=\"card\" style=\"",
	"\"><h2 style=\"",
	"\">Expenses by category</h2><!--$-->",
	"<!--/--></section>"
];
var _tmpl$6 = [
	"<table",
	" class=\"data-table\"><thead><tr><th>Category</th><th style=\"",
	"\">Amount</th><th style=\"",
	"\">Count</th></tr></thead><tbody>",
	"</tbody></table>"
];
var _tmpl$7 = ["<p", " class=\"empty-state\">No expenses recorded for this period.</p>"];
var _tmpl$8 = [
	"<tr",
	"><td>",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td></tr>"
];
var _lk$ = { href: "/reports" };
var _m$ = Symbol();
var _d$ = {
	get() {
		const families = this[_m$];
		return families();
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
		const data = this[_m$];
		return data().byCategory;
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
		const summary = this[_m$];
		return summary();
	},
	enumerable: true,
	configurable: true
};
var _d$4 = {
	get() {
		var _v$12 = ssrHydrationKey();
		return ssr(_tmpl$3, _v$12);
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5, _p6) {
	this[_m$] = _p5;
	Object.defineProperty(this, "when", _d$3);
	Object.defineProperty(this, "fallback", _d$4);
	this.children = _p6;
}
_P$3.prototype = Object.prototype;
function formatCurrency(amount) {
	const value = typeof amount === "string" ? parseFloat(amount) : amount;
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD"
	}).format(value);
}
function TaxSummaryReport() {
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	const [selectedYear, setSelectedYear] = createSignal(currentYear);
	const [selectedFamilyId, setSelectedFamilyId] = createSignal("");
	const families = createMemo(() => getAllFamiliesForReports());
	const summary = createMemo(() => {
		const year = selectedYear();
		const familyId = selectedFamilyId();
		return getAnnualTaxSummary(year, familyId || void 0);
	});
	const years = Array.from({ length: 6 }, (_, i) => currentYear - i);
	var _v$ = ssrHydrationKey(), _s$ = ssrSelect(selectedYear()), _v$2 = ssrIn(_s$, () => {
		return escape(For({
			each: years,
			children: (year) => {
				var _v$5, _v$6, _v$7;
				return _v$5 = ssrHydrationKey(), _v$6 = () => {
					return ssrOption(year);
				}, _v$7 = escape(year), ssr(_tmpl$2, _v$5, ssrAttribute("value", escape(year, true)), _v$6, _v$7);
			}
		}));
	}), _s$2 = ssrSelect(selectedFamilyId()), _v$3 = ssrIn(_s$2, () => {
		return escape(For(new _P$(families, (family) => {
			var _v$8, _v$10, _v$11, _v$9;
			return _v$8 = ssrHydrationKey(), _v$10 = () => {
				return ssrOption(family.id);
			}, _v$11 = scope(() => {
				return escape(family.familyName);
			}), _v$9 = () => {
				return ssrAttribute("value", escape(family.id, true));
			}, ssr(_tmpl$2, _v$8, _v$9, _v$10, _v$11);
		})));
	}), _v$4 = escape(Show(new _P$3(summary, (data) => {
		var _v$13, _v$14, _v$15, _v$16, _v$17, _v$18, _v$19;
		return [(_v$13 = ssrHydrationKey(), _v$14 = scope(() => {
			return escape(formatCurrency(data().grossIncome));
		}), _v$15 = scope(() => {
			return escape(formatCurrency(data().totalExpenses));
		}), _v$16 = scope(() => {
			return escape(formatCurrency(data().netIncome));
		}), _v$17 = scope(() => {
			return escape(data().paymentCount);
		}), ssr(_tmpl$4, _v$13, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(180px, 1fr))", "gap:", "1rem", "margin-bottom:", "1.5rem"), _v$14, _v$15, _v$16, _v$17)), (_v$18 = ssrHydrationKey(), _v$19 = scope((() => {
			var _c$ = memo(() => {
				return !!data().byCategory.length;
			});
			return () => {
				var _v$20, _v$21, _v$22;
				return _c$() ? (_v$20 = ssrHydrationKey(), _v$21 = escape(For(new _P$2(data, (row) => {
					var _v$23, _v$24, _v$25, _v$26;
					return _v$23 = ssrHydrationKey(), _v$24 = scope(() => {
						return escape(row.category);
					}), _v$25 = scope(() => {
						return escape(formatCurrency(row.amount));
					}), _v$26 = scope(() => {
						return escape(row.count);
					}), ssr(_tmpl$8, _v$23, _v$24, ssrStyleProperty("text-align:", "right"), _v$25, ssrStyleProperty("text-align:", "right"), _v$26);
				}))), ssr(_tmpl$6, _v$20, ssrStyleProperty("text-align:", "right"), ssrStyleProperty("text-align:", "right"), _v$21)) : (_v$22 = ssrHydrationKey(), ssr(_tmpl$7, _v$22));
			};
		})()), ssr(_tmpl$5, _v$18, ssrStyleProperty("padding:", "1.25rem"), ssrStyleProperties("margin:", "0 0 1rem", "font-size:", "1.125rem"), _v$19))];
	})));
	return ssr(_tmpl$, _v$, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperty("margin:", 0), ssrLinkClaim(_lk$), ssrStyleProperty("margin:", "0.5rem 0 0"), ssrStyleProperty("margin:", "0.5rem 0 0"), ssrStyleProperties("padding:", "1.25rem", "margin-bottom:", "1.5rem", "display:", "flex", "flex-wrap:", "wrap", "gap:", "1rem", "align-items:", "flex-end"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.25rem"), _v$2, ssrStyleProperties("min-width:", "200px", "flex:", "1"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.25rem"), ssrOption("", _s$2), _v$3, _v$4);
}
//#endregion
export { TaxSummaryReport as default };
