import { $t as getUser, Jt as setSetting, Kt as getDefaultHourlyRate, Xt as PageHeader, Yt as PageContent, nn as updateUser, qt as getDefaultPianoLessonRate, rn as useSubmission, tn as updatePassword } from "../server.js";
import { escape, memo, scope, ssr, ssrAttribute, ssrGroup, ssrHydrationKey, ssrStyleProperties, ssrStyleProperty } from "@solidjs/web";
import { Show, createEffect, createSignal } from "solid-js";
//#region src/routes/account.tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading account information...</div>"
];
var _tmpl$2 = [
	"<div",
	" class=\"wa-stack wa-gap-l\"><wa-card><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">Profile Information</h2><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name\" name=\"firstName\"",
	" placeholder=\"John\"></wa-input><wa-input label=\"Last Name\" name=\"lastName\"",
	" placeholder=\"Doe\"></wa-input></div><wa-input label=\"Email *\" name=\"email\" type=\"email\" required",
	" placeholder=\"john@example.com\"></wa-input><wa-input label=\"Phone\" name=\"phone\" type=\"tel\"",
	" placeholder=\"(555) 123-4567\"></wa-input><!--$-->",
	"<!--/--><wa-input label=\"Username\"",
	" disabled hint=\"Username cannot be changed\"></wa-input><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></div></wa-card><wa-card><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">Change Password</h2><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><wa-input label=\"Current Password *\" name=\"currentPassword\" type=\"password\" required placeholder=\"Enter current password\" password-toggle></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"New Password *\" name=\"newPassword\" type=\"password\" required placeholder=\"Enter new password\" password-toggle hint=\"Must be at least 6 characters\"></wa-input><wa-input label=\"Confirm New Password *\" name=\"confirmPassword\" type=\"password\" required placeholder=\"Confirm new password\" password-toggle></wa-input></div><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button type=\"submit\" variant=\"success\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></div></wa-card></div>"
];
var _tmpl$3 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">Business Settings</h2><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"key\" value=\"defaultHourlyRate\"><input type=\"hidden\" name=\"type\" value=\"number\"><wa-input label=\"Default Hourly Rate (per child)\" name=\"value\" type=\"number\" step=\"0.01\" min=\"0\"",
	" placeholder=\"0.00\" hint=\"This default rate will be used when creating sessions if no specific rate is provided. The rate is per child per hour.\"></wa-input><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\">Save Settings</wa-button></form><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"key\" value=\"defaultPianoLessonRate\"><input type=\"hidden\" name=\"type\" value=\"number\"><input type=\"hidden\" name=\"value\"",
	"><wa-input label=\"Default Piano Lesson Rate\" type=\"number\" step=\"0.01\" min=\"0\"",
	" placeholder=\"0.00\"></wa-input><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\">Save Piano Lesson Rate</wa-button></form><!--$-->",
	"<!--/--></div></wa-card>"
];
var _tmpl$4 = [
	"<wa-callout",
	"",
	">",
	"</wa-callout>"
];
var _m$ = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _m$4 = Symbol();
var _m$5 = Symbol();
var _m$6 = Symbol();
var _d$ = {
	get() {
		const user = this[_m$];
		return user();
	},
	enumerable: true,
	configurable: true
};
var _d$2 = {
	get() {
		var _v$ = ssrHydrationKey();
		return ssr(_tmpl$, _v$, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-2xl)"));
	},
	enumerable: true,
	configurable: true
};
function _P$(_p, _p2) {
	this[_m$] = _p;
	Object.defineProperty(this, "when", _d$);
	Object.defineProperty(this, "fallback", _d$2);
	this.children = _p2;
}
_P$.prototype = Object.prototype;
var _d$3 = {
	get() {
		const user = this[_m$];
		const hourlyRateValue = this[_m$2];
		const pianoLessonRateValue = this[_m$3];
		const settingSubmission = this[_m$4];
		const updateSubmission = this[_m$5];
		const passwordSubmission = this[_m$6];
		return [PageHeader({
			title: "Account Settings",
			description: "Manage your account information and password"
		}), Show(new _P$(user, (userData) => {
			var _v$2, _g$, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12, _v$13, _v$14;
			return _v$2 = ssrHydrationKey(), _g$ = ssrGroup(() => {
				return [
					ssrAttribute("value", escape(userData().firstName || "", true)),
					ssrAttribute("value", escape(userData().lastName || "", true)),
					ssrAttribute("value", escape(userData().email, true)),
					ssrAttribute("value", escape(userData().phone || "", true))
				];
			}, 4), _v$7 = scope((() => {
				var _c$ = memo(() => {
					return !!userData().isOwner;
				});
				return () => {
					var _v$15, _v$16, _v$18, _v$19, _v$17;
					return _c$() ? (_v$15 = ssrHydrationKey(), _v$16 = () => {
						return ssrAttribute("value", escape(hourlyRateValue(), true));
					}, _v$18 = () => {
						return ssrAttribute("value", escape(pianoLessonRateValue(), true));
					}, _v$19 = scope((() => {
						var _c$4 = memo(() => {
							return !!settingSubmission.result;
						});
						return () => {
							var _v$20, _v$21, _v$22;
							return _c$4() ? (_v$20 = ssrHydrationKey(), _v$21 = () => {
								return ssrAttribute("variant", settingSubmission.result instanceof Error ? "danger" : "success");
							}, _v$22 = scope((() => {
								var _c$5 = memo(() => {
									return settingSubmission.result instanceof Error;
								});
								return () => {
									return _c$5() ? escape(settingSubmission.result.message) : "Settings saved successfully";
								};
							})()), ssr(_tmpl$4, _v$20, _v$21, _v$22)) : void 0;
						};
					})()), _v$17 = () => {
						return ssrAttribute("value", escape(pianoLessonRateValue(), true));
					}, ssr(_tmpl$3, _v$15, ssrAttribute("action", escape(setSetting, true)), _v$16, ssrAttribute("action", escape(setSetting, true)), _v$17, _v$18, _v$19)) : void 0;
				};
			})()), _v$8 = () => {
				return ssrAttribute("value", escape(userData().username, true));
			}, _v$9 = scope((() => {
				var _c$2 = memo(() => {
					return !!updateSubmission.result;
				});
				return () => {
					var _v$23, _v$24, _v$25;
					return _c$2() ? (_v$23 = ssrHydrationKey(), _v$24 = () => {
						return ssrAttribute("variant", updateSubmission.result instanceof Error ? "danger" : "success");
					}, _v$25 = scope((() => {
						var _c$6 = memo(() => {
							return updateSubmission.result instanceof Error;
						});
						return () => {
							return _c$6() ? escape(updateSubmission.result.message) : "Profile updated successfully!";
						};
					})()), ssr(_tmpl$4, _v$23, _v$24, _v$25)) : void 0;
				};
			})()), _v$10 = () => {
				return ssrAttribute("disabled", escape(updateSubmission.pending || void 0, true));
			}, _v$11 = () => {
				return updateSubmission.pending ? "Saving..." : "Save Changes";
			}, _v$12 = scope((() => {
				var _c$3 = memo(() => {
					return !!passwordSubmission.result;
				});
				return () => {
					var _v$26, _v$27, _v$28;
					return _c$3() ? (_v$26 = ssrHydrationKey(), _v$27 = () => {
						return ssrAttribute("variant", passwordSubmission.result instanceof Error ? "danger" : "success");
					}, _v$28 = scope((() => {
						var _c$7 = memo(() => {
							return passwordSubmission.result instanceof Error;
						});
						return () => {
							return _c$7() ? escape(passwordSubmission.result.message) : "Password updated successfully!";
						};
					})()), ssr(_tmpl$4, _v$26, _v$27, _v$28)) : void 0;
				};
			})()), _v$13 = () => {
				return ssrAttribute("disabled", escape(passwordSubmission.pending || void 0, true));
			}, _v$14 = () => {
				return passwordSubmission.pending ? "Updating..." : "Update Password";
			}, ssr(_tmpl$2, _v$2, ssrAttribute("action", escape(updateUser, true)), ssrStyleProperty("--min-column-size:", "200px"), _g$, _g$, _g$, _g$, _v$7, _v$8, _v$9, ssrStyleProperty("justify-content:", "flex-end"), _v$10, _v$11, ssrAttribute("action", escape(updatePassword, true)), ssrStyleProperty("--min-column-size:", "200px"), _v$12, ssrStyleProperty("justify-content:", "flex-end"), _v$13, _v$14);
		}))];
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
	Object.defineProperty(this, "children", _d$3);
}
_P$2.prototype = Object.prototype;
function AccountPage() {
	const user = createMemo(() => getUser());
	const updateSubmission = useSubmission(updateUser);
	const passwordSubmission = useSubmission(updatePassword);
	const settingSubmission = useSubmission(setSetting);
	const defaultHourlyRate = createMemo(() => getDefaultHourlyRate());
	const defaultPianoLessonRate = createMemo(() => getDefaultPianoLessonRate());
	const [hourlyRateValue, setHourlyRateValue] = createSignal("");
	const [pianoLessonRateValue, setPianoLessonRateValue] = createSignal("");
	createEffect(() => {
		const rate = defaultHourlyRate();
		if (rate !== null && rate !== void 0) setHourlyRateValue(rate.toString());
	});
	createEffect(() => {
		const rate = defaultPianoLessonRate();
		if (rate !== null && rate !== void 0) setPianoLessonRateValue(rate.toString());
	});
	return PageContent(new _P$2(user, hourlyRateValue, pianoLessonRateValue, settingSubmission, updateSubmission, passwordSubmission));
}
//#endregion
export { AccountPage as default };
