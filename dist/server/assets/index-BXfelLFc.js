import { at as useParams } from "./auth-CBj-FR_V.js";
import { Q as SessionStatusBadge, Ut as getChild, Xt as PageHeader, Yt as PageContent } from "../server.js";
import { escape, memo, scope, ssr, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, Show } from "solid-js";
//#region src/routes/families/[id]/children/[childId]/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family</wa-button>"
];
var _tmpl$2 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">Basic Information</h2><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><div><strong class=\"wa-color-text-quiet\">Date of Birth:</strong><p>",
	"</p></div><div><strong class=\"wa-color-text-quiet\">Age:</strong><p><!--$-->",
	"<!--/--> years old</p></div><!--$-->",
	"<!--/--></div></div></wa-card>"
];
var _tmpl$3 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">School Information</h2><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div></wa-card>"
];
var _tmpl$4 = [
	"<wa-callout",
	" variant=\"danger\"><div class=\"wa-stack wa-gap-s\"><h2 class=\"wa-heading-m\">Medical Information</h2><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></wa-callout>"
];
var _tmpl$5 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-s\"><h2 class=\"wa-heading-l\">Additional Notes</h2><p>",
	"</p></div></wa-card>"
];
var _tmpl$6 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">Recent Care Sessions (<!--$-->",
	"<!--/-->)</h2><!--$-->",
	"<!--/--></div></wa-card>"
];
var _tmpl$7 = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading child details...</div>"
];
var _tmpl$8 = [
	"<wa-button",
	" href=\"",
	"\" variant=\"brand\" appearance=\"filled\">Edit Child</wa-button>"
];
var _tmpl$9 = [
	"<div",
	"><strong class=\"wa-color-text-quiet\">Gender:</strong><p>",
	"</p></div>"
];
var _tmpl$10 = [
	"<div",
	"><strong class=\"wa-color-text-quiet\">School:</strong><p>",
	"</p></div>"
];
var _tmpl$11 = [
	"<div",
	"><strong class=\"wa-color-text-quiet\">Grade:</strong><p>",
	"</p></div>"
];
var _tmpl$12 = [
	"<div",
	"><strong class=\"wa-color-text-quiet\">Teacher:</strong><p>",
	"</p></div>"
];
var _tmpl$13 = [
	"<div",
	"><strong>Allergies:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$14 = [
	"<div",
	"><strong>Medications:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$15 = [
	"<div",
	"><strong>Special Needs:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$16 = [
	"<div",
	" style=\"",
	"\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Date/Time</th><th style=\"",
	"\">Duration</th><th style=\"",
	"\">Status</th></tr></thead><tbody>",
	"</tbody></table></div>"
];
var _tmpl$17 = [
	"<p",
	" class=\"wa-color-text-quiet\" style=\"",
	"\">No care sessions recorded yet.</p>"
];
var _tmpl$18 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td></tr>"
];
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _m$4 = Symbol();
var _m$5 = Symbol();
var _d$ = {
	get() {
		const child = this[_m$];
		return `${child()?.firstName} ${child()?.lastName}`;
	},
	enumerable: true,
	configurable: true
};
var _d$2 = {
	get() {
		const params = this[_m$2];
		var _v$21 = ssrHydrationKey(), _v$22 = () => {
			return `/families/${escape(params.id, true)}/children/${escape(params.childId, true)}/edit`;
		};
		return ssr(_tmpl$8, _v$21, _v$22);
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
		const child = this[_m$];
		return child()?.schoolName || child()?.schoolGrade || child()?.schoolTeacher;
	},
	enumerable: true,
	configurable: true
};
var _d$4 = {
	get() {
		const child = this[_m$];
		var _v$7, _v$8, _v$9, _v$10;
		return _v$7 = ssrHydrationKey(), _v$8 = scope((() => {
			var _c$4 = memo(() => {
				return !!child()?.schoolName;
			});
			return () => {
				var _v$25, _v$26;
				return _c$4() ? (_v$25 = ssrHydrationKey(), _v$26 = scope(() => {
					return escape(child()?.schoolName);
				}), ssr(_tmpl$10, _v$25, _v$26)) : void 0;
			};
		})()), _v$9 = scope((() => {
			var _c$5 = memo(() => {
				return !!child()?.schoolGrade;
			});
			return () => {
				var _v$27, _v$28;
				return _c$5() ? (_v$27 = ssrHydrationKey(), _v$28 = scope(() => {
					return escape(child()?.schoolGrade);
				}), ssr(_tmpl$11, _v$27, _v$28)) : void 0;
			};
		})()), _v$10 = scope((() => {
			var _c$6 = memo(() => {
				return !!child()?.schoolTeacher;
			});
			return () => {
				var _v$29, _v$30;
				return _c$6() ? (_v$29 = ssrHydrationKey(), _v$30 = scope(() => {
					return escape(child()?.schoolTeacher);
				}), ssr(_tmpl$12, _v$29, _v$30)) : void 0;
			};
		})()), ssr(_tmpl$3, _v$7, ssrStyleProperty("--min-column-size:", "200px"), _v$8, _v$9, _v$10);
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3) {
	this[_m$] = _p3;
	Object.defineProperty(this, "when", _d$3);
	Object.defineProperty(this, "children", _d$4);
}
_P$2.prototype = Object.prototype;
var _d$5 = {
	get() {
		const child = this[_m$];
		return child()?.allergies || child()?.medications || child()?.specialNeeds;
	},
	enumerable: true,
	configurable: true
};
var _d$6 = {
	get() {
		const child = this[_m$];
		var _v$11, _v$12, _v$13, _v$14;
		return _v$11 = ssrHydrationKey(), _v$12 = scope((() => {
			var _c$7 = memo(() => {
				return !!child()?.allergies;
			});
			return () => {
				var _v$31, _v$32;
				return _c$7() ? (_v$31 = ssrHydrationKey(), _v$32 = scope(() => {
					return escape(child()?.allergies);
				}), ssr(_tmpl$13, _v$31, _v$32)) : void 0;
			};
		})()), _v$13 = scope((() => {
			var _c$8 = memo(() => {
				return !!child()?.medications;
			});
			return () => {
				var _v$33, _v$34;
				return _c$8() ? (_v$33 = ssrHydrationKey(), _v$34 = scope(() => {
					return escape(child()?.medications);
				}), ssr(_tmpl$14, _v$33, _v$34)) : void 0;
			};
		})()), _v$14 = scope((() => {
			var _c$9 = memo(() => {
				return !!child()?.specialNeeds;
			});
			return () => {
				var _v$35, _v$36;
				return _c$9() ? (_v$35 = ssrHydrationKey(), _v$36 = scope(() => {
					return escape(child()?.specialNeeds);
				}), ssr(_tmpl$15, _v$35, _v$36)) : void 0;
			};
		})()), ssr(_tmpl$4, _v$11, _v$12, _v$13, _v$14);
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p4) {
	this[_m$] = _p4;
	Object.defineProperty(this, "when", _d$5);
	Object.defineProperty(this, "children", _d$6);
}
_P$3.prototype = Object.prototype;
var _d$7 = {
	get() {
		const child = this[_m$];
		return child()?.notes;
	},
	enumerable: true,
	configurable: true
};
var _d$8 = {
	get() {
		const child = this[_m$];
		var _v$15, _v$16;
		return _v$15 = ssrHydrationKey(), _v$16 = scope(() => {
			return escape(child()?.notes);
		}), ssr(_tmpl$5, _v$15, _v$16);
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p5) {
	this[_m$] = _p5;
	Object.defineProperty(this, "when", _d$7);
	Object.defineProperty(this, "children", _d$8);
}
_P$4.prototype = Object.prototype;
var _d$9 = {
	get() {
		return this[_m$].status;
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p6) {
	this[_m$] = _p6;
	Object.defineProperty(this, "status", _d$9);
}
_P$5.prototype = Object.prototype;
var _d$10 = {
	get() {
		const child = this[_m$];
		return child()?.careSessions;
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p7, _p8) {
	this[_m$] = _p7;
	Object.defineProperty(this, "each", _d$10);
	this.children = _p8;
}
_P$6.prototype = Object.prototype;
var _d$11 = {
	get() {
		const child = this[_m$];
		const params = this[_m$2];
		const formatDate = this[_m$3];
		const calculateAge = this[_m$4];
		const formatDateTime = this[_m$5];
		return memo(() => {
			var _v$, _v$2, _v$3, _v$4, _v$5, _v$6, _v$17, _v$18, _v$19, _v$20;
			return memo(() => {
				return !!child();
			})() ? [
				(_v$ = ssrHydrationKey(), _v$2 = () => {
					return `/families/${escape(params.id, true)}`;
				}, ssr(_tmpl$, _v$, _v$2)),
				PageHeader(new _P$(child, params)),
				(_v$3 = ssrHydrationKey(), _v$4 = scope((() => {
					var _c$ = memo(() => {
						return !!child()?.dateOfBirth;
					});
					return () => {
						return _c$() ? escape(formatDate(child().dateOfBirth)) : escape(child()?.dateOfBirth);
					};
				})()), _v$5 = scope((() => {
					var _c$2 = memo(() => {
						return !!child()?.dateOfBirth;
					});
					return () => {
						return _c$2() ? escape(calculateAge(child().dateOfBirth)) : escape(child()?.dateOfBirth);
					};
				})()), _v$6 = scope((() => {
					var _c$3 = memo(() => {
						return !!child()?.gender;
					});
					return () => {
						var _v$23, _v$24;
						return _c$3() ? (_v$23 = ssrHydrationKey(), _v$24 = scope(() => {
							return escape(child()?.gender?.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase()));
						}), ssr(_tmpl$9, _v$23, _v$24)) : void 0;
					};
				})()), ssr(_tmpl$2, _v$3, ssrStyleProperty("--min-column-size:", "200px"), _v$4, _v$5, _v$6)),
				Show(new _P$2(child)),
				Show(new _P$3(child)),
				Show(new _P$4(child)),
				(_v$17 = ssrHydrationKey(), _v$18 = scope(() => {
					return escape(child()?.careSessions?.length || 0);
				}), _v$19 = scope((() => {
					var _c$10 = memo(() => {
						return !!child()?.careSessions?.length;
					});
					return () => {
						var _v$37, _v$38, _v$39;
						return _c$10() ? (_v$37 = ssrHydrationKey(), _v$38 = escape(For(new _P$6(child, (session) => {
							var _v$40, _v$41, _v$42, _v$43;
							return _v$40 = ssrHydrationKey(), _v$41 = scope(() => {
								return escape(formatDateTime(session.scheduledStart));
							}), _v$42 = (() => {
								var _c$11 = memo(() => {
									return !!session.scheduledEnd;
								});
								return () => {
									return _c$11() ? `${escape(Math.round((new Date(session.scheduledEnd).getTime() - new Date(session.scheduledStart).getTime()) / 36e5))} hours` : "N/A";
								};
							})(), _v$43 = escape(SessionStatusBadge(new _P$5(session))), ssr(_tmpl$18, _v$40, ssrStyleProperty("border-bottom:", "1px solid var(--wa-color-neutral-90)"), ssrStyleProperty("padding:", "var(--wa-space-s)"), _v$41, ssrStyleProperty("padding:", "var(--wa-space-s)"), _v$42, ssrStyleProperty("padding:", "var(--wa-space-s)"), _v$43);
						}))), ssr(_tmpl$16, _v$37, ssrStyleProperty("overflow-x:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("border-bottom:", "1px solid var(--wa-color-neutral-90)"), ssrStyleProperties("padding:", "var(--wa-space-s)", "text-align:", "left"), ssrStyleProperties("padding:", "var(--wa-space-s)", "text-align:", "left"), ssrStyleProperties("padding:", "var(--wa-space-s)", "text-align:", "left"), _v$38)) : (_v$39 = ssrHydrationKey(), ssr(_tmpl$17, _v$39, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-xl)")));
					};
				})()), ssr(_tmpl$6, _v$17, _v$18, _v$19))
			] : (_v$20 = ssrHydrationKey(), ssr(_tmpl$7, _v$20, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-2xl)")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p9, _p0, _p1, _p10, _p11) {
	this[_m$] = _p9;
	this[_m$2] = _p0;
	this[_m$3] = _p1;
	this[_m$4] = _p10;
	this[_m$5] = _p11;
	Object.defineProperty(this, "children", _d$11);
}
_P$7.prototype = Object.prototype;
function ChildDetailPage() {
	const params = useParams();
	const child = createMemo(() => getChild(params.childId));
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
	const calculateAge = (dateOfBirth) => {
		const today = /* @__PURE__ */ new Date();
		const birthDate = new Date(dateOfBirth);
		let age = today.getFullYear() - birthDate.getFullYear();
		const monthDiff = today.getMonth() - birthDate.getMonth();
		if (monthDiff < 0 || monthDiff === 0 && today.getDate() < birthDate.getDate()) age--;
		return age;
	};
	return PageContent(new _P$7(child, params, formatDate, calculateAge, formatDateTime));
}
//#endregion
export { ChildDetailPage as default };
