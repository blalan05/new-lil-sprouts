import { at as useParams } from "./auth-CBj-FR_V.js";
import { $t as getUser, Bt as EmptyState, F as generateSessionsFromSchedule, Ft as formatParentNames, I as getCareSchedules, Lt as getFamily, N as createCareSchedule, P as deleteCareSchedule, Q as SessionStatusBadge, Qt as Dialog, U as getServices, Wt as getChildren, Xt as PageHeader, Y as PaymentStatusBadge, Yt as PageContent, Zt as useConfirm, at as compareStatus, ct as matchesQuery, ft as paymentSearchParts, ht as formatMoneyDisplay, it as compareSort, kt as formatDateLocal, lt as moneyNumber, mt as sessionSearchParts, nt as SESSION_STATUS_OPTIONS, q as getFamilyMembers, rn as useSubmission, rt as SESSION_STATUS_ORDER, yt as formatCaregiverName, z as updateCareSchedule, zt as ListToolbar } from "../server.js";
import { t as useListQuery } from "./use-list-query-C7hTJ7LC.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrIn, ssrLinkClaim, ssrOption, ssrSelect, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show, createMemo, createSignal } from "solid-js";
//#region src/routes/families/[id]/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<div",
	" class=\"wa-stack wa-gap-l\"><a href=\"/families\" class=\"wa-body-s wa-color-text-quiet\"",
	">&#8592; Back to Families</a><!--$-->",
	"<!--/--><div style=\"",
	"\"><h2 style=\"",
	"\">Family Information</h2><div style=\"",
	"\"><div><strong style=\"",
	"\">Parents:</strong><p style=\"",
	"\">",
	"</p></div><div><strong style=\"",
	"\">Email:</strong><p style=\"",
	"\">",
	"</p></div><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Children (<!--$-->",
	"<!--/-->)</h2><a href=\"",
	"\" style=\"",
	"\"",
	">+ Add Child</a></div><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Upcoming sessions (<!--$-->",
	"<!--/-->)</h2><div class=\"wa-cluster wa-gap-s\"><a href=\"#all-sessions\" class=\"wa-body-s\"",
	">View all</a><a href=\"",
	"\" class=\"wa-body-s\"",
	">Open in schedule</a><button style=\"",
	"\">+ New Schedule</button></div></div><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Recurring Schedules (<!--$-->",
	"<!--/-->)</h2><button style=\"",
	"\">+ New Schedule</button></div><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Family Members & Contacts (<!--$-->",
	"<!--/-->)</h2><a href=\"",
	"\" style=\"",
	"\"",
	">+ Add Member</a></div><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Children (<!--$-->",
	"<!--/-->)</h2><a href=\"",
	"\" style=\"",
	"\"",
	">+ Add Child</a></div><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div style=\"",
	"\"><h2 id=\"all-sessions\" style=\"",
	"\">All care sessions (<!--$-->",
	"<!--/-->)</h2><a href=\"",
	"\" style=\"",
	"\"",
	">+ Schedule Session</a></div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div style=\"",
	"\"><h2 id=\"family-payments\" style=\"",
	"\">Payments (<!--$-->",
	"<!--/-->)</h2><a href=\"",
	"\" style=\"",
	"\"",
	">+ Add Payment</a></div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$2 = [
	"<p",
	" style=\"",
	"\">Create login credentials for this family member. No email is sent &#8212; you will need to share the username and password with them directly.</p>"
];
var _tmpl$3 = [
	"<form",
	"><input type=\"hidden\" name=\"memberId\"",
	"><div style=\"",
	"\"><label for=\"username\" style=\"",
	"\">Username *</label><input id=\"username\" name=\"username\" type=\"text\" required placeholder=\"username\" style=\"",
	"\"></div><div style=\"",
	"\"><label for=\"password\" style=\"",
	"\">Temporary Password *</label><input id=\"password\" name=\"password\" type=\"text\" required placeholder=\"Create a temporary password\" style=\"",
	"\"><p style=\"",
	"\">Share this password with the family member in person, by text, or email. They should change it after first login.</p></div><div style=\"",
	"\"><button type=\"button\" style=\"",
	"\">Cancel</button><button type=\"submit\" style=\"",
	"\">Create Access</button></div></form>"
];
var _tmpl$4 = [
	"<div",
	"><div style=\"",
	"\"><div><strong style=\"",
	"\">Service:</strong><p style=\"",
	"\">",
	"</p></div><div><strong style=\"",
	"\">Pattern:</strong><p style=\"",
	"\">",
	"</p></div><div><strong style=\"",
	"\">Days of Week:</strong><p style=\"",
	"\">",
	"</p></div><div><strong style=\"",
	"\">Time:</strong><p style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></p></div><div><strong style=\"",
	"\">Hourly Rate:</strong><p style=\"",
	"\">",
	"</p></div><div><strong style=\"",
	"\">Children:</strong><p style=\"",
	"\">",
	"</p></div><div><strong style=\"",
	"\">Start Date:</strong><p style=\"",
	"\">",
	"</p></div><!--$-->",
	"<!--/--><div><strong style=\"",
	"\">Status:</strong><p style=\"",
	"\">",
	"</p></div><div><strong style=\"",
	"\">Sessions Generated:</strong><p style=\"",
	"\">",
	"</p></div><!--$-->",
	"<!--/--></div><div class=\"wa-split wa-gap-m wa-align-items-center\"><wa-button variant=\"danger\" appearance=\"filled\">Delete Schedule</wa-button><div class=\"wa-cluster wa-gap-m\"><button style=\"",
	"\">Edit Schedule</button><button style=\"",
	"\">Close</button></div></div></div>"
];
var _tmpl$5 = [
	"<div",
	"><form",
	" method=\"post\"><input type=\"hidden\" name=\"familyId\"",
	"><input type=\"hidden\" name=\"timezoneOffset\"",
	"><!--$-->",
	"<!--/--><div style=\"",
	"\"><div><label style=\"",
	"\">Schedule Name *</label><input type=\"text\" name=\"name\"",
	" required placeholder=\"e.g., Regular Mon/Wed Care\" style=\"",
	"\"></div><div><label style=\"",
	"\">Service *</label><select name=\"serviceId\" required style=\"",
	"\"><option value",
	">Select a service</option><!--$-->",
	"<!--/--></select></div><div><label style=\"",
	"\">Recurrence Pattern *</label><select name=\"recurrence\" required style=\"",
	"\"><option value=\"ONCE\"",
	">One-time</option><option value=\"WEEKLY\"",
	">Weekly</option><option value=\"BIWEEKLY\"",
	">Bi-weekly</option><option value=\"MONTHLY\"",
	">Monthly</option></select></div><div><label style=\"",
	"\">Days of Week *</label><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div><label style=\"",
	"\">Start Time *</label><input type=\"time\" name=\"startTime\"",
	" required style=\"",
	"\"></div><div><label style=\"",
	"\">End Time *</label><input type=\"time\" name=\"endTime\"",
	" required style=\"",
	"\"></div></div><div><label style=\"",
	"\">Hourly Rate (optional)</label><input type=\"number\" name=\"hourlyRate\"",
	" step=\"0.01\" min=\"0\" placeholder=\"Leave empty for service default\" style=\"",
	"\"></div><div><label style=\"",
	"\">Children</label><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div><label style=\"",
	"\">Start Date *</label><input type=\"date\" name=\"startDate\"",
	" required style=\"",
	"\"></div><div><label style=\"",
	"\">End Date (optional)</label><input type=\"date\" name=\"endDate\"",
	" style=\"",
	"\"></div></div><div><label style=\"",
	"\"><input type=\"checkbox\" name=\"isActive\" value=\"true\"",
	"><span style=\"",
	"\">Active</span></label></div><div><label style=\"",
	"\">Notes</label><textarea name=\"notes\" rows=\"3\" placeholder=\"Any additional notes...\" style=\"",
	"\">",
	"</textarea></div></div><div style=\"",
	"\"><button type=\"button\" style=\"",
	"\">Cancel</button><button type=\"submit\"",
	" style=\"",
	"\">",
	"</button></div></form></div>"
];
var _tmpl$6 = [
	"<p",
	" style=\"",
	"\">Generate care sessions from this schedule for a specific date range.</p>"
];
var _tmpl$7 = [
	"<form",
	"",
	" method=\"post\"><input type=\"hidden\" name=\"scheduleId\"",
	"><div style=\"",
	"\"><div><label style=\"",
	"\">Start Date *</label><input type=\"date\" name=\"startDate\" required style=\"",
	"\"></div><div><label style=\"",
	"\">End Date *</label><input type=\"date\" name=\"endDate\" required style=\"",
	"\"></div></div><div style=\"",
	"\"><button type=\"button\" style=\"",
	"\">Cancel</button><button type=\"submit\"",
	" style=\"",
	"\">",
	"</button></div></form>"
];
var _tmpl$8 = [
	"<div",
	" style=\"",
	"\">Loading family details...</div>"
];
var _tmpl$9 = [
	"<a",
	" href=\"",
	"\"",
	"><wa-button variant=\"brand\" appearance=\"filled\">Edit Family</wa-button></a>"
];
var _tmpl$10 = [
	"<div",
	"><strong style=\"",
	"\">Phone:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$11 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Address:</strong><p style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></p></div>"
];
var _tmpl$12 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Emergency Contact:</strong><p style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></p></div>"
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
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$15 = [
	"<p",
	" style=\"",
	"\">No children added yet. Add children to track their care sessions and information.</p>"
];
var _tmpl$16 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><h3 style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></h3><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><div><strong style=\"",
	"\">Age:</strong><span style=\"",
	"\"> <!--$-->",
	"<!--/--> years</span></div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><a href=\"",
	"\" style=\"",
	"\"",
	">View Details</a><a href=\"",
	"\" style=\"",
	"\"",
	">Edit</a></div></div></div>"
];
var _tmpl$17 = [
	"<span",
	" style=\"",
	"\">&#9888;&#65039; Allergies</span>"
];
var _tmpl$18 = [
	"<div",
	"><strong style=\"",
	"\">Gender:</strong><span style=\"",
	"\"> <!--$-->",
	"<!--/--></span></div>"
];
var _tmpl$19 = [
	"<div",
	"><strong style=\"",
	"\">School:</strong><span style=\"",
	"\"> <!--$-->",
	"<!--/--></span></div>"
];
var _tmpl$20 = [
	"<div",
	"><strong style=\"",
	"\">Grade:</strong><span style=\"",
	"\"> <!--$-->",
	"<!--/--></span></div>"
];
var _tmpl$21 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Allergies:</strong><span style=\"",
	"\"> <!--$-->",
	"<!--/--></span></div>"
];
var _tmpl$22 = [
	"<div",
	" style=\"",
	"\"><table style=\"",
	"\"><thead style=\"",
	"\"><tr><th style=\"",
	"\">Date/Time</th><th style=\"",
	"\">Children</th><th style=\"",
	"\">Status</th><th style=\"",
	"\">Confirmed</th><th style=\"",
	"\">Actions</th></tr></thead><tbody>",
	"</tbody></table></div>"
];
var _tmpl$23 = [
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
	"\"><div style=\"",
	"\"><a href=\"",
	"\" style=\"",
	"\"",
	">View</a><a href=\"",
	"\" style=\"",
	"\"",
	">Edit</a><wa-button variant=\"danger\" appearance=\"filled\" size=\"small\">Delete</wa-button></div></td></tr>"
];
var _tmpl$24 = [
	"<span",
	" style=\"",
	"\">&#10003; Confirmed</span>"
];
var _tmpl$25 = [
	"<span",
	" style=\"",
	"\">&#9888;&#65039; Not Confirmed</span>"
];
var _tmpl$26 = [
	"<p",
	" style=\"",
	"\">No recurring schedules created yet. Create schedules to automatically generate sessions.</p>"
];
var _tmpl$27 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><h3 style=\"",
	"\">",
	"</h3><span style=\"",
	"\">",
	"</span></div><div style=\"",
	"\"><div><strong>Service:</strong> <!--$-->",
	"<!--/--></div><div><strong>Pattern:</strong> <!--$-->",
	"<!--/--></div><div><strong>Days:</strong> <!--$-->",
	"<!--/--></div><div><strong>Time:</strong> <!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></div><div><strong>Children:</strong> <!--$-->",
	"<!--/--></div><div><strong>Sessions Generated:</strong> <!--$-->",
	"<!--/--></div></div></div><div style=\"",
	"\"><div style=\"",
	"\"><button style=\"",
	"\">View</button><button style=\"",
	"\">Edit</button></div><button style=\"",
	"\">Generate Sessions</button><form method=\"post\" style=\"",
	"\"><input type=\"hidden\" name=\"id\"",
	"><wa-button type=\"submit\" variant=\"danger\" appearance=\"filled\" size=\"small\">Delete</wa-button></form></div></div></div>"
];
var _tmpl$28 = [
	"<p",
	" style=\"",
	"\">No additional family members added yet. Add grandparents, babysitters, or other authorized contacts.</p>"
];
var _tmpl$29 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><h3 style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></h3><span style=\"",
	"\">",
	"</span><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><a href=\"",
	"\" style=\"",
	"\"",
	">Edit</a><!--$-->",
	"<!--/--><wa-button variant=\"danger\" appearance=\"outlined\">Remove</wa-button></div></div></div>"
];
var _tmpl$30 = [
	"<span",
	" style=\"",
	"\">&#10003; Pickup Authorized</span>"
];
var _tmpl$31 = [
	"<span",
	" style=\"",
	"\">&#128241; App Access</span>"
];
var _tmpl$32 = [
	"<div",
	"><strong style=\"",
	"\">Email:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$33 = [
	"<div",
	"><strong style=\"",
	"\">Phone:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$34 = [
	"<p",
	" style=\"",
	"\">",
	"</p>"
];
var _tmpl$35 = [
	"<button",
	" style=\"",
	"\">Invite to App</button>"
];
var _tmpl$36 = [
	"<button",
	" style=\"",
	"\">Revoke Access</button>"
];
var _tmpl$37 = [
	"<p",
	" style=\"",
	"\">No children added yet. Click \"Add Child\" to get started.</p>"
];
var _tmpl$38 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div><h3 style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></h3><p style=\"",
	"\">Born: <!--$-->",
	"<!--/--></p><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><a href=\"",
	"\" style=\"",
	"\"",
	">Edit</a></div></div>"
];
var _tmpl$39 = [
	"<p",
	" style=\"",
	"\"><strong style=\"",
	"\">Allergies:</strong> <!--$-->",
	"<!--/--></p>"
];
var _tmpl$40 = [
	"<p",
	" style=\"",
	"\"><strong style=\"",
	"\">Medications:</strong> <!--$-->",
	"<!--/--></p>"
];
var _tmpl$41 = [
	"<p",
	" style=\"",
	"\"><strong style=\"",
	"\">Special Needs:</strong> <!--$-->",
	"<!--/--></p>"
];
var _tmpl$42 = [
	"<div",
	" style=\"",
	"\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Date & Time</th><th style=\"",
	"\">Caregiver</th><th style=\"",
	"\">Children</th><th style=\"",
	"\">Status</th></tr></thead><tbody>",
	"</tbody></table></div>"
];
var _tmpl$43 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><!--$-->",
	"<!--/--> child(ren)</td><td style=\"",
	"\">",
	"</td></tr>"
];
var _tmpl$44 = [
	"<div",
	" style=\"",
	"\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Date</th><th style=\"",
	"\">Amount</th><th style=\"",
	"\">Type</th><th style=\"",
	"\">Status</th><th style=\"",
	"\">Invoice #</th></tr></thead><tbody>",
	"</tbody></table></div>"
];
var _tmpl$45 = [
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
	"</td></tr>"
];
var _tmpl$46 = [
	"<div",
	"><strong style=\"",
	"\">End Date:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$47 = [
	"<div",
	"><strong style=\"",
	"\">Notes:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$48 = [
	"<input",
	" type=\"hidden\" name=\"id\"",
	">"
];
var _tmpl$49 = [
	"<option",
	"",
	"",
	">",
	"</option>"
];
var _tmpl$50 = [
	"<label",
	" style=\"",
	"\"><input type=\"checkbox\" name=\"daysOfWeek\"",
	"",
	"><span style=\"",
	"\">",
	"</span></label>"
];
var _tmpl$51 = [
	"<label",
	" style=\"",
	"\"><input type=\"checkbox\" name=\"childIds\"",
	"",
	"><span><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></span></label>"
];
var _lk$ = { href: "/families" };
var _lk$2 = { href: "#all-sessions" };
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
var _m$26 = Symbol();
var _m$27 = Symbol();
var _m$28 = Symbol();
var _m$29 = Symbol();
var _m$30 = Symbol();
var _d$ = {
	get() {
		const family = this[_m$];
		return family().familyName;
	},
	enumerable: true,
	configurable: true
};
var _d$2 = {
	get() {
		const params = this[_m$2];
		var _lv$7;
		var _v$79 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
			return [escape(_lv$7 = `/families/${params.id}/edit`, true), ssrLinkClaim({ href: _lv$7 })];
		}, 2);
		return ssr(_tmpl$9, _v$79, _g$4, _g$4);
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this[_m$] = _p;
	this[_m$2] = _p2;
	Object.defineProperty(this, "title", _d$);
	Object.defineProperty(this, "actions", _d$2);
}
_P$.prototype = Object.prototype;
var _d$3 = {
	get() {
		const family = this[_m$];
		return family()?.children;
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4) {
	this[_m$] = _p3;
	Object.defineProperty(this, "each", _d$3);
	this.children = _p4;
}
_P$2.prototype = Object.prototype;
var _d$4 = {
	get() {
		return this[_m$].status;
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p5) {
	this[_m$] = _p5;
	Object.defineProperty(this, "status", _d$4);
}
_P$3.prototype = Object.prototype;
var _d$5 = {
	get() {
		const upcomingSessions = this[_m$];
		return upcomingSessions();
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p6, _p7) {
	this[_m$] = _p6;
	Object.defineProperty(this, "each", _d$5);
	this.children = _p7;
}
_P$4.prototype = Object.prototype;
var _d$6 = {
	get() {
		const allSessions = this[_m$];
		return allSessions().length ? "No upcoming sessions. Earlier sessions are in the full list below." : "No care sessions scheduled yet. Create one-time or recurring sessions.";
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p8) {
	this[_m$] = _p8;
	Object.defineProperty(this, "message", _d$6);
}
_P$5.prototype = Object.prototype;
var _d$7 = {
	get() {
		const schedules = this[_m$];
		return schedules();
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p9, _p0) {
	this[_m$] = _p9;
	Object.defineProperty(this, "each", _d$7);
	this.children = _p0;
}
_P$6.prototype = Object.prototype;
var _d$8 = {
	get() {
		return this[_m$].user;
	},
	enumerable: true,
	configurable: true
};
var _d$9 = {
	get() {
		var _v$171;
		return _v$171 = ssrHydrationKey(), ssr(_tmpl$36, _v$171, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#feebc8", "color:", "#7c2d12", "border:", "1px solid #f6ad55", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem"));
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p1) {
	this[_m$] = _p1;
	Object.defineProperty(this, "when", _d$8);
	Object.defineProperty(this, "children", _d$9);
}
_P$7.prototype = Object.prototype;
var _d$10 = {
	get() {
		const familyMembers = this[_m$];
		return familyMembers();
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p10, _p11) {
	this[_m$] = _p10;
	Object.defineProperty(this, "each", _d$10);
	this.children = _p11;
}
_P$8.prototype = Object.prototype;
var _d$11 = {
	get() {
		const family = this[_m$];
		return family()?.children;
	},
	enumerable: true,
	configurable: true
};
function _P$9(_p12, _p13) {
	this[_m$] = _p12;
	Object.defineProperty(this, "each", _d$11);
	this.children = _p13;
}
_P$9.prototype = Object.prototype;
var _d$12 = {
	get() {
		const allSessions = this[_m$];
		return allSessions().length;
	},
	enumerable: true,
	configurable: true
};
var _d$13 = {
	get() {
		const filteredSessions = this[_m$2];
		return filteredSessions().length;
	},
	enumerable: true,
	configurable: true
};
function _P$10(_p14, _p15, _p16, _p17, _p18, _p19) {
	this[_m$] = _p14;
	this[_m$2] = _p15;
	this.query = _p16;
	this.searchPlaceholder = _p17;
	this.chipGroups = _p18;
	this.sortOptions = _p19;
	Object.defineProperty(this, "total", _d$12);
	Object.defineProperty(this, "visible", _d$13);
}
_P$10.prototype = Object.prototype;
var _d$14 = {
	get() {
		return this[_m$].status;
	},
	enumerable: true,
	configurable: true
};
function _P$11(_p20) {
	this[_m$] = _p20;
	Object.defineProperty(this, "status", _d$14);
}
_P$11.prototype = Object.prototype;
var _d$15 = {
	get() {
		const filteredSessions = this[_m$];
		return filteredSessions();
	},
	enumerable: true,
	configurable: true
};
function _P$12(_p21, _p22) {
	this[_m$] = _p21;
	Object.defineProperty(this, "each", _d$15);
	this.children = _p22;
}
_P$12.prototype = Object.prototype;
var _d$16 = {
	get() {
		const allSessions = this[_m$];
		return allSessions().length === 0 ? "No care sessions scheduled yet." : "No sessions match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$17 = {
	get() {
		const allSessions = this[_m$];
		return allSessions().length > 0 ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$13(_p23, _p24) {
	this[_m$] = _p23;
	Object.defineProperty(this, "message", _d$16);
	Object.defineProperty(this, "actionLabel", _d$17);
	this.onAction = _p24;
}
_P$13.prototype = Object.prototype;
var _d$18 = {
	get() {
		const allPayments = this[_m$];
		return allPayments().length;
	},
	enumerable: true,
	configurable: true
};
var _d$19 = {
	get() {
		const filteredPayments = this[_m$2];
		return filteredPayments().length;
	},
	enumerable: true,
	configurable: true
};
function _P$14(_p25, _p26, _p27, _p28, _p29) {
	this[_m$] = _p25;
	this[_m$2] = _p26;
	this.query = _p27;
	this.searchPlaceholder = _p28;
	this.sortOptions = _p29;
	Object.defineProperty(this, "total", _d$18);
	Object.defineProperty(this, "visible", _d$19);
}
_P$14.prototype = Object.prototype;
var _d$20 = {
	get() {
		return this[_m$].status;
	},
	enumerable: true,
	configurable: true
};
function _P$15(_p30) {
	this[_m$] = _p30;
	Object.defineProperty(this, "status", _d$20);
}
_P$15.prototype = Object.prototype;
var _d$21 = {
	get() {
		const filteredPayments = this[_m$];
		return filteredPayments();
	},
	enumerable: true,
	configurable: true
};
function _P$16(_p31, _p32) {
	this[_m$] = _p31;
	Object.defineProperty(this, "each", _d$21);
	this.children = _p32;
}
_P$16.prototype = Object.prototype;
var _d$22 = {
	get() {
		const allPayments = this[_m$];
		return allPayments().length === 0 ? "No payment records yet." : "No payments match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$23 = {
	get() {
		const allPayments = this[_m$];
		return allPayments().length > 0 ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$17(_p33, _p34) {
	this[_m$] = _p33;
	Object.defineProperty(this, "message", _d$22);
	Object.defineProperty(this, "actionLabel", _d$23);
	this.onAction = _p34;
}
_P$17.prototype = Object.prototype;
var _d$24 = {
	get() {
		const family = this[_m$];
		return family();
	},
	enumerable: true,
	configurable: true
};
var _d$25 = {
	get() {
		var _v$78 = ssrHydrationKey();
		return ssr(_tmpl$8, _v$78, ssrStyleProperties("text-align:", "center", "padding:", "3rem"));
	},
	enumerable: true,
	configurable: true
};
var _d$26 = {
	get() {
		const family = this[_m$];
		const params = this[_m$2];
		const upcomingSessions = this[_m$3];
		const formatDateTime = this[_m$4];
		const allSessions = this[_m$5];
		const schedules = this[_m$6];
		const familyMembers = this[_m$7];
		const getRelationshipLabel = this[_m$8];
		const formatDate = this[_m$9];
		const filteredSessions = this[_m$10];
		const sessionList = this[_m$11];
		const caregiver = this[_m$12];
		const filteredPayments = this[_m$13];
		const allPayments = this[_m$14];
		const paymentList = this[_m$15];
		var _v$, _v$2, _v$3, _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, _lv$, _v$11, _v$12, _v$13, _g$, _lv$2, _v$16, _v$17, _v$18, _v$19, _v$20, _lv$3, _v$21, _v$22, _v$23, _v$24, _lv$4, _v$25, _v$26, _v$27, _v$28, _lv$5, _v$29, _v$30, _v$31, _v$32, _v$33, _lv$6, _v$34, _v$35, _v$36;
		return _v$ = ssrHydrationKey(), _v$2 = escape(PageHeader(new _P$(family, params))), _v$3 = scope((() => {
			var _c$ = memo(() => {
				return !!family();
			});
			return () => {
				return _c$() ? escape(formatParentNames(family().parentFirstName, family().parentLastName, family().familyMembers)) : escape(family());
			};
		})()), _v$4 = scope(() => {
			return escape(family()?.email);
		}), _v$5 = scope((() => {
			var _c$2 = memo(() => {
				return !!family()?.phone;
			});
			return () => {
				var _v$82, _v$83;
				return _c$2() ? (_v$82 = ssrHydrationKey(), _v$83 = scope(() => {
					return escape(family()?.phone);
				}), ssr(_tmpl$10, _v$82, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$83)) : void 0;
			};
		})()), _v$6 = scope((() => {
			var _c$3 = memo(() => {
				return !!family()?.address;
			});
			return () => {
				var _v$84, _v$85, _v$86, _v$87, _v$88;
				return _c$3() ? (_v$84 = ssrHydrationKey(), _v$85 = scope(() => {
					return escape(family()?.address);
				}), _v$86 = scope((() => {
					var _c$19 = memo(() => {
						return !!family()?.city;
					});
					return () => {
						return _c$19() ? `, ${escape(family()?.city)}` : escape(family()?.city);
					};
				})()), _v$87 = scope((() => {
					var _c$20 = memo(() => {
						return !!family()?.state;
					});
					return () => {
						return _c$20() ? `, ${escape(family()?.state)}` : escape(family()?.state);
					};
				})()), _v$88 = scope((() => {
					var _c$21 = memo(() => {
						return !!family()?.zipCode;
					});
					return () => {
						return _c$21() ? ` ${escape(family()?.zipCode)}` : escape(family()?.zipCode);
					};
				})()), ssr(_tmpl$11, _v$84, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$85, _v$86, _v$87, _v$88)) : void 0;
			};
		})()), _v$7 = scope((() => {
			var _c$4 = memo(() => {
				return !!(family()?.emergencyContact || family()?.emergencyPhone);
			});
			return () => {
				var _v$89, _v$90, _v$91;
				return _c$4() ? (_v$89 = ssrHydrationKey(), _v$90 = scope(() => {
					return escape(family()?.emergencyContact);
				}), _v$91 = scope((() => {
					var _c$22 = memo(() => {
						return !!family()?.emergencyPhone;
					});
					return () => {
						return _c$22() ? ` - ${escape(family()?.emergencyPhone)}` : escape(family()?.emergencyPhone);
					};
				})()), ssr(_tmpl$12, _v$89, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$90, _v$91)) : void 0;
			};
		})()), _v$8 = scope((() => {
			var _c$5 = memo(() => {
				return !!family()?.notes;
			});
			return () => {
				var _v$92, _v$93;
				return _c$5() ? (_v$92 = ssrHydrationKey(), _v$93 = scope(() => {
					return escape(family()?.notes);
				}), ssr(_tmpl$13, _v$92, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("margin:", "0.25rem 0 0 0", "color:", "var(--color-text-muted)"), _v$93)) : void 0;
			};
		})()), _v$9 = scope(() => {
			return escape(family()?.children?.length || 0);
		}), _v$10 = () => {
			return escape(_lv$ = `/families/${params.id}/children/new`, true);
		}, _v$11 = () => {
			return ssrLinkClaim({ href: _lv$ });
		}, _v$12 = scope((() => {
			var _c$6 = memo(() => {
				return !!family()?.children?.length;
			});
			return () => {
				var _v$94, _v$95, _v$96;
				return _c$6() ? (_v$94 = ssrHydrationKey(), _v$95 = escape(For(new _P$2(family, (child) => {
					var _lv$8, _lv$9, _v$97, _v$98, _v$99, _v$100, _v$101, _v$102, _v$103, _v$104, _v$105, _v$106, _g$5, _v$109;
					return _v$97 = ssrHydrationKey(), _v$98 = scope(() => {
						return escape(child.firstName);
					}), _v$99 = scope(() => {
						return escape(child.lastName);
					}), _v$100 = scope((() => {
						var _c$23 = memo(() => {
							return !!child.allergies;
						});
						return () => {
							var _v$110;
							return _c$23() ? (_v$110 = ssrHydrationKey(), ssr(_tmpl$17, _v$110, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "var(--wa-color-danger-fill-normal)", "color:", "#c53030", "font-size:", "0.75rem", "font-weight:", "600"))) : void 0;
						};
					})()), _v$101 = () => {
						return escape((/* @__PURE__ */ new Date()).getFullYear()) - escape(new Date(child.dateOfBirth).getFullYear());
					}, _v$102 = scope((() => {
						var _c$24 = memo(() => {
							return !!child.gender;
						});
						return () => {
							var _v$111, _v$112;
							return _c$24() ? (_v$111 = ssrHydrationKey(), _v$112 = scope(() => {
								return escape(child.gender?.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase()));
							}), ssr(_tmpl$18, _v$111, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$112)) : void 0;
						};
					})()), _v$103 = scope((() => {
						var _c$25 = memo(() => {
							return !!child.schoolName;
						});
						return () => {
							var _v$113, _v$114;
							return _c$25() ? (_v$113 = ssrHydrationKey(), _v$114 = scope(() => {
								return escape(child.schoolName);
							}), ssr(_tmpl$19, _v$113, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$114)) : void 0;
						};
					})()), _v$104 = scope((() => {
						var _c$26 = memo(() => {
							return !!child.schoolGrade;
						});
						return () => {
							var _v$115, _v$116;
							return _c$26() ? (_v$115 = ssrHydrationKey(), _v$116 = scope(() => {
								return escape(child.schoolGrade);
							}), ssr(_tmpl$20, _v$115, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$116)) : void 0;
						};
					})()), _v$105 = scope((() => {
						var _c$27 = memo(() => {
							return !!child.allergies;
						});
						return () => {
							var _v$117, _v$118;
							return _c$27() ? (_v$117 = ssrHydrationKey(), _v$118 = scope(() => {
								return escape(child.allergies);
							}), ssr(_tmpl$21, _v$117, ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem"), ssrStyleProperty("color:", "#c53030"), ssrStyleProperty("color:", "#c53030"), _v$118)) : void 0;
						};
					})()), _v$106 = () => {
						return escape(_lv$8 = `/families/${params.id}/children/${child.id}`, true);
					}, _g$5 = ssrGroup(() => {
						return [ssrLinkClaim({ href: _lv$8 }), escape(_lv$9 = `/families/${params.id}/children/${child.id}/edit`, true)];
					}, 2), _v$109 = () => {
						return ssrLinkClaim({ href: _lv$9 });
					}, ssr(_tmpl$16, _v$97, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", "0"), _v$98, _v$99, _v$100, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(200px, 1fr))", "gap:", "0.5rem", "font-size:", "0.875rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$101, _v$102, _v$103, _v$104, _v$105, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem", "margin-left:", "1rem"), _v$106, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem", "text-align:", "center"), _g$5, _g$5, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem", "text-align:", "center"), _v$109);
				}))), ssr(_tmpl$14, _v$94, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$95)) : (_v$96 = ssrHydrationKey(), ssr(_tmpl$15, _v$96, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})()), _v$13 = scope(() => {
			return escape(upcomingSessions().length);
		}), _g$ = ssrGroup(() => {
			return [escape(_lv$2 = `/schedule?view=list&family=${params.id}`, true), ssrLinkClaim({ href: _lv$2 })];
		}, 2), _v$16 = scope((() => {
			var _c$7 = memo(() => {
				return !!upcomingSessions().length;
			});
			return () => {
				var _v$119, _v$120;
				return _c$7() ? (_v$119 = ssrHydrationKey(), _v$120 = escape(For(new _P$4(upcomingSessions, (session) => {
					var _lv$10, _lv$11, _v$121, _v$122, _v$123, _v$124, _v$125, _v$126, _g$6, _v$129;
					return _v$121 = ssrHydrationKey(), _v$122 = scope(() => {
						return escape(formatDateTime(session.scheduledStart));
					}), _v$123 = scope(() => {
						return escape(session.children?.map((c) => c.firstName).join(", ") || "N/A");
					}), _v$124 = escape(SessionStatusBadge(new _P$3(session))), _v$125 = scope((() => {
						var _c$28 = memo(() => {
							return !!session.isConfirmed;
						});
						return () => {
							var _v$130, _v$131;
							return _c$28() ? (_v$130 = ssrHydrationKey(), ssr(_tmpl$24, _v$130, ssrStyleProperty("color:", "#48bb78"))) : (_v$131 = ssrHydrationKey(), ssr(_tmpl$25, _v$131, ssrStyleProperty("color:", "#ed8936")));
						};
					})()), _v$126 = () => {
						return escape(_lv$10 = `/families/${params.id}/sessions/${session.id}`, true);
					}, _g$6 = ssrGroup(() => {
						return [ssrLinkClaim({ href: _lv$10 }), escape(_lv$11 = `/families/${params.id}/sessions/${session.id}/edit`, true)];
					}, 2), _v$129 = () => {
						return ssrLinkClaim({ href: _lv$11 });
					}, ssr(_tmpl$23, _v$121, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$122, ssrStyleProperty("padding:", "0.75rem"), _v$123, ssrStyleProperty("padding:", "0.75rem"), _v$124, ssrStyleProperty("padding:", "0.75rem"), _v$125, ssrStyleProperty("padding:", "0.75rem"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), _v$126, ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "var(--color-primary)", "color:", "#fff", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _g$6, _g$6, ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "#805ad5", "color:", "#fff", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$129);
				}))), ssr(_tmpl$22, _v$119, ssrStyleProperty("overflow-x:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), _v$120)) : escape(EmptyState(new _P$5(allSessions)));
			};
		})()), _v$17 = scope(() => {
			return escape(schedules()?.length || 0);
		}), _v$18 = scope((() => {
			var _c$8 = memo(() => {
				return !!schedules()?.length;
			});
			return () => {
				var _v$132, _v$133, _v$134;
				return _c$8() ? (_v$132 = ssrHydrationKey(), _v$133 = escape(For(new _P$6(schedules, (schedule) => {
					var _v$135, _v$136, _v$137, _v$138, _v$139, _v$140, _v$141, _v$142, _v$143, _v$144, _v$145, _v$146;
					return _v$135 = ssrHydrationKey(), _v$136 = scope(() => {
						return escape(schedule.name);
					}), _v$137 = () => {
						return ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", schedule.isActive ? "#c6f6d5" : "var(--wa-color-danger-fill-normal)", "color:", schedule.isActive ? "#276749" : "#c53030", "font-size:", "0.75rem", "font-weight:", "600");
					}, _v$138 = () => {
						return schedule.isActive ? "Active" : "Inactive";
					}, _v$139 = scope(() => {
						return escape(schedule.service.name);
					}), _v$140 = scope(() => {
						return escape(schedule.recurrence);
					}), _v$141 = scope(() => {
						return escape((schedule.daysOfWeek ?? []).join(", "));
					}), _v$142 = scope(() => {
						return escape(schedule.startTime);
					}), _v$143 = scope(() => {
						return escape(schedule.endTime);
					}), _v$144 = scope(() => {
						return escape(schedule.children.map((c) => c.firstName).join(", ") || "None");
					}), _v$145 = scope(() => {
						return escape(schedule.careSessions);
					}), _v$146 = () => {
						return ssrAttribute("value", escape(schedule.id, true));
					}, ssr(_tmpl$27, _v$135, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "start"), ssrStyleProperty("flex:", 1), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", 0), _v$136, _v$137, _v$138, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$139, _v$140, _v$141, _v$142, _v$143, _v$144, _v$145, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "var(--color-primary)", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "#805ad5", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "#48bb78", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem", "font-weight:", "600"), ssrStyleProperty("display:", "inline"), _v$146);
				}))), ssr(_tmpl$14, _v$132, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$133)) : (_v$134 = ssrHydrationKey(), ssr(_tmpl$26, _v$134, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})()), _v$19 = scope(() => {
			return escape(familyMembers()?.length || 0);
		}), _v$20 = () => {
			return escape(_lv$3 = `/families/${params.id}/members/new`, true);
		}, _v$21 = () => {
			return ssrLinkClaim({ href: _lv$3 });
		}, _v$22 = scope((() => {
			var _c$9 = memo(() => {
				return !!familyMembers()?.length;
			});
			return () => {
				var _v$147, _v$148, _v$149;
				return _c$9() ? (_v$147 = ssrHydrationKey(), _v$148 = escape(For(new _P$8(familyMembers, (member) => {
					var _lv$12, _v$150, _v$151, _v$152, _v$153, _v$154, _v$155, _v$156, _v$157, _v$158, _v$159, _v$160, _v$161;
					return _v$150 = ssrHydrationKey(), _v$151 = scope(() => {
						return escape(member.firstName);
					}), _v$152 = scope(() => {
						return escape(member.lastName);
					}), _v$153 = scope(() => {
						return escape(getRelationshipLabel(member.relationship));
					}), _v$154 = scope((() => {
						var _c$29 = memo(() => {
							return !!member.canPickup;
						});
						return () => {
							var _v$162;
							return _c$29() ? (_v$162 = ssrHydrationKey(), ssr(_tmpl$30, _v$162, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "#c6f6d5", "color:", "#276749", "font-size:", "0.75rem", "font-weight:", "600"))) : void 0;
						};
					})()), _v$155 = scope((() => {
						var _c$30 = memo(() => {
							return !!member.user;
						});
						return () => {
							var _v$163;
							return _c$30() ? (_v$163 = ssrHydrationKey(), ssr(_tmpl$31, _v$163, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "var(--wa-color-brand-fill-normal)", "color:", "#2c5282", "font-size:", "0.75rem", "font-weight:", "600"))) : void 0;
						};
					})()), _v$156 = scope((() => {
						var _c$31 = memo(() => {
							return !!member.email;
						});
						return () => {
							var _v$164, _v$165;
							return _c$31() ? (_v$164 = ssrHydrationKey(), _v$165 = scope(() => {
								return escape(member.email);
							}), ssr(_tmpl$32, _v$164, ssrStyleProperty("color:", "var(--color-text)"), _v$165)) : void 0;
						};
					})()), _v$157 = scope((() => {
						var _c$32 = memo(() => {
							return !!member.phone;
						});
						return () => {
							var _v$166, _v$167;
							return _c$32() ? (_v$166 = ssrHydrationKey(), _v$167 = scope(() => {
								return escape(member.phone);
							}), ssr(_tmpl$33, _v$166, ssrStyleProperty("color:", "var(--color-text)"), _v$167)) : void 0;
						};
					})()), _v$158 = scope((() => {
						var _c$33 = memo(() => {
							return !!member.notes;
						});
						return () => {
							var _v$168, _v$169;
							return _c$33() ? (_v$168 = ssrHydrationKey(), _v$169 = scope(() => {
								return escape(member.notes);
							}), ssr(_tmpl$34, _v$168, ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$169)) : void 0;
						};
					})()), _v$159 = () => {
						return escape(_lv$12 = `/families/${params.id}/members/${member.id}/edit`, true);
					}, _v$160 = () => {
						return ssrLinkClaim({ href: _lv$12 });
					}, _v$161 = scope((() => {
						var _c$34 = memo(() => {
							return !!(!member.user && member.email);
						});
						return () => {
							var _v$170;
							return _c$34() ? (_v$170 = ssrHydrationKey(), ssr(_tmpl$35, _v$170, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#c6f6d5", "color:", "#276749", "border:", "1px solid #9ae6b4", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem"))) : escape(Show(new _P$7(member)));
						};
					})()), ssr(_tmpl$29, _v$150, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "start"), ssrStyleProperty("flex:", 1), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", 0), _v$151, _v$152, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "#e6fffa", "color:", "#234e52", "font-size:", "0.75rem", "font-weight:", "600"), _v$153, _v$154, _v$155, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(200px, 1fr))", "gap:", "0.5rem", "font-size:", "0.875rem"), _v$156, _v$157, _v$158, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem", "margin-left:", "1rem"), _v$159, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem", "text-align:", "center"), _v$160, _v$161);
				}))), ssr(_tmpl$14, _v$147, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$148)) : (_v$149 = ssrHydrationKey(), ssr(_tmpl$28, _v$149, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})()), _v$23 = scope(() => {
			return escape(family()?.children?.length || 0);
		}), _v$24 = () => {
			return escape(_lv$4 = `/families/${params.id}/children/new`, true);
		}, _v$25 = () => {
			return ssrLinkClaim({ href: _lv$4 });
		}, _v$26 = scope((() => {
			var _c$10 = memo(() => {
				return !!family()?.children?.length;
			});
			return () => {
				var _v$172, _v$173, _v$174;
				return _c$10() ? (_v$172 = ssrHydrationKey(), _v$173 = escape(For(new _P$9(family, (child) => {
					var _lv$13, _v$175, _v$176, _v$177, _v$178, _v$179, _v$180, _v$181, _v$182, _v$183;
					return _v$175 = ssrHydrationKey(), _v$176 = scope(() => {
						return escape(child.firstName);
					}), _v$177 = scope(() => {
						return escape(child.lastName);
					}), _v$178 = scope(() => {
						return escape(formatDate(child.dateOfBirth));
					}), _v$179 = scope((() => {
						var _c$35 = memo(() => {
							return !!child.allergies;
						});
						return () => {
							var _v$184, _v$185;
							return _c$35() ? (_v$184 = ssrHydrationKey(), _v$185 = scope(() => {
								return escape(child.allergies);
							}), ssr(_tmpl$39, _v$184, ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem"), ssrStyleProperty("color:", "#c53030"), _v$185)) : void 0;
						};
					})()), _v$180 = scope((() => {
						var _c$36 = memo(() => {
							return !!child.medications;
						});
						return () => {
							var _v$186, _v$187;
							return _c$36() ? (_v$186 = ssrHydrationKey(), _v$187 = scope(() => {
								return escape(child.medications);
							}), ssr(_tmpl$40, _v$186, ssrStyleProperties("margin-top:", "0.25rem", "font-size:", "0.875rem"), ssrStyleProperty("color:", "var(--color-text)"), _v$187)) : void 0;
						};
					})()), _v$181 = scope((() => {
						var _c$37 = memo(() => {
							return !!child.specialNeeds;
						});
						return () => {
							var _v$188, _v$189;
							return _c$37() ? (_v$188 = ssrHydrationKey(), _v$189 = scope(() => {
								return escape(child.specialNeeds);
							}), ssr(_tmpl$41, _v$188, ssrStyleProperties("margin-top:", "0.25rem", "font-size:", "0.875rem"), ssrStyleProperty("color:", "var(--color-text)"), _v$189)) : void 0;
						};
					})()), _v$182 = () => {
						return escape(_lv$13 = `/families/${params.id}/children/${child.id}/edit`, true);
					}, _v$183 = () => {
						return ssrLinkClaim({ href: _lv$13 });
					}, ssr(_tmpl$38, _v$175, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between"), ssrStyleProperties("margin-bottom:", "0.5rem", "color:", "var(--color-text)"), _v$176, _v$177, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$178, _v$179, _v$180, _v$181, _v$182, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem", "height:", "fit-content"), _v$183);
				}))), ssr(_tmpl$14, _v$172, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$173)) : (_v$174 = ssrHydrationKey(), ssr(_tmpl$37, _v$174, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})()), _v$27 = scope(() => {
			return escape(filteredSessions().length);
		}), _v$28 = () => {
			return escape(_lv$5 = `/families/${params.id}/schedules/new`, true);
		}, _v$29 = () => {
			return ssrLinkClaim({ href: _lv$5 });
		}, _v$30 = escape(ListToolbar(new _P$10(allSessions, filteredSessions, sessionList, "Search child, service, or status", [{
			param: "status",
			label: "Status",
			options: SESSION_STATUS_OPTIONS
		}], [{
			value: "date",
			label: "Date"
		}, {
			value: "status",
			label: "Status"
		}]))), _v$31 = scope((() => {
			var _c$11 = memo(() => {
				return !!filteredSessions().length;
			});
			return () => {
				var _v$190, _v$191;
				return _c$11() ? (_v$190 = ssrHydrationKey(), _v$191 = escape(For(new _P$12(filteredSessions, (session) => {
					var _v$192, _v$193, _v$194, _v$195, _v$196;
					return _v$192 = ssrHydrationKey(), _v$193 = scope(() => {
						return escape(formatDateTime(session.scheduledStart));
					}), _v$194 = scope((() => {
						var _c$38 = memo(() => {
							return !!caregiver();
						});
						return () => {
							return _c$38() ? escape(formatCaregiverName(caregiver())) : "—";
						};
					})()), _v$195 = scope(() => {
						return escape(session.children.length);
					}), _v$196 = escape(SessionStatusBadge(new _P$11(session))), ssr(_tmpl$43, _v$192, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$193, ssrStyleProperty("padding:", "0.75rem"), _v$194, ssrStyleProperty("padding:", "0.75rem"), _v$195, ssrStyleProperty("padding:", "0.75rem"), _v$196);
				}))), ssr(_tmpl$42, _v$190, ssrStyleProperty("overflow-x:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), _v$191)) : escape(EmptyState(new _P$13(allSessions, () => sessionList.clearFilters())));
			};
		})()), _v$32 = scope(() => {
			return escape(filteredPayments().length);
		}), _v$33 = () => {
			return escape(_lv$6 = `/payments?family=${params.id}&record=1`, true);
		}, _v$34 = () => {
			return ssrLinkClaim({ href: _lv$6 });
		}, _v$35 = escape(ListToolbar(new _P$14(allPayments, filteredPayments, paymentList, "Search invoice, method, notes, or status", [{
			value: "date",
			label: "Date"
		}, {
			value: "amount",
			label: "Amount"
		}]))), _v$36 = scope((() => {
			var _c$12 = memo(() => {
				return !!filteredPayments().length;
			});
			return () => {
				var _v$197, _v$198;
				return _c$12() ? (_v$197 = ssrHydrationKey(), _v$198 = escape(For(new _P$16(filteredPayments, (payment) => {
					var _v$199, _v$200, _v$201, _v$202, _v$203, _v$204;
					return _v$199 = ssrHydrationKey(), _v$200 = scope(() => {
						return escape(formatDate(payment.createdAt));
					}), _v$201 = scope(() => {
						return escape(formatMoneyDisplay(payment.amount));
					}), _v$202 = scope(() => {
						return escape(payment.method || "N/A");
					}), _v$203 = escape(PaymentStatusBadge(new _P$15(payment))), _v$204 = scope(() => {
						return escape(payment.invoiceNumber || "-");
					}), ssr(_tmpl$45, _v$199, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$200, ssrStyleProperties("padding:", "0.75rem", "font-weight:", "600"), _v$201, ssrStyleProperty("padding:", "0.75rem"), _v$202, ssrStyleProperty("padding:", "0.75rem"), _v$203, ssrStyleProperties("padding:", "0.75rem", "font-size:", "0.875rem"), _v$204);
				}))), ssr(_tmpl$44, _v$197, ssrStyleProperty("overflow-x:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), _v$198)) : escape(EmptyState(new _P$17(allPayments, () => paymentList.clearFilters())));
			};
		})()), ssr(_tmpl$, _v$, ssrLinkClaim(_lk$), _v$2, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "margin-bottom:", "1rem", "color:", "var(--color-text)"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(250px, 1fr))", "gap:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$3, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$4, _v$5, _v$6, _v$7, _v$8, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$9, _v$10, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$11, _v$12, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$13, ssrLinkClaim(_lk$2), _g$, _g$, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#805ad5", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem", "font-weight:", "600"), _v$16, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$17, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#805ad5", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem", "font-weight:", "600"), _v$18, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$19, _v$20, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$21, _v$22, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$23, _v$24, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$25, _v$26, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$27, _v$28, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$29, _v$30, _v$31, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$32, _v$33, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$34, _v$35, _v$36);
	},
	enumerable: true,
	configurable: true
};
function _P$18(_p35, _p36, _p37, _p38, _p39, _p40, _p41, _p42, _p43, _p44, _p45, _p46, _p47, _p48, _p49) {
	this[_m$] = _p35;
	this[_m$2] = _p36;
	this[_m$3] = _p37;
	this[_m$4] = _p38;
	this[_m$5] = _p39;
	this[_m$6] = _p40;
	this[_m$7] = _p41;
	this[_m$8] = _p42;
	this[_m$9] = _p43;
	this[_m$10] = _p44;
	this[_m$11] = _p45;
	this[_m$12] = _p46;
	this[_m$13] = _p47;
	this[_m$14] = _p48;
	this[_m$15] = _p49;
	Object.defineProperty(this, "when", _d$24);
	Object.defineProperty(this, "fallback", _d$25);
	Object.defineProperty(this, "children", _d$26);
}
_P$18.prototype = Object.prototype;
var _d$27 = {
	get() {
		const showInviteModal = this[_m$];
		return !!showInviteModal();
	},
	enumerable: true,
	configurable: true
};
var _d$28 = {
	get() {
		const showInviteModal = this[_m$];
		var _v$37, _v$38, _v$39;
		return [(_v$37 = ssrHydrationKey(), ssr(_tmpl$2, _v$37, ssrStyleProperties("margin-bottom:", "1.5rem", "color:", "var(--color-text-muted)", "font-size:", "0.875rem"))), (_v$38 = ssrHydrationKey(), _v$39 = () => {
			return ssrAttribute("value", escape(showInviteModal(), true));
		}, ssr(_tmpl$3, _v$38, _v$39, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.75rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("display:", "flex", "gap:", "1rem", "justify-content:", "flex-end"), ssrStyleProperties("padding:", "0.75rem 1.5rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600"), ssrStyleProperties("padding:", "0.75rem 1.5rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600")))];
	},
	enumerable: true,
	configurable: true
};
function _P$19(_p50, _p51, _p52) {
	this[_m$] = _p50;
	Object.defineProperty(this, "open", _d$27);
	this.title = _p51;
	this.onClose = _p52;
	Object.defineProperty(this, "children", _d$28);
}
_P$19.prototype = Object.prototype;
var _d$29 = {
	get() {
		const showScheduleDialog = this[_m$];
		const selectedSchedule = this[_m$2];
		return memo(() => {
			return showScheduleDialog() === "view";
		})() && selectedSchedule();
	},
	enumerable: true,
	configurable: true
};
var _d$30 = {
	get() {
		const selectedSchedule = this[_m$2];
		var _v$40, _v$41, _v$42, _v$43, _v$44, _v$45, _v$46, _v$47, _v$48, _v$49, _v$50, _v$51, _v$52;
		return _v$40 = ssrHydrationKey(), _v$41 = scope(() => {
			return escape(selectedSchedule()?.service.name);
		}), _v$42 = scope(() => {
			return escape(selectedSchedule()?.recurrence);
		}), _v$43 = scope(() => {
			return escape((selectedSchedule()?.daysOfWeek ?? []).join(", "));
		}), _v$44 = scope(() => {
			return escape(selectedSchedule()?.startTime);
		}), _v$45 = scope(() => {
			return escape(selectedSchedule()?.endTime);
		}), _v$46 = (() => {
			var _c$13 = memo(() => {
				return !!selectedSchedule()?.hourlyRate;
			});
			return () => {
				return _c$13() ? `$${escape(selectedSchedule()?.hourlyRate)}` : "Service default";
			};
		})(), _v$47 = scope(() => {
			return escape(selectedSchedule()?.children.map((c) => `${c.firstName} ${c.lastName}`).join(", ") || "None");
		}), _v$48 = scope((() => {
			var _c$14 = memo(() => {
				return !!selectedSchedule()?.startDate;
			});
			return () => {
				return _c$14() ? escape(formatDateLocal(selectedSchedule().startDate)) : escape(selectedSchedule()?.startDate);
			};
		})()), _v$49 = scope((() => {
			var _c$15 = memo(() => {
				return !!selectedSchedule()?.endDate;
			});
			return () => {
				var _v$205, _v$206;
				return _c$15() ? (_v$205 = ssrHydrationKey(), _v$206 = scope((() => {
					var _c$39 = memo(() => {
						return !!selectedSchedule()?.endDate;
					});
					return () => {
						return _c$39() ? escape(formatDateLocal(selectedSchedule().endDate)) : escape(selectedSchedule()?.endDate);
					};
				})()), ssr(_tmpl$46, _v$205, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$206)) : void 0;
			};
		})()), _v$50 = () => {
			return selectedSchedule()?.isActive ? "Active" : "Inactive";
		}, _v$51 = scope(() => {
			return escape(selectedSchedule()?.careSessions);
		}), _v$52 = scope((() => {
			var _c$16 = memo(() => {
				return !!selectedSchedule()?.notes;
			});
			return () => {
				var _v$207, _v$208;
				return _c$16() ? (_v$207 = ssrHydrationKey(), _v$208 = scope(() => {
					return escape(selectedSchedule()?.notes);
				}), ssr(_tmpl$47, _v$207, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("margin:", "0.25rem 0 0 0", "color:", "var(--color-text-muted)"), _v$208)) : void 0;
			};
		})()), ssr(_tmpl$4, _v$40, ssrStyleProperties("display:", "grid", "gap:", "1rem", "margin-bottom:", "1.5rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$41, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$42, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$43, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$44, _v$45, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$46, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$47, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$48, _v$49, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$50, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$51, _v$52, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#805ad5", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600"), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-border)", "color:", "var(--color-text)", "border:", "none", "border-radius:", "4px", "cursor:", "pointer"));
	},
	enumerable: true,
	configurable: true
};
function _P$20(_p53, _p54) {
	this[_m$] = _p53;
	this[_m$2] = _p54;
	Object.defineProperty(this, "when", _d$29);
	Object.defineProperty(this, "children", _d$30);
}
_P$20.prototype = Object.prototype;
var _d$31 = {
	get() {
		const services = this[_m$];
		return services();
	},
	enumerable: true,
	configurable: true
};
function _P$21(_p55, _p56) {
	this[_m$] = _p55;
	Object.defineProperty(this, "each", _d$31);
	this.children = _p56;
}
_P$21.prototype = Object.prototype;
var _d$32 = {
	get() {
		const children = this[_m$];
		return children();
	},
	enumerable: true,
	configurable: true
};
function _P$22(_p57, _p58) {
	this[_m$] = _p57;
	Object.defineProperty(this, "each", _d$32);
	this.children = _p58;
}
_P$22.prototype = Object.prototype;
var _d$33 = {
	get() {
		const showScheduleDialog = this[_m$];
		return showScheduleDialog() === "create" || showScheduleDialog() === "edit";
	},
	enumerable: true,
	configurable: true
};
var _d$34 = {
	get() {
		const showScheduleDialog = this[_m$];
		const selectedScheduleId = this[_m$2];
		const selectedSchedule = this[_m$3];
		const services = this[_m$4];
		const children = this[_m$5];
		const createScheduleSubmission = this[_m$6];
		const updateScheduleSubmission = this[_m$7];
		const params = this[_m$8];
		var _v$53, _v$54, _v$57, _s$, _v$59, _s$2, _v$60, _v$64, _v$68, _g$2, _v$71, _v$55, _v$56, _v$58, _v$61, _v$62, _v$63, _v$65, _v$66, _v$67;
		return _v$53 = ssrHydrationKey(), _v$54 = () => {
			return ssrAttribute("action", showScheduleDialog() === "create" ? escape(createCareSchedule, true) : escape(updateCareSchedule, true));
		}, _v$57 = scope((() => {
			var _c$17 = memo(() => {
				return showScheduleDialog() === "edit";
			});
			return () => {
				var _v$209, _v$210;
				return _c$17() ? (_v$209 = ssrHydrationKey(), _v$210 = () => {
					return ssrAttribute("value", escape(selectedScheduleId(), true));
				}, ssr(_tmpl$48, _v$209, _v$210)) : void 0;
			};
		})()), _s$ = ssrSelect(selectedSchedule()?.serviceId || ""), _v$59 = ssrIn(_s$, () => {
			return escape(For(new _P$21(services, (service) => {
				var _v$211, _v$213, _v$214, _v$212;
				return _v$211 = ssrHydrationKey(), _v$213 = () => {
					return ssrOption(service.id);
				}, _v$214 = scope(() => {
					return escape(service.name);
				}), _v$212 = () => {
					return ssrAttribute("value", escape(service.id, true));
				}, ssr(_tmpl$49, _v$211, _v$212, _v$213, _v$214);
			})));
		}), _s$2 = ssrSelect(selectedSchedule()?.recurrence || "WEEKLY"), _v$60 = escape(For({
			each: [
				"MONDAY",
				"TUESDAY",
				"WEDNESDAY",
				"THURSDAY",
				"FRIDAY",
				"SATURDAY",
				"SUNDAY"
			],
			children: (day) => {
				var _v$215, _v$217, _v$216;
				return _v$215 = ssrHydrationKey(), _v$217 = scope(() => {
					return escape(day.slice(0, 3));
				}), _v$216 = () => {
					return ssrAttribute("checked", escape((selectedSchedule()?.daysOfWeek ?? []).includes(day), true));
				}, ssr(_tmpl$50, _v$215, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.25rem"), ssrAttribute("value", escape(day, true)), _v$216, ssrStyleProperty("font-size:", "0.875rem"), _v$217);
			}
		})), _v$64 = escape(For(new _P$22(children, (child) => {
			var _v$218, _v$221, _v$222, _v$219, _v$220;
			return _v$218 = ssrHydrationKey(), _v$221 = scope(() => {
				return escape(child.firstName);
			}), _v$222 = scope(() => {
				return escape(child.lastName);
			}), _v$219 = () => {
				return ssrAttribute("value", escape(child.id, true));
			}, _v$220 = () => {
				return ssrAttribute("checked", escape(selectedSchedule()?.children.some((c) => c.id === child.id), true));
			}, ssr(_tmpl$51, _v$218, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem"), _v$219, _v$220, _v$221, _v$222);
		}))), _v$68 = () => {
			return escape(selectedSchedule()?.notes || "");
		}, _g$2 = ssrGroup(() => {
			return [ssrAttribute("disabled", escape(createScheduleSubmission.pending || updateScheduleSubmission.pending, true)), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#805ad5", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", createScheduleSubmission.pending || updateScheduleSubmission.pending ? "not-allowed" : "pointer", "opacity:", createScheduleSubmission.pending || updateScheduleSubmission.pending ? "0.6" : "1", "font-weight:", "600")];
		}, 2), _v$71 = (() => {
			var _c$18 = memo(() => {
				return !!(createScheduleSubmission.pending || updateScheduleSubmission.pending);
			});
			return () => {
				return _c$18() ? "Saving..." : showScheduleDialog() === "create" ? "Create Schedule" : "Save Changes";
			};
		})(), _v$55 = () => {
			return ssrAttribute("value", escape(params.id, true));
		}, _v$56 = () => {
			return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).getTimezoneOffset(), true) * -1);
		}, _v$58 = () => {
			return ssrAttribute("value", escape(selectedSchedule()?.name || "", true));
		}, _v$61 = () => {
			return ssrAttribute("value", escape(selectedSchedule()?.startTime || "09:00", true));
		}, _v$62 = () => {
			return ssrAttribute("value", escape(selectedSchedule()?.endTime || "17:00", true));
		}, _v$63 = () => {
			return ssrAttribute("value", escape(selectedSchedule()?.hourlyRate || "", true));
		}, _v$65 = () => {
			return ssrAttribute("value", selectedSchedule()?.startDate ? escape(selectedSchedule().startDate.toString().split("T")[0], true) : "");
		}, _v$66 = () => {
			return ssrAttribute("value", selectedSchedule()?.endDate ? escape(selectedSchedule().endDate.toString().split("T")[0], true) : "");
		}, _v$67 = () => {
			return ssrAttribute("checked", escape(selectedSchedule()?.isActive ?? true, true));
		}, ssr(_tmpl$5, _v$53, _v$54, _v$55, _v$56, _v$57, ssrStyleProperties("display:", "grid", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$58, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrOption("", _s$), _v$59, ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrOption("ONCE", _s$2), ssrOption("WEEKLY", _s$2), ssrOption("BIWEEKLY", _s$2), ssrOption("MONTHLY", _s$2), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(4, 1fr)", "gap:", "0.5rem"), _v$60, ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$61, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$62, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$63, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$64, ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$65, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$66, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem"), _v$67, ssrStyleProperties("font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-family:", "inherit"), _v$68, ssrStyleProperties("display:", "flex", "gap:", "1rem", "justify-content:", "flex-end", "margin-top:", "1.5rem"), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-border)", "color:", "var(--color-text)", "border:", "none", "border-radius:", "4px", "cursor:", "pointer"), _g$2, _g$2, _v$71);
	},
	enumerable: true,
	configurable: true
};
function _P$23(_p59, _p60, _p61, _p62, _p63, _p64, _p65, _p66) {
	this[_m$] = _p59;
	this[_m$2] = _p60;
	this[_m$3] = _p61;
	this[_m$4] = _p62;
	this[_m$5] = _p63;
	this[_m$6] = _p64;
	this[_m$7] = _p65;
	this[_m$8] = _p66;
	Object.defineProperty(this, "when", _d$33);
	Object.defineProperty(this, "children", _d$34);
}
_P$23.prototype = Object.prototype;
var _d$35 = {
	get() {
		const showScheduleDialog = this[_m$];
		return !!showScheduleDialog();
	},
	enumerable: true,
	configurable: true
};
var _d$36 = {
	get() {
		const scheduleDialogTitle = this[_m$2];
		return scheduleDialogTitle();
	},
	enumerable: true,
	configurable: true
};
var _d$37 = {
	get() {
		const showScheduleDialog = this[_m$];
		const selectedSchedule = this[_m$3];
		const selectedScheduleId = this[_m$4];
		const services = this[_m$5];
		const children = this[_m$6];
		const createScheduleSubmission = this[_m$7];
		const updateScheduleSubmission = this[_m$8];
		const params = this[_m$9];
		return [Show(new _P$20(showScheduleDialog, selectedSchedule)), Show(new _P$23(showScheduleDialog, selectedScheduleId, selectedSchedule, services, children, createScheduleSubmission, updateScheduleSubmission, params))];
	},
	enumerable: true,
	configurable: true
};
function _P$24(_p67, _p68, _p69, _p70, _p71, _p72, _p73, _p74, _p75, _p76, _p77) {
	this[_m$] = _p67;
	this[_m$2] = _p68;
	this[_m$3] = _p69;
	this[_m$4] = _p70;
	this[_m$5] = _p71;
	this[_m$6] = _p72;
	this[_m$7] = _p73;
	this[_m$8] = _p74;
	this[_m$9] = _p75;
	Object.defineProperty(this, "open", _d$35);
	Object.defineProperty(this, "title", _d$36);
	this.maxWidth = _p76;
	this.onClose = _p77;
	Object.defineProperty(this, "children", _d$37);
}
_P$24.prototype = Object.prototype;
var _d$38 = {
	get() {
		const showGenerateDialog = this[_m$];
		return showGenerateDialog();
	},
	enumerable: true,
	configurable: true
};
var _d$39 = {
	get() {
		const generateSessionsSubmission = this[_m$2];
		const generateScheduleId = this[_m$3];
		var _v$72, _v$73, _g$3, _v$77, _v$74;
		return [(_v$72 = ssrHydrationKey(), ssr(_tmpl$6, _v$72, ssrStyleProperties("color:", "var(--color-text-muted)", "margin-bottom:", "1.5rem"))), (_v$73 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
			return [ssrAttribute("disabled", escape(generateSessionsSubmission.pending, true)), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", generateSessionsSubmission.pending ? "not-allowed" : "pointer", "opacity:", generateSessionsSubmission.pending ? "0.6" : "1", "font-weight:", "600")];
		}, 2), _v$77 = () => {
			return generateSessionsSubmission.pending ? "Generating..." : "Generate Sessions";
		}, _v$74 = () => {
			return ssrAttribute("value", escape(generateScheduleId(), true));
		}, ssr(_tmpl$7, _v$73, ssrAttribute("action", escape(generateSessionsFromSchedule, true)), _v$74, ssrStyleProperties("display:", "grid", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "gap:", "1rem", "justify-content:", "flex-end", "margin-top:", "1.5rem"), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-border)", "color:", "var(--color-text)", "border:", "none", "border-radius:", "4px", "cursor:", "pointer"), _g$3, _g$3, _v$77))];
	},
	enumerable: true,
	configurable: true
};
function _P$25(_p78, _p79, _p80, _p81, _p82) {
	this[_m$] = _p78;
	this[_m$2] = _p79;
	this[_m$3] = _p80;
	Object.defineProperty(this, "open", _d$38);
	this.title = _p81;
	this.onClose = _p82;
	Object.defineProperty(this, "children", _d$39);
}
_P$25.prototype = Object.prototype;
var _d$40 = {
	get() {
		const family = this[_m$];
		const params = this[_m$2];
		const upcomingSessions = this[_m$3];
		const formatDateTime = this[_m$4];
		const allSessions = this[_m$5];
		const schedules = this[_m$6];
		const familyMembers = this[_m$7];
		const getRelationshipLabel = this[_m$8];
		const formatDate = this[_m$9];
		const filteredSessions = this[_m$10];
		const sessionList = this[_m$11];
		const caregiver = this[_m$12];
		const filteredPayments = this[_m$13];
		const allPayments = this[_m$14];
		const paymentList = this[_m$15];
		const showInviteModal = this[_m$16];
		const setShowInviteModal = this[_m$17];
		const showScheduleDialog = this[_m$18];
		const scheduleDialogTitle = this[_m$19];
		const selectedSchedule = this[_m$20];
		const selectedScheduleId = this[_m$21];
		const services = this[_m$22];
		const children = this[_m$23];
		const createScheduleSubmission = this[_m$24];
		const updateScheduleSubmission = this[_m$25];
		const closeScheduleDialog = this[_m$26];
		const showGenerateDialog = this[_m$27];
		const generateSessionsSubmission = this[_m$28];
		const generateScheduleId = this[_m$29];
		const closeGenerateDialog = this[_m$30];
		return [
			Show(new _P$18(family, params, upcomingSessions, formatDateTime, allSessions, schedules, familyMembers, getRelationshipLabel, formatDate, filteredSessions, sessionList, caregiver, filteredPayments, allPayments, paymentList)),
			Dialog(new _P$19(showInviteModal, "Create App Access", () => setShowInviteModal(null))),
			Dialog(new _P$24(showScheduleDialog, scheduleDialogTitle, selectedSchedule, selectedScheduleId, services, children, createScheduleSubmission, updateScheduleSubmission, params, "800px", closeScheduleDialog)),
			Dialog(new _P$25(showGenerateDialog, generateSessionsSubmission, generateScheduleId, "Generate Sessions", closeGenerateDialog))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$26(_p83, _p84, _p85, _p86, _p87, _p88, _p89, _p90, _p91, _p92, _p93, _p94, _p95, _p96, _p97, _p98, _p99, _p100, _p101, _p102, _p103, _p104, _p105, _p106, _p107, _p108, _p109, _p110, _p111, _p112) {
	this[_m$] = _p83;
	this[_m$2] = _p84;
	this[_m$3] = _p85;
	this[_m$4] = _p86;
	this[_m$5] = _p87;
	this[_m$6] = _p88;
	this[_m$7] = _p89;
	this[_m$8] = _p90;
	this[_m$9] = _p91;
	this[_m$10] = _p92;
	this[_m$11] = _p93;
	this[_m$12] = _p94;
	this[_m$13] = _p95;
	this[_m$14] = _p96;
	this[_m$15] = _p97;
	this[_m$16] = _p98;
	this[_m$17] = _p99;
	this[_m$18] = _p100;
	this[_m$19] = _p101;
	this[_m$20] = _p102;
	this[_m$21] = _p103;
	this[_m$22] = _p104;
	this[_m$23] = _p105;
	this[_m$24] = _p106;
	this[_m$25] = _p107;
	this[_m$26] = _p108;
	this[_m$27] = _p109;
	this[_m$28] = _p110;
	this[_m$29] = _p111;
	this[_m$30] = _p112;
	Object.defineProperty(this, "children", _d$40);
}
_P$26.prototype = Object.prototype;
function FamilyDetailPage() {
	const params = useParams();
	const { confirm } = useConfirm();
	const family = createMemo(() => getFamily(params.id));
	const familyMembers = createMemo(() => getFamilyMembers(params.id));
	const schedules = createMemo(() => getCareSchedules(params.id));
	const children = createMemo(() => getChildren(params.id));
	const services = createMemo(() => getServices());
	const caregiver = createMemo(() => getUser());
	const sessionList = useListQuery({
		prefix: "sessions",
		sort: "date",
		dir: "desc"
	});
	const paymentList = useListQuery({
		prefix: "payments",
		sort: "date",
		dir: "desc"
	});
	const allSessions = () => family()?.careSessions ?? [];
	const filteredSessions = () => {
		const rows = allSessions().filter((session) => {
			if (sessionList.status() && session.status !== sessionList.status()) return false;
			return matchesQuery(sessionList.q(), sessionSearchParts(session));
		});
		const field = sessionList.sort() === "status" ? "status" : "date";
		const dir = sessionList.dir();
		return [...rows].sort((a, b) => {
			if (field === "status") return compareStatus(a.status, b.status, dir, SESSION_STATUS_ORDER);
			return compareSort(new Date(a.scheduledStart).getTime(), new Date(b.scheduledStart).getTime(), dir);
		});
	};
	const upcomingSessions = () => {
		const start = /* @__PURE__ */ new Date();
		start.setHours(0, 0, 0, 0);
		return allSessions().filter((session) => new Date(session.scheduledStart) >= start && session.status !== "CANCELLED");
	};
	const allPayments = () => family()?.payments ?? [];
	const filteredPayments = () => {
		const rows = allPayments().filter((payment) => matchesQuery(paymentList.q(), paymentSearchParts(payment)));
		const field = paymentList.sort() === "amount" ? "amount" : "date";
		const dir = paymentList.dir();
		return [...rows].sort((a, b) => {
			if (field === "amount") return compareSort(moneyNumber(a.amount), moneyNumber(b.amount), dir);
			return compareSort(new Date(a.paidDate || a.createdAt).getTime(), new Date(b.paidDate || b.createdAt).getTime(), dir);
		});
	};
	const [showInviteModal, setShowInviteModal] = createSignal(null);
	const [showScheduleDialog, setShowScheduleDialog] = createSignal(null);
	const [selectedScheduleId, setSelectedScheduleId] = createSignal(null);
	const [showGenerateDialog, setShowGenerateDialog] = createSignal(false);
	const [generateScheduleId, setGenerateScheduleId] = createSignal(null);
	const createScheduleSubmission = useSubmission(createCareSchedule);
	const updateScheduleSubmission = useSubmission(updateCareSchedule);
	useSubmission(deleteCareSchedule);
	const generateSessionsSubmission = useSubmission(generateSessionsFromSchedule);
	const selectedSchedule = () => {
		if (!selectedScheduleId()) return null;
		return schedules()?.find((s) => s.id === selectedScheduleId());
	};
	const closeScheduleDialog = () => {
		setShowScheduleDialog(null);
		setSelectedScheduleId(null);
	};
	const closeGenerateDialog = () => {
		setShowGenerateDialog(false);
		setGenerateScheduleId(null);
	};
	const scheduleDialogTitle = () => {
		const mode = showScheduleDialog();
		if (mode === "view") return selectedSchedule()?.name ?? "Schedule Details";
		if (mode === "create") return "Create New Schedule";
		if (mode === "edit") return "Edit Schedule";
		return "Schedule";
	};
	const formatDate = (date) => {
		return new Date(date).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric"
		});
	};
	const formatDateTime = (date) => {
		return new Date(date).toLocaleString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
			hour: "numeric",
			minute: "2-digit"
		});
	};
	const getRelationshipLabel = (rel) => {
		return rel.replace(/_/g, " ").split(" ").map((w) => w.charAt(0) + w.slice(1).toLowerCase()).join(" ");
	};
	return PageContent(new _P$26(family, params, upcomingSessions, formatDateTime, allSessions, schedules, familyMembers, getRelationshipLabel, formatDate, filteredSessions, sessionList, caregiver, filteredPayments, allPayments, paymentList, showInviteModal, setShowInviteModal, showScheduleDialog, scheduleDialogTitle, selectedSchedule, selectedScheduleId, services, children, createScheduleSubmission, updateScheduleSubmission, closeScheduleDialog, showGenerateDialog, generateSessionsSubmission, generateScheduleId, closeGenerateDialog));
}
//#endregion
export { FamilyDetailPage as default };
