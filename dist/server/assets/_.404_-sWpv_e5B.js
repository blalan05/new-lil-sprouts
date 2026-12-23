import { Xt as PageHeader, Yt as PageContent } from "../server.js";
import { escape, ssr, ssrHydrationKey, ssrStyleProperties } from "@solidjs/web";
//#region src/routes/[...404].tsx?pick=default&pick=$css&lang.tsx
var _tmpl$ = [
	"<div",
	" class=\"wa-stack wa-gap-l\" style=\"",
	"\"><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"/\" variant=\"brand\" appearance=\"filled\">Back to Dashboard</wa-button><wa-button type=\"button\" appearance=\"outlined\">Go Back</wa-button></div></div>"
];
var _d$ = {
	get() {
		var _v$, _v$2;
		return _v$ = ssrHydrationKey(), _v$2 = escape(PageHeader({
			title: "Page Not Found",
			description: "That page doesn't exist or may have moved."
		})), ssr(_tmpl$, _v$, ssrStyleProperties("text-align:", "center", "margin-top:", "var(--wa-space-2xl)"), _v$2, ssrStyleProperties("justify-content:", "center", "flex-wrap:", "wrap"));
	},
	enumerable: true,
	configurable: true
};
function _P$(_p) {
	this.narrow = _p;
	Object.defineProperty(this, "children", _d$);
}
_P$.prototype = Object.prototype;
function NotFound() {
	return PageContent(new _P$(true));
}
//#endregion
export { NotFound as default };
