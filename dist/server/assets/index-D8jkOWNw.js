import { $ as EXPENSE_CATEGORY_OPTIONS, Bt as EmptyState, Ct as getExpenses, Dt as updateStandaloneExpense, It as getFamilies, Xt as PageHeader, Yt as PageContent, Zt as useConfirm, ct as matchesQuery, it as compareSort, kt as formatDateLocal, lt as moneyNumber, rn as useSubmission, st as inDateRange, ut as optionLabel, xt as createStandaloneExpense, zt as ListToolbar } from "../server.js";
import { t as useListQuery } from "./use-list-query-C7hTJ7LC.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrLinkClaim, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createMemo, createSignal } from "solid-js";
//#region src/routes/expenses/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-card",
	"><div class=\"wa-cluster wa-gap-xl\"><div class=\"wa-stack wa-gap-xs\"><div class=\"wa-body-s wa-color-text-quiet\">Total Expenses</div><div class=\"wa-heading-xl\">",
	"</div></div><div class=\"wa-stack wa-gap-xs\"><div class=\"wa-body-s wa-color-text-quiet\">Number of Expenses</div><div class=\"wa-heading-xl\">",
	"</div></div></div></wa-card>"
];
var _tmpl$2 = [
	"<wa-card",
	" style=\"",
	"\"><div style=\"",
	"\" class=\"table-responsive\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Date <!--$-->",
	"<!--/--></th><th style=\"",
	"\">Description <!--$-->",
	"<!--/--></th><th style=\"",
	"\">Category <!--$-->",
	"<!--/--></th><th style=\"",
	"\">Family <!--$-->",
	"<!--/--></th><th style=\"",
	"\">Amount <!--$-->",
	"<!--/--></th><th style=\"",
	"\">Actions</th></tr></thead><tbody>",
	"</tbody></table></div></wa-card>"
];
var _tmpl$3 = [
	"<div",
	" style=\"",
	"\"><wa-card style=\"",
	"\"><h2 class=\"wa-heading-l\" style=\"",
	"\">Add New Expense</h2><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><wa-input label=\"Description *\" name=\"description\" required></wa-input><wa-input label=\"Amount *\" name=\"amount\" type=\"number\" step=\"0.01\" min=\"0\" required></wa-input><wa-select label=\"Category\" name=\"category\"><wa-option value>Select a category</wa-option><!--$-->",
	"<!--/--></wa-select><wa-input label=\"Expense Date\" name=\"expenseDate\" type=\"date\"",
	"></wa-input><wa-select label=\"Family (Optional)\" name=\"familyId\"><wa-option value>General (No specific family)</wa-option><!--$-->",
	"<!--/--></wa-select><wa-textarea label=\"Notes\" name=\"notes\" rows=\"3\"></wa-textarea><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button type=\"button\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">Add Expense</wa-button></div></form></wa-card></div>"
];
var _tmpl$4 = ["<wa-button", " variant=\"brand\" appearance=\"filled\">+ Add Expense</wa-button>"];
var _tmpl$5 = [
	"<tr",
	"><td colSpan=\"6\" style=\"",
	"\">",
	"</td></tr>"
];
var _tmpl$6 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div class=\"wa-heading-s\">",
	"</div><!--$-->",
	"<!--/--></td><td style=\"",
	"\"><wa-badge variant=\"success\" appearance=\"filled-outlined\" pill>",
	"</wa-badge></td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button appearance=\"outlined\" size=\"small\">Edit</wa-button><wa-button variant=\"danger\" appearance=\"outlined\" size=\"small\">Delete</wa-button></div></td></tr>"
];
var _tmpl$7 = [
	"<div",
	" class=\"wa-body-s wa-color-text-quiet\" style=\"",
	"\">",
	"</div>"
];
var _tmpl$8 = [
	"<a",
	" href=\"",
	"\"",
	">",
	"</a>"
];
var _tmpl$9 = ["<span", " class=\"wa-color-text-quiet\">General</span>"];
var _tmpl$10 = [
	"<wa-option",
	"",
	">",
	"</wa-option>"
];
var _tmpl$11 = [
	"<div",
	" style=\"",
	"\"><wa-card style=\"",
	"\"><h2 class=\"wa-heading-l\" style=\"",
	"\">Edit Expense</h2><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"id\"",
	"><wa-input label=\"Description *\" name=\"description\"",
	" required></wa-input><wa-input label=\"Amount *\" name=\"amount\" type=\"number\" step=\"0.01\" min=\"0\"",
	" required></wa-input><wa-select label=\"Category\" name=\"category\"",
	"><wa-option value>Select a category</wa-option><!--$-->",
	"<!--/--></wa-select><wa-input label=\"Expense Date\" name=\"expenseDate\" type=\"date\"",
	"></wa-input><wa-select label=\"Family (Optional)\" name=\"familyId\"",
	"><wa-option value>General (No specific family)</wa-option><!--$-->",
	"<!--/--></wa-select><wa-textarea label=\"Notes\" name=\"notes\" rows=\"3\"",
	"></wa-textarea><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button type=\"button\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">Update Expense</wa-button></div></form></wa-card></div>"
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
var _m$10 = Symbol();
var _m$11 = Symbol();
var _m$12 = Symbol();
var _d$ = {
	get() {
		var _v$16 = ssrHydrationKey();
		return ssr(_tmpl$4, _v$16);
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this.title = _p;
	this.description = _p2;
	Object.defineProperty(this, "actions", _d$);
}
_P$.prototype = Object.prototype;
var _d$2 = {
	get() {
		const families = this[_m$];
		return families() ?? [];
	},
	enumerable: true,
	configurable: true
};
var _d$3 = {
	get() {
		const expenses = this[_m$2];
		return expenses()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$4 = {
	get() {
		const filteredExpenses = this[_m$3];
		return filteredExpenses().length;
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4, _p5, _p6, _p7, _p8, _p9, _p0) {
	this[_m$] = _p3;
	this[_m$2] = _p4;
	this[_m$3] = _p5;
	this.query = _p6;
	this.searchPlaceholder = _p7;
	Object.defineProperty(this, "families", _d$2);
	this.chipGroups = _p8;
	this.sortOptions = _p9;
	this.dateRange = _p0;
	Object.defineProperty(this, "total", _d$3);
	Object.defineProperty(this, "visible", _d$4);
}
_P$2.prototype = Object.prototype;
var _d$5 = {
	get() {
		const filteredExpenses = this[_m$];
		return filteredExpenses();
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p1, _p10) {
	this[_m$] = _p1;
	Object.defineProperty(this, "each", _d$5);
	this.children = _p10;
}
_P$3.prototype = Object.prototype;
var _d$6 = {
	get() {
		const expenses = this[_m$];
		return (expenses()?.length ?? 0) === 0 ? "No standalone expenses yet." : "No expenses match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$7 = {
	get() {
		const expenses = this[_m$];
		const list = this[_m$2];
		return (expenses()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p11, _p12, _p13) {
	this[_m$] = _p11;
	this[_m$2] = _p12;
	Object.defineProperty(this, "message", _d$6);
	Object.defineProperty(this, "actionLabel", _d$7);
	this.onAction = _p13;
}
_P$4.prototype = Object.prototype;
var _d$8 = {
	get() {
		const families = this[_m$];
		return families();
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p14, _p15) {
	this[_m$] = _p14;
	Object.defineProperty(this, "each", _d$8);
	this.children = _p15;
}
_P$5.prototype = Object.prototype;
var _d$9 = {
	get() {
		const showNewExpense = this[_m$];
		return showNewExpense();
	},
	enumerable: true,
	configurable: true
};
var _d$10 = {
	get() {
		const families = this[_m$2];
		const createSubmission = this[_m$3];
		var _v$11, _v$12, _v$13, _v$14, _v$15;
		return _v$11 = ssrHydrationKey(), _v$12 = escape(For({
			each: EXPENSE_CATEGORY_OPTIONS,
			children: (cat) => {
				var _v$33, _v$34, _v$35;
				return _v$33 = ssrHydrationKey(), _v$34 = () => {
					return ssrAttribute("value", escape(cat.value, true));
				}, _v$35 = scope(() => {
					return escape(cat.label);
				}), ssr(_tmpl$10, _v$33, _v$34, _v$35);
			}
		})), _v$13 = () => {
			return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).toISOString().split("T")[0], true));
		}, _v$14 = escape(For(new _P$5(families, (family) => {
			var _v$36, _v$37, _v$38;
			return _v$36 = ssrHydrationKey(), _v$37 = () => {
				return ssrAttribute("value", escape(family.id, true));
			}, _v$38 = scope(() => {
				return escape(family.familyName);
			}), ssr(_tmpl$10, _v$36, _v$37, _v$38);
		}))), _v$15 = () => {
			return ssrAttribute("disabled", escape(createSubmission.pending || void 0, true));
		}, ssr(_tmpl$3, _v$11, ssrStyleProperties("position:", "fixed", "inset:", 0, "background-color:", "rgba(0, 0, 0, 0.5)", "display:", "flex", "align-items:", "center", "justify-content:", "center", "z-index:", 1e3, "padding:", "1.5rem"), ssrStyleProperties("max-width:", "500px", "width:", "90%", "max-height:", "90vh", "overflow:", "auto"), ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), ssrAttribute("action", escape(createStandaloneExpense, true)), _v$12, _v$13, _v$14, ssrStyleProperty("justify-content:", "flex-end"), _v$15);
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p16, _p17, _p18) {
	this[_m$] = _p16;
	this[_m$2] = _p17;
	this[_m$3] = _p18;
	Object.defineProperty(this, "when", _d$9);
	Object.defineProperty(this, "children", _d$10);
}
_P$6.prototype = Object.prototype;
var _d$11 = {
	get() {
		const families = this[_m$];
		return families();
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p19, _p20) {
	this[_m$] = _p19;
	Object.defineProperty(this, "each", _d$11);
	this.children = _p20;
}
_P$7.prototype = Object.prototype;
var _d$12 = {
	get() {
		const editingExpense = this[_m$];
		return editingExpense();
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p21, _p22) {
	this[_m$] = _p21;
	Object.defineProperty(this, "when", _d$12);
	this.children = _p22;
}
_P$8.prototype = Object.prototype;
var _d$13 = {
	get() {
		const families = this[_m$];
		const expenses = this[_m$2];
		const filteredExpenses = this[_m$3];
		const list = this[_m$4];
		const formatCurrency = this[_m$5];
		const totalExpenses = this[_m$6];
		const sortMark = this[_m$7];
		const formatDate = this[_m$8];
		const showNewExpense = this[_m$9];
		const createSubmission = this[_m$10];
		const editingExpense = this[_m$11];
		const updateSubmission = this[_m$12];
		var _v$, _v$2, _v$3, _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10;
		return [
			PageHeader(new _P$("Expenses", "Standalone business expenses. Costs logged during a care session stay on that session.")),
			ListToolbar(new _P$2(families, expenses, filteredExpenses, list, "Search description, category, family, or notes", [{
				param: "category",
				label: "Category",
				options: EXPENSE_CATEGORY_OPTIONS
			}], [
				{
					value: "date",
					label: "Date"
				},
				{
					value: "description",
					label: "Description"
				},
				{
					value: "category",
					label: "Category"
				},
				{
					value: "family",
					label: "Family"
				},
				{
					value: "amount",
					label: "Amount"
				}
			], true)),
			(_v$ = ssrHydrationKey(), _v$2 = scope(() => {
				return escape(formatCurrency(totalExpenses()));
			}), _v$3 = scope(() => {
				return escape(filteredExpenses().length);
			}), ssr(_tmpl$, _v$, _v$2, _v$3)),
			(_v$4 = ssrHydrationKey(), _v$5 = scope(() => {
				return escape(sortMark("date"));
			}), _v$6 = scope(() => {
				return escape(sortMark("description"));
			}), _v$7 = scope(() => {
				return escape(sortMark("category"));
			}), _v$8 = scope(() => {
				return escape(sortMark("family"));
			}), _v$9 = scope(() => {
				return escape(sortMark("amount"));
			}), _v$10 = scope((() => {
				var _c$ = memo(() => {
					return filteredExpenses().length > 0;
				});
				return () => {
					var _v$17, _v$18;
					return _c$() ? escape(For(new _P$3(filteredExpenses, (expense) => {
						var _v$19, _v$20, _v$21, _v$22, _v$23, _v$24, _v$25;
						return _v$19 = ssrHydrationKey(), _v$20 = scope(() => {
							return escape(formatDate(expense.expenseDate));
						}), _v$21 = scope(() => {
							return escape(expense.description);
						}), _v$22 = scope((() => {
							var _c$2 = memo(() => {
								return !!expense.notes;
							});
							return () => {
								var _v$26, _v$27;
								return _c$2() ? (_v$26 = ssrHydrationKey(), _v$27 = scope(() => {
									return escape(expense.notes);
								}), ssr(_tmpl$7, _v$26, ssrStyleProperty("margin-top:", "0.25rem"), _v$27)) : void 0;
							};
						})()), _v$23 = scope(() => {
							return escape(optionLabel(EXPENSE_CATEGORY_OPTIONS, expense.category) || "Uncategorized");
						}), _v$24 = scope((() => {
							var _c$3 = memo(() => {
								return !!expense.family;
							});
							return () => {
								var _lv$, _v$28, _g$, _v$31, _v$32;
								return _c$3() ? (_v$28 = ssrHydrationKey(), _g$ = ssrGroup(() => {
									return [escape(_lv$ = `/families/${expense.family.id}`, true), ssrLinkClaim({ href: _lv$ })];
								}, 2), _v$31 = scope(() => {
									return escape(expense.family.familyName);
								}), ssr(_tmpl$8, _v$28, _g$, _g$, _v$31)) : (_v$32 = ssrHydrationKey(), ssr(_tmpl$9, _v$32));
							};
						})()), _v$25 = scope(() => {
							return escape(formatCurrency(expense.amount));
						}), ssr(_tmpl$6, _v$19, ssrStyleProperty("border-bottom:", "1px solid var(--wa-color-neutral-90)"), ssrStyleProperty("padding:", "1rem"), _v$20, ssrStyleProperty("padding:", "1rem"), _v$21, _v$22, ssrStyleProperty("padding:", "1rem"), _v$23, ssrStyleProperty("padding:", "1rem"), _v$24, ssrStyleProperties("padding:", "1rem", "text-align:", "right", "font-weight:", "600"), _v$25, ssrStyleProperties("padding:", "1rem", "text-align:", "center"), ssrStyleProperty("justify-content:", "center"));
					}))) : (_v$17 = ssrHydrationKey(), _v$18 = escape(EmptyState(new _P$4(expenses, list, () => list.clearFilters()))), ssr(_tmpl$5, _v$17, ssrStyleProperty("padding:", 0), _v$18));
				};
			})()), ssr(_tmpl$2, _v$4, ssrStyleProperties("overflow:", "hidden", "padding:", 0), ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--wa-color-neutral-95)", "border-bottom:", "2px solid var(--wa-color-neutral-90)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "cursor:", "pointer"), _v$5, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "cursor:", "pointer"), _v$6, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "cursor:", "pointer"), _v$7, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "cursor:", "pointer"), _v$8, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "cursor:", "pointer"), _v$9, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center"), _v$10)),
			Show(new _P$6(showNewExpense, families, createSubmission)),
			Show(new _P$8(editingExpense, () => {
				const expense = expenses()?.find((e) => e.id === editingExpense());
				if (!expense) return null;
				var _v$39 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(expense.description, true)),
						ssrAttribute("value", escape(String(expense.amount), true)),
						ssrAttribute("value", escape(expense.category || "", true))
					];
				}, 3), _v$44 = escape(For({
					each: EXPENSE_CATEGORY_OPTIONS,
					children: (cat) => {
						var _v$50, _v$51, _v$52;
						return _v$50 = ssrHydrationKey(), _v$51 = () => {
							return ssrAttribute("value", escape(cat.value, true));
						}, _v$52 = scope(() => {
							return escape(cat.label);
						}), ssr(_tmpl$10, _v$50, _v$51, _v$52);
					}
				})), _g$2 = ssrGroup(() => {
					return [ssrAttribute("value", escape(new Date(expense.expenseDate).toISOString().split("T")[0], true)), ssrAttribute("value", escape(expense.familyId || "", true))];
				}, 2), _v$47 = escape(For(new _P$7(families, (family) => {
					var _v$53, _v$54, _v$55;
					return _v$53 = ssrHydrationKey(), _v$54 = () => {
						return ssrAttribute("value", escape(family.id, true));
					}, _v$55 = scope(() => {
						return escape(family.familyName);
					}), ssr(_tmpl$10, _v$53, _v$54, _v$55);
				}))), _v$48 = () => {
					return ssrAttribute("value", escape(expense.notes || "", true));
				}, _v$49 = () => {
					return ssrAttribute("disabled", escape(updateSubmission.pending || void 0, true));
				}, _v$40 = () => {
					return ssrAttribute("value", escape(expense.id, true));
				};
				return ssr(_tmpl$11, _v$39, ssrStyleProperties("position:", "fixed", "inset:", 0, "background-color:", "rgba(0, 0, 0, 0.5)", "display:", "flex", "align-items:", "center", "justify-content:", "center", "z-index:", 1e3, "padding:", "1.5rem"), ssrStyleProperties("max-width:", "500px", "width:", "90%", "max-height:", "90vh", "overflow:", "auto"), ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), ssrAttribute("action", escape(updateStandaloneExpense, true)), _v$40, _g$3, _g$3, _g$3, _v$44, _g$2, _g$2, _v$47, _v$48, ssrStyleProperty("justify-content:", "flex-end"), _v$49);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$9(_p23, _p24, _p25, _p26, _p27, _p28, _p29, _p30, _p31, _p32, _p33, _p34) {
	this[_m$] = _p23;
	this[_m$2] = _p24;
	this[_m$3] = _p25;
	this[_m$4] = _p26;
	this[_m$5] = _p27;
	this[_m$6] = _p28;
	this[_m$7] = _p29;
	this[_m$8] = _p30;
	this[_m$9] = _p31;
	this[_m$10] = _p32;
	this[_m$11] = _p33;
	this[_m$12] = _p34;
	Object.defineProperty(this, "children", _d$13);
}
_P$9.prototype = Object.prototype;
function ExpensesPage() {
	const { confirm } = useConfirm();
	const list = useListQuery({
		sort: "date",
		dir: "desc"
	});
	const families = createMemo(() => getFamilies());
	const expenses = createMemo(() => getExpenses());
	const [showNewExpense, setShowNewExpense] = createSignal(false);
	const [editingExpense, setEditingExpense] = createSignal(null);
	const createSubmission = useSubmission(createStandaloneExpense);
	const updateSubmission = useSubmission(updateStandaloneExpense);
	const formatDate = formatDateLocal;
	const formatCurrency = (amount) => {
		return new Intl.NumberFormat("en-US", {
			style: "currency",
			currency: "USD"
		}).format(Number(String(amount ?? 0).replace(/[$,\s]/g, "")) || 0);
	};
	const filteredExpenses = () => {
		const expensesList = expenses();
		if (!expensesList) return [];
		let filtered = expensesList.filter((expense) => {
			if (list.family() && expense.familyId !== list.family()) return false;
			if (list.category() && expense.category !== list.category()) return false;
			if (!inDateRange(expense.expenseDate, list.from(), list.to())) return false;
			return matchesQuery(list.q(), [
				expense.description,
				expense.category,
				expense.category ? optionLabel(EXPENSE_CATEGORY_OPTIONS, expense.category) : "",
				expense.family?.familyName,
				expense.notes
			]);
		});
		const field = [
			"date",
			"description",
			"amount",
			"category",
			"family"
		].includes(list.sort()) ? list.sort() : "date";
		const dir = list.dir();
		filtered = [...filtered].sort((a, b) => {
			switch (field) {
				case "description": return compareSort(a.description.toLowerCase(), b.description.toLowerCase(), dir);
				case "amount": return compareSort(moneyNumber(a.amount), moneyNumber(b.amount), dir);
				case "category": return compareSort(optionLabel(EXPENSE_CATEGORY_OPTIONS, a.category).toLowerCase(), optionLabel(EXPENSE_CATEGORY_OPTIONS, b.category).toLowerCase(), dir);
				case "family": return compareSort((a.family?.familyName || "").toLowerCase(), (b.family?.familyName || "").toLowerCase(), dir);
				default: return compareSort(new Date(a.expenseDate).getTime(), new Date(b.expenseDate).getTime(), dir);
			}
		});
		return filtered;
	};
	const sortMark = (field) => {
		if (list.sort() !== field) return "";
		return list.dir() === "asc" ? " (asc)" : " (desc)";
	};
	const totalExpenses = () => {
		return filteredExpenses().reduce((sum, exp) => sum + moneyNumber(exp.amount), 0);
	};
	return PageContent(new _P$9(families, expenses, filteredExpenses, list, formatCurrency, totalExpenses, sortMark, formatDate, showNewExpense, createSubmission, editingExpense, updateSubmission));
}
//#endregion
export { ExpensesPage as default };
