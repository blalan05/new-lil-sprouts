import { at as useParams } from "./auth-CBj-FR_V.js";
import { At as formatDateTimeLocal, D as getCareSession, Et as updateExpense, L as recordDropOff, M as updateCareSession, Nt as utcToDatetimeLocal, Q as SessionStatusBadge, R as recordPickUp, St as deleteExpense, T as getSessionReports, Tt as getSessionExpenses, Xt as PageHeader, Yt as PageContent, Zt as useConfirm, _t as moneyDisplay, bt as createExpense, ht as formatMoneyDisplay, jt as formatTimeLocal, q as getFamilyMembers, rn as useSubmission, wt as getSessionExpenseTotal } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrOption, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createEffect, createMemo, createSignal } from "solid-js";
//#region src/routes/families/[id]/sessions/[sessionId]/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family</wa-button>"
];
var _tmpl$2 = [
	"<div",
	" style=\"",
	"\"><h2 style=\"",
	"\">Session Information</h2><div style=\"",
	"\"><div><strong style=\"",
	"\">Scheduled Time:</strong><p style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></p></div><!--$-->",
	"<!--/--><div><strong style=\"",
	"\">Status:</strong><p style=\"",
	"\">",
	"</p></div></div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$3 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Drop-off</h2><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$4 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Pick-up</h2><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$5 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Meal Counts</h2><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$6 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Reports & Notes (<!--$-->",
	"<!--/-->)</h2><wa-button href=\"",
	"\" variant=\"brand\" appearance=\"filled\" size=\"small\">+ Add Report</wa-button></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$7 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div><h2 style=\"",
	"\">Expenses (<!--$-->",
	"<!--/-->)</h2><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$8 = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading session details...</div>"
];
var _tmpl$9 = [
	"<wa-button",
	" href=\"",
	"\" variant=\"brand\" appearance=\"filled\">Edit Session</wa-button>"
];
var _tmpl$10 = ["<wa-button", " variant=\"danger\" appearance=\"filled\">Delete Session</wa-button>"];
var _tmpl$11 = [
	"<div",
	"><strong style=\"",
	"\">Rate:</strong><p style=\"",
	"\">$<!--$-->",
	"<!--/-->/hour</p></div>"
];
var _tmpl$12 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Children:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$13 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Notes:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$14 = [
	"<button",
	" style=\"",
	"\">Record Drop-off</button>"
];
var _tmpl$15 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><strong style=\"",
	"\">Time:</strong> <span style=\"",
	"\">",
	"</span></div><div><strong style=\"",
	"\">Dropped off by:</strong> <span style=\"",
	"\">",
	"</span></div></div>"
];
var _tmpl$16 = [
	"<form",
	"",
	" method=\"post\" style=\"",
	"\"><input type=\"hidden\" name=\"sessionId\"",
	"><div style=\"",
	"\"><label for=\"dropOffBy\" style=\"",
	"\">Dropped off by: *</label><select id=\"dropOffBy\" name=\"dropOffBy\" required style=\"",
	"\"><option value>Select person...</option><!--$-->",
	"<!--/--><option value=\"Other\">Other</option></select></div><div style=\"",
	"\"><label for=\"dropOffTime\" style=\"",
	"\">Time:</label><input id=\"dropOffTime\" name=\"dropOffTime\" type=\"datetime-local\"",
	" style=\"",
	"\"></div><div style=\"",
	"\"><button type=\"submit\"",
	" style=\"",
	"\">",
	"</button><button type=\"button\" style=\"",
	"\">Cancel</button></div></form>"
];
var _tmpl$17 = [
	"<p",
	" style=\"",
	"\">Not yet recorded</p>"
];
var _tmpl$18 = [
	"<option",
	" value=\"",
	"\"",
	"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--> (<!--$-->",
	"<!--/-->)</option>"
];
var _tmpl$19 = [
	"<button",
	" style=\"",
	"\">Record Pick-up</button>"
];
var _tmpl$20 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><strong style=\"",
	"\">Time:</strong> <span style=\"",
	"\">",
	"</span></div><div><strong style=\"",
	"\">Picked up by:</strong> <span style=\"",
	"\">",
	"</span></div></div>"
];
var _tmpl$21 = [
	"<form",
	"",
	" method=\"post\" style=\"",
	"\"><input type=\"hidden\" name=\"sessionId\"",
	"><div style=\"",
	"\"><label for=\"pickUpBy\" style=\"",
	"\">Picked up by: *</label><select id=\"pickUpBy\" name=\"pickUpBy\" required style=\"",
	"\"><option value>Select person...</option><!--$-->",
	"<!--/--><option value=\"Other\">Other</option></select></div><div style=\"",
	"\"><label for=\"pickUpTime\" style=\"",
	"\">Time:</label><input id=\"pickUpTime\" name=\"pickUpTime\" type=\"datetime-local\"",
	" style=\"",
	"\"></div><div style=\"",
	"\"><button type=\"submit\"",
	" style=\"",
	"\">",
	"</button><button type=\"button\" style=\"",
	"\">Cancel</button></div></form>"
];
var _tmpl$22 = [
	"<button",
	" style=\"",
	"\">Edit Meal Counts</button>"
];
var _tmpl$23 = [
	"<form",
	"",
	" method=\"post\" style=\"",
	"\"><input type=\"hidden\" name=\"sessionId\"",
	"><input type=\"hidden\" name=\"notes\"",
	"><div style=\"",
	"\"><div><label style=\"",
	"\">Breakfast</label><input type=\"number\" name=\"breakfastCount\" min=\"0\"",
	" style=\"",
	"\"></div><div><label style=\"",
	"\">Morning Snack</label><input type=\"number\" name=\"morningSnackCount\" min=\"0\"",
	" style=\"",
	"\"></div><div><label style=\"",
	"\">Lunch</label><input type=\"number\" name=\"lunchCount\" min=\"0\"",
	" style=\"",
	"\"></div><div><label style=\"",
	"\">Afternoon Snack</label><input type=\"number\" name=\"afternoonSnackCount\" min=\"0\"",
	" style=\"",
	"\"></div><div><label style=\"",
	"\">Dinner</label><input type=\"number\" name=\"dinnerCount\" min=\"0\"",
	" style=\"",
	"\"></div></div><div style=\"",
	"\"><button type=\"submit\"",
	" style=\"",
	"\">",
	"</button><button type=\"button\" style=\"",
	"\">Cancel</button></div></form>"
];
var _tmpl$24 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\">Breakfast</div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">Morning Snack</div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">Lunch</div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">Afternoon Snack</div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">Dinner</div><div style=\"",
	"\">",
	"</div></div></div>"
];
var _tmpl$25 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$26 = [
	"<p",
	" style=\"",
	"\">No reports yet. Add incidents, meals, naps, or activities.</p>"
];
var _tmpl$27 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><h3 style=\"",
	"\">",
	"</h3><span style=\"",
	"\">",
	"</span><!--$-->",
	"<!--/--></div><span style=\"",
	"\">",
	"</span></div><p style=\"",
	"\">",
	"</p><div style=\"",
	"\">Child: <!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$28 = [
	"<span",
	" style=\"",
	"\">Follow-up Needed</span>"
];
var _tmpl$29 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Action Taken:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$30 = [
	"<p",
	" style=\"",
	"\">Total: <strong style=\"",
	"\">",
	"</strong></p>"
];
var _tmpl$31 = [
	"<button",
	" style=\"",
	"\">+ Add Expense</button>"
];
var _tmpl$32 = [
	"<form",
	"",
	" method=\"post\" style=\"",
	"\"><input type=\"hidden\" name=\"sessionId\"",
	"><!--$-->",
	"<!--/--><div style=\"",
	"\"><div><label for=\"description\" style=\"",
	"\">Description *</label><input id=\"description\" name=\"description\" type=\"text\" required placeholder=\"e.g., Lunch at McDonald's\" style=\"",
	"\"></div><div><label for=\"amount\" style=\"",
	"\">Amount ($) *</label><input id=\"amount\" name=\"amount\" type=\"number\" step=\"0.01\" min=\"0\" required placeholder=\"0.00\" style=\"",
	"\"></div><div><label for=\"category\" style=\"",
	"\">Category</label><select id=\"category\" name=\"category\" style=\"",
	"\"><option value>Select...</option><option value=\"FOOD\">Food</option><option value=\"ACTIVITY\">Activity</option><option value=\"SUPPLIES\">Supplies</option><option value=\"TRANSPORTATION\">Transportation</option><option value=\"OTHER\">Other</option></select></div></div><div style=\"",
	"\"><label for=\"notes\" style=\"",
	"\">Notes (optional)</label><textarea id=\"notes\" name=\"notes\" rows=\"2\" placeholder=\"Additional details...\" style=\"",
	"\"></textarea></div><div style=\"",
	"\"><button type=\"submit\"",
	" style=\"",
	"\">",
	"</button><button type=\"button\" style=\"",
	"\">Cancel</button></div></form>"
];
var _tmpl$33 = [
	"<input",
	" type=\"hidden\" name=\"id\"",
	">"
];
var _tmpl$34 = [
	"<p",
	" style=\"",
	"\">No expenses recorded yet. Add lunch, trips, supplies, or other expenses.</p>"
];
var _tmpl$35 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><strong style=\"",
	"\">",
	"</strong><!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><button style=\"",
	"\">Edit</button><form",
	" method=\"post\" style=\"",
	"\"><input type=\"hidden\" name=\"id\"",
	"><wa-button type=\"submit\" variant=\"danger\" appearance=\"outlined\" size=\"small\"",
	">Delete</wa-button></form></div></div></div>"
];
var _tmpl$36 = [
	"<span",
	" style=\"",
	"\">",
	"</span>"
];
var _tmpl$37 = [
	"<p",
	" style=\"",
	"\">",
	"</p>"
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
var _m$24 = Symbol();
var _m$25 = Symbol();
var _d$ = {
	get() {
		const session = this[_m$];
		return session()?.status || "";
	},
	enumerable: true,
	configurable: true
};
function _P$(_p) {
	this[_m$] = _p;
	Object.defineProperty(this, "status", _d$);
}
_P$.prototype = Object.prototype;
var _d$2 = {
	get() {
		const session = this[_m$];
		const formatDateTime = this[_m$2];
		return memo(() => {
			return !!session()?.scheduledStart;
		})() ? formatDateTime(session().scheduledStart) : session()?.scheduledStart;
	},
	enumerable: true,
	configurable: true
};
var _d$3 = {
	get() {
		const params = this[_m$3];
		const session = this[_m$];
		var _v$30, _v$31, _v$32;
		return [
			(_v$30 = ssrHydrationKey(), _v$31 = () => {
				return `/families/${escape(params.id, true)}/sessions/${escape(params.sessionId, true)}/edit`;
			}, ssr(_tmpl$9, _v$30, _v$31)),
			(_v$32 = ssrHydrationKey(), ssr(_tmpl$10, _v$32)),
			SessionStatusBadge(new _P$(session))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p2, _p3, _p4, _p5) {
	this[_m$] = _p2;
	this[_m$2] = _p3;
	this[_m$3] = _p4;
	this.title = _p5;
	Object.defineProperty(this, "description", _d$2);
	Object.defineProperty(this, "actions", _d$3);
}
_P$2.prototype = Object.prototype;
var _d$4 = {
	get() {
		const allPeople = this[_m$];
		return allPeople();
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p6, _p7) {
	this[_m$] = _p6;
	Object.defineProperty(this, "each", _d$4);
	this.children = _p7;
}
_P$3.prototype = Object.prototype;
var _d$5 = {
	get() {
		const showDropOffForm = this[_m$];
		return showDropOffForm();
	},
	enumerable: true,
	configurable: true
};
var _d$6 = {
	get() {
		var _v$50 = ssrHydrationKey();
		return ssr(_tmpl$17, _v$50, ssrStyleProperties("color:", "var(--color-text-muted)", "margin:", 0));
	},
	enumerable: true,
	configurable: true
};
var _d$7 = {
	get() {
		const allPeople = this[_m$2];
		const dropOffSubmission = this[_m$3];
		const params = this[_m$4];
		var _v$43, _v$45, _g$, _v$49, _v$44, _v$46;
		return _v$43 = ssrHydrationKey(), _v$45 = escape(For(new _P$3(allPeople, (member) => {
			var _v$51, _g$2, _v$54, _v$55, _v$56;
			return _v$51 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
				return [`${escape(member.firstName, true)} ${escape(member.lastName, true)}`, ssrOption(`${member.firstName} ${member.lastName}`)];
			}, 2), _v$54 = scope(() => {
				return escape(member.firstName);
			}), _v$55 = scope(() => {
				return escape(member.lastName);
			}), _v$56 = scope(() => {
				return escape(member.relationship);
			}), ssr(_tmpl$18, _v$51, _g$2, _g$2, _v$54, _v$55, _v$56);
		}))), _g$ = ssrGroup(() => {
			return [ssrAttribute("disabled", escape(dropOffSubmission.pending, true)), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", dropOffSubmission.pending ? "not-allowed" : "pointer", "font-weight:", "600")];
		}, 2), _v$49 = () => {
			return dropOffSubmission.pending ? "Saving..." : "Save";
		}, _v$44 = () => {
			return ssrAttribute("value", escape(params.sessionId, true));
		}, _v$46 = () => {
			return ssrAttribute("value", escape(utcToDatetimeLocal(/* @__PURE__ */ new Date()), true));
		}, ssr(_tmpl$16, _v$43, ssrAttribute("action", escape(recordDropOff, true)), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "padding:", "1rem", "border-radius:", "4px"), _v$44, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), _v$45, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$46, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), _g$, _g$, _v$49, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer"));
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p8, _p9, _p0, _p1) {
	this[_m$] = _p8;
	this[_m$2] = _p9;
	this[_m$3] = _p0;
	this[_m$4] = _p1;
	Object.defineProperty(this, "when", _d$5);
	Object.defineProperty(this, "fallback", _d$6);
	Object.defineProperty(this, "children", _d$7);
}
_P$4.prototype = Object.prototype;
var _d$8 = {
	get() {
		const allPeople = this[_m$];
		return allPeople();
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p10, _p11) {
	this[_m$] = _p10;
	Object.defineProperty(this, "each", _d$8);
	this.children = _p11;
}
_P$5.prototype = Object.prototype;
var _d$9 = {
	get() {
		const showPickUpForm = this[_m$];
		return showPickUpForm();
	},
	enumerable: true,
	configurable: true
};
var _d$10 = {
	get() {
		var _v$68 = ssrHydrationKey();
		return ssr(_tmpl$17, _v$68, ssrStyleProperties("color:", "var(--color-text-muted)", "margin:", 0));
	},
	enumerable: true,
	configurable: true
};
var _d$11 = {
	get() {
		const allPeople = this[_m$2];
		const pickUpSubmission = this[_m$3];
		const params = this[_m$4];
		var _v$61, _v$63, _g$3, _v$67, _v$62, _v$64;
		return _v$61 = ssrHydrationKey(), _v$63 = escape(For(new _P$5(allPeople, (member) => {
			var _v$69, _g$4, _v$72, _v$73, _v$74;
			return _v$69 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
				return [`${escape(member.firstName, true)} ${escape(member.lastName, true)}`, ssrOption(`${member.firstName} ${member.lastName}`)];
			}, 2), _v$72 = scope(() => {
				return escape(member.firstName);
			}), _v$73 = scope(() => {
				return escape(member.lastName);
			}), _v$74 = scope(() => {
				return escape(member.relationship);
			}), ssr(_tmpl$18, _v$69, _g$4, _g$4, _v$72, _v$73, _v$74);
		}))), _g$3 = ssrGroup(() => {
			return [ssrAttribute("disabled", escape(pickUpSubmission.pending, true)), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", pickUpSubmission.pending ? "not-allowed" : "pointer", "font-weight:", "600")];
		}, 2), _v$67 = () => {
			return pickUpSubmission.pending ? "Saving..." : "Save";
		}, _v$62 = () => {
			return ssrAttribute("value", escape(params.sessionId, true));
		}, _v$64 = () => {
			return ssrAttribute("value", escape(utcToDatetimeLocal(/* @__PURE__ */ new Date()), true));
		}, ssr(_tmpl$21, _v$61, ssrAttribute("action", escape(recordPickUp, true)), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "padding:", "1rem", "border-radius:", "4px"), _v$62, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), _v$63, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$64, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), _g$3, _g$3, _v$67, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer"));
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p12, _p13, _p14, _p15) {
	this[_m$] = _p12;
	this[_m$2] = _p13;
	this[_m$3] = _p14;
	this[_m$4] = _p15;
	Object.defineProperty(this, "when", _d$9);
	Object.defineProperty(this, "fallback", _d$10);
	Object.defineProperty(this, "children", _d$11);
}
_P$6.prototype = Object.prototype;
var _d$12 = {
	get() {
		const reports = this[_m$];
		return reports();
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p16, _p17) {
	this[_m$] = _p16;
	Object.defineProperty(this, "each", _d$12);
	this.children = _p17;
}
_P$7.prototype = Object.prototype;
var _d$13 = {
	get() {
		const expenses = this[_m$];
		return expenses();
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p18, _p19) {
	this[_m$] = _p18;
	Object.defineProperty(this, "each", _d$13);
	this.children = _p19;
}
_P$8.prototype = Object.prototype;
var _d$14 = {
	get() {
		const session = this[_m$];
		const params = this[_m$2];
		const formatDateTime = this[_m$3];
		const formatTime = this[_m$4];
		const showDropOffForm = this[_m$5];
		const allPeople = this[_m$6];
		const dropOffSubmission = this[_m$7];
		const showPickUpForm = this[_m$8];
		const pickUpSubmission = this[_m$9];
		const editingMeals = this[_m$10];
		const updateSessionSubmission = this[_m$11];
		const breakfastCount = this[_m$12];
		const morningSnackCount = this[_m$13];
		const lunchCount = this[_m$14];
		const afternoonSnackCount = this[_m$15];
		const dinnerCount = this[_m$16];
		const reports = this[_m$17];
		const getSeverityColor = this[_m$18];
		const expenses = this[_m$19];
		const expenseTotal = this[_m$20];
		const showExpenseForm = this[_m$21];
		const editingExpenseId = this[_m$22];
		const expenseSubmission = this[_m$23];
		const updateExpenseSubmission = this[_m$24];
		const deleteExpenseSubmission = this[_m$25];
		return memo(() => {
			var _v$, _v$2, _v$3, _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12, _v$13, _v$14, _v$15, _v$16, _v$17, _v$18, _v$19, _v$20, _v$21, _v$22, _v$23, _v$24, _v$25, _v$26, _v$27, _v$28, _v$29;
			return memo(() => {
				return !!session();
			})() ? [
				(_v$ = ssrHydrationKey(), _v$2 = () => {
					return `/families/${escape(params.id, true)}`;
				}, ssr(_tmpl$, _v$, _v$2)),
				PageHeader(new _P$2(session, formatDateTime, params, "Care Session")),
				(_v$3 = ssrHydrationKey(), _v$4 = scope((() => {
					var _c$ = memo(() => {
						return !!session()?.scheduledStart;
					});
					return () => {
						return _c$() ? escape(formatTime(session().scheduledStart)) : escape(session()?.scheduledStart);
					};
				})()), _v$5 = scope((() => {
					var _c$2 = memo(() => {
						return !!session()?.scheduledEnd;
					});
					return () => {
						return _c$2() ? escape(formatTime(session().scheduledEnd)) : escape(session()?.scheduledEnd);
					};
				})()), _v$6 = scope((() => {
					var _c$3 = memo(() => {
						return !!session()?.hourlyRate;
					});
					return () => {
						var _v$33, _v$34;
						return _c$3() ? (_v$33 = ssrHydrationKey(), _v$34 = scope(() => {
							return escape(session()?.hourlyRate);
						}), ssr(_tmpl$11, _v$33, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$34)) : void 0;
					};
				})()), _v$7 = () => {
					return session()?.isConfirmed ? "✓ Confirmed" : "⚠️ Not Confirmed";
				}, _v$8 = scope((() => {
					var _c$4 = memo(() => {
						return !!session()?.children?.length;
					});
					return () => {
						var _v$35, _v$36;
						return _c$4() ? (_v$35 = ssrHydrationKey(), _v$36 = scope(() => {
							return escape(session()?.children?.map((c) => `${c.firstName} ${c.lastName}`).join(", "));
						}), ssr(_tmpl$12, _v$35, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$36)) : void 0;
					};
				})()), _v$9 = scope((() => {
					var _c$5 = memo(() => {
						return !!session()?.notes;
					});
					return () => {
						var _v$37, _v$38;
						return _c$5() ? (_v$37 = ssrHydrationKey(), _v$38 = scope(() => {
							return escape(session()?.notes);
						}), ssr(_tmpl$13, _v$37, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("margin:", "0.25rem 0 0 0", "color:", "var(--color-text-muted)"), _v$38)) : void 0;
					};
				})()), ssr(_tmpl$2, _v$3, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "margin-bottom:", "1rem", "color:", "var(--color-text)"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(250px, 1fr))", "gap:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$4, _v$5, _v$6, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$7, _v$8, _v$9)),
				(_v$10 = ssrHydrationKey(), _v$11 = scope((() => {
					var _c$6 = memo(() => {
						return !!(!session()?.dropOffTime && !showDropOffForm());
					});
					return () => {
						var _v$39;
						return _c$6() ? (_v$39 = ssrHydrationKey(), ssr(_tmpl$14, _v$39, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "font-size:", "0.875rem"))) : void 0;
					};
				})()), _v$12 = scope((() => {
					var _c$7 = memo(() => {
						return !!session()?.dropOffTime;
					});
					return () => {
						var _v$40, _v$41, _v$42;
						return _c$7() ? (_v$40 = ssrHydrationKey(), _v$41 = scope((() => {
							var _c$17 = memo(() => {
								return !!session()?.dropOffTime;
							});
							return () => {
								return _c$17() ? escape(formatDateTime(session().dropOffTime)) : "N/A";
							};
						})()), _v$42 = scope(() => {
							return escape(session()?.dropOffBy);
						}), ssr(_tmpl$15, _v$40, ssrStyleProperties("background-color:", "#f0fff4", "padding:", "1rem", "border-radius:", "4px", "border:", "1px solid #c6f6d5"), ssrStyleProperty("margin-bottom:", "0.5rem"), ssrStyleProperty("color:", "#276749"), ssrStyleProperty("color:", "var(--color-text)"), _v$41, ssrStyleProperty("color:", "#276749"), ssrStyleProperty("color:", "var(--color-text)"), _v$42)) : escape(Show(new _P$4(showDropOffForm, allPeople, dropOffSubmission, params)));
					};
				})()), ssr(_tmpl$3, _v$10, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$11, _v$12)),
				(_v$13 = ssrHydrationKey(), _v$14 = scope((() => {
					var _c$8 = memo(() => {
						return !!(!session()?.pickUpTime && !showPickUpForm());
					});
					return () => {
						var _v$57;
						return _c$8() ? (_v$57 = ssrHydrationKey(), ssr(_tmpl$19, _v$57, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "font-size:", "0.875rem"))) : void 0;
					};
				})()), _v$15 = scope((() => {
					var _c$9 = memo(() => {
						return !!session()?.pickUpTime;
					});
					return () => {
						var _v$58, _v$59, _v$60;
						return _c$9() ? (_v$58 = ssrHydrationKey(), _v$59 = scope((() => {
							var _c$18 = memo(() => {
								return !!session()?.pickUpTime;
							});
							return () => {
								return _c$18() ? escape(formatDateTime(session().pickUpTime)) : "N/A";
							};
						})()), _v$60 = scope(() => {
							return escape(session()?.pickUpBy);
						}), ssr(_tmpl$20, _v$58, ssrStyleProperties("background-color:", "#ebf8ff", "padding:", "1rem", "border-radius:", "4px", "border:", "1px solid var(--wa-color-brand-fill-normal)"), ssrStyleProperty("margin-bottom:", "0.5rem"), ssrStyleProperty("color:", "#2c5282"), ssrStyleProperty("color:", "var(--color-text)"), _v$59, ssrStyleProperty("color:", "#2c5282"), ssrStyleProperty("color:", "var(--color-text)"), _v$60)) : escape(Show(new _P$6(showPickUpForm, allPeople, pickUpSubmission, params)));
					};
				})()), ssr(_tmpl$4, _v$13, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$14, _v$15)),
				(_v$16 = ssrHydrationKey(), _v$17 = scope((() => {
					var _c$10 = memo(() => {
						return !editingMeals();
					});
					return () => {
						var _v$75;
						return _c$10() ? (_v$75 = ssrHydrationKey(), ssr(_tmpl$22, _v$75, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "font-size:", "0.875rem"))) : void 0;
					};
				})()), _v$18 = scope((() => {
					var _c$11 = memo(() => {
						return !!editingMeals();
					});
					return () => {
						var _v$76, _g$5, _v$86, _v$77, _v$78, _v$79, _v$80, _v$81, _v$82, _v$83, _v$87, _v$88, _v$89, _v$90, _v$91, _v$92;
						return _c$11() ? (_v$76 = ssrHydrationKey(), _g$5 = ssrGroup(() => {
							return [ssrAttribute("disabled", escape(updateSessionSubmission.pending, true)), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", updateSessionSubmission.pending ? "not-allowed" : "pointer", "font-weight:", "600")];
						}, 2), _v$86 = () => {
							return updateSessionSubmission.pending ? "Saving..." : "Save Meal Counts";
						}, _v$77 = () => {
							return ssrAttribute("value", escape(params.sessionId, true));
						}, _v$78 = () => {
							return ssrAttribute("value", escape(session()?.notes || "", true));
						}, _v$79 = () => {
							return ssrAttribute("value", escape(breakfastCount(), true));
						}, _v$80 = () => {
							return ssrAttribute("value", escape(morningSnackCount(), true));
						}, _v$81 = () => {
							return ssrAttribute("value", escape(lunchCount(), true));
						}, _v$82 = () => {
							return ssrAttribute("value", escape(afternoonSnackCount(), true));
						}, _v$83 = () => {
							return ssrAttribute("value", escape(dinnerCount(), true));
						}, ssr(_tmpl$23, _v$76, ssrAttribute("action", escape(updateCareSession, true)), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "padding:", "1rem", "border-radius:", "4px"), _v$77, _v$78, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(150px, 1fr))", "gap:", "1rem", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$79, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$80, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$81, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$82, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$83, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem", "justify-content:", "flex-end"), _g$5, _g$5, _v$86, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer"))) : (_v$87 = ssrHydrationKey(), _v$88 = scope(() => {
							return escape(session()?.breakfastCount || 0);
						}), _v$89 = scope(() => {
							return escape(session()?.morningSnackCount || 0);
						}), _v$90 = scope(() => {
							return escape(session()?.lunchCount || 0);
						}), _v$91 = scope(() => {
							return escape(session()?.afternoonSnackCount || 0);
						}), _v$92 = scope(() => {
							return escape(session()?.dinnerCount || 0);
						}), ssr(_tmpl$24, _v$87, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(150px, 1fr))", "gap:", "1rem"), ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$88, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$89, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$90, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$91, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$92));
					};
				})()), ssr(_tmpl$5, _v$16, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$17, _v$18)),
				(_v$19 = ssrHydrationKey(), _v$20 = scope(() => {
					return escape(reports()?.length || 0);
				}), _v$21 = () => {
					return `/families/${escape(params.id, true)}/sessions/${escape(params.sessionId, true)}/reports/new`;
				}, _v$22 = scope((() => {
					var _c$12 = memo(() => {
						return !!reports()?.length;
					});
					return () => {
						var _v$93, _v$94, _v$95;
						return _c$12() ? (_v$93 = ssrHydrationKey(), _v$94 = escape(For(new _P$7(reports, (report) => {
							const severityColors = getSeverityColor(report.severity);
							var _v$96 = ssrHydrationKey(), _v$97 = scope(() => {
								return escape(report.title);
							}), _v$98 = () => {
								return ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", escape(severityColors.bg, true), "color:", escape(severityColors.color, true), "font-size:", "0.75rem", "font-weight:", "600");
							}, _v$99 = scope(() => {
								return escape(report.type);
							}), _v$100 = scope((() => {
								var _c$19 = memo(() => {
									return !!report.followUpNeeded;
								});
								return () => {
									var _v$106;
									return _c$19() ? (_v$106 = ssrHydrationKey(), ssr(_tmpl$28, _v$106, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "#fef3c7", "color:", "#92400e", "font-size:", "0.75rem", "font-weight:", "600"))) : void 0;
								};
							})()), _v$101 = scope(() => {
								return escape(formatTime(report.timestamp));
							}), _v$102 = scope(() => {
								return escape(report.description);
							}), _v$103 = scope(() => {
								return escape(report.child.firstName);
							}), _v$104 = scope(() => {
								return escape(report.child.lastName);
							}), _v$105 = scope((() => {
								var _c$20 = memo(() => {
									return !!report.actionTaken;
								});
								return () => {
									var _v$107, _v$108;
									return _c$20() ? (_v$107 = ssrHydrationKey(), _v$108 = scope(() => {
										return escape(report.actionTaken);
									}), ssr(_tmpl$29, _v$107, ssrStyleProperties("margin-top:", "0.5rem", "padding-top:", "0.5rem", "border-top:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin:", "0.25rem 0 0 0"), _v$108)) : void 0;
								};
							})());
							return ssr(_tmpl$27, _v$96, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "margin-bottom:", "0.5rem"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", 0), _v$97, _v$98, _v$99, _v$100, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$101, ssrStyleProperties("color:", "var(--color-text)", "margin-bottom:", "0.5rem"), _v$102, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$103, _v$104, _v$105);
						}))), ssr(_tmpl$25, _v$93, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$94)) : (_v$95 = ssrHydrationKey(), ssr(_tmpl$26, _v$95, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
					};
				})()), ssr(_tmpl$6, _v$19, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$20, _v$21, _v$22)),
				(_v$23 = ssrHydrationKey(), _v$24 = scope(() => {
					return escape(expenses()?.length || 0);
				}), _v$25 = scope((() => {
					var _c$13 = memo(() => {
						return Number(moneyDisplay(expenseTotal())) > 0;
					});
					return () => {
						var _v$109, _v$110;
						return _c$13() ? (_v$109 = ssrHydrationKey(), _v$110 = scope(() => {
							return escape(formatMoneyDisplay(expenseTotal()));
						}), ssr(_tmpl$30, _v$109, ssrStyleProperties("margin:", "0.25rem 0 0 0", "color:", "var(--color-text-muted)", "font-size:", "0.875rem"), ssrStyleProperty("color:", "var(--color-text)"), _v$110)) : void 0;
					};
				})()), _v$26 = scope((() => {
					var _c$14 = memo(() => {
						return !!(!showExpenseForm() && editingExpenseId() === null);
					});
					return () => {
						var _v$111;
						return _c$14() ? (_v$111 = ssrHydrationKey(), ssr(_tmpl$31, _v$111, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "font-size:", "0.875rem"))) : void 0;
					};
				})()), _v$27 = scope((() => {
					var _c$15 = memo(() => {
						return !!(showExpenseForm() || editingExpenseId() !== null);
					});
					return () => {
						var _v$112, _v$113, _v$115, _g$6, _v$118, _v$114;
						return _c$15() ? (_v$112 = ssrHydrationKey(), _v$113 = () => {
							return ssrAttribute("action", editingExpenseId() ? escape(updateExpense, true) : escape(createExpense, true));
						}, _v$115 = scope((() => {
							var _c$21 = memo(() => {
								return !!editingExpenseId();
							});
							return () => {
								var _v$119, _v$120;
								return _c$21() ? (_v$119 = ssrHydrationKey(), _v$120 = () => {
									return ssrAttribute("value", escape(editingExpenseId(), true));
								}, ssr(_tmpl$33, _v$119, _v$120)) : void 0;
							};
						})()), _g$6 = ssrGroup(() => {
							return [ssrAttribute("disabled", escape(expenseSubmission.pending || updateExpenseSubmission.pending, true)), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", expenseSubmission.pending || updateExpenseSubmission.pending ? "not-allowed" : "pointer", "font-weight:", "600")];
						}, 2), _v$118 = (() => {
							var _c$22 = memo(() => {
								return !!(expenseSubmission.pending || updateExpenseSubmission.pending);
							});
							return () => {
								return _c$22() ? "Saving..." : editingExpenseId() ? "Update" : "Add";
							};
						})(), _v$114 = () => {
							return ssrAttribute("value", escape(params.sessionId, true));
						}, ssr(_tmpl$32, _v$112, _v$113, ssrStyleProperties("background-color:", "var(--color-surface-muted)", "padding:", "1rem", "border-radius:", "4px", "margin-bottom:", "1rem"), _v$114, _v$115, ssrStyleProperties("display:", "grid", "grid-template-columns:", "2fr 1fr 1fr", "gap:", "1rem", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-family:", "inherit"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), _g$6, _g$6, _v$118, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer"))) : void 0;
					};
				})()), _v$28 = scope((() => {
					var _c$16 = memo(() => {
						return !!expenses()?.length;
					});
					return () => {
						var _v$121, _v$122, _v$123;
						return _c$16() ? (_v$121 = ssrHydrationKey(), _v$122 = escape(For(new _P$8(expenses, (expense) => {
							const categoryLabels = {
								FOOD: "Food",
								ACTIVITY: "Activity",
								SUPPLIES: "Supplies",
								TRANSPORTATION: "Transportation",
								OTHER: "Other"
							};
							var _v$124 = ssrHydrationKey(), _v$125 = scope(() => {
								return escape(expense.description);
							}), _v$126 = scope((() => {
								var _c$23 = memo(() => {
									return !!expense.category;
								});
								return () => {
									var _v$132, _v$133;
									return _c$23() ? (_v$132 = ssrHydrationKey(), _v$133 = scope(() => {
										return escape(categoryLabels[expense.category] || expense.category);
									}), ssr(_tmpl$36, _v$132, ssrStyleProperties("padding:", "0.125rem 0.5rem", "border-radius:", "4px", "background-color:", "#e6fffa", "color:", "#234e52", "font-size:", "0.75rem", "font-weight:", "600"), _v$133)) : escape(expense.category);
								};
							})()), _v$127 = scope(() => {
								return escape(formatTime(expense.createdAt));
							}), _v$128 = scope((() => {
								var _c$24 = memo(() => {
									return !!expense.notes;
								});
								return () => {
									var _v$134, _v$135;
									return _c$24() ? (_v$134 = ssrHydrationKey(), _v$135 = scope(() => {
										return escape(expense.notes);
									}), ssr(_tmpl$37, _v$134, ssrStyleProperties("margin-top:", "0.5rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$135)) : void 0;
								};
							})()), _v$129 = scope(() => {
								return escape(formatMoneyDisplay(expense.amount));
							}), _v$131 = () => {
								return ssrAttribute("disabled", escape(deleteExpenseSubmission.pending || void 0, true));
							}, _v$130 = () => {
								return ssrAttribute("value", escape(expense.id, true));
							};
							return ssr(_tmpl$35, _v$124, ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "flex-start", "padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.25rem"), ssrStyleProperty("color:", "var(--color-text)"), _v$125, _v$126, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$127, _v$128, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "1rem"), ssrStyleProperty("text-align:", "right"), ssrStyleProperties("font-size:", "1.125rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$129, ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.75rem"), ssrAttribute("action", escape(deleteExpense, true)), ssrStyleProperty("display:", "inline"), _v$130, _v$131);
						}))), ssr(_tmpl$25, _v$121, ssrStyleProperties("display:", "grid", "gap:", "0.75rem"), _v$122)) : (_v$123 = ssrHydrationKey(), ssr(_tmpl$34, _v$123, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
					};
				})()), ssr(_tmpl$7, _v$23, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$24, _v$25, _v$26, _v$27, _v$28))
			] : (_v$29 = ssrHydrationKey(), ssr(_tmpl$8, _v$29, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-2xl)")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$9(_p20, _p21, _p22, _p23, _p24, _p25, _p26, _p27, _p28, _p29, _p30, _p31, _p32, _p33, _p34, _p35, _p36, _p37, _p38, _p39, _p40, _p41, _p42, _p43, _p44) {
	this[_m$] = _p20;
	this[_m$2] = _p21;
	this[_m$3] = _p22;
	this[_m$4] = _p23;
	this[_m$5] = _p24;
	this[_m$6] = _p25;
	this[_m$7] = _p26;
	this[_m$8] = _p27;
	this[_m$9] = _p28;
	this[_m$10] = _p29;
	this[_m$11] = _p30;
	this[_m$12] = _p31;
	this[_m$13] = _p32;
	this[_m$14] = _p33;
	this[_m$15] = _p34;
	this[_m$16] = _p35;
	this[_m$17] = _p36;
	this[_m$18] = _p37;
	this[_m$19] = _p38;
	this[_m$20] = _p39;
	this[_m$21] = _p40;
	this[_m$22] = _p41;
	this[_m$23] = _p42;
	this[_m$24] = _p43;
	this[_m$25] = _p44;
	Object.defineProperty(this, "children", _d$14);
}
_P$9.prototype = Object.prototype;
function CareSessionDetail() {
	const params = useParams();
	const { confirm } = useConfirm();
	const session = createMemo(() => getCareSession(params.sessionId));
	const reports = createMemo(() => getSessionReports(params.sessionId));
	const expenses = createMemo(() => getSessionExpenses(params.sessionId));
	const expenseTotal = createMemo(() => getSessionExpenseTotal(params.sessionId));
	const familyMembers = createMemo(() => getFamilyMembers(params.id));
	const allPeople = createMemo(() => {
		const people = [];
		if (session()?.family?.parentFirstName && session()?.family?.parentLastName) people.push({
			id: "primary-parent",
			firstName: session().family.parentFirstName,
			lastName: session().family.parentLastName,
			relationship: "PARENT"
		});
		if (familyMembers()) people.push(...familyMembers());
		return people;
	});
	const dropOffSubmission = useSubmission(recordDropOff);
	const pickUpSubmission = useSubmission(recordPickUp);
	const expenseSubmission = useSubmission(createExpense);
	const updateExpenseSubmission = useSubmission(updateExpense);
	const deleteExpenseSubmission = useSubmission(deleteExpense);
	const updateSessionSubmission = useSubmission(updateCareSession);
	const [showDropOffForm, setShowDropOffForm] = createSignal(false);
	const [showPickUpForm, setShowPickUpForm] = createSignal(false);
	const [showExpenseForm, setShowExpenseForm] = createSignal(false);
	const [editingExpenseId, setEditingExpenseId] = createSignal(null);
	const [editingMeals, setEditingMeals] = createSignal(false);
	const [breakfastCount, setBreakfastCount] = createSignal(0);
	const [morningSnackCount, setMorningSnackCount] = createSignal(0);
	const [lunchCount, setLunchCount] = createSignal(0);
	const [afternoonSnackCount, setAfternoonSnackCount] = createSignal(0);
	const [dinnerCount, setDinnerCount] = createSignal(0);
	createEffect(() => {
		const currentSession = session();
		if (currentSession) {
			setBreakfastCount(currentSession.breakfastCount || 0);
			setMorningSnackCount(currentSession.morningSnackCount || 0);
			setLunchCount(currentSession.lunchCount || 0);
			setAfternoonSnackCount(currentSession.afternoonSnackCount || 0);
			setDinnerCount(currentSession.dinnerCount || 0);
		}
	});
	const formatDateTime = formatDateTimeLocal;
	const formatTime = formatTimeLocal;
	const getSeverityColor = (severity) => {
		switch (severity) {
			case "INFO": return {
				bg: "var(--wa-color-brand-fill-normal)",
				color: "#2c5282"
			};
			case "MINOR": return {
				bg: "#c6f6d5",
				color: "#276749"
			};
			case "MODERATE": return {
				bg: "#feebc8",
				color: "#7c2d12"
			};
			case "SEVERE": return {
				bg: "var(--wa-color-danger-fill-normal)",
				color: "#c53030"
			};
			default: return {
				bg: "var(--color-border)",
				color: "var(--color-text)"
			};
		}
	};
	return PageContent(new _P$9(session, params, formatDateTime, formatTime, showDropOffForm, allPeople, dropOffSubmission, showPickUpForm, pickUpSubmission, editingMeals, updateSessionSubmission, breakfastCount, morningSnackCount, lunchCount, afternoonSnackCount, dinnerCount, reports, getSeverityColor, expenses, expenseTotal, showExpenseForm, editingExpenseId, expenseSubmission, updateExpenseSubmission, deleteExpenseSubmission));
}
//#endregion
export { CareSessionDetail as default };
