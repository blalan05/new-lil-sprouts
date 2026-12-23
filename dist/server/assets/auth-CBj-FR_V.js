import { REVALIDATE_HEADER, clearFlashCookie, delegateEvents, dispatchAsInteraction, getHydrationWriter, getRequestEvent, getServerFunctionMetadata, getServerFunctionRPC, hasFlashCookie, hasServerLinkState, isResponseEnvelope, isServer, isServerFunction, redirect, registerElementClaim, setLinkClaim, takeHydrationValue } from "@solidjs/web";
import { $TRACK, DEV, NotReadyError, OBSERVE, action, createComponent, createContext, createMemo, createRenderEffect, createSignal, getObserver, getOwner, isHydratable, isHydrating, onCleanup, onSettled, runWithOwner, untrack, useContext } from "solid-js";
import { REDIRECT_HEADER, createServerReference, decodeRedirectHeaderValue, decodeResponsePayload, parseServerFunctionActionUrl, subscribeFlightData } from "@solidjs/web/server-functions";
import { config } from "dotenv";
import { resolve } from "path";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import { Pool } from "pg";
import { existsSync } from "fs";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { createCookie } from "@remix-run/cookie";
import * as v from "valibot";
//#region node_modules/.pnpm/@solidjs+router@2.0.0-next._e182ae2e07538822a572988b1ebe0890/node_modules/@solidjs/router/dist/utils.js
var hasSchemeRegex = /^(?:[a-z0-9]+:)?\/\//i;
var trimPathRegex = /^\/+|(\/)\/+$/g;
var mockBase = "http://sr";
function normalizePath(path, omitSlash = false) {
	const s = path.replace(trimPathRegex, "$1");
	return s ? omitSlash || /^[?#]/.test(s) ? s : "/" + s : "";
}
/**
* Pathname stripped of search/hash and trailing slash, percent-encoded the
* way `URL` (and so `location.pathname`) reports it, lowercased — the form
* link matching compares. Raw and encoded spellings (`/café`, `/caf%C3%A9`)
* meet; escapes are never decoded, so `%2F` is not a path separator.
*/
var comparablePath = (path) => new URL(mockBase + normalizePath(path.split(/[?#]/, 1)[0])).pathname.toLowerCase().replace(/\/$/, "");
/**
* Whether a URL pathname is the router's base path or under it, on a segment
* boundary: base `/app` covers `/app`, `/app/` and `/app/x`, not `/apple`.
* Case-insensitive; no base (`""` or `/`) covers every path.
*/
function isUnderBase(pathname, base) {
	const b = base.toLowerCase().replace(/\/+$/, "");
	const p = pathname.toLowerCase();
	return !b || !p || p === b || p.startsWith(b + "/");
}
/** A query string as an order-independent comparable string. */
var comparableQuery = (search) => {
	const params = new URLSearchParams(search);
	params.sort();
	return params.toString();
};
/**
* The link-state rule shared by claimed anchors and `useLinkState`, bound to
* a location so links matched against the same one share its parse. The
* returned matcher takes a link's already-resolved target (path, optional
* query and hash):
*
* - `current` — same pathname and same query (parameter order and hash aside)
* - `active` — same pathname or one under it; the router's root (`base`, or
*   `/` without one) only matches exactly, since it is a prefix of every
*   page. `end` makes every link exact-only.
*/
function linkMatcher({ pathname, search }, base, end) {
	const loc = comparablePath(pathname);
	const root = comparablePath(base);
	return (target) => {
		if (target === void 0) return {
			active: false,
			current: false
		};
		const path = comparablePath(target);
		const exact = loc === path;
		const hashless = target.split("#", 1)[0];
		const q = hashless.indexOf("?");
		return {
			active: exact || !end && path !== "" && path !== root && loc.startsWith(path + "/"),
			current: exact && comparableQuery(search) === comparableQuery(q < 0 ? "" : hashless.slice(q))
		};
	};
}
function resolvePath(base, path, from) {
	if (hasSchemeRegex.test(path)) return;
	const basePath = normalizePath(base);
	const fromPath = from && normalizePath(from);
	let result = "";
	if (!fromPath || path.startsWith("/")) result = basePath;
	else if (fromPath.toLowerCase().indexOf(basePath.toLowerCase()) !== 0) result = basePath + fromPath;
	else result = fromPath;
	return (result || "/") + normalizePath(path, !result);
}
function invariant(value, message) {
	if (value == null) throw new Error(message);
	return value;
}
function joinPaths(from, to) {
	return normalizePath(from).replace(/\/*(\*.*)?$/g, "") + normalizePath(to);
}
/** Run a Standard Schema synchronously — the only mode search params support. */
function validateSearch(schema, raw) {
	const outcome = schema["~standard"].validate(raw);
	if (outcome instanceof Promise) throw new Error("Async Standard Schema validation is not supported for search params");
	return outcome;
}
function extractSearchParams(url) {
	const params = Object.create(null);
	url.searchParams.forEach((value, key) => {
		if (key in params) {
			if (Array.isArray(params[key])) params[key].push(value);
			else params[key] = [params[key], value];
		} else params[key] = value;
	});
	return { ...params };
}
function createMatcher(path, partial, matchFilters) {
	const [pattern, splat] = path.split("/*", 2);
	const segments = pattern.split("/").filter(Boolean);
	const len = segments.length;
	return (location) => {
		const locSegments = location.split("/");
		if (locSegments[0] === "") locSegments.shift();
		if (locSegments.length && locSegments[locSegments.length - 1] === "") locSegments.pop();
		if (locSegments.includes("")) return null;
		const lenDiff = locSegments.length - len;
		if (lenDiff < 0 || lenDiff > 0 && splat === void 0 && !partial) return null;
		const match = {
			path: len ? "" : "/",
			params: {}
		};
		const filters = matchFilters;
		for (let i = 0; i < len; i++) {
			const segment = segments[i];
			const dynamic = segment[0] === ":";
			const locSegment = dynamic ? locSegments[i] : locSegments[i].toLowerCase();
			const key = dynamic ? segment.slice(1) : segment.toLowerCase();
			let value;
			if (dynamic && matchSegment(value = decodeParam(locSegment), filters?.[key])) match.params[key] = value;
			else if (dynamic || !matchSegment(locSegment, key)) return null;
			match.path += `/${locSegment}`;
		}
		if (splat) {
			const remainder = lenDiff ? locSegments.slice(-lenDiff).map(decodeParam).join("/") : "";
			if (matchSegment(remainder, filters?.[splat])) match.params[splat] = remainder;
			else return null;
		}
		return match;
	};
}
var decodeParam = (segment) => {
	try {
		return decodeURIComponent(segment);
	} catch {
		return segment;
	}
};
var matchSegment = (input, filter) => filter === void 0 || (typeof filter === "function" ? filter(input) : Array.isArray(filter) ? filter.includes(input) : filter instanceof RegExp ? filter.test(input) : filter === input);
function scoreRoute(route) {
	const [pattern, splat] = route.pattern.split("/*", 2);
	const segments = pattern.split("/").filter(Boolean);
	return segments.reduce((score, segment) => score + (segment.startsWith(":") ? 2 : 3), segments.length - (splat === void 0 ? 0 : 1));
}
function createMemoObject(fn) {
	const map = /* @__PURE__ */ new Map();
	const owner = getOwner();
	return new Proxy({}, {
		get(_, property) {
			if (!map.has(property)) runWithOwner(owner, () => map.set(property, createMemo(() => fn()[property])));
			return map.get(property)();
		},
		getOwnPropertyDescriptor() {
			return {
				enumerable: true,
				configurable: true
			};
		},
		ownKeys() {
			return Reflect.ownKeys(fn());
		},
		has(_, property) {
			return property in fn();
		}
	});
}
function mergeSearchString(search, params) {
	const merged = new URLSearchParams(search);
	Object.entries(params).forEach(([key, value]) => {
		if (value == null || value === "" || value instanceof Array && !value.length) merged.delete(key);
		else if (value instanceof Array) {
			merged.delete(key);
			value.forEach((v) => {
				merged.append(key, String(v));
			});
		} else merged.set(key, String(value));
	});
	const s = merged.toString();
	return s ? `?${s}` : "";
}
function expandOptionals(pattern) {
	let match = /(\/?\:[^\/]+)\?/.exec(pattern);
	if (!match) return [pattern];
	let prefix = pattern.slice(0, match.index);
	let suffix = pattern.slice(match.index + match[0].length);
	const prefixes = [prefix, prefix += match[1]];
	while (match = /^(\/\:[^\/]+)\?/.exec(suffix)) {
		prefixes.push(prefix += match[1]);
		suffix = suffix.slice(match[0].length);
	}
	return expandOptionals(suffix).reduce((results, expansion) => [...results, ...prefixes.map((p) => p + expansion)], []);
}
function setFunctionName(obj, value) {
	Object.defineProperty(obj, "name", {
		value,
		writable: false,
		configurable: false
	});
	return obj;
}
//#endregion
//#region node_modules/.pnpm/@solidjs+router@2.0.0-next._e182ae2e07538822a572988b1ebe0890/node_modules/@solidjs/router/dist/claims.js
/**
* Claimed forms are handed to this slot instead of the claims importing the
* action module: the action side installs it on first action creation (see
* data/action.ts), where form `aria-busy` state lives, so an app that never
* creates an action never pulls the data layer in through its claims.
*/
var formClaim;
function setFormClaimHandler(handler) {
	formClaim = handler;
}
/**
* The compiler claims every `a[href]` and `form[action]` at creation, and the
* runtime re-claims on `href`/`action` writes and after a server-component
* morph changes the element. Forms go to the action layer's slot above, which
* re-applies `aria-busy` while their action is in flight. This consumer gives each router-managed anchor the link-state
* vocabulary without a wrapper component:
*
* - `aria-current="page"` — the location matches the link exactly, query
*   included (parameter order aside)
* - `data-active` — pathname exact or prefix match (the router's root, its
*   base path, exact only)
* - `data-pending` — the link is the target of an in-flight navigation;
*   opt-in through `createRouter({ links: pendingLinks })`. Without the
*   plugin, claims never read pending state and the sweep does not track it.
*
* The matching rule is `linkMatcher`, shared with `useLinkState`. The router
* only touches an `aria-current` it wrote itself: one the author set (a
* stepper's `"step"`, a static `"page"`) is left in place, current or not.
*
* Elements are claimed at creation, so late mounts (`<Show>`, `<For>`,
* portals) are correct immediately. One render effect (owned by the router)
* subscribes to the location and sweeps a registry of claimed anchors —
* anchors themselves carry no reactive machinery, just a registry entry
* removed by their creating owner's cleanup. State is applied once at claim
* so it is correct before the next navigation; re-claims (an `href` write)
* are the same one-shot untracked refresh, reading the element's current
* `href` from the DOM.
*/
function setupLinkClaims(router, explicitLinks, links) {
	const basePath = router.base.path();
	const plugin = links && links(router, basePath);
	const serverState = hasServerLinkState();
	const claimed = /* @__PURE__ */ new WeakMap();
	const registry = /* @__PURE__ */ new Set();
	function isSvg(el) {
		return el.namespaceURI === "http://www.w3.org/2000/svg";
	}
	/** The anchor's resolved URL when the router manages it, else `undefined`. */
	function managedUrl(a) {
		if (explicitLinks && !a.hasAttribute("link")) return;
		const svg = isSvg(a);
		return managedLinkUrl({
			href: svg ? a.href.baseVal : a.getAttribute("href"),
			target: svg ? a.target.baseVal : a.target,
			rel: a.getAttribute("rel"),
			download: a.hasAttribute("download"),
			link: true
		}, false, document.baseURI, window.location.origin, basePath);
	}
	const match = locationMatcher(router, basePath);
	function linkState(a) {
		router.location;
		const routing = plugin && plugin.track();
		const url = managedUrl(a);
		const target = url && url.pathname + url.search;
		const { active, current } = match(target);
		return {
			active,
			pending: !!routing && plugin.pending(target),
			current
		};
	}
	function apply(a, rec, { active, pending, current }) {
		active ? a.setAttribute("data-active", "") : a.removeAttribute("data-active");
		if (plugin) pending ? a.setAttribute("data-pending", "") : a.removeAttribute("data-pending");
		const value = a.getAttribute("aria-current");
		if (rec.owned && value !== null && value !== "page") rec.owned = false;
		else if (current) {
			if (value === null) {
				a.setAttribute("aria-current", "page");
				rec.owned = true;
			}
		} else if (rec.owned) {
			if (value !== null) a.removeAttribute("aria-current");
			rec.owned = false;
		}
	}
	const refresh = (a, rec) => untrack(() => apply(a, rec, linkState(a)));
	createRenderEffect(() => (router.location.pathname, router.location.search, plugin && plugin.track()), () => registry.forEach((a) => refresh(a, claimed.get(a))), { transparent: true });
	onCleanup(registerElementClaim((node) => {
		const name = node.nodeName.toUpperCase();
		if (name === "FORM") return formClaim && formClaim(node);
		if (name !== "A") return;
		const a = node;
		const existing = claimed.get(a);
		if (existing) return refresh(a, existing);
		const hydrating = serverState && isHydrating();
		const rec = { owned: (hydrating || serverState && a.isConnected) && a.getAttribute("aria-current") === "page" && a.hasAttribute("data-active") };
		claimed.set(a, rec);
		if (getOwner()) {
			registry.add(a);
			onCleanup(() => registry.delete(a));
		}
		if (!hydrating || !rec.owned && a.getAttribute("aria-current") !== null) refresh(a, rec);
	}));
}
/** A link's resolved URL when the router manages it, else `undefined`. */
function managedLinkUrl(a, explicitLinks, page, origin, basePath) {
	if (explicitLinks && !a.link || a.target || !a.href || a.download) return;
	if (a.rel && a.rel.split(/\s+/).includes("external")) return;
	let url;
	try {
		url = new URL(a.href, page);
	} catch {
		return;
	}
	if (url.origin !== origin || !isUnderBase(url.pathname, basePath)) return;
	return url;
}
/** Matches targets against the router's location, sharing its parse until it changes. */
function locationMatcher(router, basePath) {
	let matched;
	let match;
	return (target) => {
		const location = router.location;
		const key = location.pathname + location.search;
		if (key !== matched) {
			matched = key;
			match = linkMatcher(location, basePath);
		}
		return match(target);
	};
}
var attr = (v) => v == null || v === false ? null : v === true ? "" : String(v);
/** Server link handler: marks anchors by the client's rule, resolved against `page`. */
function setupServerLinkClaims(router, explicitLinks, page) {
	const basePath = router.base.path();
	const match = locationMatcher(router, basePath);
	setLinkClaim((attrs) => {
		const url = managedLinkUrl({
			href: attr(attrs.href),
			target: attr(attrs.target) || "",
			rel: attr(attrs.rel),
			download: attr(attrs.download) !== null,
			link: attr(attrs.link) !== null
		}, explicitLinks, page, page.origin, basePath);
		if (!url) return "";
		const { active, current } = match(url.pathname + url.search);
		return current ? " data-active aria-current=\"page\"" : active ? " data-active" : "";
	});
}
//#endregion
//#region node_modules/.pnpm/@solidjs+router@2.0.0-next._e182ae2e07538822a572988b1ebe0890/node_modules/@solidjs/router/dist/data/events.js
var formHandler;
function setRouterFormHandler(handler) {
	formHandler = handler;
}
/**
* Link preload strategies reach route preloading through this slot instead
* of the event wiring importing it: a strategy installs it when it runs (see
* preload.ts), so an app with no strategy and no `usePreloadRoute` never
* ships route preloading.
*/
var linkPreloader;
function setupNativeEvents({ preload, explicitLinks = false, actionBase = "/_server" } = {}) {
	return (router) => {
		const basePath = router.base.path();
		const navigateFromRoute = router.navigatorFactory(router.base);
		function isSvg(el) {
			return el.namespaceURI === "http://www.w3.org/2000/svg";
		}
		function handleAnchor(evt) {
			if (evt.defaultPrevented || evt.button !== 0 || evt.metaKey || evt.altKey || evt.ctrlKey || evt.shiftKey) return;
			return findAnchor(evt);
		}
		function findAnchor(evt) {
			const a = evt.composedPath().find((el) => el instanceof Node && el.nodeName.toUpperCase() === "A");
			const url = a && anchorUrl(a);
			return url && [a, url];
		}
		/** The anchor's URL when the router manages it, else `undefined`. */
		function anchorUrl(a) {
			if (explicitLinks && !a.hasAttribute("link")) return;
			const svg = isSvg(a);
			const href = svg ? a.href.baseVal : a.href;
			if ((svg ? a.target.baseVal : a.target) || !href && !a.hasAttribute("state")) return;
			const rel = (a.getAttribute("rel") || "").split(/\s+/);
			if (a.hasAttribute("download") || rel.includes("external")) return;
			const url = svg ? new URL(href, document.baseURI) : new URL(href);
			if (url.protocol !== "https:" && url.protocol !== "http:") return;
			if (url.origin !== window.location.origin || !isUnderBase(url.pathname, basePath)) return;
			return url;
		}
		function handleAnchorClick(evt) {
			const res = handleAnchor(evt);
			if (!res) return;
			const [a, url] = res;
			const to = router.parsePath(url.pathname + url.search + url.hash);
			const state = a.getAttribute("state");
			evt.preventDefault();
			dispatchAsInteraction(evt, () => navigateFromRoute(to, {
				resolve: false,
				replace: a.hasAttribute("replace"),
				scroll: !a.hasAttribute("noscroll"),
				state: state ? JSON.parse(state) : void 0
			}));
		}
		function handleFormSubmit(evt) {
			if (formHandler) return formHandler(evt, router, actionBase);
			if (evt.defaultPrevented) return;
			const form = evt.target;
			const ref = evt.submitter && evt.submitter.hasAttribute("formaction") ? evt.submitter.getAttribute("formaction") : form.getAttribute("action");
			if (!ref || ref.startsWith("https://action/")) return;
			const url = new URL(ref, document.baseURI);
			if (!router.parsePath(url.pathname + url.search).startsWith(actionBase) || form.method.toUpperCase() !== "POST") return;
		}
		const handleSubmit = (evt) => dispatchAsInteraction(evt, () => handleFormSubmit(evt));
		delegateEvents(["click", "submit"]);
		document.addEventListener("click", handleAnchorClick);
		document.addEventListener("submit", handleSubmit);
		onCleanup(() => {
			document.removeEventListener("click", handleAnchorClick);
			document.removeEventListener("submit", handleSubmit);
		});
		if (preload && preload !== true) [].concat(preload).forEach((strategy) => strategy({
			anchor: findAnchor,
			url: anchorUrl,
			preload: (url, data) => linkPreloader(router, url, data)
		}));
	};
}
//#endregion
//#region node_modules/.pnpm/@solidjs+router@2.0.0-next._e182ae2e07538822a572988b1ebe0890/node_modules/@solidjs/router/dist/paths.js
var encodeParam = (value) => String(value).split("/").map(encodeURIComponent).join("/");
/**
* The global Href brand (`@solidjs/web` reads the same registry symbol).
* On a paths node it holds the logical path — the routable pathname before
* `renderPath` decorates it for display (eg. hash mode's `#` prefix) — so
* `navigate()` and `redirect()` can route the node while `toString()` keeps
* yielding the display href for the DOM.
*/
var HREF = Symbol.for("solid.Href");
/**
* Creates the runtime path proxy. It is instance-scoped: `renderPath` comes
* from the router's history adapter (eg. hash routing prefixes `#`), and
* `base` is baked into every produced path.
*/
function createPathsProxy(renderPath = (p) => p, base = "") {
	const toHref = (pathname, suffix = "") => renderPath(pathname || "/") + suffix;
	function node(pathname) {
		const build = (...args) => {
			let path = pathname;
			for (let i = 0; i < args.length; i++) {
				const arg = args[i];
				if (typeof arg === "object" && arg !== null) {
					const hash = typeof args[i + 1] === "string" ? `#${args[i + 1]}` : "";
					return toHref(path, mergeSearchString("", arg) + hash);
				}
				path += `/${encodeParam(arg)}`;
			}
			return args.length ? node(path) : toHref(path);
		};
		return new Proxy(build, { get(_, prop) {
			if (prop === "toString" || prop === Symbol.toPrimitive) return () => toHref(pathname);
			if (typeof prop === "symbol") return prop === HREF ? pathname || "/" : void 0;
			return node(`${pathname}/${prop}`);
		} });
	}
	return node(normalizePath(base));
}
//#endregion
//#region node_modules/.pnpm/@solidjs+router@2.0.0-next._e182ae2e07538822a572988b1ebe0890/node_modules/@solidjs/router/dist/serverRouteShared.js
var SERVER_ROUTE = Symbol("solid-router.serverRoute");
/** The brand carried by a route component built with `serverRouteComponent()`, if any. */
function serverRouteOf(component) {
	return component?.[SERVER_ROUTE];
}
/**
* Derive a server route's call arguments from a match: the match's params
* (this route's pattern and its ancestors' — never a child's) and the route's
* `search` schema output when one is declared. Reads `query` only when a
* schema exists, so a search-agnostic route never tracks the query string.
*/
function serverRouteArgs(route, params, query) {
	const schema = route.key?.search;
	if (schema) {
		const raw = { ...query };
		const outcome = validateSearch(schema, raw);
		return {
			params: { ...params },
			search: outcome.issues ? raw : outcome.value
		};
	}
	return { params: { ...params } };
}
var shallowEqual = (a, b) => a === b || !!a && !!b && typeof a === "object" && typeof b === "object" && Object.keys(a).length === Object.keys(b).length && Object.keys(a).every((k) => a[k] === b[k]);
/**
* Structural equality for the args memo: a navigation produces fresh match
* objects even when this level's params are unchanged, and an equal call
* must not re-enter the source (and refetch).
*/
function serverRouteArgsEqual(a, b) {
	return shallowEqual(a.params, b.params) && shallowEqual(a.search, b.search);
}
//#endregion
//#region node_modules/.pnpm/@solidjs+router@2.0.0-next._e182ae2e07538822a572988b1ebe0890/node_modules/@solidjs/router/dist/routing.js
var MAX_REDIRECTS = 100;
/**
* Resolves a write against `headed`, the location the router is heading to
* — the integration's current value as its functional updater serves it, an
* unflushed write of this same tick included. `undefined` means nothing to
* write: the composer declined, or the router is already heading there (same
* `value` and `state`). The one place the no-op rule lives, for every
* integration (see `LocationWrite`).
*/
function resolveLocationWrite(headed, next) {
	const value = typeof next.value === "function" ? next.value(headed) : next.value;
	if (value === void 0 || value === headed.value && next.state === headed.state) return;
	return {
		...next,
		value
	};
}
/** Consider this API opaque and internal. It is likely to change in the future. */
var RouterContextObj = createContext();
var RouteContextObj = createContext();
function useOptionalContext(context) {
	try {
		return useContext(context);
	} catch {
		return;
	}
}
var useRouter = () => invariant(useContext(RouterContextObj), "<A> and 'use' router primitives can be only used inside a Route.");
var useRoute = () => useOptionalContext(RouteContextObj) || useRouter().base;
/**
* Retrieves method to do navigation. The method accepts a path to navigate to and an optional object with the following options:
*
* - resolve (*boolean*, default `true`): resolve the path against the current route
* - replace (*boolean*, default `false`): replace the history entry
* - scroll (*boolean*, default `true`): scroll to top after navigation
* - state (*any*, default `undefined`): pass custom state to `location.state`
*
* **Note**: The state is serialized using the structured clone algorithm which does not support all object types.
*
* @example
* ```js
* const navigate = useNavigate();
*
* if (unauthorized) {
*   navigate("/login", { replace: true });
* }
* ```
*/
var useNavigate = () => useRouter().navigatorFactory();
/**
* Retrieves reactive `location` object useful for getting things like `pathname`.
*
* @example
* ```js
* const location = useLocation();
*
* const pathname = createMemo(() => parsePath(location.pathname));
* ```
*/
var useLocation = () => useRouter().location;
function useParams(_path) {
	return useRoute().params;
}
function useSearchParams(path) {
	const router = useRouter();
	const location = router.location;
	const navigate = useNavigate();
	const setSearchParams = (params, options) => {
		navigate((headed) => {
			const url = new URL(headed.value[0] === "/" ? mockBase + headed.value : headed.value, mockBase);
			return url.pathname + mergeSearchString(url.search, params) + url.hash;
		}, {
			scroll: false,
			resolve: false,
			...options
		});
	};
	return [path ? createMemoObject(createMemo(() => {
		const raw = { ...location.query };
		let result;
		for (const match of router.matches()) {
			const schema = match.route.key.search;
			if (!schema) continue;
			const outcome = validateSearch(schema, raw);
			if (!outcome.issues) result = Object.assign(result || { ...raw }, outcome.value);
		}
		return result || raw;
	})) : location.query, setSearchParams];
}
var encodeSegment = (s) => encodeURIComponent(s).replace(/%(2B|40|3A|24|26|2C|3B|3D)/g, (m) => decodeURIComponent(m));
var lazyBoundaries = /* @__PURE__ */ new WeakMap();
var lazyTreeCounter = 0;
var [lazyTreeVersion, setLazyTreeVersion] = createSignal(0);
/** Reactive read of the lazy-subtree version — recompile compiled branches when it changes. */
function trackLazySubtrees() {
	return isServer ? lazyTreeCounter : lazyTreeVersion();
}
/** Non-reactive read, for cache-busting outside the reactive graph (server collectors). */
function peekLazySubtrees() {
	return lazyTreeCounter;
}
function getLazyBoundary(thunk) {
	let record = lazyBoundaries.get(thunk);
	if (!record) lazyBoundaries.set(thunk, record = { thunk });
	return record;
}
/**
* Kicks (or joins) a boundary's resolution. Returns the resolved routes
* synchronously once available, the in-flight promise otherwise.
*
* Failure contract (same as solid's lazy(), 2.0.0-rc.1: the platform
* re-fetches a failed dynamic import): each client router's async boundary
* reader retains the rejection as reactive error status, so the destination
* error boundary receives it without refiring the import. The shared record
* holds that rejection through the current turn for concurrent readers, then
* clears so a later tracked retry — boundary reset() or a new navigation —
* starts a fresh import. Server records are shared across requests and hold
* nothing, so each request retries. Commit is always async — even for thunks
* returning arrays — so the version bump never writes a signal from inside a
* render computation.
*/
function resolveLazySubtree(record) {
	if (record.resolved) return record.resolved;
	if (record.error !== void 0) {
		if (!record.sweep) {
			record.sweep = true;
			queueMicrotask(() => record.error = record.sweep = void 0);
		}
		throw record.error;
	}
	return record.promise ||= Promise.resolve(record.thunk()).then((m) => {
		record.resolved = Array.isArray(m) ? m : m.default || m.routes || [];
		lazyTreeCounter++;
		isServer || setLazyTreeVersion(lazyTreeCounter);
		return record.resolved;
	}, (e) => {
		if (!isServer) {
			record.error = e ?? /* @__PURE__ */ new Error();
			record.sweep = true;
			queueMicrotask(() => record.error = record.sweep = void 0);
		}
		record.promise = void 0;
		throw e;
	});
}
/**
* The unresolved boundaries in a match chain. Rendering gates on these (the
* route-states memo suspends until they land — see routers/components.tsx)
* and the server's flight collector awaits them before its preload pass.
*/
function unresolvedLazyMatches(matches) {
	const pending = [];
	for (const match of matches) if (match.route.lazy && !match.route.lazy.resolved) pending.push(match.route.lazy);
	return pending;
}
function createLazyPlaceholder(pattern, record) {
	const placeholderPattern = pattern + "/*";
	return {
		key: record,
		originalPath: "*",
		pattern: placeholderPattern,
		matcher: createMatcher(placeholderPattern),
		lazy: record
	};
}
function createRoutes(routeDef, base = "") {
	const { component, preload, children, info } = routeDef;
	const isLeaf = !children || Array.isArray(children) && !children.length;
	const shared = {
		key: routeDef,
		component,
		preload,
		info
	};
	return asArray(routeDef.path).reduce((acc, originalPath) => {
		for (const expandedPath of expandOptionals(originalPath)) {
			const path = joinPaths(base, expandedPath);
			let pattern = isLeaf ? path : path.split("/*", 1)[0];
			pattern = pattern.split("/").map((s) => /^[:*]/.test(s) ? s : encodeSegment(s)).join("/");
			acc.push({
				...shared,
				originalPath,
				pattern,
				matcher: createMatcher(pattern, !isLeaf, routeDef.matchFilters)
			});
		}
		return acc;
	}, []);
}
function createBranch(routes, index = 0) {
	return {
		routes,
		score: scoreRoute(routes[routes.length - 1]) * 1e4 - index,
		matcher(location) {
			const matches = [];
			for (let i = routes.length - 1; i >= 0; i--) {
				const route = routes[i];
				const match = route.matcher(location);
				if (!match) return null;
				matches.unshift({
					...match,
					route
				});
			}
			return matches;
		}
	};
}
function asArray(value) {
	return Array.isArray(value) ? value : [value];
}
function createBranches(routeDef, base = "", stack = [], branches = []) {
	const routeDefs = asArray(routeDef);
	for (let i = 0, len = routeDefs.length; i < len; i++) {
		const def = routeDefs[i];
		if (def && typeof def === "object") {
			if (def.path === void 0) def.path = "";
			const routes = createRoutes(def, base);
			for (const route of routes) {
				stack.push(route);
				let children = def.children;
				if (typeof children === "function") {
					const record = getLazyBoundary(children);
					if (record.resolved) children = record.resolved;
					else {
						stack.push(createLazyPlaceholder(route.pattern, record));
						branches.push(createBranch([...stack], branches.length));
						stack.pop();
						stack.pop();
						continue;
					}
				}
				const isEmptyArray = Array.isArray(children) && children.length === 0;
				if (children && !isEmptyArray) createBranches(children, route.pattern, stack, branches);
				else {
					const branch = createBranch([...stack], branches.length);
					branches.push(branch);
				}
				stack.pop();
			}
		}
	}
	return stack.length ? branches : branches.sort((a, b) => b.score - a.score);
}
function getRouteMatches(branches, location) {
	for (let i = 0, len = branches.length; i < len; i++) {
		const match = branches[i].matcher(location);
		if (match) return match;
	}
	return [];
}
function mergeParams(matches) {
	const params = {};
	for (let i = 0; i < matches.length; i++) Object.assign(params, matches[i].params);
	return params;
}
function createLocation(path, state, queryWrapper) {
	const url = createMemo((prev = new URL(mockBase)) => {
		const path_ = path();
		try {
			return new URL(path_[0] === "/" ? mockBase + path_ : path_, mockBase);
		} catch (err) {
			DEV && console.error(`Invalid path ${path_}`);
			return prev;
		}
	}, {
		equals: (a, b) => a.href === b.href,
		...DEV && { name: "router.url" }
	});
	const pathname = createMemo(() => url().pathname);
	const search = createMemo(() => url().search);
	const hash = createMemo(() => url().hash);
	const queryFn = createMemo(() => extractSearchParams(new URL(search(), mockBase)));
	return {
		get pathname() {
			return pathname();
		},
		get search() {
			return search();
		},
		get hash() {
			return hash();
		},
		get state() {
			return state();
		},
		get key() {
			return "";
		},
		query: queryWrapper ? queryWrapper(queryFn) : createMemoObject(queryFn)
	};
}
var flashDecoder;
function provideFlashDecoder(decoder) {
	flashDecoder || (flashDecoder = decoder);
}
var flashStates = /* @__PURE__ */ new WeakMap();
function getIntent() {
	return useOptionalContext(RouterContextObj)?.intent?.();
}
var inPreloadFn = false;
function getInPreloadFn() {
	return inPreloadFn;
}
function setInPreloadFn(value) {
	inPreloadFn = value;
}
function createRouterContext(integration, branches, getContext, options = {}) {
	const { signal: [source, setSource], utils = {} } = integration;
	const parsePath = utils.parsePath || ((p) => p);
	const renderPath = utils.renderPath || ((p) => p);
	const beforeLeave = utils.beforeLeave || {};
	const basePath = resolvePath("", options.base || "");
	const initialSource = untrack(source);
	if (basePath === void 0) throw new Error(`${basePath} is not a valid base path`);
	else if (basePath && !initialSource.value) setSource({
		value: basePath,
		replace: true,
		scroll: false,
		_navigation: isServer ? void 0 : 1
	});
	let flushed = initialSource;
	const location = createLocation(() => (flushed = source()).value, () => source().state, utils.queryWrapper);
	let flash;
	if (isServer) {
		const e = getRequestEvent();
		if (e && !(e.router && e.router.submission)) {
			flash = flashStates.get(e);
			if (!flash) {
				const cookieHeader = e.request.headers.get("cookie");
				if (hasFlashCookie(cookieHeader)) {
					flashStates.set(e, flash = { cookieHeader });
					if (e.response && e.response.headers) e.response.headers.append("Set-Cookie", clearFlashCookie());
				}
			}
		}
	}
	const flashSubmission = flash !== void 0 ? createMemo(() => {
		const state = flash;
		if (!flashDecoder) return void 0;
		if (!state.decode) state.decode = {
			done: false,
			promise: flashDecoder(state.cookieHeader).then((value) => {
				state.decode = {
					done: true,
					value
				};
			}, () => {
				state.decode = {
					done: true,
					value: void 0
				};
			})
		};
		if (!state.decode.done) throw new NotReadyError(state.decode.promise);
		return state.decode.value;
	}, {
		lazy: true,
		transparent: true
	}) : void 0;
	let submissions;
	const routerOwner = getOwner();
	const lazyReaders = /* @__PURE__ */ new WeakMap();
	const readLazySubtree = (record) => {
		let read = lazyReaders.get(record);
		if (!read) {
			read = runWithOwner(routerOwner, () => createMemo(() => {
				const result = resolveLazySubtree(record);
				return result instanceof Promise ? result.then(() => void 0) : void 0;
			}, {
				transparent: true,
				...DEV && { name: "lazyRoutes" }
			}));
			lazyReaders.set(record, read);
		}
		return read();
	};
	const matchPath = (pathname) => getRouteMatches(branches(), options.transformUrl ? options.transformUrl(pathname) : pathname);
	const matches = createMemo(() => {
		const m = matchPath(location.pathname);
		const pending = unresolvedLazyMatches(m);
		if (pending.length) {
			if (isServer) {
				const all = Promise.all(pending.map(resolveLazySubtree));
				all.catch(() => {});
				throw new NotReadyError(all);
			} else for (const boundary of pending) readLazySubtree(boundary);
		}
		return m;
	}, DEV && { name: "matches" });
	const headedLocation = () => isServer ? untrack(source) : flushed;
	const unsettled = (change) => change._navigation !== void 0 && !!integration.settled && !integration.settled(change);
	const transitionIntent = () => {
		const head = headedLocation();
		if (!unsettled(head)) return;
		const navigation = head._navigation;
		return navigation === -1 ? "native" : navigation && navigation > 0 ? "navigate" : void 0;
	};
	const buildParams = () => mergeParams(matches());
	const wrapParams = utils.paramsWrapper ? (getParams) => utils.paramsWrapper(getParams, branches) : (getParams) => createMemoObject(getParams);
	const params = wrapParams(buildParams);
	const baseRoute = {
		pattern: basePath,
		params,
		path: () => basePath,
		outlet: () => null,
		resolvePath(to) {
			return resolvePath(basePath, to);
		}
	};
	return {
		base: baseRoute,
		location,
		params,
		wrapParams,
		intent: transitionIntent,
		_source: source,
		_owner: routerOwner,
		_routeOwner: getContext,
		_match: matchPath,
		renderPath,
		parsePath,
		navigatorFactory,
		matches,
		beforeLeave,
		singleFlight: options.singleFlight === void 0 ? true : options.singleFlight,
		get submissions() {
			return submissions ||= createSignal(isServer ? initSubmissions() : [], { ownedWrite: true });
		}
	};
	function navigateFromRoute(route, to, options) {
		untrack(() => {
			if (typeof to === "number") {
				if (!to) {} else if (utils.go) utils.go(to);
				else DEV && console.warn("Router integration does not support relative routing");
				return;
			}
			const { replace, resolve, scroll, state: nextState } = {
				replace: false,
				resolve: true,
				scroll: true,
				...options
			};
			const resolveTarget = (to) => {
				if (to[0] === "#") to = parsePath(to);
				if (!resolve) return resolvePath((!to || to[0] === "?") && location.pathname || "", to);
				if (to[0] === "/") return route.resolvePath(to);
				const url = new URL(to, mockBase + location.pathname + location.search + location.hash);
				return url.origin === "http://sr" ? url.pathname + url.search + url.hash : void 0;
			};
			const unroutable = (to) => /* @__PURE__ */ new Error(`Path '${to}' is not a routable path`);
			const headed = headedLocation();
			let compose;
			let resolvedTo;
			const href = typeof to !== "string" ? to[HREF] : void 0;
			if (href === void 0 && typeof to === "function") {
				const build = to;
				compose = (headed) => {
					const raw = build(headed);
					const resolved = resolveTarget(raw);
					if (resolved === void 0) throw unroutable(raw);
					return resolved;
				};
				resolvedTo = compose(headed);
			} else {
				if (typeof to !== "string") to = href || to.toString();
				resolvedTo = resolveTarget(to);
				if (resolvedTo === void 0) throw unroutable(to);
			}
			const navigationDepth = !isServer && headed._navigation !== void 0 && headed._navigation > 0 && unsettled(headed) ? headed._navigation : 0;
			if (navigationDepth >= MAX_REDIRECTS) throw new Error("Too many redirects");
			if (isServer) {
				if (resolvedTo === headed.value && nextState === headed.state) return;
				const e = getRequestEvent();
				e && (e.response = {
					status: 302,
					headers: new Headers({ Location: resolvedTo })
				});
				setSource({
					value: resolvedTo,
					replace,
					scroll,
					state: nextState
				});
			} else if (!beforeLeave.current || beforeLeave.current.confirm(resolvedTo, options)) runWithOwner(null, () => setSource({
				value: compose || resolvedTo,
				state: nextState,
				replace: navigationDepth ? headed.replace : replace,
				scroll: navigationDepth ? headed.scroll : scroll,
				_navigation: navigationDepth + 1
			}));
		});
	}
	function navigatorFactory(route) {
		route = route || useOptionalContext(RouteContextObj) || baseRoute;
		return ((to, options) => navigateFromRoute(route, to, options));
	}
	function initSubmissions() {
		const e = getRequestEvent();
		const submission = e && e.router && e.router.submission || flashSubmission && flashSubmission();
		if (!submission) return [];
		return [{
			...submission,
			clear() {},
			retry() {}
		}];
	}
}
function createRouteContext(router, parent, outlet, match, matches = () => [match()]) {
	const { base, location, wrapParams } = router;
	const { pattern, component, preload } = match().route;
	const path = createMemo(() => match().path);
	const params = wrapParams(() => mergeParams(matches()));
	component?.preload?.();
	inPreloadFn = true;
	const data = preload ? preload({
		params,
		location,
		intent: router.intent?.() || "initial"
	}) : void 0;
	inPreloadFn = false;
	return {
		parent,
		pattern,
		params,
		path,
		outlet: () => {
			if (!component) return outlet();
			const routeProps = {
				params,
				location,
				data,
				get children() {
					return outlet();
				}
			};
			const server = serverRouteOf(component);
			if (server) {
				const args = createMemo(() => serverRouteArgs(match().route, match().params, location.query), { equals: serverRouteArgsEqual });
				return server.render(args, routeProps);
			}
			return createComponent(component, routeProps);
		},
		resolvePath(to) {
			return resolvePath(base.path(), to, path());
		}
	};
}
//#endregion
//#region node_modules/.pnpm/@solidjs+router@2.0.0-next._e182ae2e07538822a572988b1ebe0890/node_modules/@solidjs/router/dist/data/query.js
/**
* Observe: stamps a promise this cache hands out with when its fetch started
* (`from`'s start, or now). Each read gets a fresh wrapper, so without the
* stamp a reader that meets it after a preload (a lazy route a render pass
* later) looks like work that only started then, and the waterfall checks
* read parallel work as a chain (solid #4105). Callers gate on `OBSERVE`,
* which folds out of shipped bundles.
*/
function stampFlight(flight, from) {
	const slot = OBSERVE.attribution;
	slot.markFlight?.(flight, from && slot.flightOrigin?.(from));
}
var LocationHeader = "Location";
var REDIRECT_STATUSES = /* #__PURE__ */ new Set([
	301,
	302,
	303,
	307,
	308
]);
var PRELOAD_TIMEOUT = 5e3;
var CACHE_TIMEOUT = 18e4;
var responseBodyHeaders = /* #__PURE__ */ new Set([
	"content-type",
	"content-length",
	"content-encoding",
	"transfer-encoding",
	"content-disposition",
	"content-language",
	"content-location",
	"content-range",
	"accept-ranges",
	"etag",
	"last-modified"
]);
var forwardedCookies = /* #__PURE__ */ new WeakMap();
var bootTime = Date.now();
var NativePromise = Promise;
function serializeForHydration(key, res) {
	const writer = getHydrationWriter();
	if (!writer || !writer.async || !isHydratable()) return;
	const e = getRequestEvent();
	(!e || !e.serverOnly) && writer.write(key, res);
}
var cacheMap = /* @__PURE__ */ new Map();
if (!isServer) setInterval(() => {
	const now = Date.now();
	for (let [k, v] of cacheMap.entries()) if (!v[4].count && now - v[0] > CACHE_TIMEOUT) cacheMap.delete(k);
}, 3e5);
function getCache() {
	if (!isServer) return cacheMap;
	const req = getRequestEvent();
	if (!req) throw new Error("Cannot find cache context");
	return (req.router || (req.router = {})).cache || (req.router.cache = /* @__PURE__ */ new Map());
}
var revalidateHooks = [];
var flightHooks = [];
/** Fans a single-flight payload out to registered keyed stores (the query
* cache itself is seeded by the caller via query.set). */
function deliverFlightData(data) {
	for (const hook of flightHooks) hook(data);
}
/**
* Revalidates the given cache entry/entries.
*/
function revalidate(key, force = true) {
	const now = Date.now();
	cacheKeyOp(key, (entry) => {
		force && (entry[0] = 0);
		entry[4][1]((v) => v === now ? now + 1 : now);
	});
	const keys = key === void 0 ? void 0 : Array.isArray(key) ? key : [key];
	for (const hook of revalidateHooks) hook(keys, force);
}
function cacheKeyOp(key, fn) {
	key && !Array.isArray(key) && (key = [key]);
	for (let k of cacheMap.keys()) if (key === void 0 || matchKey(k, key)) fn(cacheMap.get(k));
}
function query(fn, name) {
	if (isServerFunction(fn) && !getServerFunctionMetadata(fn)?.method) {
		const rpc = getServerFunctionRPC();
		if (rpc) fn = rpc.GET(fn);
	}
	const cachedFn = ((...args) => {
		const cache = getCache();
		const intent = untrack(getIntent);
		const inPreloadFn = getInPreloadFn();
		const router = getOwner() ? useRouter() : void 0;
		const navigate = router && router.navigatorFactory();
		const now = Date.now();
		const key = name + hashKey(args);
		let cached = cache.get(key);
		let tracking;
		if (isServer) {
			const e = getRequestEvent();
			if (e) {
				const dataOnly = (e.router || (e.router = {})).dataOnly;
				if (dataOnly) {
					const data = e && (e.router.data || (e.router.data = {}));
					if (data && key in data) return data[key];
					if (Array.isArray(dataOnly) && !matchKey(key, dataOnly)) {
						data[key] = void 0;
						return Promise.resolve();
					}
				}
			}
		}
		if (getObserver() && !isServer) {
			tracking = true;
			onCleanup(() => cached[4].count--);
		}
		if (cached && cached[0] && (isServer || intent === "native" || cached[4].count || !intent && isHydrating() || Date.now() - cached[0] < PRELOAD_TIMEOUT)) {
			if (tracking) {
				cached[4].count++;
				cached[4][0]();
			}
			if (cached[3] === "preload" && intent !== "preload") cached[0] = now;
			let res = cached[1];
			if (intent !== "preload") {
				res = settle(res);
				!isServer && intent === "navigate" && cached[4][1](cached[0]);
			}
			inPreloadFn && "then" in res && res.catch(() => {});
			isServer && serializeForHydration(key, res);
			return res;
		}
		let res;
		let adopted = false;
		if (!isServer && (!intent || now - bootTime < (intent === "native" ? CACHE_TIMEOUT : PRELOAD_TIMEOUT))) {
			const entry = takeHydrationValue(key);
			if (entry) {
				adopted = true;
				res = entry.status === "pending" ? entry.promise : entry.status === "resolved" ? NativePromise.resolve(entry.value) : NativePromise.reject(entry.error);
			}
		}
		if (!adopted) res = fn(...args);
		OBSERVE && res && typeof res.then === "function" && stampFlight(res);
		const stamp = adopted ? bootTime : now;
		if (cached) {
			isServer && forwardedCookies.delete(cached);
			cached[0] = stamp;
			cached[1] = res;
			cached[3] = intent;
			!isServer && intent === "navigate" && cached[4][1](cached[0]);
		} else {
			cache.set(key, cached = [
				stamp,
				res,
				,
				intent,
				createSignal(stamp, {
					ownedWrite: true,
					...DEV && { name: `query:${key}` }
				})
			]);
			cached[4].count = 0;
		}
		if (tracking) {
			cached[4].count++;
			cached[4][0]();
		}
		if (isServer) {
			const e = getRequestEvent();
			if (e && e.router.dataOnly) return e.router.data[key] = res;
		}
		if (intent !== "preload") res = settle(res);
		inPreloadFn && "then" in res && res.catch(() => {});
		isServer && serializeForHydration(key, res);
		return res;
		function settle(v) {
			let cookies = isServer ? forwardedCookies.get(cached) : void 0;
			if (isServer && !cookies) forwardedCookies.set(cached, cookies = /* @__PURE__ */ new WeakSet());
			if (!("then" in v)) return handleResponse(false, cookies)(v);
			const read = v.then(handleResponse(false, cookies), handleResponse(true, cookies));
			OBSERVE && stampFlight(read, v);
			return read;
		}
		function handleResponse(error, cookies) {
			return async (v) => {
				let enveloped;
				let hasEnveloped = false;
				if (isResponseEnvelope(v)) {
					enveloped = v.value;
					hasEnveloped = true;
					v = v.response;
				}
				if (v instanceof Response) {
					const e = getRequestEvent();
					if (e) {
						const headers = e.response.headers;
						const skipCookies = cookies?.has(headers);
						for (const [key, value] of v.headers) {
							if (responseBodyHeaders.has(key)) continue;
							if (key === "set-cookie") {
								if (!skipCookies) headers.append(key, value);
							} else if (headers.get(key) !== value) headers.set(key, value);
						}
						if (!skipCookies && v.headers.has("set-cookie")) cookies?.add(headers);
					}
					if (applyServerResponse(v, router, navigate, false, e)) return isServer ? void 0 : new Promise(() => {});
					if (hasEnveloped) v = enveloped;
					else if (v.body) {
						const rpc = getServerFunctionRPC();
						if (rpc) {
							const decoded = await rpc.decodeResponse(v);
							if (decoded !== void 0) v = decoded;
						}
					}
				}
				if (error) throw v;
				cached[2] = v;
				return v;
			};
		}
	});
	cachedFn.keyFor = (...args) => name + hashKey(args);
	cachedFn.key = name;
	return cachedFn;
}
query.get = (key) => {
	return getCache().get(key)[2];
};
query.set = (key, value) => {
	const cache = getCache();
	const now = Date.now();
	let cached = cache.get(key);
	if (cached) {
		isServer && forwardedCookies.delete(cached);
		cached[0] = now;
		cached[1] = Promise.resolve(value);
		cached[2] = value;
		cached[3] = "preload";
	} else {
		cache.set(key, cached = [
			now,
			Promise.resolve(value),
			value,
			"preload",
			createSignal(now, {
				ownedWrite: true,
				...DEV && { name: `query:${key}` }
			})
		]);
		cached[4].count = 0;
	}
};
query.delete = (key) => getCache().delete(key);
query.clear = () => getCache().clear();
/**
* The reserved `X-Revalidate` key meaning every entry — `revalidate: "*"`
* on `@solidjs/web`'s response helpers (`REVALIDATE_ALL` there). The
* host-independent spelling of "all", for hosts whose default is narrower
* than this router's.
*/
/**
* Applies a server function response's routing metadata, shared by query
* reads and the single-flight consumer. The redirect carrier (or a real
* redirect status's `Location`) navigates — softly within the router base,
* otherwise as a document load — and `X-Revalidate` keys are invalidated
* before the navigation (so the destination's preloads miss and fetch
* fresh) and swept after it, inside the same transition, so surviving
* consumers refetch and hold the commit. Flight data, when delivered, seeds
* the cache between the two. A read declares nothing by default; a mutation
* (`mutation`) with no header revalidates everything. Returns whether the
* response redirected.
*/
function applyServerResponse(v, router, navigate, mutation, e, flightData) {
	let url = v ? v.headers.get(LocationHeader) : null;
	let carried;
	let declared = null;
	if (v && !isServer) {
		carried = decodeRedirectHeaderValue(v.headers.get(REDIRECT_HEADER));
		url = carried?.url ?? (REDIRECT_STATUSES.has(v.status) ? url : null);
		declared = v.headers.get(REVALIDATE_HEADER);
	}
	if (url === null && !mutation) return false;
	const sweep = mutation || declared !== null;
	const keys = declared !== null ? readRevalidateKeys(declared) : void 0;
	sweep && cacheKeyOp(keys, (entry) => entry[0] = 0);
	if (url !== null) {
		if (!isServer) {
			const target = new URL(url, window.location.href);
			if (navigate && target.origin === window.location.origin) {
				const relativeToBase = !!carried || url[0] === "/" && url[1] !== "/";
				const resolved = target.pathname + target.search + target.hash;
				const path = carried ? resolved : relativeToBase ? url : router.parsePath(resolved);
				const rendered = new URL(router.renderPath(path), window.location.href);
				if (relativeToBase || isUnderBase(path.split(/[?#]/, 1)[0], router.base.path()) && rendered.href === target.href) navigate(path, {
					replace: true,
					resolve: relativeToBase
				});
				else window.location.href = target.href;
			} else window.location.href = target.href;
		} else if (navigate && url.startsWith("/")) navigate(url, { replace: true });
		else if (e) e.response.status = 302;
	}
	if (flightData) {
		Object.keys(flightData).forEach((k) => query.set(k, flightData[k]));
		deliverFlightData(flightData);
	}
	sweep && revalidate(keys, false);
	return url !== null;
}
var flightApplications = 0;
/**
* Registers the router as the single-flight consumer of the server function
* transport. Subscribing is the opt-in: while registered, the transport
* sends the `X-Single-Flight` request header on mutations and delivers the
* folded payload here — fresh route data is seeded into the `query` cache
* and the envelope metadata (redirect, `X-Revalidate` keys) is applied
* before the caller sees its plain return value, whether the call came from
* an action or straight from an event handler. The Router subscribes at
* mount on the client unless `singleFlight={false}`. Returns the
* unsubscribe function.
*/
function setupFlightDataConsumer(router) {
	return subscribeFlightData((data, { response }) => {
		flightApplications++;
		applyServerResponse(response, router, router.navigatorFactory(), true, void 0, data);
	});
}
var REVALIDATE_ALL = "*";
/**
* Reads an `X-Revalidate` header value into the keys the cache ops take.
* Named keys are prefix-matched; an empty declaration (`revalidate: []`)
* yields `[""]`, which `matchKey` matches to nothing; the reserved `*`
* yields `undefined` — this router's own spelling of everything, the same
* scope an action with no declaration gets, so an author who wrote "all"
* explicitly lands on the same path as the default.
*/
function readRevalidateKeys(value) {
	const keys = value.split(",");
	return keys.includes(REVALIDATE_ALL) ? void 0 : keys;
}
function matchKey(key, keys) {
	for (let k of keys) if (k && key.startsWith(k)) return true;
	return false;
}
function hashKey(args) {
	return JSON.stringify(args, (_, val) => isPlainObject(val) ? Object.keys(val).sort().reduce((result, key) => {
		result[key] = val[key];
		return result;
	}, Object.create(null)) : val);
}
function isPlainObject(obj) {
	let proto;
	return obj != null && typeof obj === "object" && (!(proto = Object.getPrototypeOf(obj)) || proto === Object.prototype);
}
//#endregion
//#region node_modules/.pnpm/@solidjs+router@2.0.0-next._e182ae2e07538822a572988b1ebe0890/node_modules/@solidjs/router/dist/data/action.js
var submitHooksSymbol = Symbol("routerActionSubmitHooks");
var settledHooksSymbol = Symbol("routerActionSettledHooks");
var invokeSymbol = Symbol("routerActionInvoke");
var busyForms = /* #__PURE__ */ new Map();
var ownedBusy = /* #__PURE__ */ new WeakSet();
function busyKey(form) {
	const action = form.getAttribute("action");
	if (action) try {
		return new URL(action, document.baseURI).href;
	} catch {}
	return form;
}
function showBusy(form) {
	const busy = busyForms.has(busyKey(form));
	const value = form.getAttribute("aria-busy");
	const owned = ownedBusy.has(form);
	if (owned && value !== null && value !== "true") ownedBusy.delete(form);
	else if (busy) {
		if (value === null) {
			form.setAttribute("aria-busy", "true");
			ownedBusy.add(form);
		}
	} else if (owned) {
		if (value !== null) form.removeAttribute("aria-busy");
		ownedBusy.delete(form);
	}
}
/** Marks the form busy; the returned release is one-shot. */
function markFormBusy(form) {
	const key = busyKey(form);
	let entry = busyForms.get(key);
	if (!entry) busyForms.set(key, entry = {
		count: 0,
		forms: /* @__PURE__ */ new Set()
	});
	entry.count++;
	entry.forms.add(form);
	showBusy(form);
	let released = false;
	return () => {
		if (released) return;
		released = true;
		if (--entry.count > 0) return;
		busyForms.delete(key);
		entry.forms.forEach(showBusy);
	};
}
/** The claims' form slot: a (re-)claimed form whose action is busy shows it. */
function claimBusyForm(form) {
	const entry = busyForms.get(busyKey(form));
	if (entry) entry.forms.add(form);
	showBusy(form);
}
var actions = /* #__PURE__ */ new Map();
/**
* The document-delegation submit handler for router actions. Lives here —
* not in events.ts — so the router's event wiring holds no static reference
* to the action module; `installRouterIntegrations` slots it in when the
* first action is created on the client.
*/
function handleFormAction(evt, router, actionBase) {
	if (evt.defaultPrevented) return;
	const form = evt.target;
	let actionRef = evt.submitter && evt.submitter.hasAttribute("formaction") ? evt.submitter.getAttribute("formaction") : form.getAttribute("action");
	if (!actionRef) return;
	const serverAction = !actionRef.startsWith("https://action/");
	if (serverAction) {
		const url = new URL(actionRef, mockBase);
		actionRef = router.parsePath(url.pathname + url.search);
		if (!actionRef.startsWith(actionBase)) return;
	}
	if (form.method.toUpperCase() !== "POST") throw new Error("Only POST forms are supported for Actions");
	const handler = findAction(actionRef) || serverAction && createServerFormAction(actionRef);
	if (handler) {
		evt.preventDefault();
		const data = new FormData(form, evt.submitter);
		handler.call({
			r: router,
			f: form
		}, form.enctype === "multipart/form-data" ? data : new URLSearchParams(data));
	}
}
/**
* Looks a rendered action url up in the registry. A server-rendered
* `.with()` url is only registered if this client made the same binding
* itself; otherwise its base action (the url without `?args`) is rebound to
* the rendered arguments, so the submission runs through that action's
* submit and settled hooks and is recorded under its base.
*/
function findAction(url) {
	const handler = actions.get(url);
	if (handler) return handler;
	const query = url.indexOf("?");
	if (query < 0) return void 0;
	const base = actions.get(url.slice(0, query));
	const args = new URLSearchParams(url.slice(query)).get("args");
	if (!base || args === null) return void 0;
	let bound;
	try {
		bound = JSON.parse(args);
	} catch {
		return;
	}
	return Array.isArray(bound) ? base.with(...bound) : void 0;
}
/**
* Synthesizes a router action for a server-rendered action url. The url
* carries everything an invocation needs — the function id in the path
* (`<endpoint>/<id>`) and any bound `.with()` arguments (plain JSON in
* `?args`, which the server prepends for natural-encoding bodies exactly as
* it does for no-JS posts) — so the FormData is posted through the
* server-function transport, which addresses its own scripted calls at the
* url's data sibling (`<endpoint>/data/<id>`, solidjs/solid#3094) with the
* bound query intact: submissions, `aria-busy`, redirects, revalidation,
* and single-flight all flow through the normal action machinery.
* Registered under the rendered url, so repeat submits reuse it (and a
* later real registration overrides it).
*/
function createServerFormAction(url) {
	const id = parseServerFunctionActionUrl(url);
	if (!id) return void 0;
	const stub = createServerReference(id, void 0, url);
	return actionImpl(Object.assign((form) => stub(form), { url }));
}
var integrationsInstalled = false;
function installRouterIntegrations() {
	if (integrationsInstalled) return;
	integrationsInstalled = true;
	if (isServer) provideFlashDecoder((cookieHeader) => import("@solidjs/web/server-functions/server").then((m) => m.decodeFlashCookie(cookieHeader)));
	else {
		setRouterFormHandler(handleFormAction);
		setFormClaimHandler(claimBusyForm);
	}
}
function useSubmissions(fn, filter) {
	const router = useRouter();
	const subs = createMemo(() => router.submissions[0]().filter((s) => s.url === fn.base && (!filter || filter(s.input))), {
		equals: (a, b) => a.length === b.length && a.every((s, i) => s === b[i]),
		...DEV && { name: "router.submissions" }
	});
	return new Proxy([], {
		get(_, property) {
			if (property === $TRACK) return subs();
			return subs()[property];
		},
		has(_, property) {
			return property in subs();
		}
	});
}
/**
* @deprecated Call the server function (or a core `action`) directly: the
* router applies a server function's revalidation and redirect on any call,
* and a form action is meant to be bound to a form. Will be removed in the
* next major.
*/
function useAction(action) {
	DEV && warnUseAction();
	const r = useRouter();
	return (...args) => action.apply({ r }, args);
}
function actionImpl(fn, options = {}) {
	async function invoke(variables, current) {
		const router = this.r;
		const form = this.f;
		const submitHooks = current[submitHooksSymbol];
		const settledHooks = current[settledHooksSymbol];
		const runMutation = () => fn(...variables);
		let outcome;
		let committed = false;
		let settled = false;
		const settle = () => {
			if (settled || !committed || !outcome) return;
			settled = true;
			const response = outcome.response;
			release && release();
			let submission;
			submission = {
				input: variables,
				url,
				result: response?.data,
				error: response?.error,
				clear() {
					router.submissions[1]((entries) => entries.filter((entry) => entry !== submission));
				},
				retry() {
					submission.clear();
					return current[invokeSymbol].call({
						r: router,
						f: form
					}, variables, current);
				}
			};
			response && router.submissions[1]((entries) => [...entries, submission]);
			for (const hook of outcome.hooks) try {
				hook(submission);
			} catch (e) {
				queueMicrotask(() => {
					throw e;
				});
			}
		};
		const finish = (response) => {
			outcome || (outcome = {
				response,
				hooks: [...settledHooks.values()]
			});
			settle();
		};
		const run = action(async function* (context) {
			try {
				context.optimistic?.();
				let value;
				let error = false;
				try {
					value = await context.call();
				} catch (e) {
					value = e;
					error = true;
				}
				const read = await readResponse(value, error);
				yield;
				const response = applyResponse(read, router, flightApplications !== flightApplicationsBefore);
				finish(response);
				return response;
			} catch (e) {
				finish({ error: e });
				throw e;
			}
		});
		const release = form && markFormBusy(form);
		const flightApplicationsBefore = flightApplications;
		let pending;
		try {
			pending = run({
				call: runMutation,
				optimistic: submitHooks.size ? () => {
					for (const hook of submitHooks.values()) hook(...variables);
				} : void 0
			});
		} catch (e) {
			release && release();
			throw e;
		}
		onSettled(() => {
			committed = true;
			settle();
		});
		try {
			await settleActionResult(pending);
		} catch (e) {
			finish({ error: e });
		}
		const response = outcome.response;
		if (response) {
			if (response.error && !form) throw response.error;
			return response.data;
		}
	}
	const name = (typeof options === "string" ? { name: options } : options).name || (!isServer ? String(hashString(fn.toString())) : void 0);
	const url = fn.url || name && `https://action/${name}` || "";
	const wrapped = toAction(invoke, url);
	if (name) setFunctionName(wrapped, name);
	return wrapped;
}
/**
* Creates a form action from a mutation (a server function or any async
* function). See {@link FormAction}.
*/
var formAction = actionImpl;
var useActionWarned = false;
function warnUseAction() {
	if (useActionWarned) return;
	useActionWarned = true;
	console.warn("[@solidjs/router] `useAction` is deprecated and will be removed in the next major; call the server function or a core `action` directly, and bind form actions to forms.");
}
function toAction(invoke, url, boundArgs = [], base = url, submitHooks = /* @__PURE__ */ new Map(), settledHooks = /* @__PURE__ */ new Map()) {
	const fn = function(...args) {
		return invoke.call(this, [...boundArgs, ...args], fn);
	};
	fn.toString = () => {
		if (!url) throw new Error("Client Actions need explicit names if server rendered");
		return url;
	};
	fn.with = function(...args) {
		const bound = [...boundArgs, ...args];
		const uri = new URL(url, mockBase);
		uri.searchParams.set("args", hashKey(bound));
		return toAction(invoke, (uri.origin === "https://action" ? uri.origin : "") + uri.pathname + uri.search, bound, base, submitHooks, settledHooks);
	};
	fn.onSubmit = function(hook) {
		const id = Symbol("actionOnSubmitHook");
		submitHooks.set(id, hook);
		getOwner() && onCleanup(() => submitHooks.delete(id));
		return this;
	};
	fn.onSettled = function(hook) {
		const id = Symbol("actionOnSettledHook");
		settledHooks.set(id, hook);
		getOwner() && onCleanup(() => settledHooks.delete(id));
		return this;
	};
	fn.url = url;
	fn.base = base;
	fn[submitHooksSymbol] = submitHooks;
	fn[settledHooksSymbol] = settledHooks;
	fn[invokeSymbol] = invoke;
	installRouterIntegrations();
	if (!isServer) {
		actions.set(url, fn);
		getOwner() && onCleanup(() => actions.get(url) === fn && actions.delete(url));
	}
	return fn;
}
var hashString = (s) => s.split("").reduce((a, b) => (a << 5) - a + b.charCodeAt(0) | 0, 0);
async function settleActionResult(result) {
	const value = result;
	if (value && typeof value.then === "function") return result.then((value) => value);
	if (value && typeof value.next === "function") {
		const iterator = value;
		let next = await iterator.next();
		while (!next.done) next = await iterator.next();
		return next.value;
	}
	return result;
}
async function readResponse(response, error) {
	let data;
	let flightData;
	let metadata;
	if (isResponseEnvelope(response)) {
		data = response.value;
		metadata = response.response;
	} else if (response instanceof Response) {
		metadata = response;
		if (response.body) {
			const payload = await decodeResponsePayload(response);
			data = payload.value;
			flightData = payload.flightData;
		}
	} else if (error) return { error: response };
	else data = response;
	return {
		data,
		flightData,
		metadata
	};
}
function applyResponse(read, router, metadataHandled) {
	if ("error" in read) return read;
	const { data, flightData, metadata } = read;
	if (!metadataHandled || metadata || flightData) applyServerResponse(metadata, router, router.navigatorFactory(), true, void 0, flightData);
	return data != null ? { data } : void 0;
}
//#endregion
//#region node_modules/.pnpm/@solidjs+router@2.0.0-next._e182ae2e07538822a572988b1ebe0890/node_modules/@solidjs/router/dist/data/deprecated.js
/**
* @deprecated Renamed to `formAction` (the router's action is the form layer;
* `action` is solid-js's own primitive). Will be removed in the next major.
*/
var action$1 = /* #__PURE__ */ (() => {
	if (!DEV) return formAction;
	let warned = false;
	const wrapped = function(...args) {
		if (!warned) {
			warned = true;
			console.warn("[@solidjs/router] `action` is deprecated and will be removed in the next major; use `formAction` instead.");
		}
		return formAction.apply(this, args);
	};
	return wrapped;
})();
var contract_default = {
	formatVersion: 1,
	targetFamily: "sql",
	target: "postgres",
	profileHash: "920532fde7341fbe4f5288c999ab3fa01252b7c83634ff4234ad3e8c751e2cc7",
	roots: {
		"CareSchedule": {
			"model": "CareSchedule",
			"namespace": "public"
		},
		"CareSession": {
			"model": "CareSession",
			"namespace": "public"
		},
		"Child": {
			"model": "Child",
			"namespace": "public"
		},
		"Document": {
			"model": "Document",
			"namespace": "public"
		},
		"Expense": {
			"model": "Expense",
			"namespace": "public"
		},
		"Family": {
			"model": "Family",
			"namespace": "public"
		},
		"FamilyMember": {
			"model": "FamilyMember",
			"namespace": "public"
		},
		"FamilyService": {
			"model": "FamilyService",
			"namespace": "public"
		},
		"Notification": {
			"model": "Notification",
			"namespace": "public"
		},
		"Payment": {
			"model": "Payment",
			"namespace": "public"
		},
		"Service": {
			"model": "Service",
			"namespace": "public"
		},
		"SessionExpense": {
			"model": "SessionExpense",
			"namespace": "public"
		},
		"SessionReport": {
			"model": "SessionReport",
			"namespace": "public"
		},
		"Setting": {
			"model": "Setting",
			"namespace": "public"
		},
		"Unavailability": {
			"model": "Unavailability",
			"namespace": "public"
		},
		"User": {
			"model": "User",
			"namespace": "public"
		},
		"_CareScheduleChildren": {
			"model": "CareScheduleChildren",
			"namespace": "public"
		},
		"_CareSessionToChild": {
			"model": "CareSessionToChild",
			"namespace": "public"
		}
	},
	domain: /* @__PURE__ */ JSON.parse("{\"namespaces\":{\"public\":{\"models\":{\"CareSchedule\":{\"fields\":{\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"daysOfWeek\":{\"many\":{\"elementNullable\":true},\"nullable\":true,\"type\":{\"codecId\":\"pg/enum@1\",\"kind\":\"scalar\",\"typeParams\":{\"typeName\":\"DayOfWeek\"}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"endDate\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"endTime\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"familyId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"hourlyRate\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/numeric-bignumber@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":10,\"scale\":2}}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"isActive\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/bool@1\",\"kind\":\"scalar\"}},\"name\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"notes\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"recurrence\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/enum@1\",\"kind\":\"scalar\",\"typeParams\":{\"typeName\":\"RecurrencePattern\"}}},\"serviceId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"startDate\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"startTime\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}}},\"relations\":{\"careSessions\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"scheduleId\"]},\"to\":{\"model\":\"CareSession\",\"namespace\":\"public\"}},\"children\":{\"cardinality\":\"N:M\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"A\"]},\"through\":{\"childColumns\":[\"B\"],\"namespaceId\":\"public\",\"parentColumns\":[\"A\"],\"table\":\"_CareScheduleChildren\",\"targetColumns\":[\"id\"]},\"to\":{\"model\":\"Child\",\"namespace\":\"public\"}},\"family\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"familyId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Family\",\"namespace\":\"public\"}},\"service\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"serviceId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Service\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"createdAt\":{\"column\":\"createdAt\"},\"daysOfWeek\":{\"column\":\"daysOfWeek\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"endDate\":{\"column\":\"endDate\"},\"endTime\":{\"column\":\"endTime\"},\"familyId\":{\"column\":\"familyId\"},\"hourlyRate\":{\"column\":\"hourlyRate\"},\"id\":{\"column\":\"id\"},\"isActive\":{\"column\":\"isActive\"},\"name\":{\"column\":\"name\"},\"notes\":{\"column\":\"notes\"},\"recurrence\":{\"column\":\"recurrence\"},\"serviceId\":{\"column\":\"serviceId\"},\"startDate\":{\"column\":\"startDate\"},\"startTime\":{\"column\":\"startTime\"},\"updatedAt\":{\"column\":\"updatedAt\"}},\"namespaceId\":\"public\",\"table\":\"CareSchedule\"}},\"CareScheduleChildren\":{\"fields\":{\"A\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"B\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}}},\"relations\":{\"careSchedule\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"A\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"CareSchedule\",\"namespace\":\"public\"}},\"child\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"B\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Child\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"A\":{\"column\":\"A\"},\"B\":{\"column\":\"B\"}},\"namespaceId\":\"public\",\"table\":\"_CareScheduleChildren\"}},\"CareSession\":{\"fields\":{\"actualEnd\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"actualStart\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"afternoonSnackCount\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/int4@1\",\"kind\":\"scalar\"}},\"breakfastCount\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/int4@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"dinnerCount\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/int4@1\",\"kind\":\"scalar\"}},\"dropOffBy\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"dropOffById\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"dropOffTime\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"familyId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"hourlyRate\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/numeric-bignumber@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":10,\"scale\":2}}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"isConfirmed\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/bool@1\",\"kind\":\"scalar\"}},\"lunchCount\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/int4@1\",\"kind\":\"scalar\"}},\"morningSnackCount\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/int4@1\",\"kind\":\"scalar\"}},\"notes\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"pickUpBy\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"pickUpById\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"pickUpTime\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"scheduleId\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"scheduledEnd\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"scheduledStart\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"serviceId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"status\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/enum@1\",\"kind\":\"scalar\",\"typeParams\":{\"typeName\":\"SessionStatus\"}}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}}},\"relations\":{\"children\":{\"cardinality\":\"N:M\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"A\"]},\"through\":{\"childColumns\":[\"B\"],\"namespaceId\":\"public\",\"parentColumns\":[\"A\"],\"table\":\"_CareSessionToChild\",\"targetColumns\":[\"id\"]},\"to\":{\"model\":\"Child\",\"namespace\":\"public\"}},\"expenses\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"sessionId\"]},\"to\":{\"model\":\"SessionExpense\",\"namespace\":\"public\"}},\"family\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"familyId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Family\",\"namespace\":\"public\"}},\"payments\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"careSessionId\"]},\"to\":{\"model\":\"Payment\",\"namespace\":\"public\"}},\"reports\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"careSessionId\"]},\"to\":{\"model\":\"SessionReport\",\"namespace\":\"public\"}},\"schedule\":{\"cardinality\":\"N:1\",\"nullable\":true,\"on\":{\"localFields\":[\"scheduleId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"CareSchedule\",\"namespace\":\"public\"}},\"service\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"serviceId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Service\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"actualEnd\":{\"column\":\"actualEnd\"},\"actualStart\":{\"column\":\"actualStart\"},\"afternoonSnackCount\":{\"column\":\"afternoonSnackCount\"},\"breakfastCount\":{\"column\":\"breakfastCount\"},\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"dinnerCount\":{\"column\":\"dinnerCount\"},\"dropOffBy\":{\"column\":\"dropOffBy\"},\"dropOffById\":{\"column\":\"dropOffById\"},\"dropOffTime\":{\"column\":\"dropOffTime\"},\"familyId\":{\"column\":\"familyId\"},\"hourlyRate\":{\"column\":\"hourlyRate\"},\"id\":{\"column\":\"id\"},\"isConfirmed\":{\"column\":\"isConfirmed\"},\"lunchCount\":{\"column\":\"lunchCount\"},\"morningSnackCount\":{\"column\":\"morningSnackCount\"},\"notes\":{\"column\":\"notes\"},\"pickUpBy\":{\"column\":\"pickUpBy\"},\"pickUpById\":{\"column\":\"pickUpById\"},\"pickUpTime\":{\"column\":\"pickUpTime\"},\"scheduleId\":{\"column\":\"scheduleId\"},\"scheduledEnd\":{\"column\":\"scheduledEnd\"},\"scheduledStart\":{\"column\":\"scheduledStart\"},\"serviceId\":{\"column\":\"serviceId\"},\"status\":{\"column\":\"status\"},\"updatedAt\":{\"column\":\"updatedAt\"}},\"namespaceId\":\"public\",\"table\":\"CareSession\"}},\"CareSessionToChild\":{\"fields\":{\"A\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"B\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}}},\"relations\":{\"careSession\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"A\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"CareSession\",\"namespace\":\"public\"}},\"child\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"B\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Child\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"A\":{\"column\":\"A\"},\"B\":{\"column\":\"B\"}},\"namespaceId\":\"public\",\"table\":\"_CareSessionToChild\"}},\"Child\":{\"fields\":{\"allergies\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"dateOfBirth\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"familyId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"firstName\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"gender\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/enum@1\",\"kind\":\"scalar\",\"typeParams\":{\"typeName\":\"Gender\"}}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"lastName\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"medications\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"notes\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"schoolGrade\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"schoolName\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"schoolTeacher\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"specialNeeds\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}}},\"relations\":{\"careSchedules\":{\"cardinality\":\"N:M\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"B\"]},\"through\":{\"childColumns\":[\"A\"],\"namespaceId\":\"public\",\"parentColumns\":[\"B\"],\"table\":\"_CareScheduleChildren\",\"targetColumns\":[\"id\"]},\"to\":{\"model\":\"CareSchedule\",\"namespace\":\"public\"}},\"careSessions\":{\"cardinality\":\"N:M\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"B\"]},\"through\":{\"childColumns\":[\"A\"],\"namespaceId\":\"public\",\"parentColumns\":[\"B\"],\"table\":\"_CareSessionToChild\",\"targetColumns\":[\"id\"]},\"to\":{\"model\":\"CareSession\",\"namespace\":\"public\"}},\"family\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"familyId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Family\",\"namespace\":\"public\"}},\"reports\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"childId\"]},\"to\":{\"model\":\"SessionReport\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"allergies\":{\"column\":\"allergies\"},\"createdAt\":{\"column\":\"createdAt\"},\"dateOfBirth\":{\"column\":\"dateOfBirth\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"familyId\":{\"column\":\"familyId\"},\"firstName\":{\"column\":\"firstName\"},\"gender\":{\"column\":\"gender\"},\"id\":{\"column\":\"id\"},\"lastName\":{\"column\":\"lastName\"},\"medications\":{\"column\":\"medications\"},\"notes\":{\"column\":\"notes\"},\"schoolGrade\":{\"column\":\"schoolGrade\"},\"schoolName\":{\"column\":\"schoolName\"},\"schoolTeacher\":{\"column\":\"schoolTeacher\"},\"specialNeeds\":{\"column\":\"specialNeeds\"},\"updatedAt\":{\"column\":\"updatedAt\"}},\"namespaceId\":\"public\",\"table\":\"Child\"}},\"Document\":{\"fields\":{\"category\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"description\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"familyId\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"fileName\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"filePath\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"fileSize\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/int4@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"mimeType\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}}},\"relations\":{\"family\":{\"cardinality\":\"N:1\",\"nullable\":true,\"on\":{\"localFields\":[\"familyId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Family\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"category\":{\"column\":\"category\"},\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"description\":{\"column\":\"description\"},\"familyId\":{\"column\":\"familyId\"},\"fileName\":{\"column\":\"fileName\"},\"filePath\":{\"column\":\"filePath\"},\"fileSize\":{\"column\":\"fileSize\"},\"id\":{\"column\":\"id\"},\"mimeType\":{\"column\":\"mimeType\"},\"updatedAt\":{\"column\":\"updatedAt\"}},\"namespaceId\":\"public\",\"table\":\"Document\"}},\"Expense\":{\"fields\":{\"amount\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/numeric-bignumber@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":10,\"scale\":2}}},\"category\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"description\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"expenseDate\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"familyId\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"notes\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}}},\"relations\":{\"family\":{\"cardinality\":\"N:1\",\"nullable\":true,\"on\":{\"localFields\":[\"familyId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Family\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"amount\":{\"column\":\"amount\"},\"category\":{\"column\":\"category\"},\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"description\":{\"column\":\"description\"},\"expenseDate\":{\"column\":\"expenseDate\"},\"familyId\":{\"column\":\"familyId\"},\"id\":{\"column\":\"id\"},\"notes\":{\"column\":\"notes\"},\"updatedAt\":{\"column\":\"updatedAt\"}},\"namespaceId\":\"public\",\"table\":\"Expense\"}},\"Family\":{\"fields\":{\"address\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"city\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"email\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"emergencyContact\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"emergencyPhone\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"familyName\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"notes\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"parentFirstName\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"parentLastName\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"phone\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"state\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"zipCode\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}}},\"relations\":{\"careSchedules\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"familyId\"]},\"to\":{\"model\":\"CareSchedule\",\"namespace\":\"public\"}},\"careSessions\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"familyId\"]},\"to\":{\"model\":\"CareSession\",\"namespace\":\"public\"}},\"children\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"familyId\"]},\"to\":{\"model\":\"Child\",\"namespace\":\"public\"}},\"documents\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"familyId\"]},\"to\":{\"model\":\"Document\",\"namespace\":\"public\"}},\"expenses\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"familyId\"]},\"to\":{\"model\":\"Expense\",\"namespace\":\"public\"}},\"familyMembers\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"familyId\"]},\"to\":{\"model\":\"FamilyMember\",\"namespace\":\"public\"}},\"payments\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"familyId\"]},\"to\":{\"model\":\"Payment\",\"namespace\":\"public\"}},\"services\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"familyId\"]},\"to\":{\"model\":\"FamilyService\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"address\":{\"column\":\"address\"},\"city\":{\"column\":\"city\"},\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"email\":{\"column\":\"email\"},\"emergencyContact\":{\"column\":\"emergencyContact\"},\"emergencyPhone\":{\"column\":\"emergencyPhone\"},\"familyName\":{\"column\":\"familyName\"},\"id\":{\"column\":\"id\"},\"notes\":{\"column\":\"notes\"},\"parentFirstName\":{\"column\":\"parentFirstName\"},\"parentLastName\":{\"column\":\"parentLastName\"},\"phone\":{\"column\":\"phone\"},\"state\":{\"column\":\"state\"},\"updatedAt\":{\"column\":\"updatedAt\"},\"zipCode\":{\"column\":\"zipCode\"}},\"namespaceId\":\"public\",\"table\":\"Family\"}},\"FamilyMember\":{\"fields\":{\"allergies\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"canPickup\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/bool@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"email\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"familyId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"firstName\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"lastName\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"notes\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"phone\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"relationship\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/enum@1\",\"kind\":\"scalar\",\"typeParams\":{\"typeName\":\"MemberRelationship\"}}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"userId\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}}},\"relations\":{\"family\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"familyId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Family\",\"namespace\":\"public\"}},\"user\":{\"cardinality\":\"N:1\",\"nullable\":true,\"on\":{\"localFields\":[\"userId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"User\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"allergies\":{\"column\":\"allergies\"},\"canPickup\":{\"column\":\"canPickup\"},\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"email\":{\"column\":\"email\"},\"familyId\":{\"column\":\"familyId\"},\"firstName\":{\"column\":\"firstName\"},\"id\":{\"column\":\"id\"},\"lastName\":{\"column\":\"lastName\"},\"notes\":{\"column\":\"notes\"},\"phone\":{\"column\":\"phone\"},\"relationship\":{\"column\":\"relationship\"},\"updatedAt\":{\"column\":\"updatedAt\"},\"userId\":{\"column\":\"userId\"}},\"namespaceId\":\"public\",\"table\":\"FamilyMember\"}},\"FamilyService\":{\"fields\":{\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"familyId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"serviceId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}}},\"relations\":{\"family\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"familyId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Family\",\"namespace\":\"public\"}},\"service\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"serviceId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Service\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"familyId\":{\"column\":\"familyId\"},\"id\":{\"column\":\"id\"},\"serviceId\":{\"column\":\"serviceId\"}},\"namespaceId\":\"public\",\"table\":\"FamilyService\"}},\"Notification\":{\"fields\":{\"body\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"careSessionId\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"familyId\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"read\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/bool@1\",\"kind\":\"scalar\"}},\"title\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"type\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"userId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}}},\"relations\":{\"user\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"userId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"User\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"body\":{\"column\":\"body\"},\"careSessionId\":{\"column\":\"careSessionId\"},\"createdAt\":{\"column\":\"createdAt\"},\"familyId\":{\"column\":\"familyId\"},\"id\":{\"column\":\"id\"},\"read\":{\"column\":\"read\"},\"title\":{\"column\":\"title\"},\"type\":{\"column\":\"type\"},\"userId\":{\"column\":\"userId\"}},\"namespaceId\":\"public\",\"table\":\"Notification\"}},\"Payment\":{\"fields\":{\"amount\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/numeric-bignumber@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":10,\"scale\":2}}},\"careSessionId\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"dueDate\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"familyId\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"invoiceNumber\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"method\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"notes\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"paidDate\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"status\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/enum@1\",\"kind\":\"scalar\",\"typeParams\":{\"typeName\":\"PaymentStatus\"}}},\"taxYear\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/int4@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}}},\"relations\":{\"careSession\":{\"cardinality\":\"N:1\",\"nullable\":true,\"on\":{\"localFields\":[\"careSessionId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"CareSession\",\"namespace\":\"public\"}},\"family\":{\"cardinality\":\"N:1\",\"nullable\":true,\"on\":{\"localFields\":[\"familyId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Family\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"amount\":{\"column\":\"amount\"},\"careSessionId\":{\"column\":\"careSessionId\"},\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"dueDate\":{\"column\":\"dueDate\"},\"familyId\":{\"column\":\"familyId\"},\"id\":{\"column\":\"id\"},\"invoiceNumber\":{\"column\":\"invoiceNumber\"},\"method\":{\"column\":\"method\"},\"notes\":{\"column\":\"notes\"},\"paidDate\":{\"column\":\"paidDate\"},\"status\":{\"column\":\"status\"},\"taxYear\":{\"column\":\"taxYear\"},\"updatedAt\":{\"column\":\"updatedAt\"}},\"namespaceId\":\"public\",\"table\":\"Payment\"}},\"Service\":{\"fields\":{\"code\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"defaultHourlyRate\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/numeric-bignumber@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":10,\"scale\":2}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"description\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"isActive\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/bool@1\",\"kind\":\"scalar\"}},\"name\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"pricingType\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"requiresChildren\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/bool@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}}},\"relations\":{\"careSchedules\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"serviceId\"]},\"to\":{\"model\":\"CareSchedule\",\"namespace\":\"public\"}},\"careSessions\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"serviceId\"]},\"to\":{\"model\":\"CareSession\",\"namespace\":\"public\"}},\"familyServices\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"serviceId\"]},\"to\":{\"model\":\"FamilyService\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"code\":{\"column\":\"code\"},\"createdAt\":{\"column\":\"createdAt\"},\"defaultHourlyRate\":{\"column\":\"defaultHourlyRate\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"description\":{\"column\":\"description\"},\"id\":{\"column\":\"id\"},\"isActive\":{\"column\":\"isActive\"},\"name\":{\"column\":\"name\"},\"pricingType\":{\"column\":\"pricingType\"},\"requiresChildren\":{\"column\":\"requiresChildren\"},\"updatedAt\":{\"column\":\"updatedAt\"}},\"namespaceId\":\"public\",\"table\":\"Service\"}},\"SessionExpense\":{\"fields\":{\"amount\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/numeric-bignumber@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":10,\"scale\":2}}},\"category\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"description\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"notes\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"sessionId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}}},\"relations\":{\"session\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"sessionId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"CareSession\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"amount\":{\"column\":\"amount\"},\"category\":{\"column\":\"category\"},\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"description\":{\"column\":\"description\"},\"id\":{\"column\":\"id\"},\"notes\":{\"column\":\"notes\"},\"sessionId\":{\"column\":\"sessionId\"},\"updatedAt\":{\"column\":\"updatedAt\"}},\"namespaceId\":\"public\",\"table\":\"SessionExpense\"}},\"SessionReport\":{\"fields\":{\"actionTaken\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"careSessionId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"childId\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"description\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"followUpNeeded\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/bool@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"reportedById\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"severity\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/enum@1\",\"kind\":\"scalar\",\"typeParams\":{\"typeName\":\"ReportSeverity\"}}},\"timestamp\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"title\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"type\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/enum@1\",\"kind\":\"scalar\",\"typeParams\":{\"typeName\":\"ReportType\"}}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}}},\"relations\":{\"careSession\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"careSessionId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"CareSession\",\"namespace\":\"public\"}},\"child\":{\"cardinality\":\"N:1\",\"nullable\":false,\"on\":{\"localFields\":[\"childId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"Child\",\"namespace\":\"public\"}},\"reportedBy\":{\"cardinality\":\"N:1\",\"nullable\":true,\"on\":{\"localFields\":[\"reportedById\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"User\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"actionTaken\":{\"column\":\"actionTaken\"},\"careSessionId\":{\"column\":\"careSessionId\"},\"childId\":{\"column\":\"childId\"},\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"description\":{\"column\":\"description\"},\"followUpNeeded\":{\"column\":\"followUpNeeded\"},\"id\":{\"column\":\"id\"},\"reportedById\":{\"column\":\"reportedById\"},\"severity\":{\"column\":\"severity\"},\"timestamp\":{\"column\":\"timestamp\"},\"title\":{\"column\":\"title\"},\"type\":{\"column\":\"type\"},\"updatedAt\":{\"column\":\"updatedAt\"}},\"namespaceId\":\"public\",\"table\":\"SessionReport\"}},\"Setting\":{\"fields\":{\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"key\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"type\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"value\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}}},\"relations\":{},\"storage\":{\"fields\":{\"createdAt\":{\"column\":\"createdAt\"},\"id\":{\"column\":\"id\"},\"key\":{\"column\":\"key\"},\"type\":{\"column\":\"type\"},\"updatedAt\":{\"column\":\"updatedAt\"},\"value\":{\"column\":\"value\"}},\"namespaceId\":\"public\",\"table\":\"Setting\"}},\"Unavailability\":{\"fields\":{\"allDay\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/bool@1\",\"kind\":\"scalar\"}},\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"deletedAt\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"endDate\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"endTime\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"notes\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"reason\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"startDate\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"startTime\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"userId\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}}},\"relations\":{\"user\":{\"cardinality\":\"N:1\",\"nullable\":true,\"on\":{\"localFields\":[\"userId\"],\"targetFields\":[\"id\"]},\"to\":{\"model\":\"User\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"allDay\":{\"column\":\"allDay\"},\"createdAt\":{\"column\":\"createdAt\"},\"deletedAt\":{\"column\":\"deletedAt\"},\"endDate\":{\"column\":\"endDate\"},\"endTime\":{\"column\":\"endTime\"},\"id\":{\"column\":\"id\"},\"notes\":{\"column\":\"notes\"},\"reason\":{\"column\":\"reason\"},\"startDate\":{\"column\":\"startDate\"},\"startTime\":{\"column\":\"startTime\"},\"updatedAt\":{\"column\":\"updatedAt\"},\"userId\":{\"column\":\"userId\"}},\"namespaceId\":\"public\",\"table\":\"Unavailability\"}},\"User\":{\"fields\":{\"createdAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"email\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"firstName\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"id\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"isOwner\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/bool@1\",\"kind\":\"scalar\"}},\"lastName\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"password\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"phone\":{\"nullable\":true,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}},\"updatedAt\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/timestamptz-date@1\",\"kind\":\"scalar\",\"typeParams\":{\"precision\":3}}},\"username\":{\"nullable\":false,\"type\":{\"codecId\":\"pg/text@1\",\"kind\":\"scalar\"}}},\"relations\":{\"familyMember\":{\"cardinality\":\"1:1\",\"nullable\":true,\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"userId\"]},\"to\":{\"model\":\"FamilyMember\",\"namespace\":\"public\"}},\"notifications\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"userId\"]},\"to\":{\"model\":\"Notification\",\"namespace\":\"public\"}},\"reports\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"reportedById\"]},\"to\":{\"model\":\"SessionReport\",\"namespace\":\"public\"}},\"unavailabilities\":{\"cardinality\":\"1:N\",\"on\":{\"localFields\":[\"id\"],\"targetFields\":[\"userId\"]},\"to\":{\"model\":\"Unavailability\",\"namespace\":\"public\"}}},\"storage\":{\"fields\":{\"createdAt\":{\"column\":\"createdAt\"},\"email\":{\"column\":\"email\"},\"firstName\":{\"column\":\"firstName\"},\"id\":{\"column\":\"id\"},\"isOwner\":{\"column\":\"isOwner\"},\"lastName\":{\"column\":\"lastName\"},\"password\":{\"column\":\"password\"},\"phone\":{\"column\":\"phone\"},\"updatedAt\":{\"column\":\"updatedAt\"},\"username\":{\"column\":\"username\"}},\"namespaceId\":\"public\",\"table\":\"User\"}}}}}}"),
	storage: /* @__PURE__ */ JSON.parse("{\"namespaces\":{\"public\":{\"entries\":{\"native_enum\":{\"DayOfWeek\":{\"kind\":\"postgres-enum\",\"members\":[\"SUNDAY\",\"MONDAY\",\"TUESDAY\",\"WEDNESDAY\",\"THURSDAY\",\"FRIDAY\",\"SATURDAY\"],\"typeName\":\"DayOfWeek\"},\"Gender\":{\"kind\":\"postgres-enum\",\"members\":[\"MALE\",\"FEMALE\",\"OTHER\",\"PREFER_NOT_TO_SAY\"],\"typeName\":\"Gender\"},\"MemberRelationship\":{\"kind\":\"postgres-enum\",\"members\":[\"PARENT\",\"GRANDPARENT\",\"AUNT_UNCLE\",\"SIBLING\",\"BABYSITTER\",\"NANNY\",\"OTHER\"],\"typeName\":\"MemberRelationship\"},\"PaymentStatus\":{\"kind\":\"postgres-enum\",\"members\":[\"PENDING\",\"PAID\",\"OVERDUE\",\"CANCELLED\"],\"typeName\":\"PaymentStatus\"},\"RecurrencePattern\":{\"kind\":\"postgres-enum\",\"members\":[\"ONCE\",\"WEEKLY\",\"BIWEEKLY\",\"MONTHLY\"],\"typeName\":\"RecurrencePattern\"},\"ReportSeverity\":{\"kind\":\"postgres-enum\",\"members\":[\"INFO\",\"MINOR\",\"MODERATE\",\"SEVERE\"],\"typeName\":\"ReportSeverity\"},\"ReportType\":{\"kind\":\"postgres-enum\",\"members\":[\"INCIDENT\",\"ACCIDENT\",\"BEHAVIOR\",\"MEAL\",\"NAP\",\"ACTIVITY\",\"MEDICATION\",\"MILESTONE\",\"GENERAL\"],\"typeName\":\"ReportType\"},\"SessionStatus\":{\"kind\":\"postgres-enum\",\"members\":[\"SCHEDULED\",\"IN_PROGRESS\",\"COMPLETED\",\"CANCELLED\"],\"typeName\":\"SessionStatus\"}},\"table\":{\"CareSchedule\":{\"columns\":{\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"daysOfWeek\":{\"codecId\":\"pg/enum@1\",\"dataType\":\"pg/enum\",\"many\":{\"elementNullable\":true},\"nullable\":true,\"typeParams\":{\"typeName\":\"DayOfWeek\"},\"valueSet\":{\"entityKind\":\"valueSet\",\"entityName\":\"DayOfWeek\",\"namespaceId\":\"public\",\"plane\":\"storage\"}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"endDate\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"endTime\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"familyId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"hourlyRate\":{\"codecId\":\"pg/numeric-bignumber@1\",\"dataType\":\"pg/numeric\",\"nullable\":true,\"typeParams\":{\"precision\":10,\"scale\":2}},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"isActive\":{\"codecId\":\"pg/bool@1\",\"dataType\":\"pg/bool\",\"default\":{\"kind\":\"literal\",\"value\":true},\"nullable\":false},\"name\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"notes\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"recurrence\":{\"codecId\":\"pg/enum@1\",\"dataType\":\"pg/enum\",\"default\":{\"kind\":\"literal\",\"value\":\"WEEKLY\"},\"nullable\":false,\"typeParams\":{\"typeName\":\"RecurrencePattern\"},\"valueSet\":{\"entityKind\":\"valueSet\",\"entityName\":\"RecurrencePattern\",\"namespaceId\":\"public\",\"plane\":\"storage\"}},\"serviceId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"startDate\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"startTime\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}}},\"foreignKeys\":[{\"index\":{\"name\":\"CareSchedule_familyId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"familyId\"],\"namespaceId\":\"public\",\"tableName\":\"CareSchedule\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Family\"}},{\"index\":{\"name\":\"CareSchedule_serviceId_idx\"},\"onDelete\":\"restrict\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"serviceId\"],\"namespaceId\":\"public\",\"tableName\":\"CareSchedule\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Service\"}}],\"indexes\":[{\"columns\":[\"deletedAt\"],\"name\":\"CareSchedule_deletedAt_idx\",\"unique\":false},{\"columns\":[\"familyId\"],\"name\":\"CareSchedule_familyId_idx\",\"unique\":false},{\"columns\":[\"isActive\"],\"name\":\"CareSchedule_isActive_idx\",\"unique\":false},{\"columns\":[\"serviceId\"],\"name\":\"CareSchedule_serviceId_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"CareSession\":{\"columns\":{\"actualEnd\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"actualStart\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"afternoonSnackCount\":{\"codecId\":\"pg/int4@1\",\"dataType\":\"pg/int4\",\"default\":{\"kind\":\"literal\",\"value\":0},\"nullable\":false},\"breakfastCount\":{\"codecId\":\"pg/int4@1\",\"dataType\":\"pg/int4\",\"default\":{\"kind\":\"literal\",\"value\":0},\"nullable\":false},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"dinnerCount\":{\"codecId\":\"pg/int4@1\",\"dataType\":\"pg/int4\",\"default\":{\"kind\":\"literal\",\"value\":0},\"nullable\":false},\"dropOffBy\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"dropOffById\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"dropOffTime\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"familyId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"hourlyRate\":{\"codecId\":\"pg/numeric-bignumber@1\",\"dataType\":\"pg/numeric\",\"nullable\":true,\"typeParams\":{\"precision\":10,\"scale\":2}},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"isConfirmed\":{\"codecId\":\"pg/bool@1\",\"dataType\":\"pg/bool\",\"default\":{\"kind\":\"literal\",\"value\":false},\"nullable\":false},\"lunchCount\":{\"codecId\":\"pg/int4@1\",\"dataType\":\"pg/int4\",\"default\":{\"kind\":\"literal\",\"value\":0},\"nullable\":false},\"morningSnackCount\":{\"codecId\":\"pg/int4@1\",\"dataType\":\"pg/int4\",\"default\":{\"kind\":\"literal\",\"value\":0},\"nullable\":false},\"notes\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"pickUpBy\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"pickUpById\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"pickUpTime\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"scheduleId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"scheduledEnd\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"scheduledStart\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"serviceId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"status\":{\"codecId\":\"pg/enum@1\",\"dataType\":\"pg/enum\",\"default\":{\"kind\":\"literal\",\"value\":\"SCHEDULED\"},\"nullable\":false,\"typeParams\":{\"typeName\":\"SessionStatus\"},\"valueSet\":{\"entityKind\":\"valueSet\",\"entityName\":\"SessionStatus\",\"namespaceId\":\"public\",\"plane\":\"storage\"}},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}}},\"foreignKeys\":[{\"index\":{\"name\":\"CareSession_familyId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"familyId\"],\"namespaceId\":\"public\",\"tableName\":\"CareSession\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Family\"}},{\"index\":{\"name\":\"CareSession_scheduleId_idx\"},\"onDelete\":\"setNull\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"scheduleId\"],\"namespaceId\":\"public\",\"tableName\":\"CareSession\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"CareSchedule\"}},{\"index\":{\"name\":\"CareSession_serviceId_idx\"},\"onDelete\":\"restrict\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"serviceId\"],\"namespaceId\":\"public\",\"tableName\":\"CareSession\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Service\"}}],\"indexes\":[{\"columns\":[\"deletedAt\"],\"name\":\"CareSession_deletedAt_idx\",\"unique\":false},{\"columns\":[\"familyId\"],\"name\":\"CareSession_familyId_idx\",\"unique\":false},{\"columns\":[\"isConfirmed\"],\"name\":\"CareSession_isConfirmed_idx\",\"unique\":false},{\"columns\":[\"scheduleId\"],\"name\":\"CareSession_scheduleId_idx\",\"unique\":false},{\"columns\":[\"scheduledStart\"],\"name\":\"CareSession_scheduledStart_idx\",\"unique\":false},{\"columns\":[\"serviceId\"],\"name\":\"CareSession_serviceId_idx\",\"unique\":false},{\"columns\":[\"status\"],\"name\":\"CareSession_status_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"Child\":{\"columns\":{\"allergies\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"dateOfBirth\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"familyId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"firstName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"gender\":{\"codecId\":\"pg/enum@1\",\"dataType\":\"pg/enum\",\"nullable\":true,\"typeParams\":{\"typeName\":\"Gender\"},\"valueSet\":{\"entityKind\":\"valueSet\",\"entityName\":\"Gender\",\"namespaceId\":\"public\",\"plane\":\"storage\"}},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"lastName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"medications\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"notes\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"schoolGrade\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"schoolName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"schoolTeacher\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"specialNeeds\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}}},\"foreignKeys\":[{\"index\":{\"name\":\"Child_familyId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"familyId\"],\"namespaceId\":\"public\",\"tableName\":\"Child\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Family\"}}],\"indexes\":[{\"columns\":[\"deletedAt\"],\"name\":\"Child_deletedAt_idx\",\"unique\":false},{\"columns\":[\"familyId\"],\"name\":\"Child_familyId_idx\",\"unique\":false},{\"columns\":[\"lastName\",\"firstName\"],\"name\":\"Child_lastName_firstName_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"Document\":{\"columns\":{\"category\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"description\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"familyId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"fileName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"filePath\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"fileSize\":{\"codecId\":\"pg/int4@1\",\"dataType\":\"pg/int4\",\"nullable\":true},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"mimeType\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}}},\"foreignKeys\":[{\"index\":{\"name\":\"Document_familyId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"familyId\"],\"namespaceId\":\"public\",\"tableName\":\"Document\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Family\"}}],\"indexes\":[{\"columns\":[\"category\"],\"name\":\"Document_category_idx\",\"unique\":false},{\"columns\":[\"deletedAt\"],\"name\":\"Document_deletedAt_idx\",\"unique\":false},{\"columns\":[\"familyId\"],\"name\":\"Document_familyId_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"Expense\":{\"columns\":{\"amount\":{\"codecId\":\"pg/numeric-bignumber@1\",\"dataType\":\"pg/numeric\",\"nullable\":false,\"typeParams\":{\"precision\":10,\"scale\":2}},\"category\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"description\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"expenseDate\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"familyId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"notes\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}}},\"foreignKeys\":[{\"index\":{\"name\":\"Expense_familyId_idx\"},\"onDelete\":\"setNull\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"familyId\"],\"namespaceId\":\"public\",\"tableName\":\"Expense\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Family\"}}],\"indexes\":[{\"columns\":[\"category\"],\"name\":\"Expense_category_idx\",\"unique\":false},{\"columns\":[\"deletedAt\"],\"name\":\"Expense_deletedAt_idx\",\"unique\":false},{\"columns\":[\"expenseDate\"],\"name\":\"Expense_expenseDate_idx\",\"unique\":false},{\"columns\":[\"familyId\"],\"name\":\"Expense_familyId_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"Family\":{\"columns\":{\"address\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"city\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"email\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"emergencyContact\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"emergencyPhone\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"familyName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"notes\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"parentFirstName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"parentLastName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"phone\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"state\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"zipCode\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true}},\"foreignKeys\":[],\"indexes\":[{\"columns\":[\"deletedAt\"],\"name\":\"Family_deletedAt_idx\",\"unique\":false},{\"columns\":[\"email\"],\"name\":\"Family_email_idx\",\"unique\":false},{\"columns\":[\"familyName\"],\"name\":\"Family_familyName_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"FamilyMember\":{\"columns\":{\"allergies\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"canPickup\":{\"codecId\":\"pg/bool@1\",\"dataType\":\"pg/bool\",\"default\":{\"kind\":\"literal\",\"value\":false},\"nullable\":false},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"email\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"familyId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"firstName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"lastName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"notes\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"phone\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"relationship\":{\"codecId\":\"pg/enum@1\",\"dataType\":\"pg/enum\",\"nullable\":false,\"typeParams\":{\"typeName\":\"MemberRelationship\"},\"valueSet\":{\"entityKind\":\"valueSet\",\"entityName\":\"MemberRelationship\",\"namespaceId\":\"public\",\"plane\":\"storage\"}},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"userId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true}},\"foreignKeys\":[{\"index\":{\"name\":\"FamilyMember_familyId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"familyId\"],\"namespaceId\":\"public\",\"tableName\":\"FamilyMember\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Family\"}},{\"index\":{\"name\":\"FamilyMember_userId_key\"},\"onDelete\":\"setNull\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"userId\"],\"namespaceId\":\"public\",\"tableName\":\"FamilyMember\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"User\"}}],\"indexes\":[{\"columns\":[\"canPickup\"],\"name\":\"FamilyMember_canPickup_idx\",\"unique\":false},{\"columns\":[\"deletedAt\"],\"name\":\"FamilyMember_deletedAt_idx\",\"unique\":false},{\"columns\":[\"familyId\"],\"name\":\"FamilyMember_familyId_idx\",\"unique\":false},{\"columns\":[\"userId\"],\"name\":\"FamilyMember_userId_key\",\"unique\":true}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"FamilyService\":{\"columns\":{\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"familyId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"serviceId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false}},\"foreignKeys\":[{\"index\":{\"name\":\"FamilyService_familyId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"familyId\"],\"namespaceId\":\"public\",\"tableName\":\"FamilyService\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Family\"}},{\"index\":{\"name\":\"FamilyService_serviceId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"serviceId\"],\"namespaceId\":\"public\",\"tableName\":\"FamilyService\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Service\"}}],\"indexes\":[{\"columns\":[\"deletedAt\"],\"name\":\"FamilyService_deletedAt_idx\",\"unique\":false},{\"columns\":[\"familyId\"],\"name\":\"FamilyService_familyId_idx\",\"unique\":false},{\"columns\":[\"familyId\",\"serviceId\"],\"name\":\"FamilyService_familyId_serviceId_key\",\"unique\":true},{\"columns\":[\"serviceId\"],\"name\":\"FamilyService_serviceId_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"Notification\":{\"columns\":{\"body\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"careSessionId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"familyId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"read\":{\"codecId\":\"pg/bool@1\",\"dataType\":\"pg/bool\",\"default\":{\"kind\":\"literal\",\"value\":false},\"nullable\":false},\"title\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"type\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"userId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false}},\"foreignKeys\":[{\"index\":{\"name\":\"Notification_userId_read_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"userId\"],\"namespaceId\":\"public\",\"tableName\":\"Notification\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"User\"}}],\"indexes\":[{\"columns\":[\"userId\",\"createdAt\"],\"name\":\"Notification_userId_createdAt_idx\",\"unique\":false},{\"columns\":[\"userId\",\"read\"],\"name\":\"Notification_userId_read_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"Payment\":{\"columns\":{\"amount\":{\"codecId\":\"pg/numeric-bignumber@1\",\"dataType\":\"pg/numeric\",\"nullable\":false,\"typeParams\":{\"precision\":10,\"scale\":2}},\"careSessionId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"dueDate\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"familyId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"invoiceNumber\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"method\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"notes\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"paidDate\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"status\":{\"codecId\":\"pg/enum@1\",\"dataType\":\"pg/enum\",\"default\":{\"kind\":\"literal\",\"value\":\"PENDING\"},\"nullable\":false,\"typeParams\":{\"typeName\":\"PaymentStatus\"},\"valueSet\":{\"entityKind\":\"valueSet\",\"entityName\":\"PaymentStatus\",\"namespaceId\":\"public\",\"plane\":\"storage\"}},\"taxYear\":{\"codecId\":\"pg/int4@1\",\"dataType\":\"pg/int4\",\"nullable\":true},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}}},\"foreignKeys\":[{\"index\":{\"name\":\"Payment_familyId_idx\"},\"onDelete\":\"restrict\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"familyId\"],\"namespaceId\":\"public\",\"tableName\":\"Payment\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Family\"}},{\"onDelete\":\"setNull\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"careSessionId\"],\"namespaceId\":\"public\",\"tableName\":\"Payment\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"CareSession\"}}],\"indexes\":[{\"columns\":[\"deletedAt\"],\"name\":\"Payment_deletedAt_idx\",\"unique\":false},{\"columns\":[\"dueDate\"],\"name\":\"Payment_dueDate_idx\",\"unique\":false},{\"columns\":[\"familyId\"],\"name\":\"Payment_familyId_idx\",\"unique\":false},{\"columns\":[\"invoiceNumber\"],\"name\":\"Payment_invoiceNumber_key\",\"unique\":true},{\"columns\":[\"paidDate\"],\"name\":\"Payment_paidDate_idx\",\"unique\":false},{\"columns\":[\"status\"],\"name\":\"Payment_status_idx\",\"unique\":false},{\"columns\":[\"taxYear\"],\"name\":\"Payment_taxYear_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"Service\":{\"columns\":{\"code\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"defaultHourlyRate\":{\"codecId\":\"pg/numeric-bignumber@1\",\"dataType\":\"pg/numeric\",\"nullable\":true,\"typeParams\":{\"precision\":10,\"scale\":2}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"description\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"isActive\":{\"codecId\":\"pg/bool@1\",\"dataType\":\"pg/bool\",\"default\":{\"kind\":\"literal\",\"value\":true},\"nullable\":false},\"name\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"pricingType\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"default\":{\"kind\":\"literal\",\"value\":\"FLAT\"},\"nullable\":false},\"requiresChildren\":{\"codecId\":\"pg/bool@1\",\"dataType\":\"pg/bool\",\"default\":{\"kind\":\"literal\",\"value\":false},\"nullable\":false},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}}},\"foreignKeys\":[],\"indexes\":[{\"columns\":[\"code\"],\"name\":\"Service_code_idx\",\"unique\":false},{\"columns\":[\"code\"],\"name\":\"Service_code_key\",\"unique\":true},{\"columns\":[\"deletedAt\"],\"name\":\"Service_deletedAt_idx\",\"unique\":false},{\"columns\":[\"isActive\"],\"name\":\"Service_isActive_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"SessionExpense\":{\"columns\":{\"amount\":{\"codecId\":\"pg/numeric-bignumber@1\",\"dataType\":\"pg/numeric\",\"nullable\":false,\"typeParams\":{\"precision\":10,\"scale\":2}},\"category\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"description\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"notes\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"sessionId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}}},\"foreignKeys\":[{\"index\":{\"name\":\"SessionExpense_sessionId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"sessionId\"],\"namespaceId\":\"public\",\"tableName\":\"SessionExpense\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"CareSession\"}}],\"indexes\":[{\"columns\":[\"category\"],\"name\":\"SessionExpense_category_idx\",\"unique\":false},{\"columns\":[\"deletedAt\"],\"name\":\"SessionExpense_deletedAt_idx\",\"unique\":false},{\"columns\":[\"sessionId\"],\"name\":\"SessionExpense_sessionId_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"SessionReport\":{\"columns\":{\"actionTaken\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"careSessionId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"childId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"description\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"followUpNeeded\":{\"codecId\":\"pg/bool@1\",\"dataType\":\"pg/bool\",\"default\":{\"kind\":\"literal\",\"value\":false},\"nullable\":false},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"reportedById\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"severity\":{\"codecId\":\"pg/enum@1\",\"dataType\":\"pg/enum\",\"default\":{\"kind\":\"literal\",\"value\":\"INFO\"},\"nullable\":false,\"typeParams\":{\"typeName\":\"ReportSeverity\"},\"valueSet\":{\"entityKind\":\"valueSet\",\"entityName\":\"ReportSeverity\",\"namespaceId\":\"public\",\"plane\":\"storage\"}},\"timestamp\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"title\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"type\":{\"codecId\":\"pg/enum@1\",\"dataType\":\"pg/enum\",\"nullable\":false,\"typeParams\":{\"typeName\":\"ReportType\"},\"valueSet\":{\"entityKind\":\"valueSet\",\"entityName\":\"ReportType\",\"namespaceId\":\"public\",\"plane\":\"storage\"}},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}}},\"foreignKeys\":[{\"index\":{\"name\":\"SessionReport_careSessionId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"careSessionId\"],\"namespaceId\":\"public\",\"tableName\":\"SessionReport\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"CareSession\"}},{\"index\":{\"name\":\"SessionReport_childId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"childId\"],\"namespaceId\":\"public\",\"tableName\":\"SessionReport\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Child\"}},{\"onDelete\":\"setNull\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"reportedById\"],\"namespaceId\":\"public\",\"tableName\":\"SessionReport\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"User\"}}],\"indexes\":[{\"columns\":[\"careSessionId\"],\"name\":\"SessionReport_careSessionId_idx\",\"unique\":false},{\"columns\":[\"childId\"],\"name\":\"SessionReport_childId_idx\",\"unique\":false},{\"columns\":[\"deletedAt\"],\"name\":\"SessionReport_deletedAt_idx\",\"unique\":false},{\"columns\":[\"severity\"],\"name\":\"SessionReport_severity_idx\",\"unique\":false},{\"columns\":[\"timestamp\"],\"name\":\"SessionReport_timestamp_idx\",\"unique\":false},{\"columns\":[\"type\"],\"name\":\"SessionReport_type_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"Setting\":{\"columns\":{\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"key\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"type\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"default\":{\"kind\":\"literal\",\"value\":\"string\"},\"nullable\":false},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"value\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false}},\"foreignKeys\":[],\"indexes\":[{\"columns\":[\"key\"],\"name\":\"Setting_key_idx\",\"unique\":false},{\"columns\":[\"key\"],\"name\":\"Setting_key_key\",\"unique\":true}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"Unavailability\":{\"columns\":{\"allDay\":{\"codecId\":\"pg/bool@1\",\"dataType\":\"pg/bool\",\"default\":{\"kind\":\"literal\",\"value\":true},\"nullable\":false},\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"deletedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":true,\"typeParams\":{\"precision\":3}},\"endDate\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"endTime\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"notes\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"reason\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"startDate\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"startTime\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"userId\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true}},\"foreignKeys\":[{\"index\":{\"name\":\"Unavailability_userId_idx\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"userId\"],\"namespaceId\":\"public\",\"tableName\":\"Unavailability\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"User\"}}],\"indexes\":[{\"columns\":[\"deletedAt\"],\"name\":\"Unavailability_deletedAt_idx\",\"unique\":false},{\"columns\":[\"endDate\"],\"name\":\"Unavailability_endDate_idx\",\"unique\":false},{\"columns\":[\"startDate\"],\"name\":\"Unavailability_startDate_idx\",\"unique\":false},{\"columns\":[\"userId\"],\"name\":\"Unavailability_userId_idx\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"User\":{\"columns\":{\"createdAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"default\":{\"expression\":\"now()\",\"kind\":\"function\"},\"nullable\":false,\"typeParams\":{\"precision\":3}},\"email\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"firstName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"id\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"isOwner\":{\"codecId\":\"pg/bool@1\",\"dataType\":\"pg/bool\",\"default\":{\"kind\":\"literal\",\"value\":false},\"nullable\":false},\"lastName\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"password\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"phone\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":true},\"updatedAt\":{\"codecId\":\"pg/timestamptz-date@1\",\"dataType\":\"pg/timestamptz\",\"nullable\":false,\"typeParams\":{\"precision\":3}},\"username\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false}},\"foreignKeys\":[],\"indexes\":[{\"columns\":[\"email\"],\"name\":\"User_email_idx\",\"unique\":false},{\"columns\":[\"email\"],\"name\":\"User_email_key\",\"unique\":true},{\"columns\":[\"isOwner\"],\"name\":\"User_isOwner_idx\",\"unique\":false},{\"columns\":[\"username\"],\"name\":\"User_username_key\",\"unique\":true}],\"primaryKey\":{\"columns\":[\"id\"]},\"uniques\":[]},\"_CareScheduleChildren\":{\"columns\":{\"A\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"B\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false}},\"foreignKeys\":[{\"index\":{\"name\":\"_CareScheduleChildren_B_index\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"B\"],\"namespaceId\":\"public\",\"tableName\":\"_CareScheduleChildren\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Child\"}},{\"index\":{\"primaryKey\":true},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"A\"],\"namespaceId\":\"public\",\"tableName\":\"_CareScheduleChildren\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"CareSchedule\"}}],\"indexes\":[{\"columns\":[\"B\"],\"name\":\"_CareScheduleChildren_B_index\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"A\",\"B\"],\"name\":\"_CareScheduleChildren_AB_pkey\"},\"uniques\":[]},\"_CareSessionToChild\":{\"columns\":{\"A\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false},\"B\":{\"codecId\":\"pg/text@1\",\"dataType\":\"pg/text\",\"nullable\":false}},\"foreignKeys\":[{\"index\":{\"name\":\"_CareSessionToChild_B_index\"},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"B\"],\"namespaceId\":\"public\",\"tableName\":\"_CareSessionToChild\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"Child\"}},{\"index\":{\"primaryKey\":true},\"onDelete\":\"cascade\",\"onUpdate\":\"cascade\",\"source\":{\"columns\":[\"A\"],\"namespaceId\":\"public\",\"tableName\":\"_CareSessionToChild\"},\"target\":{\"columns\":[\"id\"],\"namespaceId\":\"public\",\"tableName\":\"CareSession\"}}],\"indexes\":[{\"columns\":[\"B\"],\"name\":\"_CareSessionToChild_B_index\",\"unique\":false}],\"primaryKey\":{\"columns\":[\"A\",\"B\"],\"name\":\"_CareSessionToChild_AB_pkey\"},\"uniques\":[]}},\"valueSet\":{\"DayOfWeek\":{\"kind\":\"valueSet\",\"values\":[\"SUNDAY\",\"MONDAY\",\"TUESDAY\",\"WEDNESDAY\",\"THURSDAY\",\"FRIDAY\",\"SATURDAY\"]},\"Gender\":{\"kind\":\"valueSet\",\"values\":[\"MALE\",\"FEMALE\",\"OTHER\",\"PREFER_NOT_TO_SAY\"]},\"MemberRelationship\":{\"kind\":\"valueSet\",\"values\":[\"PARENT\",\"GRANDPARENT\",\"AUNT_UNCLE\",\"SIBLING\",\"BABYSITTER\",\"NANNY\",\"OTHER\"]},\"PaymentStatus\":{\"kind\":\"valueSet\",\"values\":[\"PENDING\",\"PAID\",\"OVERDUE\",\"CANCELLED\"]},\"RecurrencePattern\":{\"kind\":\"valueSet\",\"values\":[\"ONCE\",\"WEEKLY\",\"BIWEEKLY\",\"MONTHLY\"]},\"ReportSeverity\":{\"kind\":\"valueSet\",\"values\":[\"INFO\",\"MINOR\",\"MODERATE\",\"SEVERE\"]},\"ReportType\":{\"kind\":\"valueSet\",\"values\":[\"INCIDENT\",\"ACCIDENT\",\"BEHAVIOR\",\"MEAL\",\"NAP\",\"ACTIVITY\",\"MEDICATION\",\"MILESTONE\",\"GENERAL\"]},\"SessionStatus\":{\"kind\":\"valueSet\",\"values\":[\"SCHEDULED\",\"IN_PROGRESS\",\"COMPLETED\",\"CANCELLED\"]}}},\"id\":\"public\",\"kind\":\"postgres-schema\"}},\"storageHash\":\"6357f6ecb2c66a292b17355408d7ba87d9e8c016329f988467b7d6dbeaf547b2\"}"),
	execution: {
		"executionHash": "f0697fc6cae865df4f655c335f025b3f183cfe08087525655020c52284fb61f6",
		"mutations": { "defaults": [
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "CareSchedule",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "CareSchedule",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "CareSchedule",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "CareSession",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "CareSession",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "CareSession",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Child",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "Child",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Child",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Document",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "Document",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Document",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Expense",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Expense",
					"field": "expenseDate",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "Expense",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Expense",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Family",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "Family",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Family",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "FamilyMember",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "FamilyMember",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "FamilyMember",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "FamilyService",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "FamilyService",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Notification",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "Notification",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Payment",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "Payment",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Payment",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Service",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "Service",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Service",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "SessionExpense",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "SessionExpense",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "SessionExpense",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "SessionReport",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "SessionReport",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "SessionReport",
					"field": "timestamp",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "SessionReport",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Setting",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "Setting",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Setting",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Unavailability",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "Unavailability",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "Unavailability",
					"field": "updatedAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "User",
					"field": "createdAt",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "uuidv4",
					"kind": "generator"
				},
				"ref": {
					"entry": "User",
					"field": "id",
					"namespace": "public"
				}
			},
			{
				"onCreate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"onUpdate": {
					"id": "timestampNow",
					"kind": "generator",
					"params": { "precision": 3 }
				},
				"ref": {
					"entry": "User",
					"field": "updatedAt",
					"namespace": "public"
				}
			}
		] }
	},
	requiredCapabilities: [
		"conn.interactiveTransactions",
		"db.checkConstraint",
		"db.defaultInInsert",
		"db.distinctOn",
		"db.forKeyShare",
		"db.forNoKeyUpdate",
		"db.forShare",
		"db.forUpdate",
		"db.fullJoin",
		"db.indexNullsOrder",
		"db.insertOnConflictSkip",
		"db.insertOnConflictTarget",
		"db.insertOnConflictWithoutTarget",
		"db.jsonAgg",
		"db.jsonAggWithoutTruncation",
		"db.lateral",
		"db.lockNowait",
		"db.lockOf",
		"db.lockSkipLocked",
		"db.outerReferencesInDerivedTables",
		"db.returning",
		"db.rightJoin",
		"db.scalarList"
	],
	extensions: {},
	meta: {},
	_generated: {
		"warning": "⚠️  GENERATED FILE - DO NOT EDIT",
		"message": "This file is automatically generated by \"prisma contract emit\".",
		"regenerate": "To regenerate, run: prisma contract emit"
	}
};
//#endregion
//#region src/lib/db.ts
if (process.env.NODE_ENV === "production") {
	const envPath = resolve(process.cwd(), ".env");
	const result = config({ path: envPath });
	if (result.error) console.warn(`[DB] Warning: Could not load .env file: ${result.error.message}`);
	else console.log(`[DB] Loaded .env from: ${envPath}`);
}
function resolveDatabaseUrl() {
	const dbUrl = process.env.DATABASE_URL;
	console.log(`[DB] Initial DATABASE_URL check - contains slcert: ${dbUrl?.includes("slcert=")}`);
	if (!dbUrl?.includes("slcert=")) return dbUrl;
	const certPathMatch = dbUrl.match(/slcert=([^&]+)/);
	if (!certPathMatch) {
		console.error(`[DB] ❌ Could not extract certificate path from DATABASE_URL`);
		return dbUrl;
	}
	let certPath = decodeURIComponent(certPathMatch[1]);
	const originalCertPath = certPath;
	const cwd = process.cwd();
	console.log(`[DB] Original certificate path from env: ${originalCertPath}`);
	console.log(`[DB] Current working directory: ${cwd}`);
	const pathsToTry = [];
	if (certPath.startsWith("/")) pathsToTry.push(certPath);
	else {
		if (certPath.startsWith("../")) pathsToTry.push(resolve(cwd, certPath));
		else pathsToTry.push(resolve(cwd, certPath));
		pathsToTry.push(resolve(cwd, "lnpg-cert.crt"), resolve(cwd, "certs", "lnpg-cert.crt"), resolve(cwd, "..", "lnpg-cert.crt"), resolve(cwd, "..", "..", "lnpg-cert.crt"), "/etc/ssl/certs/lnpg-cert.crt", "/root/lnpg-cert.crt");
	}
	console.log(`[DB] Trying certificate paths:`, pathsToTry);
	for (const testPath of pathsToTry) if (existsSync(testPath)) {
		console.log(`[DB] ✅ SSL certificate found at: ${testPath}`);
		const urlPath = testPath.replace(/\\/g, "/");
		const updatedUrl = dbUrl.replace(/slcert=[^&]+/, `slcert=${encodeURIComponent(urlPath)}`);
		console.log(`[DB] ✅ Updated DATABASE_URL with resolved certificate path`);
		return updatedUrl;
	}
	console.error(`[DB] ❌ SSL certificate not found!`);
	console.error(`[DB] ❌ Original path: ${originalCertPath}`);
	console.error(`[DB] ❌ Current working directory: ${cwd}`);
	console.error(`[DB] ❌ Tried ${pathsToTry.length} locations:`, pathsToTry);
	console.error(`[DB] ❌ Please ensure lnpg-cert.crt is deployed to your production server.`);
	console.error(`[DB] ❌ Recommended: Place certificate at ${resolve(cwd, "lnpg-cert.crt")}`);
	return dbUrl;
}
console.log(`[DB] ===== Database Connection Initialization =====`);
console.log(`[DB] NODE_ENV: ${process.env.NODE_ENV || "not set"}`);
console.log(`[DB] DATABASE_URL is set: ${!!process.env.DATABASE_URL}`);
var resolvedDatabaseUrl = resolveDatabaseUrl();
if (resolvedDatabaseUrl && resolvedDatabaseUrl !== process.env.DATABASE_URL) {
	process.env.DATABASE_URL = resolvedDatabaseUrl;
	console.log(`[DB] ✅ DATABASE_URL updated with resolved certificate path`);
} else console.log(`[DB] DATABASE_URL unchanged (no certificate path resolution needed or failed)`);
var contract = contractFromJson(contract_default);
function createPrismaClient() {
	const dbUrl = process.env.DATABASE_URL || "";
	if (!dbUrl) {
		console.error(`[DB] ❌ FATAL: DATABASE_URL is not set!`);
		throw new Error("DATABASE_URL environment variable is not set");
	}
	const maskedUrl = dbUrl.replace(/:([^:@]+)@/, ":****@");
	console.log(`[DB] Connecting to database: ${maskedUrl.split("?")[0]}...`);
	const pool = new Pool({
		connectionString: dbUrl,
		ssl: dbUrl.includes("sslcert=") ? { rejectUnauthorized: false } : false
	});
	return postgres({
		contract,
		pg: pool
	});
}
var globalForPrisma = globalThis;
var prisma = globalForPrisma.prismaGlobal ?? createPrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prismaGlobal = prisma;
var models = prisma.orm.public;
/** Unfiltered collections, including soft-deleted rows. */
var dbIncludingDeleted = {
	family: models.Family,
	child: models.Child,
	familyMember: models.FamilyMember,
	familyService: models.FamilyService,
	careSchedule: models.CareSchedule,
	careSession: models.CareSession,
	service: models.Service,
	payment: models.Payment,
	sessionReport: models.SessionReport,
	expense: models.Expense,
	sessionExpense: models.SessionExpense,
	document: models.Document,
	unavailability: models.Unavailability,
	user: models.User,
	notification: models.Notification,
	setting: models.Setting,
	transaction: prisma.transaction.bind(prisma)
};
/** Restrict a soft-delete model to rows that have not been deleted. */
function live(collection) {
	return collection.where((row) => row.deletedAt.isNull());
}
/** Default model collections. Soft-delete reads should go through live(). */
var db = {
	family: models.Family,
	child: models.Child,
	familyMember: models.FamilyMember,
	familyService: models.FamilyService,
	careSchedule: models.CareSchedule,
	careSession: models.CareSession,
	service: models.Service,
	payment: models.Payment,
	sessionReport: models.SessionReport,
	expense: models.Expense,
	sessionExpense: models.SessionExpense,
	document: models.Document,
	unavailability: models.Unavailability,
	user: models.User,
	notification: models.Notification,
	setting: models.Setting,
	transaction: prisma.transaction.bind(prisma)
};
async function countRows(collection) {
	const { total } = await collection.aggregate((agg) => ({ total: agg.count() }));
	return Number(total);
}
async function softDelete(collection, id) {
	await collection.where({ id }).updateFirst({ deletedAt: /* @__PURE__ */ new Date() });
}
//#endregion
//#region src/lib/server-redirect.ts
function serverRedirect(location, init) {
	const target = /^https?:\/\//i.test(location) ? location : location.startsWith("/") ? location : `/${location}`;
	return redirect(target, init);
}
//#endregion
//#region src/lib/password.ts
var SCRYPT_PREFIX = "scrypt$";
var KEY_LEN = 64;
function parseStoredHash(stored) {
	if (!stored.startsWith(SCRYPT_PREFIX)) return null;
	const parts = stored.split("$");
	if (parts.length !== 3 || parts[0] !== "scrypt") return null;
	const salt = Buffer.from(parts[1], "hex");
	const hash = Buffer.from(parts[2], "hex");
	if (salt.length === 0 || hash.length === 0) return null;
	return {
		salt,
		hash
	};
}
function hashPassword(plain) {
	const salt = randomBytes(16);
	const hash = scryptSync(plain, salt, KEY_LEN);
	return `${SCRYPT_PREFIX}${salt.toString("hex")}$${hash.toString("hex")}`;
}
function verifyPassword(plain, stored) {
	const parsed = parseStoredHash(stored);
	if (parsed) {
		const derived = scryptSync(plain, parsed.salt, parsed.hash.length);
		if (derived.length !== parsed.hash.length) return false;
		return timingSafeEqual(derived, parsed.hash);
	}
	return stored === plain;
}
function needsRehash(stored) {
	return !stored.startsWith(SCRYPT_PREFIX);
}
//#endregion
//#region src/lib/role-cookie.ts
/** Cookie synced from middleware on every request — source of truth for nav role on the client. */
var ROLE_COOKIE = "ls-role";
function roleCookieValue(isOwner) {
	return isOwner ? "owner" : "parent";
}
function readRoleCookie() {
	if (typeof document === "undefined") return null;
	const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${ROLE_COOKIE}=([^;]+)`));
	const value = decodeURIComponent(match?.[1] ?? "");
	return value === "owner" || value === "parent" ? value : null;
}
//#endregion
//#region src/server/role-cookie.ts
var roleCookie = createCookie(ROLE_COOKIE, {
	path: "/",
	sameSite: "lax",
	maxAge: 31536e3
});
async function serializeRoleCookie(value) {
	return roleCookie.serialize(value);
}
async function serializeClearRoleCookie() {
	return roleCookie.serialize("", { maxAge: 0 });
}
async function setRoleCookie(value) {
	const event = getRequestEvent();
	const serialized = await serializeRoleCookie(value);
	event?.response.headers.append("Set-Cookie", serialized);
}
async function clearRoleCookie() {
	const event = getRequestEvent();
	const serialized = await serializeClearRoleCookie();
	event?.response.headers.append("Set-Cookie", serialized);
}
//#endregion
//#region env.ts
var DEV_SESSION_SECRET = "dev-only-session-secret-do-not-use-in-prod!";
var env_default = {
	server: {
		SESSION_SECRET: v.pipe(v.optional(v.string(), ""), v.transform((value) => {
			const trimmed = value.trim();
			if (trimmed) return trimmed;
			if (process.env.NODE_ENV === "production") return "";
			return DEV_SESSION_SECRET;
		}), v.pipe(v.string(), v.minLength(32))),
		DATABASE_URL: v.pipe(v.string(), v.minLength(1)),
		PUBLIC_ORIGIN: v.optional(v.string())
	},
	client: {}
};
//#endregion
//#region \0virtual:env/server
var __env = {};
var __issues = [];
for (const __key of [
	"SESSION_SECRET",
	"DATABASE_URL",
	"PUBLIC_ORIGIN"
]) {
	const __result = env_default.server[__key]["~standard"].validate(process.env[__key]);
	if (__result && typeof __result.then === "function") __issues.push("  ✗ " + __key + ": validator returned a Promise — async validators are not supported for server keys (boot validation is synchronous so the server bundle carries no top-level await); make this validator synchronous");
	else if (__result.issues && __result.issues.length) for (const __issue of __result.issues) __issues.push("  ✗ " + __key + ": " + __issue.message);
	else __env[__key] = __result.value;
}
if (__issues.length) throw new Error("[@solidjs/vite-plugin] server env validation failed at boot (" + __issues.length + " issue" + (__issues.length === 1 ? "" : "s") + ") — schema: env.ts\n\n" + __issues.join("\n") + "\n\nServer env is read from process.env at boot, not baked at build time: set the variables in the server process environment.");
var env = Object.freeze(__env);
//#endregion
//#region src/server/session.ts
var sessionCookie = createCookie("lilsprouts_session", {
	secrets: [env.SESSION_SECRET],
	sameSite: "lax",
	path: "/",
	httpOnly: true,
	maxAge: 2592e3
});
async function readSessionData(request) {
	const event = getRequestEvent();
	const cookieHeader = (request ?? event?.request)?.headers.get("Cookie") ?? "";
	return await sessionCookie.parse(cookieHeader) ?? {};
}
async function getSession(request) {
	const event = getRequestEvent();
	let data = await readSessionData(request);
	return {
		get data() {
			return data;
		},
		async update(updater) {
			const next = { ...data };
			updater(next);
			data = next;
			const serialized = await sessionCookie.serialize(next);
			event?.response.headers.append("Set-Cookie", serialized);
		},
		async destroy() {
			data = {};
			const serialized = await sessionCookie.serialize("", { maxAge: 0 });
			event?.response.headers.append("Set-Cookie", serialized);
		}
	};
}
async function destroySessionCookie() {
	return sessionCookie.serialize("", { maxAge: 0 });
}
//#endregion
//#region src/lib/server.ts
function validateUsername(username) {
	if (typeof username !== "string" || username.length < 3) return `Usernames must be at least 3 characters long`;
}
function validateEmail(email) {
	if (typeof email !== "string" || !email.includes("@")) return `Please enter a valid email address`;
}
function validatePassword(password) {
	if (typeof password !== "string" || password.length < 6) return `Passwords must be at least 6 characters long`;
}
async function login(usernameOrEmail, password) {
	const loginId = usernameOrEmail.trim();
	let user = await db.user.where({ username: loginId }).first();
	if (!user && loginId.includes("@")) user = await db.user.where({ email: loginId }).first();
	if (!user || !verifyPassword(password, user.password)) throw new Error("Invalid login");
	if (needsRehash(user.password)) await db.user.where({ id: user.id }).updateFirst({ password: hashPassword(password) });
	return user;
}
async function logout() {
	await (await getSession()).destroy();
	await clearRoleCookie();
}
async function register(username, email, password) {
	if (await db.user.where({ username }).first()) throw new Error("Username already exists");
	if (await db.user.where({ email }).first()) throw new Error("Email already exists");
	const isFirstUser = await countRows(db.user) === 0;
	return db.user.create({
		username,
		email,
		password: hashPassword(password),
		isOwner: isFirstUser
	});
}
//#endregion
//#region src/lib/auth.ts
async function loadSessionUser(userId) {
	const user = await db.user.where({ id: userId }).include("familyMember", (member) => member.select("familyId")).first();
	if (!user) return null;
	return {
		id: user.id,
		username: user.username,
		email: user.email,
		firstName: user.firstName,
		lastName: user.lastName,
		phone: user.phone,
		isOwner: user.isOwner,
		role: user.isOwner ? "owner" : "parent",
		familyId: user.familyMember?.familyId ?? null
	};
}
async function requireUser() {
	const userId = (await getSession()).data?.userId;
	if (userId === void 0) throw serverRedirect("/login");
	const user = await loadSessionUser(userId);
	if (!user) throw serverRedirect("/login");
	return user;
}
async function requireOwner() {
	const user = await requireUser();
	if (!user.isOwner) throw serverRedirect("/portal");
	return user;
}
async function getCurrentFamilyId(user) {
	const sessionUser = user ?? await requireUser();
	if (sessionUser.isOwner) return null;
	return sessionUser.familyId;
}
async function requireFamilyAccess(familyId) {
	const user = await requireUser();
	if (user.isOwner) return user;
	if (user.familyId !== familyId) throw serverRedirect("/portal");
	return user;
}
async function requireParent() {
	const user = await requireUser();
	if (user.isOwner) throw serverRedirect("/");
	if (!user.familyId) throw serverRedirect("/account");
	return {
		...user,
		familyId: user.familyId
	};
}
async function requireSessionFamilyAccess(sessionId) {
	const session = await live(db.careSession).where({ id: sessionId }).select("familyId").first();
	if (!session) throw new Error("Session not found");
	return requireFamilyAccess(session.familyId);
}
async function assertFamilyExists(familyId) {
	if (!await live(db.family).where({ id: familyId }).select("id").first()) throw new Error("Family not found");
}
async function requireChildAccess(childId) {
	const child = await live(db.child).where({ id: childId }).select("familyId").first();
	if (!child) throw new Error("Child not found");
	return {
		...await requireFamilyAccess(child.familyId),
		familyId: child.familyId
	};
}
async function requireFamilyMemberAccess(memberId) {
	const member = await live(db.familyMember).where({ id: memberId }).select("familyId").first();
	if (!member) throw new Error("Family member not found");
	return {
		...await requireFamilyAccess(member.familyId),
		familyId: member.familyId
	};
}
async function requireCareScheduleAccess(scheduleId) {
	const schedule = await live(db.careSchedule).where({ id: scheduleId }).select("familyId").first();
	if (!schedule) throw new Error("Care schedule not found");
	return {
		...await requireFamilyAccess(schedule.familyId),
		familyId: schedule.familyId
	};
}
/** Owner routes: verify a resource belongs to the claimed family. */
async function assertChildInFamily(childId, familyId) {
	const child = await live(db.child).where({ id: childId }).select("familyId").first();
	if (!child) throw new Error("Child not found");
	if (child.familyId !== familyId) throw new Error("Child does not belong to this family");
}
async function assertFamilyMemberInFamily(memberId, familyId) {
	const member = await live(db.familyMember).where({ id: memberId }).select("familyId").first();
	if (!member) throw new Error("Family member not found");
	if (member.familyId !== familyId) throw new Error("Family member does not belong to this family");
}
async function assertScheduleInFamily(scheduleId, familyId) {
	const schedule = await live(db.careSchedule).where({ id: scheduleId }).select("familyId").first();
	if (!schedule) throw new Error("Care schedule not found");
	if (schedule.familyId !== familyId) throw new Error("Care schedule does not belong to this family");
}
//#endregion
export { setInPreloadFn as $, serverRedirect as A, revalidate as B, serializeClearRoleCookie as C, roleCookieValue as D, readRoleCookie as E, softDelete as F, createRouteContext as G, RouteContextObj as H, action$1 as I, getRouteMatches as J, createRouterContext as K, useAction as L, db as M, dbIncludingDeleted as N, hashPassword as O, live as P, resolveLocationWrite as Q, useSubmissions as R, readSessionData as S, setRoleCookie as T, RouterContextObj as U, setupFlightDataConsumer as V, createBranches as W, peekLazySubtrees as X, mergeParams as Y, resolveLazySubtree as Z, validateEmail as _, getCurrentFamilyId as a, useParams as at, destroySessionCookie as b, requireFamilyAccess as c, serverRouteArgs as ct, requireParent as d, createPathsProxy as dt, trackLazySubtrees as et, requireSessionFamilyAccess as f, setupNativeEvents as ft, register as g, mockBase as gt, logout as h, extractSearchParams as ht, assertScheduleInFamily as i, useOptionalContext as it, countRows as j, verifyPassword as k, requireFamilyMemberAccess as l, serverRouteOf as lt, login as m, setupServerLinkClaims as mt, assertFamilyExists as n, useLocation as nt, requireCareScheduleAccess as o, useSearchParams as ot, requireUser as p, setupLinkClaims as pt, getIntent as q, assertFamilyMemberInFamily as r, useNavigate as rt, requireChildAccess as s, SERVER_ROUTE as st, assertChildInFamily as t, unresolvedLazyMatches as tt, requireOwner as u, HREF as ut, validatePassword as v, serializeRoleCookie as w, getSession as x, validateUsername as y, query as z };
