import { B as createService, H as getService, V as getAllServices, W as updateService, Xt as PageHeader, Yt as PageContent, ht as formatMoneyDisplay, rn as useSubmission } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrLinkClaim, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { For, createEffect, createMemo, createSignal } from "solid-js";
//#region src/routes/reports/index.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<wa-tab-group",
	"><wa-tab slot=\"nav\" panel=\"reports\" active>Reports</wa-tab><wa-tab slot=\"nav\" panel=\"services\">Services</wa-tab><wa-tab-panel name=\"reports\"><div class=\"wa-grid wa-gap-l\" style=\"",
	"\"><wa-card><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-m\">Session reports</h2><p class=\"wa-body-s wa-color-text-quiet\">Search and filter incidents, meals, naps, and other notes by type and severity.</p><a href=\"/reports/activity\"",
	"><wa-button variant=\"brand\">View reports</wa-button></a></div></wa-card><wa-card><div class=\"wa-stack wa-gap-m\"><div style=\"",
	"\">&#128196;</div><h2 class=\"wa-heading-m\">Year-End Receipt Report</h2><p class=\"wa-body-s wa-color-text-quiet\">Generate detailed year-end reports for families including dates, children, hours worked, and money paid. Exportable to PDF.</p><a href=\"/reports/year-end\"",
	"><wa-button variant=\"brand\">View Report</wa-button></a></div></wa-card><wa-card><div class=\"wa-stack wa-gap-m\"><div style=\"",
	"\">&#128197;</div><h2 class=\"wa-heading-m\">Calendar View Report</h2><p class=\"wa-body-s wa-color-text-quiet\">View all care sessions in a calendar format for any month. Perfect for printing to show how busy you were.</p><a href=\"/reports/calendar\"",
	"><wa-button variant=\"brand\">View Report</wa-button></a></div></wa-card><wa-card><div class=\"wa-stack wa-gap-m\"><div style=\"",
	"\">&#128176;</div><h2 class=\"wa-heading-m\">Income Report (Gross & Net)</h2><p class=\"wa-body-s wa-color-text-quiet\">View gross income, expenses, and net income for your business. Breakdown by family and month. Exportable to PDF and CSV.</p><a href=\"/reports/income\"",
	"><wa-button variant=\"brand\">View Report</wa-button></a></div></wa-card></div></wa-tab-panel><wa-tab-panel name=\"services\"><div class=\"wa-stack wa-gap-l\"><header class=\"wa-flank wa-gap-m\"><div class=\"wa-stack wa-gap-xs\"><h2 class=\"wa-heading-l\">Services</h2><p class=\"wa-body-m wa-color-text-quiet\">Manage your service types and pricing</p></div><!--$-->",
	"<!--/--></header><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></wa-tab-panel></wa-tab-group>"
];
var _tmpl$2 = ["<wa-button", " variant=\"brand\">+ Add Service</wa-button>"];
var _tmpl$3 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-l\"><h2 class=\"wa-heading-m\">",
	"</h2><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><!--$-->",
	"<!--/--><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Service Name *\" id=\"name\" name=\"name\" type=\"text\" required placeholder=\"e.g., Childcare, Piano Lesson\"",
	"></wa-input><div class=\"wa-stack wa-gap-xs\"><wa-input",
	" id=\"code\" name=\"code\" type=\"text\" required",
	" placeholder=\"CHILDCARE\"",
	"></wa-input><!--$-->",
	"<!--/--></div></div><wa-textarea label=\"Description\" id=\"description\" name=\"description\" rows=\"2\" placeholder=\"Brief description of the service...\"",
	"></wa-textarea><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Default Hourly Rate ($)\" id=\"defaultHourlyRate\" name=\"defaultHourlyRate\" type=\"number\" step=\"0.01\" min=\"0\" placeholder=\"0.00\"",
	"></wa-input><wa-select label=\"Pricing Type *\" id=\"pricingType\" name=\"pricingType\" required",
	"><wa-option value=\"FLAT\">Flat Rate</wa-option><wa-option value=\"PER_CHILD\">Per Child</wa-option></wa-select><div class=\"wa-stack wa-gap-s\"><span class=\"wa-body-s wa-color-text-normal\" style=\"",
	"\">Options</span><wa-checkbox name=\"requiresChildren\" value=\"true\"",
	">Requires Children</wa-checkbox><!--$-->",
	"<!--/--></div></div><div class=\"wa-cluster wa-gap-s\"><wa-button type=\"submit\" variant=\"brand\"",
	">",
	"</wa-button><wa-button type=\"button\" appearance=\"outlined\">Cancel</wa-button></div></form></div></wa-card>"
];
var _tmpl$4 = [
	"<input",
	" type=\"hidden\" name=\"id\"",
	">"
];
var _tmpl$5 = ["<wa-callout", " variant=\"neutral\">Code cannot be changed after creation</wa-callout>"];
var _tmpl$6 = [
	"<wa-checkbox",
	" name=\"isActive\" value=\"true\"",
	">Active</wa-checkbox>"
];
var _tmpl$7 = [
	"<p",
	" class=\"wa-body-m wa-color-text-quiet\" style=\"",
	"\">Loading services...</p>"
];
var _tmpl$8 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\">",
	"</div></wa-card>"
];
var _tmpl$9 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\" style=\"",
	"\"><p class=\"wa-body-m wa-color-text-quiet\">No services yet.</p><wa-button variant=\"brand\">Create Your First Service</wa-button></div></wa-card>"
];
var _tmpl$10 = [
	"<wa-card",
	"><div class=\"wa-flank wa-gap-m\"><div class=\"wa-stack wa-gap-s\" style=\"",
	"\"><div class=\"wa-cluster wa-gap-s\"><h3 class=\"wa-heading-s\">",
	"</h3><wa-tag variant=\"brand\" appearance=\"filled-outlined\">",
	"</wa-tag><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-l\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div><wa-button appearance=\"outlined\">Edit</wa-button></div></wa-card>"
];
var _tmpl$11 = ["<wa-tag", " variant=\"warning\" appearance=\"filled-outlined\">Per Child</wa-tag>"];
var _tmpl$12 = [
	"<p",
	" class=\"wa-body-s wa-color-text-quiet\">",
	"</p>"
];
var _tmpl$13 = [
	"<span",
	" class=\"wa-body-s wa-color-text-quiet\"><strong class=\"wa-color-text-normal\">Rate:</strong> <!--$-->",
	"<!--/-->/hr<!--$-->",
	"<!--/--></span>"
];
var _tmpl$14 = ["<span", " class=\"wa-body-s wa-color-text-quiet\"><strong class=\"wa-color-text-normal\">Requires:</strong> Children</span>"];
var _lk$ = { href: "/reports/activity" };
var _lk$2 = { href: "/reports/year-end" };
var _lk$3 = { href: "/reports/calendar" };
var _lk$4 = { href: "/reports/income" };
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _m$4 = Symbol();
var _m$5 = Symbol();
var _m$6 = Symbol();
var _d$ = {
	get() {
		const allServices = this[_m$];
		return allServices();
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
		const showCreateForm = this[_m$];
		const editingServiceId = this[_m$2];
		const editingService = this[_m$3];
		const createSubmission = this[_m$4];
		const updateSubmission = this[_m$5];
		const allServices = this[_m$6];
		var _v$, _v$2, _v$3, _v$4;
		return [PageHeader({
			title: "Reports",
			description: "Manage services and generate reports for your business."
		}), (_v$ = ssrHydrationKey(), _v$2 = scope((() => {
			var _c$ = memo(() => {
				return !!(!showCreateForm() && editingServiceId() === null);
			});
			return () => {
				var _v$5;
				return _c$() ? (_v$5 = ssrHydrationKey(), ssr(_tmpl$2, _v$5)) : void 0;
			};
		})()), _v$3 = scope((() => {
			var _c$2 = memo(() => {
				return !!(showCreateForm() || editingServiceId() !== null);
			});
			return () => {
				var _v$6, _v$7, _v$8, _v$9, _g$2, _v$14, _v$15, _g$, _v$18, _v$19, _v$20, _v$21;
				return _c$2() ? (_v$6 = ssrHydrationKey(), _v$7 = () => {
					return editingServiceId() ? "Edit Service" : "Create New Service";
				}, _v$8 = () => {
					return ssrAttribute("action", editingServiceId() ? escape(updateService, true) : escape(createService, true));
				}, _v$9 = scope((() => {
					var _c$4 = memo(() => {
						return !!editingServiceId();
					});
					return () => {
						var _v$22, _v$23;
						return _c$4() ? (_v$22 = ssrHydrationKey(), _v$23 = () => {
							return ssrAttribute("value", escape(editingServiceId(), true));
						}, ssr(_tmpl$4, _v$22, _v$23)) : void 0;
					};
				})()), _g$2 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(editingService()?.name || "", true)),
						ssrAttribute("label", editingServiceId() ? "Code *" : "Code * (e.g., CHILDCARE)"),
						ssrAttribute("disabled", escape(!!editingServiceId() || void 0, true)),
						ssrAttribute("value", escape(editingService()?.code || "", true))
					];
				}, 4), _v$14 = scope((() => {
					var _c$5 = memo(() => {
						return !!editingServiceId();
					});
					return () => {
						var _v$24;
						return _c$5() ? (_v$24 = ssrHydrationKey(), ssr(_tmpl$5, _v$24)) : void 0;
					};
				})()), _v$15 = () => {
					return ssrAttribute("value", escape(editingService()?.description || "", true));
				}, _g$ = ssrGroup(() => {
					return [ssrAttribute("value", escape(editingService()?.defaultHourlyRate?.toString() || "", true)), ssrAttribute("value", escape(editingService()?.pricingType || "FLAT", true))];
				}, 2), _v$18 = () => {
					return ssrAttribute("checked", escape(editingService()?.requiresChildren || void 0, true));
				}, _v$19 = scope((() => {
					var _c$6 = memo(() => {
						return !!editingServiceId();
					});
					return () => {
						var _v$25, _v$26;
						return _c$6() ? (_v$25 = ssrHydrationKey(), _v$26 = () => {
							return ssrAttribute("checked", escape(editingService()?.isActive !== false || void 0, true));
						}, ssr(_tmpl$6, _v$25, _v$26)) : void 0;
					};
				})()), _v$20 = () => {
					return ssrAttribute("disabled", escape(createSubmission.pending || updateSubmission.pending || void 0, true));
				}, _v$21 = (() => {
					var _c$7 = memo(() => {
						return !!(createSubmission.pending || updateSubmission.pending);
					});
					return () => {
						return _c$7() ? "Saving..." : editingServiceId() ? "Update Service" : "Create Service";
					};
				})(), ssr(_tmpl$3, _v$6, _v$7, _v$8, _v$9, ssrStyleProperty("--min-column-size:", "16rem"), _g$2, _g$2, _g$2, _g$2, _v$14, _v$15, ssrStyleProperty("--min-column-size:", "14rem"), _g$, _g$, ssrStyleProperty("font-weight:", "600"), _v$18, _v$19, _v$20, _v$21)) : void 0;
			};
		})()), _v$4 = scope((() => {
			var _c$3 = memo(() => {
				return !!allServices();
			});
			return () => {
				var _v$27;
				return _c$3() ? escape(memo(() => {
					var _v$28, _v$29, _v$30;
					return memo(() => {
						return !!allServices()?.length;
					})() ? (_v$28 = ssrHydrationKey(), _v$29 = escape(For(new _P$(allServices, (service) => {
						var _v$31, _v$32, _v$33, _v$34, _v$35, _v$36, _v$37;
						return _v$31 = ssrHydrationKey(), _v$32 = scope(() => {
							return escape(service.name);
						}), _v$33 = scope(() => {
							return escape(service.code);
						}), _v$34 = scope((() => {
							var _c$8 = memo(() => {
								return service.pricingType === "PER_CHILD";
							});
							return () => {
								var _v$38;
								return _c$8() ? (_v$38 = ssrHydrationKey(), ssr(_tmpl$11, _v$38)) : void 0;
							};
						})()), _v$35 = scope((() => {
							var _c$9 = memo(() => {
								return !!service.description;
							});
							return () => {
								var _v$39, _v$40;
								return _c$9() ? (_v$39 = ssrHydrationKey(), _v$40 = scope(() => {
									return escape(service.description);
								}), ssr(_tmpl$12, _v$39, _v$40)) : void 0;
							};
						})()), _v$36 = scope((() => {
							var _c$10 = memo(() => {
								return !!service.defaultHourlyRate;
							});
							return () => {
								var _v$41, _v$42, _v$43;
								return _c$10() ? (_v$41 = ssrHydrationKey(), _v$42 = scope(() => {
									return escape(formatMoneyDisplay(service.defaultHourlyRate));
								}), _v$43 = () => {
									return service.pricingType === "PER_CHILD" && " per child";
								}, ssr(_tmpl$13, _v$41, _v$42, _v$43)) : void 0;
							};
						})()), _v$37 = scope((() => {
							var _c$11 = memo(() => {
								return !!service.requiresChildren;
							});
							return () => {
								var _v$44;
								return _c$11() ? (_v$44 = ssrHydrationKey(), ssr(_tmpl$14, _v$44)) : void 0;
							};
						})()), ssr(_tmpl$10, _v$31, ssrStyleProperty("flex:", "1"), _v$32, _v$33, _v$34, _v$35, _v$36, _v$37);
					}))), ssr(_tmpl$8, _v$28, _v$29)) : (_v$30 = ssrHydrationKey(), ssr(_tmpl$9, _v$30, ssrStyleProperty("text-align:", "center")));
				})) : (_v$27 = ssrHydrationKey(), ssr(_tmpl$7, _v$27, ssrStyleProperties("text-align:", "center", "padding:", "3rem")));
			};
		})()), ssr(_tmpl$, _v$, ssrStyleProperty("--min-column-size:", "18rem"), ssrLinkClaim(_lk$), ssrStyleProperty("font-size:", "2rem"), ssrLinkClaim(_lk$2), ssrStyleProperty("font-size:", "2rem"), ssrLinkClaim(_lk$3), ssrStyleProperty("font-size:", "2rem"), ssrLinkClaim(_lk$4), _v$2, _v$3, _v$4))];
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p3, _p4, _p5, _p6, _p7, _p8) {
	this[_m$] = _p3;
	this[_m$2] = _p4;
	this[_m$3] = _p5;
	this[_m$4] = _p6;
	this[_m$5] = _p7;
	this[_m$6] = _p8;
	Object.defineProperty(this, "children", _d$2);
}
_P$2.prototype = Object.prototype;
function Reports() {
	const allServices = createMemo(() => getAllServices());
	const createSubmission = useSubmission(createService);
	const updateSubmission = useSubmission(updateService);
	const [showCreateForm, setShowCreateForm] = createSignal(false);
	const [editingServiceId, setEditingServiceId] = createSignal(null);
	const editingService = createMemo(() => {
		const id = editingServiceId();
		return id ? getService(id) : null;
	});
	createEffect(() => {
		if (createSubmission.result && !(createSubmission.result instanceof Error) || updateSubmission.result && !(updateSubmission.result instanceof Error)) {
			setShowCreateForm(false);
			setEditingServiceId(null);
			window.location.reload();
		}
	});
	return PageContent(new _P$2(showCreateForm, editingServiceId, editingService, createSubmission, updateSubmission, allServices));
}
//#endregion
export { Reports as default };
