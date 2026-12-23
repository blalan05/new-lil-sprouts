import { Ft as formatParentNames, Xt as PageHeader, Yt as PageContent, gt as hoursDisplay, jt as formatTimeLocal, l as getYearEndFamilyReport, o as getAllFamiliesForReports, s as getAllYearEndReports } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrHydrationKey, ssrIn, ssrLinkClaim, ssrOption, ssrSelect, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createSignal } from "solid-js";
//#region src/routes/reports/year-end.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = ["<wa-button", " href=\"/reports\" appearance=\"plain\" size=\"small\">&#8592; Back to Reports</wa-button>"];
var _tmpl$2 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><label style=\"",
	"\">Year</label><select style=\"",
	"\">",
	"</select></div><div style=\"",
	"\"><label style=\"",
	"\">View Mode</label><select style=\"",
	"\"><option value=\"all\"",
	">All Families</option><option value=\"single\"",
	">Single Family</option></select></div><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$3 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\">Select a family to view their year-end report</div><div style=\"",
	"\">Choose a family from the dropdown above to generate their report for <!--$-->",
	"<!--/-->.</div></div>"
];
var _tmpl$4 = [
	"<option",
	"",
	"",
	">",
	"</option>"
];
var _tmpl$5 = [
	"<div",
	" style=\"",
	"\"><label style=\"",
	"\">Family</label><select style=\"",
	"\"><option value",
	">Select a family...</option><!--$-->",
	"<!--/--></select></div>"
];
var _tmpl$6 = [
	"<option",
	"",
	"",
	"><!--$-->",
	"<!--/--> (<!--$-->",
	"<!--/-->)</option>"
];
var _tmpl$7 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--> Report</h2><div style=\"",
	"\"><button style=\"",
	"\">&#128196; Print/PDF</button><button style=\"",
	"\">&#128202; Export CSV</button></div></div><div style=\"",
	"\"><h3 style=\"",
	"\">Family Information</h3><div style=\"",
	"\"><div><div style=\"",
	"\">Family Name</div><div style=\"",
	"\">",
	"</div></div><div><div style=\"",
	"\">Parent/Guardian</div><div style=\"",
	"\">",
	"</div></div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div><div style=\"",
	"\"><h3 style=\"",
	"\">Children</h3><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><h3 style=\"",
	"\">Sessions (<!--$-->",
	"<!--/-->)</h3><div style=\"",
	"\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Date</th><th style=\"",
	"\">Service</th><th style=\"",
	"\">Children</th><th style=\"",
	"\">Time</th><th style=\"",
	"\">Hours</th><th style=\"",
	"\">Rate</th><th style=\"",
	"\">Amount</th><th style=\"",
	"\">Total</th></tr></thead><tbody>",
	"</tbody></table></div></div><div style=\"",
	"\"><h3 style=\"",
	"\">Summary</h3><div style=\"",
	"\"><div><div style=\"",
	"\">Total Sessions</div><div style=\"",
	"\">",
	"</div></div><div><div style=\"",
	"\">Total Hours</div><div style=\"",
	"\"><!--$-->",
	"<!--/--> hrs</div></div><div><div style=\"",
	"\">Total Amount</div><div style=\"",
	"\">",
	"</div></div><div><div style=\"",
	"\">Total Paid</div><div style=\"",
	"\">",
	"</div></div><!--$-->",
	"<!--/--></div></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$8 = [
	"<div",
	"><div style=\"",
	"\">Email</div><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$9 = [
	"<div",
	"><div style=\"",
	"\">Phone</div><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$10 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></div><div style=\"",
	"\">Age <!--$-->",
	"<!--/--> as of <!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$11 = [
	"<tr",
	"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td></tr>"
];
var _tmpl$12 = [
	"<div",
	"><div style=\"",
	"\">Outstanding</div><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$13 = [
	"<div",
	" style=\"",
	"\"><h3 style=\"",
	"\">Standalone Expenses (<!--$-->",
	"<!--/-->)</h3><div style=\"",
	"\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Date</th><th style=\"",
	"\">Description</th><th style=\"",
	"\">Category</th><th style=\"",
	"\">Amount</th></tr></thead><tbody><!--$-->",
	"<!--/--><tr style=\"",
	"\"><td colSpan=\"3\" style=\"",
	"\">Total Standalone Expenses:</td><td style=\"",
	"\">",
	"</td></tr></tbody></table></div></div>"
];
var _tmpl$14 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><span style=\"",
	"\">",
	"</span></td><td style=\"",
	"\">",
	"</td></tr>"
];
var _tmpl$15 = [
	"<div",
	" style=\"",
	"\"><h2 style=\"",
	"\">All Families - <!--$-->",
	"<!--/--> Reports</h2><!--$-->",
	"<!--/--></div>"
];
var _tmpl$16 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div><h3 style=\"",
	"\">",
	"</h3><div style=\"",
	"\">",
	"</div></div><a href=\"",
	"\" style=\"",
	"\"",
	">View Full Report</a></div><div style=\"",
	"\"><div><div style=\"",
	"\">Sessions</div><div style=\"",
	"\">",
	"</div></div><div><div style=\"",
	"\">Hours</div><div style=\"",
	"\">",
	"</div></div><div><div style=\"",
	"\">Total Amount</div><div style=\"",
	"\">",
	"</div></div><div><div style=\"",
	"\">Paid</div><div style=\"",
	"\">",
	"</div></div><!--$-->",
	"<!--/--></div></div>"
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
		const report = this[_m$];
		return report().children;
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
		const report = this[_m$];
		return report().sessions;
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5, _p6) {
	this[_m$] = _p5;
	Object.defineProperty(this, "each", _d$3);
	this.children = _p6;
}
_P$3.prototype = Object.prototype;
var _d$4 = {
	get() {
		const report = this[_m$];
		return report().standaloneExpenses;
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p7, _p8) {
	this[_m$] = _p7;
	Object.defineProperty(this, "each", _d$4);
	this.children = _p8;
}
_P$4.prototype = Object.prototype;
var _d$5 = {
	get() {
		const viewMode = this[_m$];
		const singleReport = this[_m$2];
		return memo(() => {
			return viewMode() === "single";
		})() && singleReport();
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p9, _p0, _p1) {
	this[_m$] = _p9;
	this[_m$2] = _p0;
	Object.defineProperty(this, "when", _d$5);
	this.children = _p1;
}
_P$5.prototype = Object.prototype;
var _d$6 = {
	get() {
		const reports = this[_m$];
		return reports();
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p10, _p11) {
	this[_m$] = _p10;
	Object.defineProperty(this, "each", _d$6);
	this.children = _p11;
}
_P$6.prototype = Object.prototype;
var _d$7 = {
	get() {
		const viewMode = this[_m$];
		const allReports = this[_m$2];
		return memo(() => {
			return viewMode() === "all";
		})() && allReports();
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p12, _p13, _p14) {
	this[_m$] = _p12;
	this[_m$2] = _p13;
	Object.defineProperty(this, "when", _d$7);
	this.children = _p14;
}
_P$7.prototype = Object.prototype;
var _d$8 = {
	get() {
		const viewMode = this[_m$];
		const selectedFamilyId = this[_m$2];
		return memo(() => {
			return viewMode() === "single";
		})() && !selectedFamilyId();
	},
	enumerable: true,
	configurable: true
};
var _d$9 = {
	get() {
		const selectedYear = this[_m$3];
		var _v$5, _v$6;
		return _v$5 = ssrHydrationKey(), _v$6 = scope(() => {
			return escape(selectedYear());
		}), ssr(_tmpl$3, _v$5, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "3rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "text-align:", "center"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.5rem"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$6);
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p15, _p16, _p17) {
	this[_m$] = _p15;
	this[_m$2] = _p16;
	this[_m$3] = _p17;
	Object.defineProperty(this, "when", _d$8);
	Object.defineProperty(this, "children", _d$9);
}
_P$8.prototype = Object.prototype;
var _d$10 = {
	get() {
		const selectedYear = this[_m$];
		const currentYear = this[_m$2];
		const viewMode = this[_m$3];
		const selectedFamilyId = this[_m$4];
		const families = this[_m$5];
		const singleReport = this[_m$6];
		const formatDate = this[_m$7];
		const formatTime = this[_m$8];
		const formatCurrency = this[_m$9];
		const allReports = this[_m$10];
		var _v$, _v$2, _s$, _v$3, _s$2, _v$4;
		return [
			(_v$ = ssrHydrationKey(), ssr(_tmpl$, _v$)),
			PageHeader({
				title: "Year-End Receipt Report",
				description: "Generate detailed year-end reports for families with session details, hours, and payment information."
			}),
			(_v$2 = ssrHydrationKey(), _s$ = ssrSelect(selectedYear()), _v$3 = scope(() => {
				return ssrIn(_s$, () => {
					return escape(Array.from({ length: 5 }, (_, i) => currentYear - i).map((year) => {
						var _v$7, _v$8, _v$9;
						return _v$7 = ssrHydrationKey(), _v$8 = () => {
							return ssrOption(year);
						}, _v$9 = escape(year), ssr(_tmpl$4, _v$7, ssrAttribute("value", escape(year, true)), _v$8, _v$9);
					}));
				});
			}), _s$2 = ssrSelect(viewMode()), _v$4 = scope((() => {
				var _c$ = memo(() => {
					return viewMode() === "single";
				});
				return () => {
					var _v$10, _s$3, _v$11;
					return _c$() ? (_v$10 = ssrHydrationKey(), _s$3 = ssrSelect(selectedFamilyId()), _v$11 = ssrIn(_s$3, () => {
						return escape(For(new _P$(families, (family) => {
							var _v$12, _v$14, _v$15, _v$16, _v$13;
							return _v$12 = ssrHydrationKey(), _v$14 = () => {
								return ssrOption(family.id);
							}, _v$15 = scope(() => {
								return escape(family.familyName);
							}), _v$16 = scope(() => {
								return escape(formatParentNames(family.parentFirstName, family.parentLastName, family.familyMembers));
							}), _v$13 = () => {
								return ssrAttribute("value", escape(family.id, true));
							}, ssr(_tmpl$6, _v$12, _v$13, _v$14, _v$15, _v$16);
						})));
					}), ssr(_tmpl$5, _v$10, ssrStyleProperties("flex:", "2", "min-width:", "250px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrOption("", _s$3), _v$11)) : void 0;
				};
			})()), ssr(_tmpl$2, _v$2, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "box-shadow:", "0 1px 3px rgba(0,0,0,0.1)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "gap:", "1rem", "flex-wrap:", "wrap", "align-items:", "end"), ssrStyleProperties("flex:", "1", "min-width:", "200px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), _v$3, ssrStyleProperties("flex:", "1", "min-width:", "200px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrOption("all", _s$2), ssrOption("single", _s$2), _v$4)),
			Show(new _P$5(viewMode, singleReport, (report) => {
				var _v$17, _v$18, _v$19, _v$20, _v$21, _v$22, _v$23, _v$24, _v$25, _v$26, _v$27, _v$28, _v$29, _v$30, _v$31, _v$32;
				return _v$17 = ssrHydrationKey(), _v$18 = scope(() => {
					return escape(report().familyName);
				}), _v$19 = scope(() => {
					return escape(selectedYear());
				}), _v$20 = scope(() => {
					return escape(report().familyName);
				}), _v$21 = scope(() => {
					return escape(report().parentName);
				}), _v$22 = scope((() => {
					var _c$2 = memo(() => {
						return !!report().email;
					});
					return () => {
						var _v$33, _v$34;
						return _c$2() ? (_v$33 = ssrHydrationKey(), _v$34 = scope(() => {
							return escape(report().email);
						}), ssr(_tmpl$8, _v$33, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$34)) : escape(report().email);
					};
				})()), _v$23 = scope((() => {
					var _c$3 = memo(() => {
						return !!report().phone;
					});
					return () => {
						var _v$35, _v$36;
						return _c$3() ? (_v$35 = ssrHydrationKey(), _v$36 = scope(() => {
							return escape(report().phone);
						}), ssr(_tmpl$9, _v$35, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$36)) : escape(report().phone);
					};
				})()), _v$24 = escape(For(new _P$2(report, (child) => {
					const dob = new Date(child.dateOfBirth);
					const age = selectedYear() - dob.getFullYear();
					var _v$37 = ssrHydrationKey(), _v$38 = scope(() => {
						return escape(child.firstName);
					}), _v$39 = scope(() => {
						return escape(child.lastName);
					}), _v$40 = escape(age), _v$41 = scope(() => {
						return escape(selectedYear());
					});
					return ssr(_tmpl$10, _v$37, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$38, _v$39, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$40, _v$41);
				}))), _v$25 = scope(() => {
					return escape(report().totalSessions);
				}), _v$26 = escape(For(new _P$3(report, (session) => {
					var _v$42, _v$43, _v$44, _v$45, _v$46, _v$47, _v$48, _v$49, _v$50, _v$51;
					return _v$42 = ssrHydrationKey(), _v$43 = scope(() => {
						return escape(formatDate(session.date));
					}), _v$44 = scope(() => {
						return escape(session.serviceName);
					}), _v$45 = scope(() => {
						return escape(session.children.map((c) => `${c.firstName} ${c.lastName}`).join(", ") || "N/A");
					}), _v$46 = scope(() => {
						return escape(formatTime(session.startTime));
					}), _v$47 = scope(() => {
						return escape(formatTime(session.endTime));
					}), _v$48 = scope(() => {
						return escape(hoursDisplay(session.hours, 2));
					}), _v$49 = scope((() => {
						var _c$6 = memo(() => {
							return !!session.hourlyRate;
						});
						return () => {
							return _c$6() ? escape(formatCurrency(session.hourlyRate)) : "N/A";
						};
					})()), _v$50 = scope(() => {
						return escape(formatCurrency(session.sessionAmount));
					}), _v$51 = scope(() => {
						return escape(formatCurrency(session.totalAmount));
					}), ssr(_tmpl$11, _v$42, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)"), _v$43, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)"), _v$44, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)"), _v$45, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)"), _v$46, _v$47, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)", "text-align:", "right"), _v$48, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)", "text-align:", "right"), _v$49, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)", "text-align:", "right"), _v$50, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)", "text-align:", "right", "font-weight:", "600"), _v$51);
				}))), _v$27 = scope(() => {
					return escape(report().totalSessions);
				}), _v$28 = scope(() => {
					return escape(hoursDisplay(report().totalHours, 2));
				}), _v$29 = scope(() => {
					return escape(formatCurrency(report().totalAmount));
				}), _v$30 = scope(() => {
					return escape(formatCurrency(report().totalPaid));
				}), _v$31 = scope((() => {
					var _c$4 = memo(() => {
						return report().totalOutstanding > 0;
					});
					return () => {
						var _v$52, _v$53;
						return _c$4() && (_v$52 = ssrHydrationKey(), _v$53 = scope(() => {
							return escape(formatCurrency(report().totalOutstanding));
						}), ssr(_tmpl$12, _v$52, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "#e53e3e"), _v$53));
					};
				})()), _v$32 = scope((() => {
					var _c$5 = memo(() => {
						return !!(report().standaloneExpenses && report().standaloneExpenses.length > 0);
					});
					return () => {
						var _v$54, _v$55, _v$56, _v$57;
						return _c$5() ? (_v$54 = ssrHydrationKey(), _v$55 = scope(() => {
							return escape(report().standaloneExpenses.length);
						}), _v$56 = escape(For(new _P$4(report, (expense) => {
							var _v$58, _v$59, _v$60, _v$61, _v$62;
							return _v$58 = ssrHydrationKey(), _v$59 = scope(() => {
								return escape(formatDate(expense.expenseDate));
							}), _v$60 = scope(() => {
								return escape(expense.description);
							}), _v$61 = scope(() => {
								return escape(expense.category || "Uncategorized");
							}), _v$62 = scope(() => {
								return escape(formatCurrency(expense.amount));
							}), ssr(_tmpl$14, _v$58, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$59, ssrStyleProperty("padding:", "0.75rem"), _v$60, ssrStyleProperty("padding:", "0.75rem"), ssrStyleProperties("display:", "inline-block", "padding:", "0.25rem 0.75rem", "border-radius:", "12px", "font-size:", "0.875rem", "font-weight:", "600", "background-color:", "#e6fffa", "color:", "#234e52"), _v$61, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600"), _v$62);
						}))), _v$57 = scope(() => {
							return escape(formatCurrency(report().totalStandaloneExpenses));
						}), ssr(_tmpl$13, _v$54, ssrStyleProperty("margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), _v$55, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)"), _v$56, ssrStyleProperties("background-color:", "var(--color-surface-muted)", "font-weight:", "700"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), _v$57)) : void 0;
					};
				})()), ssr(_tmpl$7, _v$17, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "2rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "box-shadow:", "0 1px 3px rgba(0,0,0,0.1)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "2rem", "flex-wrap:", "wrap", "gap:", "1rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$18, _v$19, ssrStyleProperties("display:", "flex", "gap:", "0.5rem", "flex-wrap:", "wrap"), ssrStyleProperties("padding:", "0.75rem 1.5rem", "background-color:", "var(--color-text)", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "transition:", "background-color 0.2s"), ssrStyleProperties("padding:", "0.75rem 1.5rem", "background-color:", "#38a169", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "transition:", "background-color 0.2s"), ssrStyleProperty("margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(250px, 1fr))", "gap:", "1rem"), ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$20, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$21, _v$22, _v$23, ssrStyleProperty("margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "flex", "flex-wrap:", "wrap", "gap:", "1rem"), _v$24, ssrStyleProperty("margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), _v$25, ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), _v$26, ssrStyleProperties("padding:", "1.5rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "8px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(200px, 1fr))", "gap:", "1rem"), ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$27, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$28, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$29, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "#38a169"), _v$30, _v$31, _v$32);
			})),
			Show(new _P$7(viewMode, allReports, (reports) => {
				var _v$63, _v$64, _v$65;
				return _v$63 = ssrHydrationKey(), _v$64 = scope(() => {
					return escape(selectedYear());
				}), _v$65 = escape(For(new _P$6(reports, (report) => {
					var _lv$, _v$66, _v$67, _v$68, _v$69, _v$70, _v$71, _v$72, _v$73, _v$74, _v$75;
					return _v$66 = ssrHydrationKey(), _v$67 = scope(() => {
						return escape(report.familyName);
					}), _v$68 = scope(() => {
						return escape(report.parentName);
					}), _v$69 = () => {
						return escape(_lv$ = `/reports/year-end?family=${report.familyId}&year=${selectedYear()}`, true);
					}, _v$70 = () => {
						return ssrLinkClaim({ href: _lv$ });
					}, _v$71 = scope(() => {
						return escape(report.totalSessions);
					}), _v$72 = scope(() => {
						return escape(hoursDisplay(report.totalHours, 2));
					}), _v$73 = scope(() => {
						return escape(formatCurrency(report.totalAmount));
					}), _v$74 = scope(() => {
						return escape(formatCurrency(report.totalPaid));
					}), _v$75 = scope((() => {
						var _c$7 = memo(() => {
							return report.totalOutstanding > 0;
						});
						return () => {
							var _v$76, _v$77;
							return _c$7() && (_v$76 = ssrHydrationKey(), _v$77 = scope(() => {
								return escape(formatCurrency(report.totalOutstanding));
							}), ssr(_tmpl$12, _v$76, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "#e53e3e"), _v$77));
						};
					})()), ssr(_tmpl$16, _v$66, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "box-shadow:", "0 1px 3px rgba(0,0,0,0.1)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem", "flex-wrap:", "wrap", "gap:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.25rem"), _v$67, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$68, _v$69, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-text)", "color:", "#fff", "text-decoration:", "none", "border-radius:", "4px", "font-weight:", "600", "transition:", "background-color 0.2s"), _v$70, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(150px, 1fr))", "gap:", "1rem"), ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$71, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$72, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$73, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "#38a169"), _v$74, _v$75);
				}))), ssr(_tmpl$15, _v$63, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "1.5rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$64, _v$65);
			})),
			Show(new _P$8(viewMode, selectedFamilyId, selectedYear))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$9(_p18, _p19, _p20, _p21, _p22, _p23, _p24, _p25, _p26, _p27) {
	this[_m$] = _p18;
	this[_m$2] = _p19;
	this[_m$3] = _p20;
	this[_m$4] = _p21;
	this[_m$5] = _p22;
	this[_m$6] = _p23;
	this[_m$7] = _p24;
	this[_m$8] = _p25;
	this[_m$9] = _p26;
	this[_m$10] = _p27;
	Object.defineProperty(this, "children", _d$10);
}
_P$9.prototype = Object.prototype;
function YearEndReports() {
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	const [selectedYear, setSelectedYear] = createSignal(currentYear);
	const [selectedFamilyId, setSelectedFamilyId] = createSignal("");
	const [viewMode, setViewMode] = createSignal("all");
	const families = createMemo(() => getAllFamiliesForReports());
	const singleReport = createMemo(() => {
		const familyId = selectedFamilyId();
		const year = selectedYear();
		if (familyId && year) return getYearEndFamilyReport(familyId, year);
		return null;
	});
	const allReports = createMemo(() => {
		const year = selectedYear();
		if (viewMode() === "all" && year) return getAllYearEndReports(year);
		return null;
	});
	const formatCurrency = (amount) => {
		return new Intl.NumberFormat("en-US", {
			style: "currency",
			currency: "USD"
		}).format(Number(String(amount ?? 0).replace(/[$,\s]/g, "")) || 0);
	};
	const formatDate = (date) => {
		return new Date(date).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric"
		});
	};
	const formatTime = (date) => {
		return formatTimeLocal(date);
	};
	return PageContent(new _P$9(selectedYear, currentYear, viewMode, selectedFamilyId, families, singleReport, formatDate, formatTime, formatCurrency, allReports));
}
//#endregion
export { YearEndReports as default };
