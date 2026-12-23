import { ot as useSearchParams } from "./auth-CBj-FR_V.js";
import { Bt as EmptyState, It as getFamilies, Q as SessionStatusBadge, Qt as Dialog, Xt as PageHeader, Y as PaymentStatusBadge, Yt as PageContent, _ as getUnpaidQueue, _t as moneyDisplay, ct as matchesQuery, ft as paymentSearchParts, g as getPayments, h as createPayment, ht as formatMoneyDisplay, it as compareSort, jt as formatTimeLocal, lt as moneyNumber, mt as sessionSearchParts, rn as useSubmission, v as getUnpaidSessions, zt as ListToolbar } from "../server.js";
import { t as useListQuery } from "./use-list-query-C7hTJ7LC.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrLinkClaim, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createEffect, createMemo, createSignal, onSettled } from "solid-js";
//#region src/routes/payments/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-card",
	">",
	"</wa-card>"
];
var _tmpl$2 = [
	"<form",
	"",
	" method=\"post\"><input type=\"hidden\" name=\"familyId\"",
	"><input type=\"hidden\" name=\"paidDate\"",
	"><wa-select label=\"Select Family *\" name=\"familySelect\" required",
	"><wa-option value>Select a family...</wa-option><!--$-->",
	"<!--/--></wa-select><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button type=\"button\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"success\" appearance=\"filled\"",
	">",
	"</wa-button></div></form>"
];
var _tmpl$3 = [
	"<wa-button",
	" variant=\"success\" appearance=\"filled\">",
	"</wa-button>"
];
var _tmpl$4 = [
	"<wa-select",
	" label=\"Year\"",
	">",
	"</wa-select>"
];
var _tmpl$5 = [
	"<wa-option",
	"",
	">",
	"</wa-option>"
];
var _tmpl$6 = [
	"<p",
	" class=\"wa-body-m wa-color-text-quiet\" style=\"",
	"\">Loading unpaid sessions...</p>"
];
var _tmpl$7 = [
	"<div",
	" style=\"",
	"\" class=\"table-responsive\"><table style=\"",
	"\"><thead style=\"",
	"\"><tr><th style=\"",
	"\">Date</th><th style=\"",
	"\">Family</th><th style=\"",
	"\">Children</th><th style=\"",
	"\">Status</th><th style=\"",
	"\">Estimated</th><th style=\"",
	"\"></th></tr></thead><tbody>",
	"</tbody></table></div>"
];
var _tmpl$8 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\"><a href=\"",
	"\"",
	">",
	"</a><div class=\"wa-body-s wa-color-text-quiet\">",
	"</div></td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><wa-button size=\"small\" variant=\"success\" appearance=\"filled\">Record</wa-button></td></tr>"
];
var _tmpl$9 = [
	"<div",
	" style=\"",
	"\">Loading payments...</div>"
];
var _tmpl$10 = [
	"<div",
	" style=\"",
	"\" class=\"table-responsive\"><table style=\"",
	"\"><thead style=\"",
	"\"><tr><th style=\"",
	"\">Date <!--$-->",
	"<!--/--></th><th style=\"",
	"\">Family <!--$-->",
	"<!--/--></th><th style=\"",
	"\">Invoice #</th><th style=\"",
	"\">Amount <!--$-->",
	"<!--/--></th><th style=\"",
	"\">Method <!--$-->",
	"<!--/--></th><th style=\"",
	"\">Status</th></tr></thead><tbody>",
	"</tbody><tfoot style=\"",
	"\"><tr><td colSpan=\"3\" style=\"",
	"\">Total (<!--$-->",
	"<!--/--> payments):</td><td style=\"",
	"\">",
	"</td><td colSpan=\"2\"></td></tr></tfoot></table></div>"
];
var _tmpl$11 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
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
	" style=\"",
	"\"><div style=\"",
	"\"><label style=\"",
	"\">Select Unpaid Sessions *</label><!--$-->",
	"<!--/--></div><div style=\"",
	"\" class=\"table-responsive\"><table style=\"",
	"\"><thead style=\"",
	"\"><tr><th style=\"",
	"\"><input type=\"checkbox\"",
	" style=\"",
	"\"></th><th style=\"",
	"\">Date & Time</th><th style=\"",
	"\">Children</th><th style=\"",
	"\">Duration</th><th style=\"",
	"\">Rate</th><th style=\"",
	"\">Amount</th></tr></thead><tbody>",
	"</tbody></table></div></div>"
];
var _tmpl$13 = [
	"<div",
	" style=\"",
	"\">No unpaid confirmed sessions found for this family.</div>"
];
var _tmpl$14 = [
	"<wa-button",
	" type=\"button\" appearance=\"outlined\" size=\"small\">",
	"</wa-button>"
];
var _tmpl$15 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\"><input type=\"checkbox\" name=\"sessionIds\"",
	"",
	" style=\"",
	"\"></td><td style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div></td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><!--$-->",
	"<!--/-->/hr</td><td style=\"",
	"\">",
	"</td></tr>"
];
var _tmpl$16 = [
	"<div",
	" style=\"",
	"\"><h3 style=\"",
	"\">Payment Summary</h3><div style=\"",
	"\"><wa-input label=\"Tips / Bonuses ($)\" name=\"tips\" type=\"number\" step=\"0.01\" min=\"0\"",
	" placeholder=\"0.00\"></wa-input><wa-select label=\"Payment Method\" name=\"method\"",
	"><wa-option value>Select method...</wa-option><wa-option value=\"cash\">Cash</wa-option><wa-option value=\"check\">Check</wa-option><wa-option value=\"venmo\">Venmo</wa-option><wa-option value=\"zelle\">Zelle</wa-option><wa-option value=\"paypal\">PayPal</wa-option><wa-option value=\"bank_transfer\">Bank Transfer</wa-option><wa-option value=\"other\">Other</wa-option></wa-select><wa-textarea label=\"Notes (Optional)\" name=\"notes\"",
	" rows=\"3\" placeholder=\"Additional notes about this payment...\"></wa-textarea></div><div style=\"",
	"\"><div style=\"",
	"\"><span>Total Amount:</span><span style=\"",
	"\">",
	"</span></div></div></div>"
];
var _tmpl$17 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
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
var _m$13 = Symbol();
var _m$14 = Symbol();
var _m$15 = Symbol();
var _m$16 = Symbol();
var _m$17 = Symbol();
var _m$18 = Symbol();
var _m$19 = Symbol();
var _m$20 = Symbol();
var _m$21 = Symbol();
var _m$22 = Symbol();
var _m$23 = Symbol();
var _d$ = {
	get() {
		const showRecordPayment = this[_m$];
		var _v$13 = ssrHydrationKey(), _v$14 = () => {
			return showRecordPayment() ? "Hide Record Payment" : "+ Record Payment";
		};
		return ssr(_tmpl$3, _v$13, _v$14);
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2, _p3) {
	this[_m$] = _p;
	this.title = _p2;
	this.description = _p3;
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
		return this[_m$2].queue() === "unpaid" ? [
			{
				value: "date",
				label: "Date"
			},
			{
				value: "family",
				label: "Family"
			},
			{
				value: "amount",
				label: "Amount"
			}
		] : [
			{
				value: "date",
				label: "Date"
			},
			{
				value: "family",
				label: "Family"
			},
			{
				value: "amount",
				label: "Amount"
			},
			{
				value: "method",
				label: "Method"
			}
		];
	},
	enumerable: true,
	configurable: true
};
var _d$4 = {
	get() {
		const list = this[_m$2];
		return memo(() => {
			return !!(list.queue() === "unpaid" ? [
				"date",
				"family",
				"amount"
			] : [
				"date",
				"family",
				"amount",
				"method"
			]).includes(list.sort());
		})() ? list.sort() : "date";
	},
	enumerable: true,
	configurable: true
};
var _d$5 = {
	get() {
		const list = this[_m$2];
		const unpaidQueue = this[_m$3];
		const allPayments = this[_m$4];
		return memo(() => {
			return list.queue() === "unpaid";
		})() ? unpaidQueue()?.length ?? 0 : allPayments()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$6 = {
	get() {
		const list = this[_m$2];
		const filteredUnpaid = this[_m$5];
		const filteredAndSortedPayments = this[_m$6];
		return memo(() => {
			return list.queue() === "unpaid";
		})() ? filteredUnpaid().length : filteredAndSortedPayments().length;
	},
	enumerable: true,
	configurable: true
};
var _d$7 = {
	get() {
		const list = this[_m$2];
		const selectedYear = this[_m$7];
		const currentYear = this[_m$8];
		return memo(() => {
			var _v$15, _v$16, _v$17;
			return memo(() => {
				return list.queue() !== "unpaid";
			})() ? (_v$15 = ssrHydrationKey(), _v$16 = () => {
				return ssrAttribute("value", escape(String(selectedYear()), true));
			}, _v$17 = scope(() => {
				return escape(Array.from({ length: 5 }, (_, i) => currentYear - i).map((year) => {
					var _v$18, _v$19, _v$20;
					return _v$18 = ssrHydrationKey(), _v$19 = () => {
						return ssrAttribute("value", escape(String(year), true));
					}, _v$20 = escape(year), ssr(_tmpl$5, _v$18, _v$19, _v$20);
				}));
			}), ssr(_tmpl$4, _v$15, _v$16, _v$17)) : void 0;
		});
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p4, _p5, _p6, _p7, _p8, _p9, _p0, _p1, _p10, _p11, _p12) {
	this[_m$] = _p4;
	this[_m$2] = _p5;
	this[_m$3] = _p6;
	this[_m$4] = _p7;
	this[_m$5] = _p8;
	this[_m$6] = _p9;
	this[_m$7] = _p0;
	this[_m$8] = _p1;
	this.query = _p10;
	this.searchPlaceholder = _p11;
	Object.defineProperty(this, "families", _d$2);
	this.chipGroups = _p12;
	Object.defineProperty(this, "sortOptions", _d$3);
	Object.defineProperty(this, "sortValue", _d$4);
	Object.defineProperty(this, "total", _d$5);
	Object.defineProperty(this, "visible", _d$6);
	Object.defineProperty(this, "children", _d$7);
}
_P$2.prototype = Object.prototype;
var _d$8 = {
	get() {
		return this[_m$].status;
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p13) {
	this[_m$] = _p13;
	Object.defineProperty(this, "status", _d$8);
}
_P$3.prototype = Object.prototype;
var _d$9 = {
	get() {
		const filteredUnpaid = this[_m$];
		return filteredUnpaid();
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p14, _p15) {
	this[_m$] = _p14;
	Object.defineProperty(this, "each", _d$9);
	this.children = _p15;
}
_P$4.prototype = Object.prototype;
var _d$10 = {
	get() {
		const unpaidQueue = this[_m$];
		return (unpaidQueue()?.length ?? 0) === 0 ? "No unpaid sessions. Confirmed sessions without a paid payment show up here." : "No unpaid sessions match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$11 = {
	get() {
		const unpaidQueue = this[_m$];
		const list = this[_m$2];
		return (unpaidQueue()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p16, _p17, _p18) {
	this[_m$] = _p16;
	this[_m$2] = _p17;
	Object.defineProperty(this, "message", _d$10);
	Object.defineProperty(this, "actionLabel", _d$11);
	this.onAction = _p18;
}
_P$5.prototype = Object.prototype;
var _d$12 = {
	get() {
		return this[_m$].status;
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p19) {
	this[_m$] = _p19;
	Object.defineProperty(this, "status", _d$12);
}
_P$6.prototype = Object.prototype;
var _d$13 = {
	get() {
		const filteredAndSortedPayments = this[_m$];
		return filteredAndSortedPayments();
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p20, _p21) {
	this[_m$] = _p20;
	Object.defineProperty(this, "each", _d$13);
	this.children = _p21;
}
_P$7.prototype = Object.prototype;
var _d$14 = {
	get() {
		const allPayments = this[_m$];
		const selectedYear = this[_m$2];
		return memo(() => {
			return (allPayments()?.length ?? 0) === 0;
		})() ? `No payments recorded for ${selectedYear()}.` : "No payments match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$15 = {
	get() {
		const allPayments = this[_m$];
		const list = this[_m$3];
		return (allPayments()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p22, _p23, _p24, _p25) {
	this[_m$] = _p22;
	this[_m$2] = _p23;
	this[_m$3] = _p24;
	Object.defineProperty(this, "message", _d$14);
	Object.defineProperty(this, "actionLabel", _d$15);
	this.onAction = _p25;
}
_P$8.prototype = Object.prototype;
var _d$16 = {
	get() {
		return this[_m$].queue() !== "unpaid";
	},
	enumerable: true,
	configurable: true
};
var _d$17 = {
	get() {
		const unpaidQueue = this[_m$2];
		const filteredUnpaid = this[_m$3];
		const formatDate = this[_m$4];
		const formatTime = this[_m$5];
		const sessionAmount = this[_m$6];
		const list = this[_m$];
		var _v$21 = ssrHydrationKey(), _v$22 = scope((() => {
			var _c$5 = memo(() => {
				return !!unpaidQueue();
			});
			return () => {
				var _v$23;
				return _c$5() ? escape(memo(() => {
					var _v$24, _v$25;
					return memo(() => {
						return filteredUnpaid().length > 0;
					})() ? (_v$24 = ssrHydrationKey(), _v$25 = escape(For(new _P$4(filteredUnpaid, (session) => {
						var _lv$, _v$26, _g$, _v$29, _v$30, _v$31, _v$32, _v$33, _v$34;
						return _v$26 = ssrHydrationKey(), _g$ = ssrGroup(() => {
							return [escape(_lv$ = `/families/${session.familyId}/sessions/${session.id}`, true), ssrLinkClaim({ href: _lv$ })];
						}, 2), _v$29 = scope(() => {
							return escape(formatDate(session.scheduledStart));
						}), _v$30 = scope(() => {
							return escape(formatTime(session.scheduledStart));
						}), _v$31 = scope(() => {
							return escape(session.family?.familyName || "N/A");
						}), _v$32 = scope(() => {
							return escape(session.children?.map((child) => child.firstName).join(", ") || "—");
						}), _v$33 = escape(SessionStatusBadge(new _P$3(session))), _v$34 = scope(() => {
							return escape(formatMoneyDisplay(sessionAmount(session)));
						}), ssr(_tmpl$8, _v$26, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _g$, _g$, _v$29, _v$30, ssrStyleProperty("padding:", "0.75rem"), _v$31, ssrStyleProperty("padding:", "0.75rem"), _v$32, ssrStyleProperty("padding:", "0.75rem"), _v$33, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600"), _v$34, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"));
					}))), ssr(_tmpl$7, _v$24, ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), _v$25)) : EmptyState(new _P$5(unpaidQueue, list, () => list.clearFilters()));
				})) : (_v$23 = ssrHydrationKey(), ssr(_tmpl$6, _v$23, ssrStyleProperty("text-align:", "center")));
			};
		})());
		return ssr(_tmpl$, _v$21, _v$22);
	},
	enumerable: true,
	configurable: true
};
var _d$18 = {
	get() {
		const allPayments = this[_m$7];
		const filteredAndSortedPayments = this[_m$8];
		const sortMark = this[_m$9];
		const formatDate = this[_m$4];
		const selectedYear = this[_m$10];
		const list = this[_m$];
		var _v$, _v$2;
		return _v$ = ssrHydrationKey(), _v$2 = scope((() => {
			var _c$ = memo(() => {
				return !!allPayments();
			});
			return () => {
				var _v$35;
				return _c$() ? escape(memo(() => {
					var _v$36, _v$37, _v$38, _v$39, _v$40, _v$41, _v$42, _v$43;
					return memo(() => {
						return filteredAndSortedPayments().length > 0;
					})() ? (_v$36 = ssrHydrationKey(), _v$37 = scope(() => {
						return escape(sortMark("date"));
					}), _v$38 = scope(() => {
						return escape(sortMark("family"));
					}), _v$39 = scope(() => {
						return escape(sortMark("amount"));
					}), _v$40 = scope(() => {
						return escape(sortMark("method"));
					}), _v$41 = escape(For(new _P$7(filteredAndSortedPayments, (payment) => {
						var _v$44 = ssrHydrationKey(), _v$45 = scope(() => {
							return escape(formatDate(payment.paidDate || payment.createdAt));
						}), _v$46 = scope(() => {
							return escape(payment.family?.familyName || "N/A");
						}), _v$47 = scope(() => {
							return escape(payment.invoiceNumber || "-");
						}), _v$48 = scope(() => {
							return escape(formatMoneyDisplay(payment.amount));
						}), _v$49 = scope(() => {
							return escape(payment.method || "-");
						}), _v$50 = escape(PaymentStatusBadge(new _P$6(payment)));
						return ssr(_tmpl$11, _v$44, ssrStyleProperties("border-bottom:", "1px solid var(--color-border)", "transition:", "background-color 0.2s"), ssrStyleProperty("padding:", "0.75rem"), _v$45, ssrStyleProperty("padding:", "0.75rem"), _v$46, ssrStyleProperties("padding:", "0.75rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$47, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600"), _v$48, ssrStyleProperties("padding:", "0.75rem", "font-size:", "0.875rem"), _v$49, ssrStyleProperty("padding:", "0.75rem"), _v$50);
					}))), _v$42 = scope(() => {
						return escape(filteredAndSortedPayments().length);
					}), _v$43 = scope(() => {
						return escape(formatMoneyDisplay(filteredAndSortedPayments().reduce((sum, p) => sum + Number(moneyDisplay(p.amount)), 0)));
					}), ssr(_tmpl$10, _v$36, ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)", "cursor:", "pointer", "user-select:", "none"), _v$37, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)", "cursor:", "pointer", "user-select:", "none"), _v$38, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "border-bottom:", "2px solid var(--color-border)", "cursor:", "pointer", "user-select:", "none"), _v$39, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)", "cursor:", "pointer", "user-select:", "none"), _v$40, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), _v$41, ssrStyleProperties("background-color:", "var(--color-surface-muted)", "border-top:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "font-weight:", "700", "text-align:", "right"), _v$42, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "700", "font-size:", "1.125rem", "color:", "#48bb78"), _v$43)) : EmptyState(new _P$8(allPayments, selectedYear, list, () => list.clearFilters()));
				})) : (_v$35 = ssrHydrationKey(), ssr(_tmpl$9, _v$35, ssrStyleProperties("text-align:", "center", "padding:", "3rem", "color:", "var(--color-text-muted)")));
			};
		})()), ssr(_tmpl$, _v$, _v$2);
	},
	enumerable: true,
	configurable: true
};
function _P$9(_p26, _p27, _p28, _p29, _p30, _p31, _p32, _p33, _p34, _p35) {
	this[_m$] = _p26;
	this[_m$2] = _p27;
	this[_m$3] = _p28;
	this[_m$4] = _p29;
	this[_m$5] = _p30;
	this[_m$6] = _p31;
	this[_m$7] = _p32;
	this[_m$8] = _p33;
	this[_m$9] = _p34;
	this[_m$10] = _p35;
	Object.defineProperty(this, "when", _d$16);
	Object.defineProperty(this, "fallback", _d$17);
	Object.defineProperty(this, "children", _d$18);
}
_P$9.prototype = Object.prototype;
var _d$19 = {
	get() {
		const families = this[_m$];
		return families();
	},
	enumerable: true,
	configurable: true
};
function _P$10(_p36, _p37) {
	this[_m$] = _p36;
	Object.defineProperty(this, "each", _d$19);
	this.children = _p37;
}
_P$10.prototype = Object.prototype;
var _d$20 = {
	get() {
		const unpaidSessions = this[_m$];
		return unpaidSessions();
	},
	enumerable: true,
	configurable: true
};
function _P$11(_p38, _p39) {
	this[_m$] = _p38;
	Object.defineProperty(this, "each", _d$20);
	this.children = _p39;
}
_P$11.prototype = Object.prototype;
var _d$21 = {
	get() {
		const showRecordPayment = this[_m$];
		return showRecordPayment();
	},
	enumerable: true,
	configurable: true
};
var _d$22 = {
	get() {
		const selectedFamilyId = this[_m$2];
		const families = this[_m$3];
		const unpaidSessions = this[_m$4];
		const selectedSessionIds = this[_m$5];
		const formatDate = this[_m$6];
		const formatTime = this[_m$7];
		const formatDuration = this[_m$8];
		const tips = this[_m$9];
		const method = this[_m$10];
		const notes = this[_m$11];
		const calculateTotal = this[_m$12];
		const submission = this[_m$13];
		var _v$3, _v$6, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12, _v$4, _v$5;
		return _v$3 = ssrHydrationKey(), _v$6 = () => {
			return ssrAttribute("value", escape(selectedFamilyId(), true));
		}, _v$7 = escape(For(new _P$10(families, (family) => {
			var _v$51, _v$52, _v$53;
			return _v$51 = ssrHydrationKey(), _v$52 = () => {
				return ssrAttribute("value", escape(family.id, true));
			}, _v$53 = scope(() => {
				return escape(family.familyName);
			}), ssr(_tmpl$5, _v$51, _v$52, _v$53);
		}))), _v$8 = scope((() => {
			var _c$2 = memo(() => {
				return !!selectedFamilyId();
			});
			return () => {
				return _c$2() ? escape(memo(() => {
					var _v$54, _v$55, _v$57, _v$56, _v$58;
					return memo(() => {
						return !!(unpaidSessions() && unpaidSessions().length > 0);
					})() ? (_v$54 = ssrHydrationKey(), _v$55 = scope((() => {
						var _c$6 = memo(() => {
							return !!(unpaidSessions() && unpaidSessions().length > 0);
						});
						return () => {
							var _v$59, _v$60;
							return _c$6() ? (_v$59 = ssrHydrationKey(), _v$60 = () => {
								return selectedSessionIds().length === unpaidSessions().length ? "Deselect All" : "Select All";
							}, ssr(_tmpl$14, _v$59, _v$60)) : void 0;
						};
					})()), _v$57 = escape(For(new _P$11(unpaidSessions, (session) => {
						const startTime = new Date(session.scheduledStart);
						const endTime = new Date(session.scheduledEnd);
						const hours = (endTime.getTime() - startTime.getTime()) / 36e5;
						const rate = Number(moneyDisplay(session.hourlyRate));
						const amount = hours * rate + (session.expenses?.reduce((sum, exp) => sum + Number(moneyDisplay(exp.amount)), 0) || 0);
						const isSelected = selectedSessionIds().includes(session.id);
						var _v$61 = ssrHydrationKey(), _v$63 = scope(() => {
							return escape(formatDate(session.scheduledStart));
						}), _v$64 = scope(() => {
							return escape(formatTime(session.scheduledStart));
						}), _v$65 = scope(() => {
							return escape(formatTime(session.scheduledEnd));
						}), _v$66 = scope(() => {
							return escape(session.service?.name || "");
						}), _v$67 = scope((() => {
							var _c$7 = memo(() => {
								return !!(session.children && session.children.length > 0);
							});
							return () => {
								return _c$7() ? escape(session.children.map((c) => c.firstName).join(", ")) : "N/A";
							};
						})()), _v$68 = scope(() => {
							return escape(formatDuration(startTime, endTime));
						}), _v$69 = scope(() => {
							return escape(formatMoneyDisplay(rate));
						}), _v$70 = scope(() => {
							return escape(formatMoneyDisplay(amount));
						}), _v$62 = () => {
							return ssrAttribute("value", escape(session.id, true));
						};
						return ssr(_tmpl$15, _v$61, ssrStyleProperties("border-bottom:", "1px solid var(--color-border)", "background-color:", isSelected ? "#f0fff4" : "transparent"), ssrStyleProperty("padding:", "0.75rem"), _v$62, ssrAttribute("checked", escape(isSelected, true)), ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperty("padding:", "0.75rem"), ssrStyleProperty("font-weight:", "500"), _v$63, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$64, _v$65, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "margin-top:", "0.25rem"), _v$66, ssrStyleProperty("padding:", "0.75rem"), _v$67, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), _v$68, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), _v$69, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600"), _v$70);
					}))), _v$56 = () => {
						return ssrAttribute("checked", unpaidSessions() && unpaidSessions().length > 0 && escape(selectedSessionIds().length, true) === escape(unpaidSessions().length, true));
					}, ssr(_tmpl$12, _v$54, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$55, ssrStyleProperties("max-height:", "400px", "overflow:", "auto", "border:", "1px solid var(--color-border)", "border-radius:", "4px"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "position:", "sticky", "top:", 0), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)", "width:", "40px"), _v$56, ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "border-bottom:", "1px solid var(--color-border)"), _v$57)) : (_v$58 = ssrHydrationKey(), ssr(_tmpl$13, _v$58, ssrStyleProperties("padding:", "1rem", "text-align:", "center", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "color:", "var(--color-text-muted)", "margin-bottom:", "1rem")));
				})) : void 0;
			};
		})()), _v$9 = scope((() => {
			var _c$3 = memo(() => {
				return selectedSessionIds().length > 0;
			});
			return () => {
				var _v$71, _g$2, _v$75;
				return _c$3() ? (_v$71 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(tips(), true)),
						ssrAttribute("value", escape(method(), true)),
						ssrAttribute("value", escape(notes(), true))
					];
				}, 3), _v$75 = scope(() => {
					return escape(formatMoneyDisplay(calculateTotal()));
				}), ssr(_tmpl$16, _v$71, ssrStyleProperties("padding:", "1.5rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "margin-bottom:", "1rem"), ssrStyleProperties("color:", "var(--color-text)", "font-size:", "1rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("display:", "grid", "gap:", "0.75rem", "margin-bottom:", "1rem"), _g$2, _g$2, _g$2, ssrStyleProperties("padding:", "0.75rem", "background-color:", "var(--color-surface)", "border-radius:", "4px", "border:", "2px solid #48bb78"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "font-size:", "1.25rem", "font-weight:", "700", "color:", "var(--color-text)"), ssrStyleProperty("color:", "#48bb78"), _v$75)) : void 0;
			};
		})()), _v$10 = scope((() => {
			var _c$4 = memo(() => {
				return !!(submission.result && submission.result instanceof Error);
			});
			return () => {
				var _v$76, _v$77;
				return _c$4() ? (_v$76 = ssrHydrationKey(), _v$77 = scope(() => {
					return escape(submission.result?.message);
				}), ssr(_tmpl$17, _v$76, ssrStyleProperties("padding:", "0.75rem", "background-color:", "var(--wa-color-danger-fill-quiet)", "border:", "1px solid #feb2b2", "border-radius:", "4px", "color:", "#c53030", "margin-bottom:", "0.75rem"), _v$77)) : void 0;
			};
		})()), _v$11 = () => {
			return ssrAttribute("disabled", escape(submission.pending || selectedSessionIds().length === 0 || void 0, true));
		}, _v$12 = () => {
			return submission.pending ? "Recording Payment..." : "Record Payment";
		}, _v$4 = () => {
			return ssrAttribute("value", escape(selectedFamilyId(), true));
		}, _v$5 = () => {
			return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).toISOString(), true));
		}, ssr(_tmpl$2, _v$3, ssrAttribute("action", escape(createPayment, true)), _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, ssrStyleProperty("justify-content:", "flex-end"), _v$11, _v$12);
	},
	enumerable: true,
	configurable: true
};
function _P$12(_p40, _p41, _p42, _p43, _p44, _p45, _p46, _p47, _p48, _p49, _p50, _p51, _p52, _p53, _p54, _p55) {
	this[_m$] = _p40;
	this[_m$2] = _p41;
	this[_m$3] = _p42;
	this[_m$4] = _p43;
	this[_m$5] = _p44;
	this[_m$6] = _p45;
	this[_m$7] = _p46;
	this[_m$8] = _p47;
	this[_m$9] = _p48;
	this[_m$10] = _p49;
	this[_m$11] = _p50;
	this[_m$12] = _p51;
	this[_m$13] = _p52;
	Object.defineProperty(this, "open", _d$21);
	this.title = _p53;
	this.maxWidth = _p54;
	this.onClose = _p55;
	Object.defineProperty(this, "children", _d$22);
}
_P$12.prototype = Object.prototype;
var _d$23 = {
	get() {
		const showRecordPayment = this[_m$];
		const families = this[_m$2];
		const list = this[_m$3];
		const unpaidQueue = this[_m$4];
		const allPayments = this[_m$5];
		const filteredUnpaid = this[_m$6];
		const filteredAndSortedPayments = this[_m$7];
		const selectedYear = this[_m$8];
		const currentYear = this[_m$9];
		const formatDate = this[_m$10];
		const formatTime = this[_m$11];
		const sessionAmount = this[_m$12];
		const sortMark = this[_m$13];
		const selectedFamilyId = this[_m$14];
		const unpaidSessions = this[_m$15];
		const selectedSessionIds = this[_m$16];
		const formatDuration = this[_m$17];
		const tips = this[_m$18];
		const method = this[_m$19];
		const notes = this[_m$20];
		const calculateTotal = this[_m$21];
		const submission = this[_m$22];
		const setShowRecordPayment = this[_m$23];
		return [
			PageHeader(new _P$(showRecordPayment, "Payments", "Recorded payments are stored as paid. Unpaid sessions are confirmed care that does not have a paid payment yet.")),
			ListToolbar(new _P$2(families, list, unpaidQueue, allPayments, filteredUnpaid, filteredAndSortedPayments, selectedYear, currentYear, list, "Search family, invoice, method, notes, or status", [{
				param: "queue",
				label: "Show",
				options: [{
					value: "unpaid",
					label: "Unpaid sessions"
				}]
			}])),
			Show(new _P$9(list, unpaidQueue, filteredUnpaid, formatDate, formatTime, sessionAmount, allPayments, filteredAndSortedPayments, sortMark, selectedYear)),
			Dialog(new _P$12(showRecordPayment, selectedFamilyId, families, unpaidSessions, selectedSessionIds, formatDate, formatTime, formatDuration, tips, method, notes, calculateTotal, submission, "Record Payment", "900px", () => setShowRecordPayment(false)))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$13(_p56, _p57, _p58, _p59, _p60, _p61, _p62, _p63, _p64, _p65, _p66, _p67, _p68, _p69, _p70, _p71, _p72, _p73, _p74, _p75, _p76, _p77, _p78) {
	this[_m$] = _p56;
	this[_m$2] = _p57;
	this[_m$3] = _p58;
	this[_m$4] = _p59;
	this[_m$5] = _p60;
	this[_m$6] = _p61;
	this[_m$7] = _p62;
	this[_m$8] = _p63;
	this[_m$9] = _p64;
	this[_m$10] = _p65;
	this[_m$11] = _p66;
	this[_m$12] = _p67;
	this[_m$13] = _p68;
	this[_m$14] = _p69;
	this[_m$15] = _p70;
	this[_m$16] = _p71;
	this[_m$17] = _p72;
	this[_m$18] = _p73;
	this[_m$19] = _p74;
	this[_m$20] = _p75;
	this[_m$21] = _p76;
	this[_m$22] = _p77;
	this[_m$23] = _p78;
	Object.defineProperty(this, "children", _d$23);
}
_P$13.prototype = Object.prototype;
function PaymentsPage() {
	const [searchParams] = useSearchParams();
	const list = useListQuery({
		sort: "date",
		dir: "desc"
	});
	const families = createMemo(() => getFamilies());
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	const selectedYear = () => {
		const parsed = Number(list.year());
		return Array.from({ length: 5 }, (_, i) => currentYear - i).includes(parsed) ? parsed : currentYear;
	};
	const [showRecordPayment, setShowRecordPayment] = createSignal(false);
	const allPayments = createMemo(() => getPayments(selectedYear()));
	const unpaidQueue = createMemo(() => getUnpaidQueue());
	const [selectedFamilyId, setSelectedFamilyId] = createSignal("");
	const unpaidSessions = createMemo(async () => {
		const familyId = selectedFamilyId();
		if (!familyId) return [];
		return getUnpaidSessions(familyId);
	});
	onSettled(() => {
		if (searchParams.record === "1" || searchParams.record === "true") setShowRecordPayment(true);
	});
	createEffect(() => {
		const familyId = list.family();
		if (familyId !== selectedFamilyId()) setSelectedFamilyId(familyId);
	});
	const [selectedSessionIds, setSelectedSessionIds] = createSignal([]);
	const [tips, setTips] = createSignal("0");
	const [method, setMethod] = createSignal("");
	const [notes, setNotes] = createSignal("");
	const submission = useSubmission(createPayment);
	const calculateTotal = () => {
		const sessions = unpaidSessions();
		if (!sessions) return 0;
		const selected = sessions.filter((s) => selectedSessionIds().includes(s.id));
		let total = 0;
		for (const session of selected) {
			const startTime = new Date(session.scheduledStart).getTime();
			const hours = (new Date(session.scheduledEnd).getTime() - startTime) / 36e5;
			const rate = Number(moneyDisplay(session.hourlyRate));
			total += hours * rate;
			const expenseTotal = session.expenses?.reduce((sum, exp) => sum + Number(moneyDisplay(exp.amount)), 0) || 0;
			total += expenseTotal;
		}
		const tipsAmount = parseFloat(tips()) || 0;
		return total + tipsAmount;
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
	const formatDuration = (start, end) => {
		return `${((end.getTime() - start.getTime()) / 36e5).toFixed(1)} hours`;
	};
	createEffect(() => {
		selectedFamilyId();
		setSelectedSessionIds([]);
		setTips("0");
	});
	const sortMark = (field) => {
		if (list.sort() !== field) return "";
		return list.dir() === "asc" ? " (asc)" : " (desc)";
	};
	const filteredAndSortedPayments = () => {
		let payments = (allPayments() || []).filter((payment) => {
			if (list.family() && payment.family?.id !== list.family() && payment.familyId !== list.family()) return false;
			return matchesQuery(list.q(), paymentSearchParts(payment));
		});
		const field = list.sort() || "date";
		const dir = list.dir();
		payments = [...payments].sort((a, b) => {
			switch (field) {
				case "family": return compareSort((a.family?.familyName || "").toLowerCase(), (b.family?.familyName || "").toLowerCase(), dir);
				case "amount": return compareSort(moneyNumber(a.amount), moneyNumber(b.amount), dir);
				case "method": return compareSort((a.method || "").toLowerCase(), (b.method || "").toLowerCase(), dir);
				default: return compareSort(new Date(a.paidDate || a.createdAt).getTime(), new Date(b.paidDate || b.createdAt).getTime(), dir);
			}
		});
		return payments;
	};
	const sessionAmount = (session) => {
		const hours = (new Date(session.scheduledEnd).getTime() - new Date(session.scheduledStart).getTime()) / 36e5;
		const expenses = (session.expenses ?? []).reduce((sum, expense) => sum + moneyNumber(expense.amount), 0);
		return hours * moneyNumber(session.hourlyRate) + expenses;
	};
	const filteredUnpaid = () => {
		let sessions = unpaidQueue() || [];
		sessions = sessions.filter((session) => {
			if (list.family() && session.familyId !== list.family() && session.family?.id !== list.family()) return false;
			return matchesQuery(list.q(), sessionSearchParts(session));
		});
		const field = list.sort() || "date";
		const dir = list.dir();
		return [...sessions].sort((a, b) => {
			if (field === "family") return compareSort((a.family?.familyName || "").toLowerCase(), (b.family?.familyName || "").toLowerCase(), dir);
			if (field === "amount") return compareSort(sessionAmount(a), sessionAmount(b), dir);
			return compareSort(new Date(a.scheduledStart).getTime(), new Date(b.scheduledStart).getTime(), dir);
		});
	};
	createEffect(() => {
		if (submission.result && !(submission.result instanceof Error)) {
			setSelectedFamilyId("");
			setSelectedSessionIds([]);
			setTips("0");
			setMethod("");
			setNotes("");
			setShowRecordPayment(false);
			window.location.reload();
		}
	});
	return PageContent(new _P$13(showRecordPayment, families, list, unpaidQueue, allPayments, filteredUnpaid, filteredAndSortedPayments, selectedYear, currentYear, formatDate, formatTime, sessionAmount, sortMark, selectedFamilyId, unpaidSessions, selectedSessionIds, formatDuration, tips, method, notes, calculateTotal, submission, setShowRecordPayment));
}
//#endregion
export { PaymentsPage as default };
