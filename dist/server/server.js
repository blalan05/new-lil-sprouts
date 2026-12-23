import { HydrationScript, REVALIDATE_HEADER, clearFlashCookie, commitEventResponse, createRequestEvent, createSSRResponse, delegateEvents, dispatchAsInteraction, escape, getHydrationWriter, getRequestEvent, getServerFunctionMetadata, getServerFunctionRPC, hasFlashCookie, hasServerLinkState, isResponseEnvelope, isServer, isServerFunction, memo, redirect, registerElementClaim, reload, renderToStream, reportRequestFailure, scope, setLinkClaim, ssr, ssrAttribute, ssrClassName, ssrGroup, ssrHydrationKey, ssrIn, ssrLinkClaim, ssrOption, ssrSelect, ssrStyle, ssrStyleProperties, ssrStyleProperty, takeHydrationValue } from "@solidjs/web";
import { provideRequestEvent } from "@solidjs/web/storage";
import { $TRACK, DEV, Errored, For, Loading, NotReadyError, OBSERVE, Show, action as action$1, createComponent, createContext, createEffect, createMemo, createRenderEffect, createRoot, createSignal, getObserver, getOwner, isHydratable, isHydrating, lazy, onCleanup, onSettled, runWithOwner, untrack, useContext } from "solid-js";
import { REDIRECT_HEADER, configureServerFunctionsServer, createServerReference, decodeRedirectHeaderValue, decodeResponsePayload, handleServerFunctionRequest as handleServerFunctionRequest$1, parseServerFunctionActionUrl, registerServerReference, subscribeFlightData } from "@solidjs/web/server-functions";
import { config } from "dotenv";
import { resolve } from "path";
import postgres, { BigNumber } from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import { Pool } from "pg";
import { existsSync } from "fs";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { createCookie } from "@remix-run/cookie";
import * as v from "valibot";
import { all, and, or } from "@prisma/orm-postgres/orm-client";
import { createAPIHandler } from "filesystem-routing/api";
import { configureServerFunctionsServer as configureServerFunctionsServer$1 } from "@solidjs/web/server-functions/server";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// \0virtual:solid-manifest
var manifest = {
	"src/entry-client.tsx": {
		"file": "assets/entry-client-DHfQ0_mZ.js",
		"name": "entry-client",
		"src": "src/entry-client.tsx",
		"isEntry": true,
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_lib-CDZIXLx_.js",
			"_deprecated-D0fVc7tz.js",
			"_ConfirmProvider-D0RBD3WS.js",
			"_settings-D9bwRV2n.js",
			"_children-CP6BbBkp.js",
			"_families-DVk0yY2t.js",
			"_expenses-BD8lOUgO.js",
			"_family-members-GVzeIMSg.js",
			"_care-schedules-Dou7L551.js",
			"_services-8JNBQUoE.js",
			"_schedule-CDSYtr6k.js",
			"_session-reports-fNfeXOdb.js",
			"_stats-DH_X3jpg.js",
			"_payments-BNpkgI2W.js",
			"_portal-Be-TM7Um.js",
			"_reports-CDYZYrec.js",
			"_unavailability-DboNaiII.js"
		],
		"dynamicImports": [
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.regular.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.light.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.thin.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-solid.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-regular.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-light.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-thin.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone-regular.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone-light.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone-thin.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-solid.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-regular.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-light.js",
			"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-thin.js",
			"node_modules/.pnpm/workbox-window@7.4.1/node_modules/workbox-window/build/workbox-window.prod.es5.mjs",
			"src/routes/[...404].tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/account.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/children/[id]/edit.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/children/[id]/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/children/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/expenses/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/children/[childId]/edit.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/children/[childId]/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/children/new.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/edit.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/members/[memberId]/edit.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/members/new.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/schedules/new.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/sessions/[sessionId]/edit.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/sessions/[sessionId]/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/[id]/sessions/[sessionId]/reports/new.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/families/new.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/login.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/payments/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/portal/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/portal/today.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/reports/activity.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/reports/calendar.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/reports/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/reports/tax-summary.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/reports/year-end.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/schedule/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/services/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/unavailability/[id]/edit.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/unavailability/index.tsx?pick=default&pick=$css&lang.tsx",
			"src/routes/unavailability/new.tsx?pick=default&pick=$css&lang.tsx"
		],
		"css": ["assets/entry-client-DviIkYZM.css"]
	},
	"_ConfirmProvider-D0RBD3WS.js": {
		"file": "assets/ConfirmProvider-D0RBD3WS.js",
		"name": "ConfirmProvider",
		"imports": ["_web-Bag6IgjX.js", "_Dialog-CEASP8mo.js"]
	},
	"_Dialog-CEASP8mo.js": {
		"file": "assets/Dialog-CEASP8mo.js",
		"name": "Dialog",
		"imports": ["_web-Bag6IgjX.js"]
	},
	"_PageContent-CSylmAES.js": {
		"file": "assets/PageContent-CSylmAES.js",
		"name": "PageContent",
		"imports": ["_web-Bag6IgjX.js"]
	},
	"_StatusBadge-BrZvxExd.js": {
		"file": "assets/StatusBadge-BrZvxExd.js",
		"name": "StatusBadge",
		"imports": ["_web-Bag6IgjX.js", "_display-BhQtk1-J.js"]
	},
	"_care-schedules-Dou7L551.js": {
		"file": "assets/care-schedules-Dou7L551.js",
		"name": "care-schedules",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_children-CP6BbBkp.js": {
		"file": "assets/children-CP6BbBkp.js",
		"name": "children",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_datetime-BmoZ_SHX.js": {
		"file": "assets/datetime-BmoZ_SHX.js",
		"name": "datetime"
	},
	"_deprecated-D0fVc7tz.js": {
		"file": "assets/deprecated-D0fVc7tz.js",
		"name": "deprecated",
		"imports": ["_web-Bag6IgjX.js", "_query-Fx3rtksU.js"],
		"dynamicImports": ["node_modules/.pnpm/@solidjs+web@2.0.6_solid-js@2.0.6/node_modules/@solidjs/web/server-functions/dist/server.js"]
	},
	"_display-BhQtk1-J.js": {
		"file": "assets/display-BhQtk1-J.js",
		"name": "display"
	},
	"_expenses-BD8lOUgO.js": {
		"file": "assets/expenses-BD8lOUgO.js",
		"name": "expenses",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_families-DVk0yY2t.js": {
		"file": "assets/families-DVk0yY2t.js",
		"name": "families",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_family-members-GVzeIMSg.js": {
		"file": "assets/family-members-GVzeIMSg.js",
		"name": "family-members",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_lib-CDZIXLx_.js": {
		"file": "assets/lib-CDZIXLx_.js",
		"name": "lib",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_money-display-BdSv_jQN.js": {
		"file": "assets/money-display-BdSv_jQN.js",
		"name": "money-display"
	},
	"_payments-BNpkgI2W.js": {
		"file": "assets/payments-BNpkgI2W.js",
		"name": "payments",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_portal-Be-TM7Um.js": {
		"file": "assets/portal-Be-TM7Um.js",
		"name": "portal",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_query-Fx3rtksU.js": {
		"file": "assets/query-Fx3rtksU.js",
		"name": "query",
		"imports": ["_web-Bag6IgjX.js"],
		"dynamicImports": ["node_modules/.pnpm/@solidjs+web@2.0.6_solid-js@2.0.6/node_modules/@solidjs/web/serialization/dist/decode.js"]
	},
	"_reports-CDYZYrec.js": {
		"file": "assets/reports-CDYZYrec.js",
		"name": "reports",
		"imports": ["_query-Fx3rtksU.js"]
	},
	"_schedule-CDSYtr6k.js": {
		"file": "assets/schedule-CDSYtr6k.js",
		"name": "schedule",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_services-8JNBQUoE.js": {
		"file": "assets/services-8JNBQUoE.js",
		"name": "services",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_session-reports-fNfeXOdb.js": {
		"file": "assets/session-reports-fNfeXOdb.js",
		"name": "session-reports",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_settings-D9bwRV2n.js": {
		"file": "assets/settings-D9bwRV2n.js",
		"name": "settings",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_stats-DH_X3jpg.js": {
		"file": "assets/stats-DH_X3jpg.js",
		"name": "stats",
		"imports": ["_query-Fx3rtksU.js"]
	},
	"_unavailability-DboNaiII.js": {
		"file": "assets/unavailability-DboNaiII.js",
		"name": "unavailability",
		"imports": ["_query-Fx3rtksU.js", "_deprecated-D0fVc7tz.js"]
	},
	"_use-list-query-Bf2BvFaj.js": {
		"file": "assets/use-list-query-Bf2BvFaj.js",
		"name": "use-list-query",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_display-BhQtk1-J.js",
			"_money-display-BdSv_jQN.js"
		]
	},
	"_use-submission-CMWm59Hy.js": {
		"file": "assets/use-submission-CMWm59Hy.js",
		"name": "use-submission",
		"imports": ["_deprecated-D0fVc7tz.js", "_web-Bag6IgjX.js"]
	},
	"_web-Bag6IgjX.js": {
		"file": "assets/web-Bag6IgjX.js",
		"name": "web"
	},
	"node_modules/.pnpm/@solidjs+web@2.0.6_solid-js@2.0.6/node_modules/@solidjs/web/serialization/dist/decode.js": {
		"file": "assets/decode-BAwVZRRh.js",
		"name": "decode",
		"src": "node_modules/.pnpm/@solidjs+web@2.0.6_solid-js@2.0.6/node_modules/@solidjs/web/serialization/dist/decode.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@solidjs+web@2.0.6_solid-js@2.0.6/node_modules/@solidjs/web/server-functions/dist/server.js": {
		"file": "assets/server-CGBv8-Nx.js",
		"name": "server",
		"src": "node_modules/.pnpm/@solidjs+web@2.0.6_solid-js@2.0.6/node_modules/@solidjs/web/server-functions/dist/server.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone-light.js": {
		"file": "assets/library.system.duotone-light-CRf_rsUx.js",
		"name": "library.system.duotone-light",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone-light.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone-regular.js": {
		"file": "assets/library.system.duotone-regular-CKBAjxUf.js",
		"name": "library.system.duotone-regular",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone-regular.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone-thin.js": {
		"file": "assets/library.system.duotone-thin-BSEhgPnL.js",
		"name": "library.system.duotone-thin",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone-thin.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone.js": {
		"file": "assets/library.system.duotone-BmM1QGS2.js",
		"name": "library.system.duotone",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.duotone.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.light.js": {
		"file": "assets/library.system.light-D29ZPQ5Z.js",
		"name": "library.system.light",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.light.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.regular.js": {
		"file": "assets/library.system.regular-DKahvja8.js",
		"name": "library.system.regular",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.regular.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-light.js": {
		"file": "assets/library.system.sharp-duotone-light-B8tlRO0_.js",
		"name": "library.system.sharp-duotone-light",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-light.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-regular.js": {
		"file": "assets/library.system.sharp-duotone-regular-D6bS_yjn.js",
		"name": "library.system.sharp-duotone-regular",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-regular.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-solid.js": {
		"file": "assets/library.system.sharp-duotone-solid-DzEe2lHO.js",
		"name": "library.system.sharp-duotone-solid",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-solid.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-thin.js": {
		"file": "assets/library.system.sharp-duotone-thin-jhp4lRBD.js",
		"name": "library.system.sharp-duotone-thin",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-duotone-thin.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-light.js": {
		"file": "assets/library.system.sharp-light-8CpFdErd.js",
		"name": "library.system.sharp-light",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-light.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-regular.js": {
		"file": "assets/library.system.sharp-regular-7M1KPIju.js",
		"name": "library.system.sharp-regular",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-regular.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-solid.js": {
		"file": "assets/library.system.sharp-solid-CPID6DiH.js",
		"name": "library.system.sharp-solid",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-solid.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-thin.js": {
		"file": "assets/library.system.sharp-thin-rztXG5ue.js",
		"name": "library.system.sharp-thin",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.sharp-thin.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.thin.js": {
		"file": "assets/library.system.thin-BC2ZVxIT.js",
		"name": "library.system.thin",
		"src": "node_modules/.pnpm/@web.awesome.me+webawesome-_dc6e4093297ecd2233baa319636bd884/node_modules/@web.awesome.me/webawesome-pro/dist/components/icon/library.system.thin.js",
		"isDynamicEntry": true
	},
	"node_modules/.pnpm/workbox-window@7.4.1/node_modules/workbox-window/build/workbox-window.prod.es5.mjs": {
		"file": "assets/workbox-window.prod.es5-Bd17z0YL.js",
		"name": "workbox-window.prod.es5",
		"src": "node_modules/.pnpm/workbox-window@7.4.1/node_modules/workbox-window/build/workbox-window.prod.es5.mjs",
		"isDynamicEntry": true
	},
	"src/lib/schedule.ts": {
		"file": "assets/schedule-Cecz-iQg.js",
		"name": "schedule",
		"src": "src/lib/schedule.ts",
		"imports": ["_schedule-CDSYtr6k.js"],
		"isDynamicEntry": true
	},
	"src/routes/[...404].tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/_.404_-D_nuuBbL.js",
		"name": "_.404_",
		"src": "src/routes/[...404].tsx?pick=default&pick=$css&lang.tsx",
		"imports": ["_web-Bag6IgjX.js", "_PageContent-CSylmAES.js"],
		"isDynamicEntry": true
	},
	"src/routes/account.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/account-DNj3HSlx.js",
		"name": "account",
		"src": "src/routes/account.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_lib-CDZIXLx_.js",
			"_settings-D9bwRV2n.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/children/[id]/edit.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/edit-KQpjWcgW.js",
		"name": "edit",
		"src": "src/routes/children/[id]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"isDynamicEntry": true
	},
	"src/routes/children/[id]/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-KQpjWcgW.js",
		"name": "index",
		"src": "src/routes/children/[id]/index.tsx?pick=default&pick=$css&lang.tsx",
		"isDynamicEntry": true
	},
	"src/routes/children/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-BLGiGTkn.js",
		"name": "index",
		"src": "src/routes/children/index.tsx?pick=default&pick=$css&lang.tsx",
		"isDynamicEntry": true
	},
	"src/routes/expenses/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-jajqELeX.js",
		"name": "index",
		"src": "src/routes/expenses/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_use-list-query-Bf2BvFaj.js",
			"_ConfirmProvider-D0RBD3WS.js",
			"_families-DVk0yY2t.js",
			"_expenses-BD8lOUgO.js",
			"_datetime-BmoZ_SHX.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/children/[childId]/edit.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/edit-DGmfZ7KR.js",
		"name": "edit",
		"src": "src/routes/families/[id]/children/[childId]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_children-CP6BbBkp.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/children/[childId]/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-XkoGTv3L.js",
		"name": "index",
		"src": "src/routes/families/[id]/children/[childId]/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_PageContent-CSylmAES.js",
			"_StatusBadge-BrZvxExd.js",
			"_children-CP6BbBkp.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/children/new.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/new-DadI9j0E.js",
		"name": "new",
		"src": "src/routes/families/[id]/children/new.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_children-CP6BbBkp.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/edit.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/edit-Dm9WIKtX.js",
		"name": "edit",
		"src": "src/routes/families/[id]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_families-DVk0yY2t.js",
			"_services-8JNBQUoE.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-nxh3_4_1.js",
		"name": "index",
		"src": "src/routes/families/[id]/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_Dialog-CEASP8mo.js",
			"_PageContent-CSylmAES.js",
			"_use-list-query-Bf2BvFaj.js",
			"_ConfirmProvider-D0RBD3WS.js",
			"_StatusBadge-BrZvxExd.js",
			"_families-DVk0yY2t.js",
			"_lib-CDZIXLx_.js",
			"_display-BhQtk1-J.js",
			"_money-display-BdSv_jQN.js",
			"_family-members-GVzeIMSg.js",
			"_care-schedules-Dou7L551.js",
			"_children-CP6BbBkp.js",
			"_services-8JNBQUoE.js",
			"_datetime-BmoZ_SHX.js"
		],
		"dynamicImports": ["src/lib/schedule.ts"],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/members/[memberId]/edit.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/edit-fSbUejW4.js",
		"name": "edit",
		"src": "src/routes/families/[id]/members/[memberId]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_family-members-GVzeIMSg.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/members/new.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/new-Bcdo_xXn.js",
		"name": "new",
		"src": "src/routes/families/[id]/members/new.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_family-members-GVzeIMSg.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/schedules/new.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/new-BGs-wTEe.js",
		"name": "new",
		"src": "src/routes/families/[id]/schedules/new.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_care-schedules-Dou7L551.js",
			"_families-DVk0yY2t.js",
			"_services-8JNBQUoE.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/sessions/[sessionId]/edit.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/edit-D44etB99.js",
		"name": "edit",
		"src": "src/routes/families/[id]/sessions/[sessionId]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_schedule-CDSYtr6k.js",
			"_children-CP6BbBkp.js",
			"_datetime-BmoZ_SHX.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/sessions/[sessionId]/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-CNVMYOv7.js",
		"name": "index",
		"src": "src/routes/families/[id]/sessions/[sessionId]/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_ConfirmProvider-D0RBD3WS.js",
			"_StatusBadge-BrZvxExd.js",
			"_schedule-CDSYtr6k.js",
			"_datetime-BmoZ_SHX.js",
			"_care-schedules-Dou7L551.js",
			"_session-reports-fNfeXOdb.js",
			"_family-members-GVzeIMSg.js",
			"_expenses-BD8lOUgO.js",
			"_money-display-BdSv_jQN.js"
		],
		"dynamicImports": ["src/lib/schedule.ts"],
		"isDynamicEntry": true
	},
	"src/routes/families/[id]/sessions/[sessionId]/reports/new.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/new-BI8qqY8C.js",
		"name": "new",
		"src": "src/routes/families/[id]/sessions/[sessionId]/reports/new.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_session-reports-fNfeXOdb.js",
			"_families-DVk0yY2t.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-DeX4zr0f.js",
		"name": "index",
		"src": "src/routes/families/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_PageContent-CSylmAES.js",
			"_use-list-query-Bf2BvFaj.js",
			"_ConfirmProvider-D0RBD3WS.js",
			"_families-DVk0yY2t.js",
			"_children-CP6BbBkp.js",
			"_display-BhQtk1-J.js",
			"_money-display-BdSv_jQN.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/families/new.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/new-BUIkhmu8.js",
		"name": "new",
		"src": "src/routes/families/new.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_families-DVk0yY2t.js",
			"_services-8JNBQUoE.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-DzlxVRoi.js",
		"name": "index",
		"src": "src/routes/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_use-submission-CMWm59Hy.js",
			"_Dialog-CEASP8mo.js",
			"_PageContent-CSylmAES.js",
			"_StatusBadge-BrZvxExd.js",
			"_lib-CDZIXLx_.js",
			"_schedule-CDSYtr6k.js",
			"_session-reports-fNfeXOdb.js",
			"_families-DVk0yY2t.js",
			"_care-schedules-Dou7L551.js",
			"_services-8JNBQUoE.js",
			"_stats-DH_X3jpg.js",
			"_datetime-BmoZ_SHX.js",
			"_money-display-BdSv_jQN.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/login.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/login-Csqnr3wv.js",
		"name": "login",
		"src": "src/routes/login.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_use-submission-CMWm59Hy.js",
			"_lib-CDZIXLx_.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/payments/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-FV7clXFm.js",
		"name": "index",
		"src": "src/routes/payments/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_Dialog-CEASP8mo.js",
			"_PageContent-CSylmAES.js",
			"_use-list-query-Bf2BvFaj.js",
			"_StatusBadge-BrZvxExd.js",
			"_families-DVk0yY2t.js",
			"_payments-BNpkgI2W.js",
			"_datetime-BmoZ_SHX.js",
			"_money-display-BdSv_jQN.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/portal/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-D6mqmsb2.js",
		"name": "index",
		"src": "src/routes/portal/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_deprecated-D0fVc7tz.js",
			"_query-Fx3rtksU.js",
			"_lib-CDZIXLx_.js",
			"_portal-Be-TM7Um.js",
			"_datetime-BmoZ_SHX.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/portal/today.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/today-CMu8_89z.js",
		"name": "today",
		"src": "src/routes/portal/today.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_lib-CDZIXLx_.js",
			"_portal-Be-TM7Um.js",
			"_datetime-BmoZ_SHX.js",
			"_money-display-BdSv_jQN.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/reports/activity.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/activity-fBslkr_b.js",
		"name": "activity",
		"src": "src/routes/reports/activity.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_PageContent-CSylmAES.js",
			"_use-list-query-Bf2BvFaj.js",
			"_StatusBadge-BrZvxExd.js",
			"_session-reports-fNfeXOdb.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/reports/calendar.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/calendar-CnKPe5XO.js",
		"name": "calendar",
		"src": "src/routes/reports/calendar.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_PageContent-CSylmAES.js",
			"_schedule-CDSYtr6k.js",
			"_datetime-BmoZ_SHX.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/reports/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-MMn5MLo4.js",
		"name": "index",
		"src": "src/routes/reports/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_PageContent-CSylmAES.js",
			"_services-8JNBQUoE.js",
			"_use-submission-CMWm59Hy.js",
			"_money-display-BdSv_jQN.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/reports/tax-summary.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/tax-summary-DYwu5o2U.js",
		"name": "tax-summary",
		"src": "src/routes/reports/tax-summary.tsx?pick=default&pick=$css&lang.tsx",
		"imports": ["_web-Bag6IgjX.js", "_reports-CDYZYrec.js"],
		"isDynamicEntry": true
	},
	"src/routes/reports/year-end.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/year-end-G3sz0_oz.js",
		"name": "year-end",
		"src": "src/routes/reports/year-end.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_PageContent-CSylmAES.js",
			"_reports-CDYZYrec.js",
			"_families-DVk0yY2t.js",
			"_datetime-BmoZ_SHX.js",
			"_money-display-BdSv_jQN.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/schedule/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-DAGL-M_o.js",
		"name": "index",
		"src": "src/routes/schedule/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_use-submission-CMWm59Hy.js",
			"_Dialog-CEASP8mo.js",
			"_PageContent-CSylmAES.js",
			"_use-list-query-Bf2BvFaj.js",
			"_ConfirmProvider-D0RBD3WS.js",
			"_StatusBadge-BrZvxExd.js",
			"_schedule-CDSYtr6k.js",
			"_unavailability-DboNaiII.js",
			"_services-8JNBQUoE.js",
			"_care-schedules-Dou7L551.js",
			"_families-DVk0yY2t.js",
			"_datetime-BmoZ_SHX.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/services/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-CZ3MHgbK.js",
		"name": "index",
		"src": "src/routes/services/index.tsx?pick=default&pick=$css&lang.tsx",
		"isDynamicEntry": true
	},
	"src/routes/unavailability/[id]/edit.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/edit-BeBu3ZpG.js",
		"name": "edit",
		"src": "src/routes/unavailability/[id]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_query-Fx3rtksU.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_unavailability-DboNaiII.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/unavailability/index.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/index-C86ZvFxX.js",
		"name": "index",
		"src": "src/routes/unavailability/index.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_PageContent-CSylmAES.js",
			"_ConfirmProvider-D0RBD3WS.js",
			"_unavailability-DboNaiII.js"
		],
		"isDynamicEntry": true
	},
	"src/routes/unavailability/new.tsx?pick=default&pick=$css&lang.tsx": {
		"file": "assets/new-Bi2Nbi7t.js",
		"name": "new",
		"src": "src/routes/unavailability/new.tsx?pick=default&pick=$css&lang.tsx",
		"imports": [
			"_web-Bag6IgjX.js",
			"_use-submission-CMWm59Hy.js",
			"_PageContent-CSylmAES.js",
			"_unavailability-DboNaiII.js"
		],
		"isDynamicEntry": true
	},
	"_base": "/",
	"_entry": "src/entry-client.tsx"
};
for (const key of Object.keys(manifest)) if (key[0] !== "/" && typeof manifest[key] === "object") Object.defineProperty(manifest, "/" + key, { value: manifest[key] });
// src/lib/theme.ts
var STORAGE_KEY$1 = "lilsprouts-theme";
function getStoredTheme() {
	if (typeof localStorage === "undefined") return "system";
	const stored = localStorage.getItem(STORAGE_KEY$1);
	if (stored === "light" || stored === "dark" || stored === "system") return stored;
	return "system";
}
function resolveTheme(theme) {
	if (theme === "light" || theme === "dark") return theme;
	if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
	return "light";
}
function applyTheme(theme) {
	if (typeof document === "undefined") return;
	const resolved = resolveTheme(theme);
	const root = document.documentElement;
	root.setAttribute("data-theme", resolved);
	root.classList.toggle("wa-dark", resolved === "dark");
	root.classList.toggle("wa-light", resolved === "light");
}
function initTheme() {
	applyTheme(getStoredTheme());
}
/** Inline script to prevent flash of wrong theme — inject in document head */
var themeInitScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY$1}")||"system";var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.setAttribute("data-theme",d?"dark":"light");r.classList.toggle("wa-dark",d);r.classList.toggle("wa-light",!d);}catch(e){}})();`;
// src/Document.tsx
var _tmpl$$28 = [
	"<html",
	" lang=\"en\" class=\"wa-theme-matter wa-palette-mild wa-brand-green\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes\"><link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossOrigin=\"anonymous\"><link href=\"https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,400;0,500;0,700;1,400&amp;display=swap\" rel=\"stylesheet\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><meta name=\"theme-color\" content=\"#fffbfe\"><meta name=\"description\" content=\"Childcare management system for families and caregivers\"><meta name=\"mobile-web-app-capable\" content=\"yes\"><meta name=\"apple-mobile-web-app-capable\" content=\"yes\"><meta name=\"apple-mobile-web-app-status-bar-style\" content=\"black-translucent\"><meta name=\"apple-mobile-web-app-title\" content=\"Lil Sprouts\"><link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"/icons/icon-96x96.png\"><link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/icons/icon-192x192.png\"><link rel=\"icon\" type=\"image/png\" sizes=\"512x512\" href=\"/icons/icon-512x512.png\"><link rel=\"apple-touch-icon\" href=\"/icons/icon-192x192.png\"><link rel=\"shortcut icon\" href=\"/favicon.ico\"><link rel=\"icon\" href=\"/favicon.ico\"><link rel=\"manifest\" href=\"/manifest.json\"><script type=\"module\" async src=\"/src/entry-client.tsx\"><\/script></head><body>",
	"</body></html>"
];
var themeBootScript = ssr(`<script>${themeInitScript}<\/script>`);
function Document(props) {
	var _v$ = ssrHydrationKey(), _v$2 = escape(themeBootScript), _v$3 = escape(HydrationScript({})), _v$4 = scope(() => {
		return escape(props.children);
	});
	return ssr(_tmpl$$28, _v$, _v$2, _v$3, _v$4);
}
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/utils.js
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
var comparablePath = (path) => {
	const p = normalizePath(path.split(/[?#]/, 1)[0]);
	return (isServer && isPlainPath(p) ? p : new URL(mockBase + p).pathname).toLowerCase().replace(/\/$/, "");
};
var plainPathRegex = /^[\w\-.~!$&'()*+,;=:@/]*$/;
var dotSegmentRegex = /(?:^|\/)\.\.?(?:\/|$)/;
var plainHrefRegex = /^(\/(?![/\\])[\w\-.~!$&'()*+,;=:@/]*)(?:\?([\w\-.~!$&()*+,;=:@/?]*))?(?:#|$)/;
var hasDotSegment = (path) => path.includes("/.") && dotSegmentRegex.test(path);
/** Whether `URL` would report this pathname unchanged, so it can skip the parse. */
var isPlainPath = (path) => plainPathRegex.test(path) && !hasDotSegment(path);
/** A root-relative href's pathname, search and comparable path, or `undefined` if `URL` would change them. */
function plainHref(href) {
	const m = plainHrefRegex.exec(href);
	if (!m || hasDotSegment(m[1])) return;
	const pathname = m[1];
	const comparable = (pathname.endsWith("/") ? pathname.replace(/\/+$/, "") : pathname).toLowerCase();
	return {
		pathname,
		search: m[2] ? "?" + m[2] : "",
		comparable
	};
}
/**
* Whether a URL path (query and hash ignored) is the router's base path or under it, on a segment
* boundary: base `/app` covers `/app`, `/app/` and `/app/x`, not `/apple`.
* Case-insensitive; no base (`""` or `/`) covers every path.
*/
function isUnderBase(pathname, base) {
	const b = base.toLowerCase().replace(/\/+$/, "");
	const p = pathname.split(/[?#]/, 1)[0].toLowerCase();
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
	return (target, path = target === void 0 ? "" : comparablePath(target)) => {
		if (target === void 0) return {
			active: false,
			current: false
		};
		if (loc !== path) return {
			active: !end && path !== "" && path !== root && loc.startsWith(path + "/"),
			current: false
		};
		const hashless = target.split("#", 1)[0];
		const q = hashless.indexOf("?");
		return {
			active: true,
			current: comparableQuery(search) === comparableQuery(q < 0 ? "" : hashless.slice(q))
		};
	};
}
function resolvePath(base, path, from) {
	if (hasSchemeRegex.test(path)) return;
	const basePath = normalizePath(base);
	const fromPath = from && normalizePath(from);
	const result = path.startsWith("/") ? "" : !fromPath ? basePath : fromPath.toLowerCase().indexOf(basePath.toLowerCase()) !== 0 ? basePath + fromPath : fromPath;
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
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/claims.js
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
	let url = isServer ? plainHref(a.href) : void 0;
	if (!url) {
		let parsed;
		try {
			parsed = new URL(a.href, page);
		} catch {
			return;
		}
		if (parsed.origin !== origin) return;
		url = parsed;
	}
	if (!isUnderBase(url.pathname, basePath)) return;
	return url;
}
/** Matches targets against the router's location, sharing its parse until it changes. */
function locationMatcher(router, basePath) {
	let matched;
	let match;
	return (target, comparable) => {
		const location = router.location;
		const key = location.pathname + location.search;
		if (key !== matched) {
			matched = key;
			match = linkMatcher(location, basePath);
		}
		return match(target, comparable);
	};
}
var attr = (v) => v == null || v === false ? null : v === true ? "" : String(v);
/** Server link handler: marks anchors by the client's rule, resolved against `page`. */
function setupServerLinkClaims(router, explicitLinks, page) {
	const basePath = router.base.path();
	const origin = page.origin;
	const match = locationMatcher(router, basePath);
	setLinkClaim((attrs) => {
		const url = managedLinkUrl({
			href: attr(attrs.href),
			target: attr(attrs.target) || "",
			rel: attr(attrs.rel),
			download: attr(attrs.download) !== null,
			link: attr(attrs.link) !== null
		}, explicitLinks, page, origin, basePath);
		if (!url) return "";
		const { active, current } = match(url.pathname + url.search, url.comparable);
		return current ? " data-active aria-current=\"page\"" : active ? " data-active" : "";
	});
}
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/data/events.js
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
			const url = new URL(href, document.baseURI);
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
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/paths.js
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
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/serverRouteShared.js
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
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/routing.js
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
	let submissions;
	if (!isServer) {
		const write = integration.signal[1];
		integration.signal[1] = (next) => (submissions && submissions[1]([]), write(next));
	}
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
				const head = e && (e.response || (e.response = { headers: new Headers() }));
				if (head && !head.committed) {
					head.status = 302;
					head.statusText = void 0;
					head.headers.set("Location", resolvedTo);
				}
				setSource({
					value: resolvedTo,
					replace,
					scroll,
					state: nextState
				});
			} else if (!isUnderBase(resolvedTo, basePath)) window.location.href = resolvedTo;
			else if (!beforeLeave.current || beforeLeave.current.confirm(resolvedTo, options)) runWithOwner(null, () => setSource({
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
	const prevInPreloadFn = inPreloadFn;
	inPreloadFn = true;
	let data;
	try {
		data = preload ? preload({
			params,
			location,
			intent: router.intent?.() || "initial"
		}) : void 0;
	} finally {
		inPreloadFn = prevInPreloadFn;
	}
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
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/data/query.js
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
	"last-modified",
	"x-revalidate"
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
		if (cached && cached[0] && (isServer || !intent && isHydrating() || cached[0] > 0 && (intent === "native" || cached[4].count || Date.now() - cached[0] < PRELOAD_TIMEOUT))) {
			const handed = cached[3] === "preload" && intent !== "preload";
			if (handed) {
				cached[0] = now;
				cached[3] = intent;
				!isServer && intent === "navigate" && cached[4][1](cached[0]);
			}
			if (tracking) {
				cached[4].count++;
				cached[4][0]();
			}
			let res = cached[1];
			if (intent !== "preload") {
				res = settle(res);
				if (!handed) !isServer && intent === "navigate" && cached[4][1](cached[0]);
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
			if (!("then" in v)) return handleResponse(false, v, cookies)(v);
			const read = v.then(handleResponse(false, v, cookies), handleResponse(true, v, cookies));
			OBSERVE && stampFlight(read, v);
			return read;
		}
		function handleResponse(error, source, cookies) {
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
				if (error) {
					if (!isServer && cached[1] === source) cached[0] = -1;
					throw v;
				}
				if (cached[1] === source) cached[2] = v;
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
				const local = !!carried || url[0] === "/" && url[1] !== "/";
				const resolved = target.pathname + target.search + target.hash;
				const path = local ? resolved : router.parsePath(resolved);
				if (isUnderBase(path, router.base.path()) && (local || new URL(router.renderPath(path), window.location.href).href === target.href)) navigate(path, {
					replace: true,
					resolve: false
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
	return keys.includes("*") ? void 0 : keys;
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
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/routers/components.jsx
var _m$$27 = Symbol();
var _m$2$19 = Symbol();
var _d$$28 = {
	get() {
		return (0, this[_m$$27])();
	},
	enumerable: true,
	configurable: true
};
var _d$2$26 = {
	get() {
		return this[_m$2$19].children;
	},
	enumerable: true,
	configurable: true
};
function _P$$28(_p, _p2, _p3, _p4) {
	this[_m$$27] = _p;
	this[_m$2$19] = _p2;
	this.params = _p3;
	this.location = _p4;
	Object.defineProperty(this, "data", _d$$28);
	Object.defineProperty(this, "children", _d$2$26);
}
_P$$28.prototype = Object.prototype;
var _d$3$22 = {
	get() {
		return this[_m$$27].outlet();
	},
	enumerable: true,
	configurable: true
};
function _P$2$25(_p5, _p6) {
	this[_m$$27] = _p5;
	this.value = _p6;
	Object.defineProperty(this, "children", _d$3$22);
}
_P$2$25.prototype = Object.prototype;
var _d$4$17 = {
	get() {
		return (0, this[_m$$27])();
	},
	enumerable: true,
	configurable: true
};
function _P$3$17(_p7, _p8, _p9) {
	this[_m$$27] = _p7;
	Object.defineProperty(this, "when", _d$4$17);
	this.keyed = _p8;
	this.children = _p9;
}
_P$3$17.prototype = Object.prototype;
function Root(props) {
	isServer && props.routerState.submissions[0]();
	const location = props.routerState.location;
	const params = props.routerState.params;
	const data = createMemo(() => props.preload && untrack(() => {
		setInPreloadFn(true);
		try {
			return props.preload({
				params,
				location,
				intent: getIntent() || "initial"
			});
		} finally {
			setInPreloadFn(false);
		}
	}));
	const RootComp = props.root;
	if (RootComp) return RootComp(new _P$$28(data, props, params, location));
	return props.children;
}
function Routes(props) {
	if (isServer) {
		const e = getRequestEvent();
		if (e && e.router && e.router.dataOnly) {
			dataOnly(e, props.routerState, props.branches());
			return;
		}
		if (e && !(e.router && e.router.matches)) Object.defineProperty(e.router || (e.router = {}), "matches", {
			configurable: true,
			enumerable: true,
			get: () => props.routerState.matches().map(({ route, path, params }) => ({
				path: route.originalPath,
				pattern: route.pattern,
				match: path,
				params,
				info: route.info
			}))
		});
	}
	const disposers = [];
	let root;
	let prevMatches;
	onCleanup(() => disposers.forEach((dispose) => dispose()));
	const owner = createRoot(() => getOwner());
	const routeStates = createMemo((prev) => {
		const nextMatches = props.routerState.matches();
		const previousMatches = prevMatches;
		let equal = previousMatches && nextMatches.length === previousMatches.length;
		const next = [];
		for (let i = 0, len = nextMatches.length; i < len; i++) {
			const prevMatch = previousMatches && previousMatches[i];
			const nextMatch = nextMatches[i];
			if (prev && prevMatch && nextMatch.route.key === prevMatch.route.key) next[i] = prev[i];
			else {
				equal = false;
				disposers[i]?.();
				runWithOwner(owner, () => createRoot((dispose) => {
					disposers[i] = dispose;
					const routeKey = nextMatch.route.key;
					const matchesAtLevel = createMemo((prev) => {
						const routeMatches = props.routerState.matches();
						const m = routeMatches[i];
						return m && m.route.key === routeKey ? routeMatches : prev || nextMatches;
					});
					next[i] = createRouteContext(props.routerState, next[i - 1] || props.routerState.base, createOutlet(() => routeStates()?.[i + 1]), () => matchesAtLevel()[i], matchesAtLevel);
				}));
			}
		}
		disposers.splice(nextMatches.length).forEach((dispose) => dispose());
		if (prev && equal) {
			prevMatches = nextMatches;
			return prev;
		}
		root = next[0];
		prevMatches = nextMatches;
		return next;
	});
	const outlet = createOutlet(() => routeStates() && root);
	return memo(outlet);
}
var createOutlet = (child) => {
	return () => Show(new _P$3$17(child, true, (c) => RouteContextObj(new _P$2$25(c, c))));
};
function dataOnly(event, routerState, branches) {
	const url = new URL(event.request.url);
	const prevMatches = getRouteMatches(branches, new URL(event.router.previousUrl || event.request.url).pathname);
	const matches = getRouteMatches(branches, url.pathname);
	unresolvedLazyMatches([...prevMatches, ...matches]).forEach(resolveLazySubtree);
	for (let match = 0; match < matches.length; match++) {
		if (!prevMatches[match] || matches[match].route !== prevMatches[match].route) event.router.dataOnly = true;
		const { route, params } = matches[match];
		const server = serverRouteOf(route.component);
		server && server.call(serverRouteArgs(route, params, routerState.location.query));
		route.preload && route.preload({
			params,
			location: routerState.location,
			intent: "preload"
		});
	}
}
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/routers/history.js
function bindEvent(target, type, handler) {
	target.addEventListener(type, handler);
	return () => target.removeEventListener(type, handler);
}
var depth;
function saveCurrentDepth() {
	const h = window.history;
	let d = h.state?._depth;
	if (d == null) {
		d = depth == null ? h.length - 1 : depth + 1;
		h.replaceState({
			...h.state,
			_depth: d
		}, "");
	}
	depth = h.state?._depth ?? d;
}
function keepDepth(state) {
	return {
		...state,
		_depth: window.history.state && window.history.state._depth
	};
}
function nextDepth(state) {
	return {
		...state,
		_depth: (depth ?? window.history.length - 1) + 1
	};
}
function notifyIfNotBlocked(notify, block) {
	let ignore = false;
	return () => {
		const prevDepth = depth;
		saveCurrentDepth();
		const delta = prevDepth == null ? null : depth - prevDepth;
		if (ignore) {
			ignore = false;
			return;
		}
		if (delta && block(delta)) {
			ignore = true;
			window.history.go(-delta);
		} else notify();
	};
}
function scrollToHash(hash, fallbackTop) {
	const el = hash && document.getElementById(hash);
	if (el) el.scrollIntoView();
	else if (fallbackTop) window.scrollTo(0, 0);
}
function browserHistory() {
	const getSource = () => {
		const s = window.history.state;
		return {
			value: window.location.pathname + window.location.search + window.location.hash,
			state: s && s._depth && Object.keys(s).length === 1 ? void 0 : s
		};
	};
	const beforeLeave = {};
	if (!isServer) saveCurrentDepth();
	return {
		get: getSource,
		set({ value, replace, scroll, state }) {
			if (replace) window.history.replaceState(keepDepth(state), "", value);
			else window.history.pushState(nextDepth(state), "", value);
			scrollToHash(decodeURIComponent(window.location.hash.slice(1)), scroll);
			saveCurrentDepth();
		},
		init: (notify) => bindEvent(window, "popstate", notifyIfNotBlocked(notify, (delta) => {
			const guard = beforeLeave.current;
			if (!guard) return false;
			if (delta) return !guard.confirm(delta);
			else {
				const s = getSource();
				return !guard.confirm(s.value, { state: s.state });
			}
		})),
		utils: {
			go: (delta) => window.history.go(delta),
			beforeLeave
		}
	};
}
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/routers/scrollRestoration.js
var STORAGE_KEY = "solid-router:scroll";
var AUTO_KEY = "solid-router:scroll-auto";
/**
* Explicit scroll restoration for back/forward navigation. The browser's
* native same-document heuristic is unreliable for suspense-driven rendering:
* if the destination route forces a layout while the document is still short,
* the saved offset for the previous entry is clamped and lost (#577).
*
* Positions are captured continuously from the scroll event, keyed by the
* `_depth` the router already stamps on every history entry — capturing at
* scroll time (rather than at exit) stays correct through `useBeforeLeave`
* blocked/reverted traversals. The map persists to sessionStorage on pagehide
* so restoration survives reloads, which `scrollRestoration = "manual"`
* otherwise disables.
*
* Restoration is a single scroll once the traversal settles — the same strategy
* SvelteKit, TanStack Router and React Router use. Settling after the
* transition commits is what makes the offset reachable; chasing a still-
* growing document afterwards (a ResizeObserver re-asserting the offset as
* content arrives) was tried and removed: no peer router does it, an
* unbounded observer re-clamps the viewport to the bottom when the target is
* never reachable (a list that is genuinely shorter now), and scroll-induced
* layout changes can feed it back into itself. Content that commits after the
* transition settles — an image without reserved space, a boundary below the
* fold — keeps whatever offset the document can hold.
*
* A server-rendered document load is the exception: the browser restores it
* natively once the document — streamed boundaries included — has loaded,
* which a restore at the first client flush cannot match. So an entry is
* handed back to the browser (`auto`) whenever its document may unload
* (pagehide), and a hydrating router arriving on a handed-back entry leaves
* the restore to the browser: it does not scroll, and it takes the entry back
* (`manual`) only after load or at the first client navigation, whichever
* comes first. A programmatic scroll during the load cancels the native
* restore in Firefox and WebKit, and WebKit restores just after the load
* event, so a `manual` write before then — inside a load listener included —
* suppresses it; the write waits a task. Handed-back depths are tracked here
* rather than read from `history.scrollRestoration`, which Firefox reports as
* the mode before pagehide after a reload. An entry this router pushed and
* never handed back stays `manual` and gets no native restore, so the router
* restores it as on a client-rendered load.
*/
function createScrollRestoration(hydrating) {
	const h = window.history;
	saveCurrentDepth();
	const depth = () => window.history.state && window.history.state._depth;
	let positions = {};
	let handedBack = {};
	try {
		positions = JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || {};
		handedBack = JSON.parse(sessionStorage.getItem(AUTO_KEY)) || {};
	} catch {}
	const manual = () => {
		h.scrollRestoration = "manual";
		const d = depth();
		if (d != null) delete handedBack[d];
	};
	const d = depth();
	let deferred = !!hydrating && (h.scrollRestoration === "auto" || d != null && !!handedBack[d]);
	if (!deferred) manual();
	const claim = () => {
		if (!deferred) return;
		deferred = false;
		manual();
	};
	let timer;
	let programmatic = false;
	let pending;
	const unbind = [
		bindEvent(window, "scroll", () => {
			const d = depth();
			if (d != null) positions[d] = window.scrollY;
			if (!programmatic) pending = void 0;
		}),
		bindEvent(window, "pagehide", () => {
			h.scrollRestoration = "auto";
			const d = depth();
			if (d != null) handedBack[d] = 1;
			try {
				sessionStorage.setItem(STORAGE_KEY, JSON.stringify(positions));
				sessionStorage.setItem(AUTO_KEY, JSON.stringify(handedBack));
			} catch {}
		}),
		bindEvent(window, "pageshow", (e) => {
			if (e.persisted) manual();
		}),
		bindEvent(window, "load", () => deferred && (timer = setTimeout(claim))),
		() => clearTimeout(timer)
	];
	const restore = () => {
		if (pending == null) return;
		const y = positions[pending];
		pending = void 0;
		if (y == null) return;
		programmatic = true;
		window.scrollTo(0, y);
		programmatic = false;
	};
	return {
		/**
		* When the adapter notifies a traversal: mark the target and restore once
		* the transition carrying it settles. The adapter notifies right before
		* the location write, in the same tick, so the settle is that write's —
		* a same-URL traversal included, which no location key would see.
		*/
		onPop() {
			claim();
			pending = depth();
			runWithOwner(null, () => onSettled(restore));
		},
		/** The initial page settled: restore a reload/back_forward arrival. */
		settled: () => restore(),
		/** Before a client navigation writes history: the entry it creates copies the current mode. */
		beforeWrite: claim,
		/** After a push: forward entries died, and this depth may be reused. */
		onPush() {
			const d = depth();
			if (d != null) {
				for (const k in positions) +k >= d && delete positions[k];
				for (const k in handedBack) +k >= d && delete handedBack[k];
			}
		},
		create() {
			onCleanup(() => unbind.forEach((u) => u()));
			if (deferred) {
				document.readyState === "complete" && claim();
				return;
			}
			const [nav] = performance.getEntriesByType?.("navigation");
			if (nav && nav.type !== "navigate") pending = depth();
		}
	};
}
/**
* Threads restoration through a history adapter: pushes prune dead forward
* entries, and adapter notifications (unblocked pops) mark the traversal
* target. Notification runs after the adapter's depth bookkeeping, so the
* marked depth is the entry being restored to.
*/
function withScrollRestoration(history, restoration) {
	return {
		...history,
		set(next) {
			restoration.beforeWrite();
			history.set(next);
			next.replace || restoration.onPush();
		},
		init: history.init && ((notify) => history.init((value) => {
			restoration.onPop();
			notify(value);
		}))
	};
}
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/routers/factory.jsx
/**
* What one location write is, for solid's observe tier: the parametrized
* route it heads to, the params, where it came from, and — when the write is
* the router chasing a redirect while the previous target is still pending —
* which hop of that navigation it is. The engine times the navigation from
* this declaration (or from the user event enclosing it) until its writes
* are through, and names holds and re-runs after it.
*
* `name` and `params` are getters: the engine reads them when the navigation
* settles, not when it starts, so a lazy route subtree that loaded during the
* hold names the exact route it resolved to rather than its placeholder.
* Redirect depth comes from `_navigation` (1 = a navigation, n = its
* (n - 1)th redirect hop, -1 = the browser moved: back/forward, hash).
*/
function describeNavigation(match, next, written, from) {
	const to = () => {
		const w = written();
		return w ? w.value : typeof next.value === "string" ? next.value : void 0;
	};
	const pathname = () => {
		const t = to();
		return t === void 0 ? void 0 : new URL(t, mockBase).pathname;
	};
	const ref = {
		kind: "navigation",
		get to() {
			return to();
		},
		from,
		get name() {
			return routeName(match, pathname());
		},
		get params() {
			return routeParams(match, pathname());
		}
	};
	if (next._navigation !== void 0 && next._navigation > 1) ref.redirect = next._navigation - 1;
	return ref;
}
/** The parametrized route `pathname` matches — the last match's pattern, `/` for the root; the pathname itself when nothing matched. */
function routeName(match, pathname) {
	if (pathname === void 0) return void 0;
	const m = untrack(() => match(pathname));
	return m.length ? m[m.length - 1].route.pattern || "/" : pathname;
}
/** The params the matched chain bound, merged; `undefined` when nothing matched. */
function routeParams(match, pathname) {
	if (pathname === void 0) return void 0;
	const m = untrack(() => match(pathname));
	return m.length ? mergeParams(m) : void 0;
}
/**
* The route the document arrived on, for solid's observe tier: the same
* declaration as a navigation's, around the work that establishes the
* router's initial match — building its context — since a fresh document has
* no location write to wrap. On the client the engine opens it at the time
* origin and settles it as the context is built (the first `"navigation"`
* record, `initial: true`); on the server the same call names the request's
* `"render"` record (`RenderEvent.route`). Every field is a getter read at
* settle, as for a navigation: `to` is the location as the router then holds
* it — the arrival normalized onto the base path when it came in empty, a
* write the frame itself took (see the setter) — and `name`/`params` match
* it then, so a lazy subtree that resolved while the server rendered names
* the exact route.
*/
function describeInitial(match, location) {
	const to = () => untrack(location).value;
	const pathname = () => new URL(to(), mockBase).pathname;
	return {
		kind: "navigation",
		initial: true,
		get to() {
			return to();
		},
		get name() {
			return routeName(match, pathname());
		},
		get params() {
			return routeParams(match, pathname());
		}
	};
}
/** Wraps a history adapter in the integration signal the router core consumes. Must run under a reactive owner. */
function createIntegration(history, match) {
	let committing = false;
	const settled = /* @__PURE__ */ new WeakSet();
	const wrap = (value) => typeof value === "string" ? { value } : value;
	const [read, write] = createSignal(wrap(history.get()), {
		equals: (a, b) => a.value === b.value && a.state === b.state && a._navigation === b._navigation,
		ownedWrite: true,
		...DEV && { name: "router.location" }
	});
	const signal = [read, (next) => {
		let written;
		const commit = () => {
			write((headed) => (written = resolveLocationWrite(headed, next)) || headed);
			if (written && written._navigation) {
				const next = written;
				runWithOwner(null, () => onSettled(() => {
					settled.add(next);
					if (next._navigation < 0 || read() !== next) return;
					committing = true;
					try {
						history.set(next);
					} finally {
						committing = false;
					}
				}));
			}
		};
		const from = untrack(read).value;
		OBSERVE && from ? OBSERVE.attribution.withOrigin(describeNavigation(match, next, () => written, from), commit) : commit();
	}];
	history.init && onCleanup(history.init((value = history.get()) => {
		if (committing) return;
		signal[1]({
			...wrap(value),
			_navigation: -1
		});
	}));
	return {
		signal,
		settled: (write) => settled.has(write),
		utils: history.utils
	};
}
/**
* The URL a server render is for. The request event (when the harness scopes
* one) wins; the provider's `url` prop is the fallback for renders outside a
* request scope (SSG scripts, server-side tests, runtimes without
* `node:async_hooks`). History adapters are a client navigation concern and
* play no part in locating a server render.
*/
function serverPage(url) {
	const e = getRequestEvent();
	const source = e ? e.request.url : url;
	return source ? new URL(source, mockBase) : void 0;
}
/** Server default: a static view of the page URL — a server render never navigates. */
function staticIntegration(page, utils) {
	const obj = { value: page ? page.pathname + page.search : "" };
	return {
		signal: [() => obj, (next) => {
			const written = resolveLocationWrite(obj, next);
			written && Object.assign(obj, written);
		}],
		utils
	};
}
function createRouter(config) {
	if (DEV && typeof config.preloadLinks === "boolean") console.warn("`preloadLinks` takes preload strategies, not a boolean, and preloads nothing by default. Use `preloadLinks: intentPreload()` for hover/focus preloading.");
	const basePath = (config.base || "").replace(/\/+$/, "");
	let compiled;
	let compiledVersion = -1;
	const branches = () => {
		const version = trackLazySubtrees();
		if (!compiled || compiledVersion !== version) {
			compiled = createBranches(config.routes, basePath);
			compiledVersion = version;
		}
		return compiled;
	};
	const renderPath = config.history && config.history.utils && config.history.utils.renderPath || void 0;
	const matchPath = (pathname) => getRouteMatches(branches(), config.transformUrl ? config.transformUrl(pathname) : pathname);
	const pathnameOf = (url) => typeof url === "string" ? new URL(url, mockBase).pathname : url[HREF];
	function RouterComponent(props) {
		if (DEV && useOptionalContext(RouterContextObj)) console.warn("Mounting a router inside another router is not supported. Compose route trees in one createRouter config instead.");
		const root = untrack(() => props.children);
		let restoration;
		let history = config.history;
		if (!isServer && (config.scrollRestoration ?? !history)) {
			restoration = createScrollRestoration(isHydrating());
			history = withScrollRestoration(history || browserHistory(), restoration);
		}
		const page = isServer ? serverPage(props.url) : void 0;
		const integration = isServer ? staticIntegration(page, config.history && config.history.utils) : createIntegration(history || browserHistory(), matchPath);
		let context;
		const buildContext = () => createRouterContext(integration, branches, () => context, {
			base: basePath,
			singleFlight: config.singleFlight,
			transformUrl: config.transformUrl
		});
		const routerState = OBSERVE ? OBSERVE.attribution.withOrigin(describeInitial(matchPath, integration.signal[0]), buildContext) : buildContext();
		if (!isServer) {
			setupNativeEvents({
				preload: config.preloadLinks,
				explicitLinks: config.explicitLinks,
				actionBase: config.actionBase
			})(routerState);
			setupLinkClaims(routerState, config.explicitLinks, config.links);
			if (routerState.singleFlight) onCleanup(setupFlightDataConsumer(routerState));
			restoration && restoration.create();
		} else if (!renderPath) setupServerLinkClaims(routerState, config.explicitLinks, page || new URL("http://sr"));
		onSettled(() => restoration && restoration.settled());
		return RouterContextObj({
			value: routerState,
			get children() {
				return Root({
					routerState,
					root,
					get preload() {
						return config.preload;
					},
					get children() {
						return [memo(() => {
							return (context = getOwner()) && null;
						}), Routes({
							routerState,
							branches
						})];
					}
				});
			}
		});
	}
	const instance = Object.assign(RouterComponent, {
		routes: config.routes,
		config,
		match(url) {
			return matchPath(pathnameOf(url)).map(({ route, path, params }) => ({
				path: route.originalPath,
				pattern: route.pattern,
				match: path,
				params,
				info: route.info
			}));
		},
		keysFor(url) {
			const keys = [];
			for (const { route } of matchPath(pathnameOf(url))) {
				const key = serverRouteOf(route.component)?.call?.key;
				typeof key === "string" && key && !keys.includes(key) && keys.push(key);
			}
			return keys;
		}
	});
	let paths;
	Object.defineProperty(instance, "paths", { get: () => paths || (paths = createPathsProxy(renderPath, basePath)) });
	return instance;
}
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/data/action.js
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
		const run = action$1(async function* (context) {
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
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/data/deprecated.js
/**
* @deprecated Renamed to `formAction` (the router's action is the form layer;
* `action` is solid-js's own primitive). Will be removed in the next major.
*/
var action = /* #__PURE__ */ (() => {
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
// src/lib/use-submission.ts
/** Router 2 compatibility shim for the removed useSubmission hook. */
function useSubmission(fn) {
	const submissions = useSubmissions(fn);
	const state = createMemo(() => {
		const latest = submissions.at(-1);
		return {
			pending: !!latest && latest.result === void 0 && latest.error === void 0,
			error: latest?.error,
			result: latest?.result
		};
	});
	return {
		get pending() {
			return state().pending;
		},
		get error() {
			return state().error;
		},
		get result() {
			return state().result;
		}
	};
}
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
// src/lib/db.ts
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
// src/lib/server-redirect.ts
function serverRedirect(location, init) {
	const target = /^https?:\/\//i.test(location) ? location : location.startsWith("/") ? location : `/${location}`;
	return redirect(target, init);
}
// src/lib/password.ts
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
// src/lib/role-cookie.ts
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
// src/server/role-cookie.ts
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
// env.ts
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
// \0virtual:solid-env/server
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
// src/server/session.ts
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
// src/lib/server.ts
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
async function logout$1() {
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
// src/lib/auth.ts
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
// src/lib/route-access.ts
/** Owner-only URL prefixes (dashboard is exactly `/`). */
var OWNER_ROUTE_PREFIXES = [
	"/families",
	"/schedule",
	"/payments",
	"/expenses",
	"/reports",
	"/services",
	"/children",
	"/unavailability"
];
/** Paths reachable without a session. */
var PUBLIC_PATHS = /* @__PURE__ */ new Set(["/login"]);
/** Paths any authenticated user may visit. */
var AUTH_PATHS = /* @__PURE__ */ new Set(["/account", "/portal"]);
var SKIP_PREFIXES = [
	"/_server",
	"/_build",
	"/api",
	"/icons"
];
var STATIC_FILE = /\.[a-z0-9]+$/i;
function shouldSkipRouteGuard(pathname, method) {
	if (method !== "GET" && method !== "HEAD") return true;
	if (pathname === "/service-worker.js" || pathname === "/favicon.ico") return true;
	if (SKIP_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return true;
	if (STATIC_FILE.test(pathname)) return true;
	return false;
}
function isPublicRoute(pathname) {
	return PUBLIC_PATHS.has(pathname);
}
function isAuthRoute(pathname) {
	return AUTH_PATHS.has(pathname) || pathname.startsWith("/portal/");
}
function isOwnerRoute(pathname) {
	if (pathname === "/") return true;
	return OWNER_ROUTE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
function authenticatedHomePath(isOwner, familyId) {
	if (isOwner) return "/";
	return familyId ? "/portal" : "/account";
}
// src/lib/index.ts
var serverFunction_1$16 = registerServerReference("getUser-734af9b4", async () => {
	const userId = (await getSession()).data?.userId;
	if (userId === void 0) return null;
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
});
var getUser = query(createServerReference(serverFunction_1$16), "user");
var serverFunction_2$16 = registerServerReference("updateUser-734af9b4", async (formData) => {
	const userId = (await requireUser()).id;
	try {
		const firstName = String(formData.get("firstName") || "");
		const lastName = String(formData.get("lastName") || "");
		const email = String(formData.get("email") || "");
		const phone = String(formData.get("phone") || "");
		if (!email) return /* @__PURE__ */ new Error("Email is required");
		const existingUser = await db.user.where({ email }).first();
		if (existingUser && existingUser.id !== userId) return /* @__PURE__ */ new Error("Email is already in use");
		await db.user.where({ id: userId }).updateFirst({
			firstName: firstName || null,
			lastName: lastName || null,
			email,
			phone: phone || null
		});
		return serverRedirect("/account");
	} catch (err) {
		console.error("Error updating user:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update user");
	}
});
var updateUser = action(createServerReference(serverFunction_2$16), "update-user");
var serverFunction_3$16 = registerServerReference("updatePassword-734af9b4", async (formData) => {
	const userId = (await requireUser()).id;
	try {
		const currentPassword = String(formData.get("currentPassword"));
		const newPassword = String(formData.get("newPassword"));
		const confirmPassword = String(formData.get("confirmPassword"));
		if (!currentPassword || !newPassword || !confirmPassword) return /* @__PURE__ */ new Error("All password fields are required");
		if (newPassword !== confirmPassword) return /* @__PURE__ */ new Error("New passwords do not match");
		const passwordError = validatePassword(newPassword);
		if (passwordError) return new Error(passwordError);
		const user = await db.user.where({ id: userId }).first();
		if (!user || !verifyPassword(currentPassword, user.password)) return /* @__PURE__ */ new Error("Current password is incorrect");
		await db.user.where({ id: userId }).updateFirst({ password: hashPassword(newPassword) });
		return serverRedirect("/account");
	} catch (err) {
		console.error("Error updating password:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update password");
	}
});
var updatePassword = action(createServerReference(serverFunction_3$16), "update-password");
var serverFunction_4$14 = registerServerReference("loginOrRegister-734af9b4", async (formData) => {
	const username = String(formData.get("username")).trim();
	const email = String(formData.get("email") || "").trim();
	const password = String(formData.get("password"));
	const loginType = String(formData.get("loginType"));
	let error = validateUsername(username) || validatePassword(password);
	if (error) return new Error(error);
	if (loginType !== "login") {
		const emailError = validateEmail(email);
		if (emailError) return new Error(emailError);
		if (await countRows(db.user) > 0) return /* @__PURE__ */ new Error("Registration is closed. Ask the owner for a parent account.");
	}
	try {
		const user = await (loginType !== "login" ? register(username, email, password) : login(username, password));
		await (await getSession()).update((d) => {
			d.userId = user.id;
		});
		await setRoleCookie(roleCookieValue(user.isOwner));
		revalidate(getUser.key);
		if (!user.isOwner) return serverRedirect(authenticatedHomePath(false, (await live(db.familyMember).where({ userId: user.id }).select("familyId").first())?.familyId ?? null));
	} catch (err) {
		return err;
	}
	return serverRedirect("/");
});
var loginOrRegister = action(createServerReference(serverFunction_4$14), "login-or-register");
var serverFunction_5$12 = registerServerReference("logout-734af9b4", async () => {
	await logout$1();
	revalidate(getUser.key);
	return serverRedirect("/login");
});
var logout = action(createServerReference(serverFunction_5$12), "logout");
// src/lib/notifications.ts
var currentUserId = async function currentUserId() {
	return (await getSession()).data?.userId ?? null;
};
var serverFunction_1$15 = registerServerReference("getMyNotifications-ce7c325e", async (limit = 20) => {
	const userId = await currentUserId();
	if (!userId) return [];
	return db.notification.where({ userId }).orderBy((notification) => notification.createdAt.desc()).limit(limit).all();
});
var getMyNotifications = query(createServerReference(serverFunction_1$15), "my-notifications");
var serverFunction_2$15 = registerServerReference("getUnreadCount-ce7c325e", async () => {
	const userId = await currentUserId();
	if (!userId) return 0;
	return countRows(db.notification.where({
		userId,
		read: false
	}));
});
var getUnreadCount = query(createServerReference(serverFunction_2$15), "unread-notification-count");
var serverFunction_3$15 = registerServerReference("markNotificationRead-ce7c325e", async (id) => {
	const user = await requireUser();
	await db.notification.where({
		id,
		userId: user.id
	}).updateAndCount({ read: true });
	return reload();
});
action(createServerReference(serverFunction_3$15));
var serverFunction_4$13 = registerServerReference("markAllNotificationsRead-ce7c325e", async () => {
	const user = await requireUser();
	await db.notification.where({
		userId: user.id,
		read: false
	}).updateAndCount({ read: true });
	return reload();
});
action(createServerReference(serverFunction_4$13));
// src/components/AppShell.tsx
var _tmpl$$27 = [
	"<a",
	"",
	"",
	"",
	"",
	"><wa-button appearance=\"plain\" class=\"nav-link\">",
	"</wa-button></a>"
];
var _tmpl$2$25 = [
	"<wa-page",
	" class=\"app-shell no-print\"><header slot=\"header\" class=\"app-header\"><div class=\"app-header-start\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div class=\"app-header-end desktop-nav\"><wa-button appearance=\"plain\"",
	"",
	"><wa-icon",
	"></wa-icon></wa-button><div class=\"notif-menu\" style=\"",
	"\"><wa-button appearance=\"plain\" aria-label=\"Notifications\"><wa-icon name=\"bell\"></wa-icon><!--$-->",
	"<!--/--></wa-button><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--><form",
	" method=\"post\"><wa-button type=\"submit\" variant=\"neutral\" appearance=\"plain\"",
	">",
	"</wa-button></form></div></header><nav slot=\"navigation\" class=\"mobile-nav wa-stack wa-gap-xs\"><!--$-->",
	"<!--/--><wa-button appearance=\"outlined\">",
	"</wa-button><!--$-->",
	"<!--/--><form",
	" method=\"post\"><wa-button type=\"submit\" variant=\"neutral\" appearance=\"plain\"",
	" style=\"",
	"\">",
	"</wa-button></form></nav><!--$-->",
	"<!--/--></wa-page>"
];
var _tmpl$3$22 = [
	"<a",
	"",
	" class=\"brand-link wa-cluster wa-gap-s wa-align-items-center\"",
	"><img src=\"/icons/icon-96x96.png\" alt=\"Lil Sprouts\" width=\"32\" height=\"32\"><span class=\"wa-heading-m\">Lil Sprouts</span></a>"
];
var _tmpl$4$19 = ["<span", " class=\"brand-link wa-cluster wa-gap-s wa-align-items-center\"><img src=\"/icons/icon-96x96.png\" alt=\"Lil Sprouts\" width=\"32\" height=\"32\"><span class=\"wa-heading-m\">Lil Sprouts</span></span>"];
var _tmpl$5$16 = [
	"<nav",
	" class=\"desktop-nav wa-cluster wa-gap-xs\">",
	"</nav>"
];
var _tmpl$6$15 = [
	"<wa-badge",
	" variant=\"danger\" pill style=\"",
	"\">",
	"</wa-badge>"
];
var _tmpl$7$14 = [
	"<div",
	" class=\"notif-dropdown wa-stack wa-gap-xs\">",
	"</div>"
];
var _tmpl$8$12 = ["<p", " class=\"wa-caption\">No notifications</p>"];
var _tmpl$9$12 = [
	"<button",
	" type=\"button\"",
	"><strong>",
	"</strong><span>",
	"</span></button>"
];
var _tmpl$10$12 = [
	"<a",
	" href=\"/account\"",
	"><wa-button appearance=\"plain\">",
	"</wa-button></a>"
];
var _lk$$6 = { href: "/account" };
var _m$$26 = Symbol();
var _d$$27 = {
	get() {
		return this[_m$$26].href;
	},
	enumerable: true,
	configurable: true
};
var _d$2$25 = {
	get() {
		return this[_m$$26].label;
	},
	enumerable: true,
	configurable: true
};
function _P$$27(_p) {
	this[_m$$26] = _p;
	Object.defineProperty(this, "href", _d$$27);
	Object.defineProperty(this, "children", _d$2$25);
}
_P$$27.prototype = Object.prototype;
var _d$3$21 = {
	get() {
		return (0, this[_m$$26])();
	},
	enumerable: true,
	configurable: true
};
function _P$2$24(_p2, _p3) {
	this[_m$$26] = _p2;
	Object.defineProperty(this, "each", _d$3$21);
	this.children = _p3;
}
_P$2$24.prototype = Object.prototype;
var _d$4$16 = {
	get() {
		return (0, this[_m$$26])() ?? [];
	},
	enumerable: true,
	configurable: true
};
function _P$3$16(_p4, _p5) {
	this[_m$$26] = _p4;
	Object.defineProperty(this, "each", _d$4$16);
	this.children = _p5;
}
_P$3$16.prototype = Object.prototype;
var _d$5$15 = {
	get() {
		return this[_m$$26].href;
	},
	enumerable: true,
	configurable: true
};
var _d$6$12 = {
	get() {
		return this[_m$$26].label;
	},
	enumerable: true,
	configurable: true
};
function _P$4$13(_p6) {
	this[_m$$26] = _p6;
	Object.defineProperty(this, "href", _d$5$15);
	Object.defineProperty(this, "children", _d$6$12);
}
_P$4$13.prototype = Object.prototype;
var _d$7$12 = {
	get() {
		return (0, this[_m$$26])();
	},
	enumerable: true,
	configurable: true
};
function _P$5$12(_p7, _p8) {
	this[_m$$26] = _p7;
	Object.defineProperty(this, "each", _d$7$12);
	this.children = _p8;
}
_P$5$12.prototype = Object.prototype;
var _d$8$11 = {
	get() {
		const user = this[_m$$26];
		return user()?.firstName || user()?.username;
	},
	enumerable: true,
	configurable: true
};
function _P$6$11(_p9, _p0) {
	this[_m$$26] = _p9;
	this.href = _p0;
	Object.defineProperty(this, "children", _d$8$11);
}
_P$6$11.prototype = Object.prototype;
var OWNER_NAV_LINKS = [
	{
		href: "/",
		label: "Home"
	},
	{
		href: "/families",
		label: "Families"
	},
	{
		href: "/schedule",
		label: "Schedule"
	},
	{
		href: "/payments",
		label: "Payments"
	},
	{
		href: "/expenses",
		label: "Expenses"
	},
	{
		href: "/reports",
		label: "Reports"
	}
];
var PARENT_NAV_LINKS = [{
	href: "/portal",
	label: "Portal"
}, {
	href: "/portal/today",
	label: "Today"
}];
function pathActive(href, path) {
	if (href === "/" || href === "/portal") return path === href;
	return path === href || path.startsWith(`${href}/`);
}
function NavLink(props) {
	var _lv$, _lv$2;
	const location = useLocation();
	const active = () => pathActive(props.href, location.pathname);
	var _v$ = ssrHydrationKey(), _g$ = ssrGroup(() => {
		return [
			ssrAttribute("href", escape(_lv$ = props.href, true)),
			((_v$3) => _v$3 == null ? "" : ssrAttribute("class", ssrClassName(_v$3)))(["nav-anchor", { "is-active": active() }]),
			ssrAttribute("aria-current", escape(_lv$2 = active() ? "page" : void 0, true)),
			ssrLinkClaim({
				href: _lv$,
				"aria-current": _lv$2
			})
		];
	}, 4), _v$7 = scope(() => {
		return escape(props.children);
	});
	return ssr(_tmpl$$27, _v$, _g$, _g$, _g$, _g$, _v$7);
}
function AppShell(props) {
	const user = createMemo(() => getUser());
	const logoutSubmission = useSubmission(logout);
	const notifications = createMemo(async () => {
		if (!await getUser()) return [];
		return getMyNotifications(10);
	});
	const unreadCount = createMemo(async () => {
		if (!await getUser()) return 0;
		return getUnreadCount();
	});
	const [navReady, setNavReady] = createSignal(false);
	const [notifOpen, setNotifOpen] = createSignal(false);
	const [theme, setThemeState] = createSignal("system");
	onSettled(() => {
		initTheme();
		setThemeState(getStoredTheme());
		setNavReady(true);
	});
	const isOwner = () => {
		const u = user();
		if (u?.isOwner) return true;
		if (u && !u.isOwner) return false;
		return readRoleCookie() === "owner";
	};
	const navLinks = () => isOwner() ? OWNER_NAV_LINKS : PARENT_NAV_LINKS;
	const homeHref = () => authenticatedHomePath(isOwner(), user()?.familyId);
	const themeLabel = () => {
		const t = theme();
		if (t === "system") return `Theme: system (${resolveTheme("system")})`;
		return `Theme: ${t}`;
	};
	createEffect(() => notifOpen(), (open) => {
		if (!open) return;
		const onDocClick = (e) => {
			if (e.target?.closest?.(".notif-menu")) return;
			setNotifOpen(false);
		};
		document.addEventListener("click", onDocClick);
		return () => document.removeEventListener("click", onDocClick);
	});
	var _v$8 = ssrHydrationKey(), _v$9 = scope((() => {
		var _c$ = memo(() => {
			return !!navReady();
		});
		return () => {
			var _lv$3, _v$25, _g$3, _v$28;
			return _c$() ? (_v$25 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
				return [ssrAttribute("href", escape(_lv$3 = homeHref(), true)), ssrLinkClaim({ href: _lv$3 })];
			}, 2), ssr(_tmpl$3$22, _v$25, _g$3, _g$3)) : (_v$28 = ssrHydrationKey(), ssr(_tmpl$4$19, _v$28));
		};
	})()), _v$10 = scope((() => {
		var _c$2 = memo(() => {
			return !!navReady();
		});
		return () => {
			var _v$29, _v$30;
			return _c$2() ? (_v$29 = ssrHydrationKey(), _v$30 = escape(For(new _P$2$24(navLinks, (link) => NavLink(new _P$$27(link))))), ssr(_tmpl$5$16, _v$29, _v$30)) : void 0;
		};
	})()), _g$2 = ssrGroup(() => {
		return [
			ssrAttribute("title", escape(themeLabel(), true)),
			ssrAttribute("aria-label", escape(themeLabel(), true)),
			ssrAttribute("name", resolveTheme(theme()) === "dark" ? "moon" : "sun")
		];
	}, 3), _v$14 = scope((() => {
		var _c$3 = memo(() => {
			return (unreadCount() ?? 0) > 0;
		});
		return () => {
			var _v$31, _v$32;
			return _c$3() ? (_v$31 = ssrHydrationKey(), _v$32 = scope(() => {
				return escape(unreadCount());
			}), ssr(_tmpl$6$15, _v$31, ssrStyleProperty("margin-left:", "0.25rem"), _v$32)) : void 0;
		};
	})()), _v$15 = scope((() => {
		var _c$4 = memo(() => {
			return !!notifOpen();
		});
		return () => {
			var _v$33, _v$34;
			return _c$4() ? (_v$33 = ssrHydrationKey(), _v$34 = scope((() => {
				var _c$8 = memo(() => {
					return (notifications() ?? []).length > 0;
				});
				return () => {
					var _v$35;
					return _c$8() ? escape(For(new _P$3$16(notifications, (n) => {
						var _v$36 = ssrHydrationKey(), _v$38 = () => {
							return ((_v$37) => _v$37 == null ? "" : ssrAttribute("class", ssrClassName(_v$37)))(["notif-item", { unread: !n.read }]);
						}, _v$39 = scope(() => {
							return escape(n.title);
						}), _v$40 = scope(() => {
							return escape(n.body);
						});
						return ssr(_tmpl$9$12, _v$36, _v$38, _v$39, _v$40);
					}))) : (_v$35 = ssrHydrationKey(), ssr(_tmpl$8$12, _v$35));
				};
			})()), ssr(_tmpl$7$14, _v$33, _v$34)) : void 0;
		};
	})()), _v$16 = scope((() => {
		var _c$5 = memo(() => {
			return !!user();
		});
		return () => {
			var _v$41, _v$42;
			return _c$5() ? (_v$41 = ssrHydrationKey(), _v$42 = scope(() => {
				return escape(user()?.firstName || user()?.username);
			}), ssr(_tmpl$10$12, _v$41, ssrLinkClaim(_lk$$6), _v$42)) : void 0;
		};
	})()), _v$17 = () => {
		return ssrAttribute("disabled", escape(logoutSubmission.pending || void 0, true));
	}, _v$18 = () => {
		return logoutSubmission.pending ? "Logging out..." : "Logout";
	}, _v$19 = scope((() => {
		var _c$6 = memo(() => {
			return !!navReady();
		});
		return () => {
			return _c$6() ? escape(For(new _P$5$12(navLinks, (link) => NavLink(new _P$4$13(link))))) : void 0;
		};
	})()), _v$20 = scope(() => {
		return escape(themeLabel());
	}), _v$21 = scope((() => {
		var _c$7 = memo(() => {
			return !!user();
		});
		return () => {
			return _c$7() ? escape(NavLink(new _P$6$11(user, "/account"))) : void 0;
		};
	})()), _v$22 = () => {
		return ssrAttribute("disabled", escape(logoutSubmission.pending || void 0, true));
	}, _v$23 = () => {
		return logoutSubmission.pending ? "Logging out..." : "Logout";
	}, _v$24 = scope(() => {
		return escape(props.children);
	});
	return ssr(_tmpl$2$25, _v$8, _v$9, _v$10, _g$2, _g$2, _g$2, ssrStyleProperty("position:", "relative"), _v$14, _v$15, _v$16, ssrAttribute("action", escape(logout, true)), _v$17, _v$18, _v$19, _v$20, _v$21, ssrAttribute("action", escape(logout, true)), _v$22, ssrStyleProperty("width:", "100%"), _v$23, _v$24);
}
// src/components/ErrorBoundary.tsx
var _tmpl$$26 = [
	"<div",
	" class=\"error-boundary\"><h1>Something went wrong</h1><p>",
	"</p><a href=\"/\"",
	">Return home</a></div>"
];
var _lk$$5 = { href: "/" };
var _m$$25 = Symbol();
var _d$$26 = {
	get() {
		return this[_m$$25].children;
	},
	enumerable: true,
	configurable: true
};
function _P$$26(_p, _p2) {
	this[_m$$25] = _p;
	this.fallback = _p2;
	Object.defineProperty(this, "children", _d$$26);
}
_P$$26.prototype = Object.prototype;
function AppErrorBoundary(props) {
	return Errored(new _P$$26(props, (error) => {
		var _v$ = ssrHydrationKey(), _v$2 = scope(() => {
			return escape(error()?.message ?? "An unexpected error occurred.");
		});
		return ssr(_tmpl$$26, _v$, _v$2, ssrLinkClaim(_lk$$5));
	}));
}
// src/components/wa/Dialog.tsx
var _tmpl$$25 = [
	"<wa-dialog",
	" open",
	" light-dismiss style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></wa-dialog>"
];
var _tmpl$2$24 = [
	"<div",
	" slot=\"footer\">",
	"</div>"
];
function Dialog(props) {
	createEffect(() => props.open, (open) => {});
	createEffect(() => props.open, (open) => {
		if (open) {
			document.body.style.overflow = "hidden";
			return () => {
				document.body.style.overflow = "";
			};
		}
		document.body.style.overflow = "";
	});
	return memo(() => {
		var _v$, _g$, _v$4, _v$5;
		return memo(() => {
			return !!props.open;
		})() ? (_v$ = ssrHydrationKey(), _g$ = ssrGroup(() => {
			return [ssrAttribute("label", escape(props.title, true)), ssrStyleProperty("--width:", escape(props.maxWidth ?? "500px", true))];
		}, 2), _v$4 = scope(() => {
			return escape(props.children);
		}), _v$5 = scope((() => {
			var _c$ = memo(() => {
				return !!props.footer;
			});
			return () => {
				var _v$6, _v$7;
				return _c$() ? (_v$6 = ssrHydrationKey(), _v$7 = scope(() => {
					return escape(props.footer);
				}), ssr(_tmpl$2$24, _v$6, _v$7)) : void 0;
			};
		})()), ssr(_tmpl$$25, _v$, _g$, _g$, _v$4, _v$5)) : void 0;
	});
}
// src/components/wa/ConfirmDialog.tsx
var _tmpl$$24 = [
	"<p",
	">",
	"</p>"
];
var _tmpl$2$23 = [
	"<div",
	" class=\"wa-cluster wa-gap-s\"><wa-button appearance=\"outlined\">",
	"</wa-button><wa-button",
	">",
	"</wa-button></div>"
];
var _m$$24 = Symbol();
var _d$$25 = {
	get() {
		return this[_m$$24].open;
	},
	enumerable: true,
	configurable: true
};
var _d$2$24 = {
	get() {
		return this[_m$$24].title;
	},
	enumerable: true,
	configurable: true
};
var _d$3$20 = {
	get() {
		return this[_m$$24].onCancel;
	},
	enumerable: true,
	configurable: true
};
var _d$4$15 = {
	get() {
		const props = this[_m$$24];
		var _v$3 = ssrHydrationKey(), _v$4 = scope(() => {
			return escape(props.cancelLabel ?? "Cancel");
		}), _v$5 = () => {
			return ssrAttribute("variant", escape(props.variant ?? "danger", true));
		}, _v$6 = scope(() => {
			return escape(props.confirmLabel ?? "Confirm");
		});
		return ssr(_tmpl$2$23, _v$3, _v$4, _v$5, _v$6);
	},
	enumerable: true,
	configurable: true
};
var _d$5$14 = {
	get() {
		const props = this[_m$$24];
		var _v$ = ssrHydrationKey(), _v$2 = scope(() => {
			return escape(props.message);
		});
		return ssr(_tmpl$$24, _v$, _v$2);
	},
	enumerable: true,
	configurable: true
};
function _P$$25(_p, _p2) {
	this[_m$$24] = _p;
	Object.defineProperty(this, "open", _d$$25);
	Object.defineProperty(this, "title", _d$2$24);
	this.maxWidth = _p2;
	Object.defineProperty(this, "onClose", _d$3$20);
	Object.defineProperty(this, "footer", _d$4$15);
	Object.defineProperty(this, "children", _d$5$14);
}
_P$$25.prototype = Object.prototype;
function ConfirmDialog(props) {
	return Dialog(new _P$$25(props, "420px"));
}
// src/components/wa/ConfirmProvider.tsx
var _m$$23 = Symbol();
var _m$2$18 = Symbol();
var _m$3$18 = Symbol();
var _m$4$16 = Symbol();
var _d$$24 = {
	get() {
		return (0, this[_m$$23])();
	},
	enumerable: true,
	configurable: true
};
var _d$2$23 = {
	get() {
		return (0, this[_m$2$18])().title ?? "Confirm";
	},
	enumerable: true,
	configurable: true
};
var _d$3$19 = {
	get() {
		return (0, this[_m$2$18])().message;
	},
	enumerable: true,
	configurable: true
};
var _d$4$14 = {
	get() {
		return (0, this[_m$2$18])().confirmLabel;
	},
	enumerable: true,
	configurable: true
};
var _d$5$13 = {
	get() {
		return (0, this[_m$2$18])().cancelLabel;
	},
	enumerable: true,
	configurable: true
};
var _d$6$11 = {
	get() {
		return (0, this[_m$2$18])().variant;
	},
	enumerable: true,
	configurable: true
};
function _P$$24(_p, _p2, _p3, _p4) {
	this[_m$$23] = _p;
	this[_m$2$18] = _p2;
	Object.defineProperty(this, "open", _d$$24);
	Object.defineProperty(this, "title", _d$2$23);
	Object.defineProperty(this, "message", _d$3$19);
	Object.defineProperty(this, "confirmLabel", _d$4$14);
	Object.defineProperty(this, "cancelLabel", _d$5$13);
	Object.defineProperty(this, "variant", _d$6$11);
	this.onConfirm = _p3;
	this.onCancel = _p4;
}
_P$$24.prototype = Object.prototype;
var _d$7$11 = {
	get() {
		const props = this[_m$$23];
		const open = this[_m$2$18];
		const options = this[_m$3$18];
		const close = this[_m$4$16];
		return [memo(() => {
			return props.children;
		}), ConfirmDialog(new _P$$24(open, options, () => close(true), () => close(false)))];
	},
	enumerable: true,
	configurable: true
};
function _P$2$23(_p5, _p6, _p7, _p8, _p9) {
	this[_m$$23] = _p5;
	this[_m$2$18] = _p6;
	this[_m$3$18] = _p7;
	this[_m$4$16] = _p8;
	this.value = _p9;
	Object.defineProperty(this, "children", _d$7$11);
}
_P$2$23.prototype = Object.prototype;
var ConfirmContext = createContext();
function useConfirm() {
	const ctx = useContext(ConfirmContext);
	if (!ctx) throw new Error("useConfirm must be used within ConfirmProvider");
	return ctx;
}
function ConfirmProvider(props) {
	const [open, setOpen] = createSignal(false);
	const [options, setOptions] = createSignal({ message: "" });
	let resolvePromise = null;
	const confirm = (opts) => {
		setOptions(opts);
		setOpen(true);
		return new Promise((resolve) => {
			resolvePromise = resolve;
		});
	};
	const close = (result) => {
		setOpen(false);
		resolvePromise?.(result);
		resolvePromise = null;
	};
	return ConfirmContext(new _P$2$23(props, open, options, close, { confirm }));
}
// src/components/wa/PageContent.tsx
var _tmpl$$23 = [
	"<main",
	"",
	">",
	"</main>"
];
var _tmpl$2$22 = [
	"<header",
	" class=\"wa-flank wa-gap-m\"><div class=\"wa-stack wa-gap-xs\"><h1 class=\"wa-heading-xl\">",
	"</h1><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></header>"
];
var _tmpl$3$21 = [
	"<p",
	" class=\"wa-body-m wa-color-text-quiet\">",
	"</p>"
];
var _tmpl$4$18 = [
	"<div",
	" class=\"wa-cluster wa-gap-s\">",
	"</div>"
];
function PageContent(props) {
	var _v$ = ssrHydrationKey(), _v$3 = () => {
		return ((_v$2) => _v$2 == null ? "" : ssrAttribute("class", ssrClassName(_v$2)))(["page-content wa-stack wa-gap-l", { "page-content--narrow": !!props.narrow }]);
	}, _v$4 = scope(() => {
		return escape(props.children);
	});
	return ssr(_tmpl$$23, _v$, _v$3, _v$4);
}
function PageHeader(props) {
	var _v$5 = ssrHydrationKey(), _v$6 = scope(() => {
		return escape(props.title);
	}), _v$7 = scope((() => {
		var _c$ = memo(() => {
			return !!props.description;
		});
		return () => {
			var _v$9, _v$10;
			return _c$() ? (_v$9 = ssrHydrationKey(), _v$10 = scope(() => {
				return escape(props.description);
			}), ssr(_tmpl$3$21, _v$9, _v$10)) : escape(props.description);
		};
	})()), _v$8 = scope((() => {
		var _c$2 = memo(() => {
			return !!props.actions;
		});
		return () => {
			var _v$11, _v$12;
			return _c$2() ? (_v$11 = ssrHydrationKey(), _v$12 = scope(() => {
				return escape(props.actions);
			}), ssr(_tmpl$4$18, _v$11, _v$12)) : escape(props.actions);
		};
	})());
	return ssr(_tmpl$2$22, _v$5, _v$6, _v$7, _v$8);
}
// src/lib/settings.ts
var upsertNumberSetting = async function upsertNumberSetting(key, rawValue) {
	const value = rawValue.trim();
	if (!value) throw new Error(`${key} is required`);
	const parsed = Number(value);
	if (Number.isNaN(parsed) || parsed < 0) throw new Error(`${key} must be a valid non-negative number`);
	await db.setting.upsert({
		create: {
			key,
			value,
			type: "number"
		},
		update: {
			value,
			type: "number"
		},
		conflictOn: ["key"]
	});
};
var serverFunction_1$14 = registerServerReference("getSetting-af6506e8", async (key) => {
	await requireOwner();
	return await db.setting.where({ key }).first();
});
query(createServerReference(serverFunction_1$14), "setting");
var serverFunction_2$14 = registerServerReference("getAllSettings-af6506e8", async () => {
	await requireOwner();
	return await db.setting.orderBy((setting) => setting.key.asc()).all();
});
query(createServerReference(serverFunction_2$14), "settings");
var serverFunction_3$14 = registerServerReference("getSettingValue-af6506e8", async (key, defaultValue) => {
	await requireOwner();
	const setting = await db.setting.where({ key }).first();
	if (!setting) return defaultValue;
	switch (setting.type) {
		case "number": return parseFloat(setting.value) || defaultValue;
		case "boolean": return setting.value === "true";
		case "json": try {
			return JSON.parse(setting.value);
		} catch {
			return defaultValue;
		}
		default: return setting.value || defaultValue;
	}
});
var getSettingValue = createServerReference(serverFunction_3$14);
var serverFunction_4$12 = registerServerReference("setSetting-af6506e8", async (formData) => {
	await requireOwner();
	try {
		const key = String(formData.get("key"));
		const value = String(formData.get("value") ?? "").trim();
		const type = String(formData.get("type") || "string");
		if (!key) return /* @__PURE__ */ new Error("Setting key is required");
		if (type === "number") await upsertNumberSetting(key, value);
		else await db.setting.upsert({
			create: {
				key,
				value,
				type
			},
			update: {
				value,
				type
			},
			conflictOn: ["key"]
		});
		revalidate(getDefaultHourlyRate.key);
		revalidate(getDefaultPianoLessonRate.key);
		return serverRedirect("/account");
	} catch (err) {
		console.error("Error setting setting:", err);
		return new Error(err instanceof Error ? err.message : "Failed to set setting");
	}
});
var setSetting = action(createServerReference(serverFunction_4$12));
var serverFunction_5$11 = registerServerReference("saveBusinessSettings-af6506e8", async (formData) => {
	await requireOwner();
	try {
		const hourlyRate = String(formData.get("defaultHourlyRate") ?? "").trim();
		const pianoRate = String(formData.get("defaultPianoLessonRate") ?? "").trim();
		await upsertNumberSetting("defaultHourlyRate", hourlyRate);
		await upsertNumberSetting("defaultPianoLessonRate", pianoRate);
		revalidate(getDefaultHourlyRate.key);
		revalidate(getDefaultPianoLessonRate.key);
		return serverRedirect("/account");
	} catch (err) {
		console.error("Error saving business settings:", err);
		return new Error(err instanceof Error ? err.message : "Failed to save business settings");
	}
});
action(createServerReference(serverFunction_5$11));
var serverFunction_6$10 = registerServerReference("getDefaultHourlyRate-af6506e8", async () => {
	await requireOwner();
	return getSettingValue("defaultHourlyRate", null);
});
var getDefaultHourlyRate = query(createServerReference(serverFunction_6$10), "defaultHourlyRate");
var serverFunction_7$8 = registerServerReference("getDefaultPianoLessonRate-af6506e8", async () => {
	await requireOwner();
	return getSettingValue("defaultPianoLessonRate", null);
});
var getDefaultPianoLessonRate = query(createServerReference(serverFunction_7$8), "defaultPianoLessonRate");
// src/routes/account.tsx?pick=route&lang.tsx
var _tmpl$$22 = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading account information...</div>"
];
var _tmpl$2$21 = [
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
var _tmpl$3$20 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">Business Settings</h2><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"key\" value=\"defaultHourlyRate\"><input type=\"hidden\" name=\"type\" value=\"number\"><wa-input label=\"Default Hourly Rate (per child)\" name=\"value\" type=\"number\" step=\"0.01\" min=\"0\"",
	" placeholder=\"0.00\" hint=\"This default rate will be used when creating sessions if no specific rate is provided. The rate is per child per hour.\"></wa-input><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\">Save Settings</wa-button></form><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"key\" value=\"defaultPianoLessonRate\"><input type=\"hidden\" name=\"type\" value=\"number\"><input type=\"hidden\" name=\"value\"",
	"><wa-input label=\"Default Piano Lesson Rate\" type=\"number\" step=\"0.01\" min=\"0\"",
	" placeholder=\"0.00\"></wa-input><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\">Save Piano Lesson Rate</wa-button></form><!--$-->",
	"<!--/--></div></wa-card>"
];
var _tmpl$4$17 = [
	"<wa-callout",
	"",
	">",
	"</wa-callout>"
];
var _m$$22 = Symbol();
var _m$2$17 = Symbol();
var _m$3$17 = Symbol();
var _m$4$15 = Symbol();
var _m$5$12 = Symbol();
var _m$6$10 = Symbol();
var _d$$23 = {
	get() {
		return (0, this[_m$$22])();
	},
	enumerable: true,
	configurable: true
};
var _d$2$22 = {
	get() {
		var _v$ = ssrHydrationKey();
		return ssr(_tmpl$$22, _v$, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-2xl)"));
	},
	enumerable: true,
	configurable: true
};
function _P$$23(_p, _p2) {
	this[_m$$22] = _p;
	Object.defineProperty(this, "when", _d$$23);
	Object.defineProperty(this, "fallback", _d$2$22);
	this.children = _p2;
}
_P$$23.prototype = Object.prototype;
var _d$3$18 = {
	get() {
		const user = this[_m$$22];
		const hourlyRateValue = this[_m$2$17];
		const pianoLessonRateValue = this[_m$3$17];
		const settingSubmission = this[_m$4$15];
		const updateSubmission = this[_m$5$12];
		const passwordSubmission = this[_m$6$10];
		return [PageHeader({
			title: "Account Settings",
			description: "Manage your account information and password"
		}), Show(new _P$$23(user, (userData) => {
			var _v$2 = ssrHydrationKey(), _g$ = ssrGroup(() => {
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
							})()), ssr(_tmpl$4$17, _v$20, _v$21, _v$22)) : void 0;
						};
					})()), _v$17 = () => {
						return ssrAttribute("value", escape(pianoLessonRateValue(), true));
					}, ssr(_tmpl$3$20, _v$15, ssrAttribute("action", escape(setSetting, true)), _v$16, ssrAttribute("action", escape(setSetting, true)), _v$17, _v$18, _v$19)) : void 0;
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
					})()), ssr(_tmpl$4$17, _v$23, _v$24, _v$25)) : void 0;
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
					})()), ssr(_tmpl$4$17, _v$26, _v$27, _v$28)) : void 0;
				};
			})()), _v$13 = () => {
				return ssrAttribute("disabled", escape(passwordSubmission.pending || void 0, true));
			}, _v$14 = () => {
				return passwordSubmission.pending ? "Updating..." : "Update Password";
			};
			return ssr(_tmpl$2$21, _v$2, ssrAttribute("action", escape(updateUser, true)), ssrStyleProperty("--min-column-size:", "200px"), _g$, _g$, _g$, _g$, _v$7, _v$8, _v$9, ssrStyleProperty("justify-content:", "flex-end"), _v$10, _v$11, ssrAttribute("action", escape(updatePassword, true)), ssrStyleProperty("--min-column-size:", "200px"), _v$12, ssrStyleProperty("justify-content:", "flex-end"), _v$13, _v$14);
		}))];
	},
	enumerable: true,
	configurable: true
};
function _P$2$22(_p3, _p4, _p5, _p6, _p7, _p8) {
	this[_m$$22] = _p3;
	this[_m$2$17] = _p4;
	this[_m$3$17] = _p5;
	this[_m$4$15] = _p6;
	this[_m$5$12] = _p7;
	this[_m$6$10] = _p8;
	Object.defineProperty(this, "children", _d$3$18);
}
_P$2$22.prototype = Object.prototype;
var route$24 = { preload() {
	getUser();
	getDefaultHourlyRate();
	getDefaultPianoLessonRate();
} };
// src/lib/children.ts
var serverFunction_1$13 = registerServerReference("getChildren-b12af1cb", async (familyId) => {
	await requireOwner();
	await assertFamilyExists(familyId);
	return await live(db.child).where({ familyId }).orderBy((child) => child.firstName.asc()).all();
});
var getChildren = query(createServerReference(serverFunction_1$13), "children");
var serverFunction_2$13 = registerServerReference("getChild-b12af1cb", async (id) => {
	await requireOwner();
	await requireChildAccess(id);
	const child = await live(db.child).where({ id }).include("family").include("careSessions", (sessions) => sessions.orderBy((session) => session.scheduledStart.desc()).limit(10)).first();
	if (!child) throw new Error("Child not found");
	return child;
});
var getChild = query(createServerReference(serverFunction_2$13), "child");
var serverFunction_3$13 = registerServerReference("getAllChildren-b12af1cb", async () => {
	await requireOwner();
	return await live(db.child).include("family", (family) => family.select("id", "familyName")).orderBy((child) => child.firstName.asc()).all();
});
var getAllChildren = query(createServerReference(serverFunction_3$13), "all-children");
var serverFunction_4$11 = registerServerReference("createChild-b12af1cb", async (formData) => {
	await requireOwner();
	try {
		const familyId = String(formData.get("familyId"));
		const firstName = String(formData.get("firstName"));
		const lastName = String(formData.get("lastName"));
		const dateOfBirth = String(formData.get("dateOfBirth"));
		const gender = String(formData.get("gender") || "");
		const allergies = String(formData.get("allergies") || "");
		const medications = String(formData.get("medications") || "");
		const specialNeeds = String(formData.get("specialNeeds") || "");
		const schoolName = String(formData.get("schoolName") || "");
		const schoolGrade = String(formData.get("schoolGrade") || "");
		const schoolTeacher = String(formData.get("schoolTeacher") || "");
		const notes = String(formData.get("notes") || "");
		if (!firstName || !lastName) return /* @__PURE__ */ new Error("First and last name are required");
		if (!dateOfBirth) return /* @__PURE__ */ new Error("Date of birth is required");
		await assertFamilyExists(familyId);
		await db.child.create({
			familyId,
			firstName,
			lastName,
			dateOfBirth: new Date(dateOfBirth),
			gender: gender || null,
			allergies: allergies || null,
			medications: medications || null,
			specialNeeds: specialNeeds || null,
			schoolName: schoolName || null,
			schoolGrade: schoolGrade || null,
			schoolTeacher: schoolTeacher || null,
			notes: notes || null
		});
		return serverRedirect(`/families/${familyId}`);
	} catch (err) {
		console.error("Error creating child:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create child");
	}
});
var createChild = action(createServerReference(serverFunction_4$11));
var serverFunction_5$10 = registerServerReference("updateChild-b12af1cb", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const familyId = String(formData.get("familyId"));
		const firstName = String(formData.get("firstName"));
		const lastName = String(formData.get("lastName"));
		const dateOfBirth = String(formData.get("dateOfBirth"));
		const gender = String(formData.get("gender") || "");
		const allergies = String(formData.get("allergies") || "");
		const medications = String(formData.get("medications") || "");
		const specialNeeds = String(formData.get("specialNeeds") || "");
		const schoolName = String(formData.get("schoolName") || "");
		const schoolGrade = String(formData.get("schoolGrade") || "");
		const schoolTeacher = String(formData.get("schoolTeacher") || "");
		const notes = String(formData.get("notes") || "");
		if (!firstName || !lastName) return /* @__PURE__ */ new Error("First and last name are required");
		if (!dateOfBirth) return /* @__PURE__ */ new Error("Date of birth is required");
		await assertChildInFamily(id, familyId);
		await db.child.where({ id }).updateFirst({
			firstName,
			lastName,
			dateOfBirth: new Date(dateOfBirth),
			gender: gender || null,
			allergies: allergies || null,
			medications: medications || null,
			specialNeeds: specialNeeds || null,
			schoolName: schoolName || null,
			schoolGrade: schoolGrade || null,
			schoolTeacher: schoolTeacher || null,
			notes: notes || null
		});
		return serverRedirect(`/families/${familyId}`);
	} catch (err) {
		console.error("Error updating child:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update child");
	}
});
var updateChild = action(createServerReference(serverFunction_5$10));
var serverFunction_6$9 = registerServerReference("deleteChild-b12af1cb", async (id) => {
	await requireOwner();
	try {
		await requireChildAccess(id);
		await softDelete(db.child, id);
		return reload();
	} catch (err) {
		console.error("Error deleting child:", err);
		return new Error(err instanceof Error ? err.message : "Failed to delete child");
	}
});
action(createServerReference(serverFunction_6$9));
// src/routes/children/[id]/edit.tsx?pick=route&lang.tsx
var route$23 = { preload({ params }) {
	return getChild(params.id).then((child) => {
		throw serverRedirect(`/families/${child.familyId}/children/${params.id}/edit`);
	});
} };
// src/routes/children/[id]/index.tsx?pick=route&lang.tsx
var route$22 = { preload({ params }) {
	return getChild(params.id).then((child) => {
		throw serverRedirect(`/families/${child.familyId}/children/${params.id}`);
	});
} };
// src/routes/children/index.tsx?pick=route&lang.tsx
var route$21 = { preload() {
	throw serverRedirect("/families");
} };
// src/components/EmptyState.tsx
var _tmpl$$21 = [
	"<div",
	" class=\"wa-stack wa-gap-s\" style=\"",
	"\"><p class=\"wa-body-m wa-color-text-quiet\" style=\"",
	"\">",
	"</p><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$2$20 = [
	"<div",
	"><wa-button appearance=\"outlined\">",
	"</wa-button></div>"
];
var _tmpl$3$19 = [
	"<div",
	"><a",
	"",
	"><wa-button appearance=\"outlined\">",
	"</wa-button></a></div>"
];
function EmptyState(props) {
	var _v$ = ssrHydrationKey(), _v$2 = scope(() => {
		return escape(props.message);
	}), _v$3 = scope((() => {
		var _c$ = memo(() => {
			return !!(props.actionLabel && props.onAction);
		});
		return () => {
			var _v$5, _v$6;
			return _c$() ? (_v$5 = ssrHydrationKey(), _v$6 = scope(() => {
				return escape(props.actionLabel);
			}), ssr(_tmpl$2$20, _v$5, _v$6)) : void 0;
		};
	})()), _v$4 = scope((() => {
		var _c$2 = memo(() => {
			return !!(props.actionLabel && props.actionHref && !props.onAction);
		});
		return () => {
			var _lv$, _v$7, _g$, _v$10;
			return _c$2() ? (_v$7 = ssrHydrationKey(), _g$ = ssrGroup(() => {
				return [ssrAttribute("href", escape(_lv$ = props.actionHref, true)), ssrLinkClaim({ href: _lv$ })];
			}, 2), _v$10 = scope(() => {
				return escape(props.actionLabel);
			}), ssr(_tmpl$3$19, _v$7, _g$, _g$, _v$10)) : void 0;
		};
	})());
	return ssr(_tmpl$$21, _v$, ssrStyleProperties("text-align:", "center", "padding:", "2rem"), ssrStyleProperty("margin:", 0), _v$2, _v$3, _v$4);
}
// src/components/ListToolbar.tsx
var _tmpl$$20 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\"><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Search\" type=\"search\"",
	"",
	"></wa-input><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s wa-align-items-center\"><p class=\"wa-body-s wa-color-text-quiet\" style=\"",
	"\">Showing <!--$-->",
	"<!--/--> of <!--$-->",
	"<!--/--></p><!--$-->",
	"<!--/--></div></div></wa-card>"
];
var _tmpl$2$19 = [
	"<wa-select",
	" label=\"Family\"",
	"><wa-option value>All families</wa-option><!--$-->",
	"<!--/--></wa-select>"
];
var _tmpl$3$18 = [
	"<wa-option",
	"",
	">",
	"</wa-option>"
];
var _tmpl$4$16 = [
	"<wa-select",
	" label=\"Service\"",
	"><wa-option value>All services</wa-option><!--$-->",
	"<!--/--></wa-select>"
];
var _tmpl$5$15 = [
	"<wa-input",
	" label=\"From\" type=\"date\"",
	"></wa-input>"
];
var _tmpl$6$14 = [
	"<wa-input",
	" label=\"To\" type=\"date\"",
	"></wa-input>"
];
var _tmpl$7$13 = [
	"<wa-select",
	" label=\"Sort\"",
	">",
	"</wa-select>"
];
var _tmpl$8$11 = [
	"<div",
	" class=\"wa-stack wa-gap-xs\" style=\"",
	"\"><span class=\"wa-body-s wa-color-text-quiet\">Direction</span><wa-button appearance=\"outlined\" size=\"small\">",
	"</wa-button></div>"
];
var _tmpl$9$11 = [
	"<div",
	" class=\"wa-cluster wa-gap-xs wa-align-items-center\"><span class=\"wa-body-s wa-color-text-quiet\">",
	"</span><!--$-->",
	"<!--/--></div>"
];
var _tmpl$10$11 = [
	"<wa-button",
	" size=\"small\"",
	"",
	">",
	"</wa-button>"
];
var _tmpl$11$11 = ["<wa-button", " appearance=\"plain\" size=\"small\">Clear filters</wa-button>"];
var _m$$21 = Symbol();
var _d$$22 = {
	get() {
		return this[_m$$21].families;
	},
	enumerable: true,
	configurable: true
};
function _P$$22(_p, _p2) {
	this[_m$$21] = _p;
	Object.defineProperty(this, "each", _d$$22);
	this.children = _p2;
}
_P$$22.prototype = Object.prototype;
var _d$2$21 = {
	get() {
		return this[_m$$21].services;
	},
	enumerable: true,
	configurable: true
};
function _P$2$21(_p3, _p4) {
	this[_m$$21] = _p3;
	Object.defineProperty(this, "each", _d$2$21);
	this.children = _p4;
}
_P$2$21.prototype = Object.prototype;
var _d$3$17 = {
	get() {
		return this[_m$$21].sortOptions;
	},
	enumerable: true,
	configurable: true
};
function _P$3$15(_p5, _p6) {
	this[_m$$21] = _p5;
	Object.defineProperty(this, "each", _d$3$17);
	this.children = _p6;
}
_P$3$15.prototype = Object.prototype;
var _d$4$13 = {
	get() {
		return this[_m$$21].options;
	},
	enumerable: true,
	configurable: true
};
function _P$4$12(_p7, _p8) {
	this[_m$$21] = _p7;
	Object.defineProperty(this, "each", _d$4$13);
	this.children = _p8;
}
_P$4$12.prototype = Object.prototype;
var _d$5$12 = {
	get() {
		return this[_m$$21].chipGroups ?? [];
	},
	enumerable: true,
	configurable: true
};
function _P$5$11(_p9, _p0) {
	this[_m$$21] = _p9;
	Object.defineProperty(this, "each", _d$5$12);
	this.children = _p0;
}
_P$5$11.prototype = Object.prototype;
function ListToolbar(props) {
	var _v$ = ssrHydrationKey(), _g$ = ssrGroup(() => {
		return [ssrAttribute("placeholder", escape(props.searchPlaceholder ?? "Search", true)), ssrAttribute("value", escape(props.query.q(), true))];
	}, 2), _v$4 = scope((() => {
		var _c$ = memo(() => {
			return !!props.families;
		});
		return () => {
			var _v$14, _v$15, _v$16;
			return _c$() ? (_v$14 = ssrHydrationKey(), _v$15 = () => {
				return ssrAttribute("value", escape(props.query.family(), true));
			}, _v$16 = escape(For(new _P$$22(props, (family) => {
				var _v$17 = ssrHydrationKey(), _v$18 = () => {
					return ssrAttribute("value", escape(family.id, true));
				}, _v$19 = scope(() => {
					return escape(family.familyName);
				});
				return ssr(_tmpl$3$18, _v$17, _v$18, _v$19);
			}))), ssr(_tmpl$2$19, _v$14, _v$15, _v$16)) : void 0;
		};
	})()), _v$5 = scope((() => {
		var _c$2 = memo(() => {
			return !!props.services;
		});
		return () => {
			var _v$20, _v$21, _v$22;
			return _c$2() ? (_v$20 = ssrHydrationKey(), _v$21 = () => {
				return ssrAttribute("value", escape(props.query.service(), true));
			}, _v$22 = escape(For(new _P$2$21(props, (service) => {
				var _v$23 = ssrHydrationKey(), _v$24 = () => {
					return ssrAttribute("value", escape(service.id, true));
				}, _v$25 = scope(() => {
					return escape(service.name);
				});
				return ssr(_tmpl$3$18, _v$23, _v$24, _v$25);
			}))), ssr(_tmpl$4$16, _v$20, _v$21, _v$22)) : void 0;
		};
	})()), _v$6 = scope((() => {
		var _c$3 = memo(() => {
			return !!props.dateRange;
		});
		return () => {
			var _v$26, _v$27, _v$28, _v$29;
			return _c$3() ? escape([(_v$26 = ssrHydrationKey(), _v$27 = () => {
				return ssrAttribute("value", escape(props.query.from(), true));
			}, ssr(_tmpl$5$15, _v$26, _v$27)), (_v$28 = ssrHydrationKey(), _v$29 = () => {
				return ssrAttribute("value", escape(props.query.to(), true));
			}, ssr(_tmpl$6$14, _v$28, _v$29))]) : void 0;
		};
	})()), _v$7 = scope((() => {
		var _c$4 = memo(() => {
			return !!props.sortOptions?.length;
		});
		return () => {
			var _v$30, _v$31, _v$32;
			return _c$4() ? (_v$30 = ssrHydrationKey(), _v$31 = () => {
				return ssrAttribute("value", escape(props.sortValue ?? props.query.sort(), true));
			}, _v$32 = escape(For(new _P$3$15(props, (option) => {
				var _v$33 = ssrHydrationKey(), _v$34 = () => {
					return ssrAttribute("value", escape(option.value, true));
				}, _v$35 = scope(() => {
					return escape(option.label);
				});
				return ssr(_tmpl$3$18, _v$33, _v$34, _v$35);
			}))), ssr(_tmpl$7$13, _v$30, _v$31, _v$32)) : void 0;
		};
	})()), _v$8 = scope((() => {
		var _c$5 = memo(() => {
			return !!props.sortOptions?.length;
		});
		return () => {
			var _v$36, _v$37;
			return _c$5() ? (_v$36 = ssrHydrationKey(), _v$37 = () => {
				return props.query.dir() === "asc" ? "Ascending" : "Descending";
			}, ssr(_tmpl$8$11, _v$36, ssrStyleProperty("justify-content:", "flex-end"), _v$37)) : void 0;
		};
	})()), _v$9 = scope(() => {
		return escape(props.children);
	}), _v$10 = escape(For(new _P$5$11(props, (group) => {
		var _v$38 = ssrHydrationKey(), _v$39 = scope(() => {
			return escape(group.label);
		}), _v$40 = escape(For(new _P$4$12(group, (option) => {
			var _v$41 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
				return [ssrAttribute("appearance", props.query.param(group.param) === option.value ? "filled" : "outlined"), ssrAttribute("variant", props.query.param(group.param) === option.value ? "brand" : "neutral")];
			}, 2), _v$44 = scope(() => {
				return escape(option.label);
			});
			return ssr(_tmpl$10$11, _v$41, _g$2, _g$2, _v$44);
		})));
		return ssr(_tmpl$9$11, _v$38, _v$39, _v$40);
	}))), _v$11 = scope(() => {
		return escape(props.visible);
	}), _v$12 = scope(() => {
		return escape(props.total);
	}), _v$13 = scope((() => {
		var _c$6 = memo(() => {
			return !!props.query.hasFilters();
		});
		return () => {
			var _v$45;
			return _c$6() ? (_v$45 = ssrHydrationKey(), ssr(_tmpl$11$11, _v$45)) : void 0;
		};
	})());
	return ssr(_tmpl$$20, _v$, ssrStyleProperty("--min-column-size:", "14rem"), _g$, _g$, _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, ssrStyleProperty("margin:", 0), _v$11, _v$12, _v$13);
}
// src/lib/money.ts
/**
* Money utilities using Prisma BigNumber for precise currency math.
* Serialize amounts as strings at query boundaries (SolidStart wire format).
*/
function toDecimal(value) {
	if (value == null) return new BigNumber(0);
	if (BigNumber.isBigNumber(value)) return value;
	if (typeof value === "number") {
		if (isNaN(value) || !isFinite(value)) return new BigNumber(0);
		return new BigNumber(value.toFixed(2));
	}
	const cleaned = String(value).replace(/[$,\s]/g, "");
	if (!cleaned) return new BigNumber(0);
	try {
		return new BigNumber(cleaned);
	} catch {
		return new BigNumber(0);
	}
}
/** Serialize a money value for API responses and form display. */
function moneyToString(value) {
	return toDecimal(value).decimalPlaces(2).toFixed(2);
}
function parseMoney(moneyString) {
	return toDecimal(moneyString);
}
function addMoney(amount1, amount2) {
	return toDecimal(amount1).plus(toDecimal(amount2));
}
function subtractMoney(amount1, amount2) {
	return toDecimal(amount1).minus(toDecimal(amount2));
}
function multiplyMoney(amount, multiplier) {
	return toDecimal(amount).times(multiplier).decimalPlaces(2);
}
function sumMoney(amounts) {
	return amounts.reduce((total, amount) => total.plus(toDecimal(amount)), new BigNumber(0));
}
function calculateSessionCost(hours, hourlyRate) {
	return toDecimal(hourlyRate).times(hours).decimalPlaces(2);
}
function calculateHours(startTime, endTime) {
	const startMs = typeof startTime === "number" ? startTime : startTime.getTime();
	const hours = ((typeof endTime === "number" ? endTime : endTime.getTime()) - startMs) / 36e5;
	return Math.round(hours * 100) / 100;
}
function compareMoney(amount1, amount2) {
	return toDecimal(amount1).comparedTo(toDecimal(amount2)) ?? 0;
}
function isPositiveMoney(amount) {
	return toDecimal(amount).gt(0);
}
/** Round to cents and return as a serialized string. */
function roundMoney(amount) {
	return moneyToString(amount);
}
var MONEY_FIELD_NAMES = /* @__PURE__ */ new Set([
	"amount",
	"hourlyRate",
	"defaultHourlyRate",
	"amountOwed"
]);
function isDecimalLike(value) {
	return value != null && typeof value === "object" && "toFixed" in value && typeof value.toFixed === "function";
}
/** Recursively convert Prisma Decimal money fields to strings for SolidStart wire format. */
function serializeMoneyDeep(value) {
	if (value == null) return value;
	if (Array.isArray(value)) return value.map((item) => serializeMoneyDeep(item));
	if (value instanceof Date) return value;
	if (isDecimalLike(value)) return value.toFixed(2);
	if (typeof value === "object") {
		const result = {};
		for (const [key, nestedValue] of Object.entries(value)) if (MONEY_FIELD_NAMES.has(key) && nestedValue != null) result[key] = moneyToString(nestedValue);
		else result[key] = serializeMoneyDeep(nestedValue);
		return result;
	}
	return value;
}
// src/lib/soft-delete.ts
/** Soft-delete a family and all related records (preserves payment history). */
async function cascadeSoftDeleteFamily(familyId) {
	const now = /* @__PURE__ */ new Date();
	await dbIncludingDeleted.transaction(async (tx) => {
		const sessionIds = (await tx.orm.public.CareSession.where({ familyId }).select("id").all()).map((session) => session.id);
		if (sessionIds.length > 0) {
			await tx.orm.public.SessionExpense.where((row) => row.sessionId.in(sessionIds)).updateAndCount({ deletedAt: now });
			await tx.orm.public.SessionReport.where((row) => row.careSessionId.in(sessionIds)).updateAndCount({ deletedAt: now });
			await tx.orm.public.Payment.where((row) => row.careSessionId.in(sessionIds)).updateAndCount({ deletedAt: now });
		}
		await tx.orm.public.CareSession.where({ familyId }).updateAndCount({ deletedAt: now });
		await tx.orm.public.CareSchedule.where({ familyId }).updateAndCount({ deletedAt: now });
		await tx.orm.public.Child.where({ familyId }).updateAndCount({ deletedAt: now });
		await tx.orm.public.FamilyMember.where({ familyId }).updateAndCount({ deletedAt: now });
		await tx.orm.public.Document.where({ familyId }).updateAndCount({ deletedAt: now });
		await tx.orm.public.Expense.where({ familyId }).updateAndCount({ deletedAt: now });
		await tx.orm.public.FamilyService.where({ familyId }).updateAndCount({ deletedAt: now });
		await tx.orm.public.Payment.where({ familyId }).updateAndCount({ deletedAt: now });
		await tx.orm.public.Family.where({ id: familyId }).updateFirst({ deletedAt: now });
	});
}
// src/lib/families.ts
var formatParentNames = function formatParentNames(parentFirstName, parentLastName, familyMembers) {
	const spouse = familyMembers?.find((member) => member.relationship === "PARENT");
	if (spouse && spouse.lastName === parentLastName) return `${parentFirstName} & ${spouse.firstName} ${parentLastName}`;
	else if (spouse) return `${parentFirstName} ${parentLastName} & ${spouse.firstName} ${spouse.lastName}`;
	return `${parentFirstName} ${parentLastName}`;
};
var serverFunction_1$12 = registerServerReference("getFamilies-943a915d", async () => {
	await requireOwner();
	const families = await live(db.family).include("children", (children) => children.orderBy((child) => child.firstName.asc())).include("familyMembers", (members) => members.where({ relationship: "PARENT" }).select("firstName", "lastName", "relationship")).orderBy((family) => family.familyName.asc()).all();
	const unpaidSessions = await live(db.careSession).where({ isConfirmed: true }).where((session) => session.status.in(["SCHEDULED", "COMPLETED"])).where((session) => session.payments.none({ status: "PAID" })).select("familyId", "scheduledStart", "scheduledEnd", "hourlyRate").all();
	const owedByFamily = /* @__PURE__ */ new Map();
	for (const session of unpaidSessions) {
		const sessionCost = calculateSessionCost(calculateHours(new Date(session.scheduledStart), new Date(session.scheduledEnd)), session.hourlyRate);
		const existing = owedByFamily.get(session.familyId) ?? {
			total: sumMoney([]),
			count: 0
		};
		owedByFamily.set(session.familyId, {
			total: existing.total.plus(sessionCost),
			count: existing.count + 1
		});
	}
	return serializeMoneyDeep(families.map((family) => ({
		...family,
		amountOwed: roundMoney(owedByFamily.get(family.id)?.total ?? 0),
		unpaidSessionCount: owedByFamily.get(family.id)?.count ?? 0
	})));
});
var getFamilies = query(createServerReference(serverFunction_1$12), "families");
var serverFunction_2$12 = registerServerReference("getFamily-943a915d", async (id) => {
	await requireFamilyAccess(id);
	const family = await live(db.family).where({ id }).include("children", (children) => children.orderBy((child) => child.firstName.asc())).include("familyMembers", (members) => members.where({ relationship: "PARENT" }).select("firstName", "lastName", "relationship")).include("careSchedules", (schedules) => schedules.include("children", (children) => children.select("id", "firstName", "lastName")).include("service", (service) => service.select("id", "name", "code")).include("careSessions", (sessions) => sessions.count()).orderBy((schedule) => schedule.startDate.desc())).include("careSessions", (sessions) => sessions.include("children").include("service", (service) => service.select("id", "name", "code")).orderBy((session) => session.scheduledStart.desc())).include("payments", (payments) => payments.orderBy((payment) => payment.createdAt.desc())).include("services", (services) => services.include("service", (service) => service.select("id", "name", "code", "defaultHourlyRate", "pricingType", "requiresChildren"))).first();
	if (!family) throw new Error("Family not found");
	return serializeMoneyDeep(family);
});
var getFamily = query(createServerReference(serverFunction_2$12), "family");
var serverFunction_3$12 = registerServerReference("createFamily-943a915d", async (formData) => {
	await requireOwner();
	try {
		const familyName = String(formData.get("familyName"));
		const parentFirstName = String(formData.get("parentFirstName"));
		const parentLastName = String(formData.get("parentLastName"));
		const email = String(formData.get("email"));
		const phone = String(formData.get("phone") || "");
		const address = String(formData.get("address") || "");
		const city = String(formData.get("city") || "");
		const state = String(formData.get("state") || "");
		const zipCode = String(formData.get("zipCode") || "");
		const emergencyContact = String(formData.get("emergencyContact") || "");
		const emergencyPhone = String(formData.get("emergencyPhone") || "");
		const notes = String(formData.get("notes") || "");
		const spouseFirstName = String(formData.get("spouseFirstName") || "");
		const spouseLastName = String(formData.get("spouseLastName") || "");
		const spouseEmail = String(formData.get("spouseEmail") || "");
		const spousePhone = String(formData.get("spousePhone") || "");
		const children = [];
		let childIndex = 0;
		while (true) {
			const firstName = String(formData.get(`childFirstName_${childIndex}`) || "");
			const lastName = String(formData.get(`childLastName_${childIndex}`) || "");
			const dateOfBirth = String(formData.get(`childDateOfBirth_${childIndex}`) || "");
			const gender = String(formData.get(`childGender_${childIndex}`) || "");
			if (!firstName && !lastName && !dateOfBirth) break;
			if (firstName && lastName && dateOfBirth) children.push({
				firstName,
				lastName,
				dateOfBirth,
				gender
			});
			childIndex++;
		}
		const selectedServiceIds = formData.getAll("serviceIds");
		if (!familyName) return /* @__PURE__ */ new Error("Family name is required");
		if (!parentFirstName || !parentLastName) return /* @__PURE__ */ new Error("Parent first and last name are required");
		if (!email) return /* @__PURE__ */ new Error("Email is required");
		const family = await db.family.create({
			familyName,
			parentFirstName,
			parentLastName,
			email,
			phone: phone || null,
			address: address || null,
			city: city || null,
			state: state || null,
			zipCode: zipCode || null,
			emergencyContact: emergencyContact || null,
			emergencyPhone: emergencyPhone || null,
			notes: notes || null,
			services: (services) => services.create(selectedServiceIds.map((serviceId) => ({ serviceId })))
		});
		if (spouseFirstName && spouseLastName) await db.familyMember.create({
			familyId: family.id,
			firstName: spouseFirstName,
			lastName: spouseLastName,
			relationship: "PARENT",
			email: spouseEmail || null,
			phone: spousePhone || null,
			canPickup: true
		});
		for (const child of children) await db.child.create({
			familyId: family.id,
			firstName: child.firstName,
			lastName: child.lastName,
			dateOfBirth: new Date(child.dateOfBirth),
			gender: child.gender || null
		});
		return serverRedirect(`/families/${family.id}`);
	} catch (err) {
		console.error("Error creating family:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create family");
	}
});
var createFamily = action(createServerReference(serverFunction_3$12));
var serverFunction_4$10 = registerServerReference("updateFamily-943a915d", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const familyName = String(formData.get("familyName"));
		const parentFirstName = String(formData.get("parentFirstName"));
		const parentLastName = String(formData.get("parentLastName"));
		const email = String(formData.get("email"));
		const phone = String(formData.get("phone") || "");
		const address = String(formData.get("address") || "");
		const city = String(formData.get("city") || "");
		const state = String(formData.get("state") || "");
		const zipCode = String(formData.get("zipCode") || "");
		const emergencyContact = String(formData.get("emergencyContact") || "");
		const emergencyPhone = String(formData.get("emergencyPhone") || "");
		const notes = String(formData.get("notes") || "");
		const selectedServiceIds = formData.getAll("serviceIds");
		if (!familyName) return /* @__PURE__ */ new Error("Family name is required");
		if (!parentFirstName || !parentLastName) return /* @__PURE__ */ new Error("Parent first and last name are required");
		if (!email) return /* @__PURE__ */ new Error("Email is required");
		await db.family.where({ id }).updateFirst({
			familyName,
			parentFirstName,
			parentLastName,
			email,
			phone: phone || null,
			address: address || null,
			city: city || null,
			state: state || null,
			zipCode: zipCode || null,
			emergencyContact: emergencyContact || null,
			emergencyPhone: emergencyPhone || null,
			notes: notes || null,
			services: (services) => services.where(all()).deleteAll()
		});
		if (selectedServiceIds.length > 0) await db.family.where({ id }).updateFirst({ services: (services) => services.create(selectedServiceIds.map((serviceId) => ({ serviceId }))) });
		return serverRedirect(`/families/${id}`);
	} catch (err) {
		console.error("Error updating family:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update family");
	}
});
var updateFamily = action(createServerReference(serverFunction_4$10));
var serverFunction_5$9 = registerServerReference("deleteFamily-943a915d", async (id) => {
	await requireOwner();
	try {
		await cascadeSoftDeleteFamily(id);
		return reload();
	} catch (err) {
		console.error("Error deleting family:", err);
		return new Error(err instanceof Error ? err.message : "Failed to delete family");
	}
});
action(createServerReference(serverFunction_5$9));
// src/lib/datetime.ts
var datetime_exports = /* @__PURE__ */ __exportAll({ datetimeLocalToUTC: () => datetimeLocalToUTC });
/**
* Utility functions for handling dates and times with proper timezone support
*
* IMPORTANT: PostgreSQL columns are TIMESTAMPTZ (with timezone)
* - When saving: We convert user's local datetime to UTC Date object
* - When reading: PostgreSQL returns UTC, we convert to local for display
*
* SSR Note: Time formatting functions use browser APIs that depend on client timezone.
* Always use ClientOnly wrapper or check for browser environment when rendering times.
*/
/**
* Safely converts a Date or string to a Date object
* Handles data from both fresh server responses and cached router data
*
* @param date - Can be a Date object or ISO string from database
* @returns Date object
*/
function ensureDate(date) {
	if (!date) throw new Error("date is required");
	if (date instanceof Date) return date;
	return new Date(date);
}
/**
* Converts a datetime-local string (from HTML input) to a UTC Date object
* datetime-local inputs return strings like "2024-01-15T14:30" (no timezone)
* We interpret this as the user's LOCAL time and return a Date in UTC
*
* IMPORTANT: This function runs on the SERVER, so it uses the SERVER's timezone.
* To properly convert user's local time, we need the user's timezone offset.
*
* @param datetimeLocal - String in format "YYYY-MM-DDTHH:mm"
* @param userTimezoneOffset - Optional timezone offset in minutes (e.g., -360 for UTC-6)
*                            If not provided, uses server's timezone (may be incorrect!)
* @returns Date object in UTC
*
* Example: User enters "2024-01-15T14:30" in PST (UTC-8, offset -480 minutes)
*   -> Returns Date object representing "2024-01-15T22:30:00.000Z"
*/
function datetimeLocalToUTC(datetimeLocal, userTimezoneOffset) {
	if (!datetimeLocal) throw new Error("datetimeLocal string is required");
	const [datePart, timePart] = datetimeLocal.split("T");
	const [year, month, day] = datePart.split("-").map(Number);
	const [hours, minutes] = timePart.split(":").map(Number);
	if (userTimezoneOffset !== void 0) {
		const utcDate = new Date(Date.UTC(year, month - 1, day, hours, minutes, 0, 0));
		return /* @__PURE__ */ new Date(utcDate.getTime() - userTimezoneOffset * 60 * 60 * 1e3);
	}
	return new Date(year, month - 1, day, hours, minutes, 0, 0);
}
/**
* Converts a UTC Date from the database to a datetime-local string for HTML inputs
* PostgreSQL TIMESTAMPTZ returns dates in UTC, we convert to local for display
*
* Example: Database has "2024-01-15T22:30:00.000Z"
*   -> User in PST sees "2024-01-15T14:30" in the input field
*/
function utcToDatetimeLocal(utcDate) {
	if (!utcDate) return "";
	const date = typeof utcDate === "string" ? new Date(utcDate) : utcDate;
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}T${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}
/**
* Formats a date for display in the user's local timezone
*/
function formatDateLocal(date) {
	if (!date) return "";
	return ensureDate(date).toLocaleDateString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric"
	});
}
/**
* Formats a datetime for display in the user's local timezone
*/
function formatDateTimeLocal(date) {
	if (!date) return "";
	return ensureDate(date).toLocaleString("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit",
		hour12: true
	});
}
/**
* Formats a time for display in the user's local timezone
* Note: This uses browser's timezone. On SSR, it will use server's timezone initially,
* then hydrate to client's timezone. This may cause a visual flash.
* For critical time displays, consider using ClientOnly component wrapper.
*/
function formatTimeLocal(date) {
	if (!date) return "";
	return ensureDate(date).toLocaleTimeString("en-US", {
		hour: "numeric",
		minute: "2-digit",
		hour12: true
	});
}
/**
* Converts a date string (from form) to UTC Date
* Handles both date-only and datetime-local formats
*/
function parseFormDate(dateString) {
	if (!dateString) throw new Error("dateString is required");
	if (dateString.includes("T")) return datetimeLocalToUTC(dateString);
	const [year, month, day] = dateString.split("-").map(Number);
	return new Date(year, month - 1, day, 0, 0, 0, 0);
}
/**
* Gets the start of day in UTC for a given local date
* Useful for date range queries
*/
function startOfDayUTC(date) {
	const d = new Date(ensureDate(date));
	d.setHours(0, 0, 0, 0);
	return d;
}
/**
* Gets the end of day in UTC for a given local date
* Useful for date range queries
*/
function endOfDayUTC(date) {
	const d = new Date(ensureDate(date));
	d.setHours(23, 59, 59, 999);
	return d;
}
/**
* Compares two dates to see if they're on the same calendar day
* Uses local date components to avoid timezone issues
* 
* @param date1 - First date to compare
* @param date2 - Second date to compare
* @returns true if both dates are on the same calendar day in local timezone
*/
function isSameDay(date1, date2) {
	const d1 = ensureDate(date1);
	const d2 = ensureDate(date2);
	return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
}
// src/lib/expenses.ts
var serverFunction_1$11 = registerServerReference("getSessionExpenses-7a48fd69", async (sessionId) => {
	await requireOwner();
	await requireSessionFamilyAccess(sessionId);
	return serializeMoneyDeep(await live(db.sessionExpense).where({ sessionId }).orderBy((expense) => expense.createdAt.desc()).all());
});
var getSessionExpenses = query(createServerReference(serverFunction_1$11), "session-expenses");
var serverFunction_2$11 = registerServerReference("createExpense-7a48fd69", async (formData) => {
	await requireOwner();
	try {
		const sessionId = String(formData.get("sessionId"));
		const description = String(formData.get("description"));
		const amount = String(formData.get("amount"));
		const category = String(formData.get("category") || "");
		const notes = String(formData.get("notes") || "");
		if (!sessionId || !description || !amount) return /* @__PURE__ */ new Error("Session ID, description, and amount are required");
		await requireSessionFamilyAccess(sessionId);
		return {
			success: true,
			expense: await db.sessionExpense.create({
				sessionId,
				description,
				amount: parseMoney(amount),
				category: category || null,
				notes: notes || null
			})
		};
	} catch (err) {
		console.error("Error creating expense:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create expense");
	}
});
var createExpense = action(createServerReference(serverFunction_2$11));
var serverFunction_3$11 = registerServerReference("updateExpense-7a48fd69", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const description = String(formData.get("description"));
		const amount = String(formData.get("amount"));
		const category = String(formData.get("category") || "");
		const notes = String(formData.get("notes") || "");
		if (!description || !amount) return /* @__PURE__ */ new Error("Description and amount are required");
		const existing = await live(db.sessionExpense).where({ id }).select("sessionId").first();
		if (!existing) return /* @__PURE__ */ new Error("Expense not found");
		await requireSessionFamilyAccess(existing.sessionId);
		await db.sessionExpense.where({ id }).updateFirst({
			description,
			amount: parseMoney(amount),
			category: category || null,
			notes: notes || null
		});
		return { success: true };
	} catch (err) {
		console.error("Error updating expense:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update expense");
	}
});
var updateExpense = action(createServerReference(serverFunction_3$11));
var serverFunction_4$9 = registerServerReference("deleteExpense-7a48fd69", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const existing = await live(db.sessionExpense).where({ id }).select("sessionId").first();
		if (!existing) return /* @__PURE__ */ new Error("Expense not found");
		await requireSessionFamilyAccess(existing.sessionId);
		await softDelete(db.sessionExpense, id);
		return { success: true };
	} catch (err) {
		console.error("Error deleting expense:", err);
		return new Error(err instanceof Error ? err.message : "Failed to delete expense");
	}
});
var deleteExpense = action(createServerReference(serverFunction_4$9));
var serverFunction_5$8 = registerServerReference("getSessionExpenseTotal-7a48fd69", async (sessionId) => {
	await requireOwner();
	await requireSessionFamilyAccess(sessionId);
	return roundMoney(sumMoney((await live(db.sessionExpense).where({ sessionId }).select("amount").all()).map((expense) => expense.amount)));
});
var getSessionExpenseTotal = query(createServerReference(serverFunction_5$8), "session-expense-total");
var serverFunction_6$8 = registerServerReference("getExpenses-7a48fd69", async (familyId) => {
	await requireOwner();
	if (familyId) await assertFamilyExists(familyId);
	let queryBuilder = live(db.expense);
	if (familyId) queryBuilder = queryBuilder.where({ familyId });
	return serializeMoneyDeep(await queryBuilder.include("family", (family) => family.select("id", "familyName")).orderBy((expense) => expense.expenseDate.desc()).all());
});
var getExpenses = query(createServerReference(serverFunction_6$8), "expenses");
var serverFunction_7$7 = registerServerReference("getExpensesByDateRange-7a48fd69", async (startDate, endDate, familyId) => {
	await requireOwner();
	if (familyId) await assertFamilyExists(familyId);
	let queryBuilder = live(db.expense).where((expense) => expense.expenseDate.gte(startDate)).where((expense) => expense.expenseDate.lte(endDate));
	if (familyId) queryBuilder = queryBuilder.where({ familyId });
	return serializeMoneyDeep(await queryBuilder.include("family", (family) => family.select("id", "familyName")).orderBy((expense) => expense.expenseDate.desc()).all());
});
query(createServerReference(serverFunction_7$7), "expenses-by-date-range");
var serverFunction_8$3 = registerServerReference("createStandaloneExpense-7a48fd69", async (formData) => {
	await requireOwner();
	try {
		const description = String(formData.get("description"));
		const amount = String(formData.get("amount"));
		const category = String(formData.get("category") || "");
		const expenseDate = String(formData.get("expenseDate") || "");
		const familyId = String(formData.get("familyId") || "");
		const notes = String(formData.get("notes") || "");
		if (!description || !amount) return /* @__PURE__ */ new Error("Description and amount are required");
		if (familyId) await assertFamilyExists(familyId);
		await db.expense.create({
			description,
			amount: parseMoney(amount),
			category: category || null,
			expenseDate: expenseDate ? parseFormDate(expenseDate) : /* @__PURE__ */ new Date(),
			familyId: familyId || null,
			notes: notes || null
		});
		return reload();
	} catch (err) {
		console.error("Error creating expense:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create expense");
	}
});
var createStandaloneExpense = action(createServerReference(serverFunction_8$3));
var serverFunction_9$1 = registerServerReference("updateStandaloneExpense-7a48fd69", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const description = String(formData.get("description"));
		const amount = String(formData.get("amount"));
		const category = String(formData.get("category") || "");
		const expenseDate = String(formData.get("expenseDate") || "");
		const familyId = String(formData.get("familyId") || "");
		const notes = String(formData.get("notes") || "");
		if (!id || !description || !amount) return /* @__PURE__ */ new Error("ID, description, and amount are required");
		await db.expense.where({ id }).updateFirst({
			description,
			amount: parseMoney(amount),
			category: category || null,
			expenseDate: expenseDate ? parseFormDate(expenseDate) : /* @__PURE__ */ new Date(),
			familyId: familyId || null,
			notes: notes || null
		});
		return reload();
	} catch (err) {
		console.error("Error updating expense:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update expense");
	}
});
var updateStandaloneExpense = action(createServerReference(serverFunction_9$1));
var serverFunction_10$1 = registerServerReference("deleteStandaloneExpense-7a48fd69", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		if (!id) return /* @__PURE__ */ new Error("Expense ID is required");
		await softDelete(db.expense, id);
		return reload();
	} catch (err) {
		console.error("Error deleting expense:", err);
		return new Error(err instanceof Error ? err.message : "Failed to delete expense");
	}
});
action(createServerReference(serverFunction_10$1));
// src/lib/display.ts
function formatSessionStatus(status) {
	switch (status) {
		case "SCHEDULED": return "Scheduled";
		case "IN_PROGRESS": return "In Progress";
		case "COMPLETED": return "Completed";
		case "CANCELLED": return "Cancelled";
		default: return status;
	}
}
function formatPaymentStatus(status) {
	switch (status) {
		case "PAID": return "Paid";
		case "PENDING": return "Pending";
		case "OVERDUE": return "Overdue";
		case "CANCELLED": return "Cancelled";
		default: return status;
	}
}
function formatReportType(type) {
	switch (type) {
		case "INCIDENT": return "Incident";
		case "ACCIDENT": return "Accident";
		case "BEHAVIOR": return "Behavior";
		case "MEAL": return "Meal";
		case "NAP": return "Nap";
		case "ACTIVITY": return "Activity";
		case "MEDICATION": return "Medication";
		case "MILESTONE": return "Milestone";
		case "GENERAL": return "General";
		default: return type;
	}
}
function formatReportSeverity(severity) {
	switch (severity) {
		case "INFO": return "Info";
		case "MINOR": return "Minor";
		case "MODERATE": return "Moderate";
		case "SEVERE": return "Severe";
		default: return severity;
	}
}
function formatCaregiverName(user) {
	return [user.firstName, user.lastName].filter(Boolean).join(" ").trim() || user.username || "Caregiver";
}
function allergyLabel(allergies) {
	if (!allergies) return "";
	return `Allergy: ${allergies}`;
}
// src/lib/money-display.ts
function toNumber(value) {
	if (value == null) return 0;
	if (typeof value === "number") return isNaN(value) || !isFinite(value) ? 0 : value;
	const cleaned = String(value).replace(/[$,\s]/g, "");
	if (!cleaned) return 0;
	const parsed = Number(cleaned);
	return isNaN(parsed) ? 0 : parsed;
}
/** Format hours that may arrive as number or string over the wire. */
function hoursDisplay(value, decimalPlaces = 1) {
	return toNumber(value).toFixed(decimalPlaces);
}
/** Format serialized money strings or numbers for UI display. */
function moneyDisplay(value, decimalPlaces = 2) {
	return toNumber(value).toFixed(decimalPlaces);
}
function formatMoneyDisplay(amount, options = {}) {
	const { includeCurrencySymbol = true, decimalPlaces = 2 } = options;
	const formatted = moneyDisplay(amount, decimalPlaces);
	return includeCurrencySymbol ? `$${formatted}` : formatted;
}
// src/lib/list-query.ts
var SESSION_STATUS_OPTIONS = [
	{
		value: "SCHEDULED",
		label: "Scheduled"
	},
	{
		value: "IN_PROGRESS",
		label: "In Progress"
	},
	{
		value: "COMPLETED",
		label: "Completed"
	},
	{
		value: "CANCELLED",
		label: "Cancelled"
	}
];
var SESSION_STATUS_ORDER = SESSION_STATUS_OPTIONS.map((option) => option.value);
var EXPENSE_CATEGORY_OPTIONS = [
	{
		value: "FOOD",
		label: "Food"
	},
	{
		value: "ACTIVITY",
		label: "Activity"
	},
	{
		value: "SUPPLIES",
		label: "Supplies"
	},
	{
		value: "TRANSPORTATION",
		label: "Transportation"
	},
	{
		value: "BUSINESS",
		label: "Business"
	},
	{
		value: "OTHER",
		label: "Other"
	}
];
var REPORT_TYPE_OPTIONS = [
	{
		value: "INCIDENT",
		label: "Incident"
	},
	{
		value: "ACCIDENT",
		label: "Accident"
	},
	{
		value: "BEHAVIOR",
		label: "Behavior"
	},
	{
		value: "MEAL",
		label: "Meal"
	},
	{
		value: "NAP",
		label: "Nap"
	},
	{
		value: "ACTIVITY",
		label: "Activity"
	},
	{
		value: "MEDICATION",
		label: "Medication"
	},
	{
		value: "MILESTONE",
		label: "Milestone"
	},
	{
		value: "GENERAL",
		label: "General"
	}
];
var REPORT_SEVERITY_OPTIONS = [
	{
		value: "INFO",
		label: "Info"
	},
	{
		value: "MINOR",
		label: "Minor"
	},
	{
		value: "MODERATE",
		label: "Moderate"
	},
	{
		value: "SEVERE",
		label: "Severe"
	}
];
function optionLabel(options, value) {
	if (!value) return "";
	return options.find((option) => option.value === value)?.label ?? value;
}
function moneyNumber(value) {
	return Number(moneyDisplay(value));
}
/** Match a search box against raw values and human labels ("in progress", "In Progress"). */
function matchesQuery(query, parts) {
	const q = query.trim().toLowerCase();
	if (!q) return true;
	return parts.some((part) => {
		if (!part) return false;
		const raw = part.toLowerCase();
		const spaced = raw.replace(/_/g, " ");
		return raw.includes(q) || spaced.includes(q);
	});
}
function compareSort(a, b, dir) {
	if (a < b) return dir === "asc" ? -1 : 1;
	if (a > b) return dir === "asc" ? 1 : -1;
	return 0;
}
function compareStatus(a, b, dir, order) {
	const ai = order.indexOf(a);
	const bi = order.indexOf(b);
	return compareSort(ai < 0 ? order.length : ai, bi < 0 ? order.length : bi, dir);
}
function inDateRange(value, from, to) {
	if (!from && !to) return true;
	if (!value) return false;
	const time = new Date(value).getTime();
	if (Number.isNaN(time)) return false;
	if (from) {
		if (time < (/* @__PURE__ */ new Date(`${from}T00:00:00`)).getTime()) return false;
	}
	if (to) {
		if (time > (/* @__PURE__ */ new Date(`${to}T23:59:59.999`)).getTime()) return false;
	}
	return true;
}
function formatDateInput(date) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function parseDateParam(value) {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const date = new Date(year, month - 1, day);
	if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
	return date;
}
function sessionSearchParts(session) {
	const childParts = (session.children ?? []).flatMap((child) => [
		child.firstName,
		child.lastName,
		`${child.firstName ?? ""} ${child.lastName ?? ""}`.trim()
	]);
	const when = session.scheduledStart ? new Date(session.scheduledStart).toLocaleDateString("en-US") : "";
	return [
		session.family?.familyName,
		session.service?.name,
		session.service?.code,
		session.status,
		session.status ? formatSessionStatus(session.status) : "",
		session.notes,
		when,
		...childParts
	].filter((part) => !!part);
}
function paymentSearchParts(payment) {
	return [
		payment.family?.familyName,
		payment.invoiceNumber,
		payment.method,
		payment.notes,
		payment.status,
		payment.status ? formatPaymentStatus(payment.status) : ""
	].filter((part) => !!part);
}
function reportSearchParts(report) {
	return [
		report.title,
		report.description,
		report.type,
		report.type ? formatReportType(report.type) : "",
		report.severity,
		report.severity ? formatReportSeverity(report.severity) : "",
		report.child?.firstName,
		report.child?.lastName,
		report.careSession?.family?.familyName
	].filter((part) => !!part);
}
// src/routes/expenses/index.tsx?pick=route&lang.tsx
var _tmpl$$19 = [
	"<wa-card",
	"><div class=\"wa-cluster wa-gap-xl\"><div class=\"wa-stack wa-gap-xs\"><div class=\"wa-body-s wa-color-text-quiet\">Total Expenses</div><div class=\"wa-heading-xl\">",
	"</div></div><div class=\"wa-stack wa-gap-xs\"><div class=\"wa-body-s wa-color-text-quiet\">Number of Expenses</div><div class=\"wa-heading-xl\">",
	"</div></div></div></wa-card>"
];
var _tmpl$2$18 = [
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
var _tmpl$3$17 = [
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
var _tmpl$4$15 = ["<wa-button", " variant=\"brand\" appearance=\"filled\">+ Add Expense</wa-button>"];
var _tmpl$5$14 = [
	"<tr",
	"><td colSpan=\"6\" style=\"",
	"\">",
	"</td></tr>"
];
var _tmpl$6$13 = [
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
var _tmpl$7$12 = [
	"<div",
	" class=\"wa-body-s wa-color-text-quiet\" style=\"",
	"\">",
	"</div>"
];
var _tmpl$8$10 = [
	"<a",
	" href=\"",
	"\"",
	">",
	"</a>"
];
var _tmpl$9$10 = ["<span", " class=\"wa-color-text-quiet\">General</span>"];
var _tmpl$10$10 = [
	"<wa-option",
	"",
	">",
	"</wa-option>"
];
var _tmpl$11$10 = [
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
var _m$$20 = Symbol();
var _m$2$16 = Symbol();
var _m$3$16 = Symbol();
var _m$4$14 = Symbol();
var _m$5$11 = Symbol();
var _m$6$9 = Symbol();
var _m$7$8 = Symbol();
var _m$8$8 = Symbol();
var _m$9$8 = Symbol();
var _m$10$8 = Symbol();
var _m$11$6 = Symbol();
var _m$12$6 = Symbol();
var _d$$21 = {
	get() {
		var _v$16 = ssrHydrationKey();
		return ssr(_tmpl$4$15, _v$16);
	},
	enumerable: true,
	configurable: true
};
function _P$$21(_p, _p2) {
	this.title = _p;
	this.description = _p2;
	Object.defineProperty(this, "actions", _d$$21);
}
_P$$21.prototype = Object.prototype;
var _d$2$20 = {
	get() {
		return (0, this[_m$$20])() ?? [];
	},
	enumerable: true,
	configurable: true
};
var _d$3$16 = {
	get() {
		return (0, this[_m$2$16])()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$4$12 = {
	get() {
		return (0, this[_m$3$16])().length;
	},
	enumerable: true,
	configurable: true
};
function _P$2$20(_p3, _p4, _p5, _p6, _p7, _p8, _p9, _p0) {
	this[_m$$20] = _p3;
	this[_m$2$16] = _p4;
	this[_m$3$16] = _p5;
	this.query = _p6;
	this.searchPlaceholder = _p7;
	Object.defineProperty(this, "families", _d$2$20);
	this.chipGroups = _p8;
	this.sortOptions = _p9;
	this.dateRange = _p0;
	Object.defineProperty(this, "total", _d$3$16);
	Object.defineProperty(this, "visible", _d$4$12);
}
_P$2$20.prototype = Object.prototype;
var _d$5$11 = {
	get() {
		return (0, this[_m$$20])();
	},
	enumerable: true,
	configurable: true
};
function _P$3$14(_p1, _p10) {
	this[_m$$20] = _p1;
	Object.defineProperty(this, "each", _d$5$11);
	this.children = _p10;
}
_P$3$14.prototype = Object.prototype;
var _d$6$10 = {
	get() {
		return ((0, this[_m$$20])()?.length ?? 0) === 0 ? "No standalone expenses yet." : "No expenses match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$7$10 = {
	get() {
		const expenses = this[_m$$20];
		const list = this[_m$2$16];
		return (expenses()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$4$11(_p11, _p12, _p13) {
	this[_m$$20] = _p11;
	this[_m$2$16] = _p12;
	Object.defineProperty(this, "message", _d$6$10);
	Object.defineProperty(this, "actionLabel", _d$7$10);
	this.onAction = _p13;
}
_P$4$11.prototype = Object.prototype;
var _d$8$10 = {
	get() {
		return (0, this[_m$$20])();
	},
	enumerable: true,
	configurable: true
};
function _P$5$10(_p14, _p15) {
	this[_m$$20] = _p14;
	Object.defineProperty(this, "each", _d$8$10);
	this.children = _p15;
}
_P$5$10.prototype = Object.prototype;
var _d$9$9 = {
	get() {
		return (0, this[_m$$20])();
	},
	enumerable: true,
	configurable: true
};
var _d$10$9 = {
	get() {
		const families = this[_m$2$16];
		const createSubmission = this[_m$3$16];
		var _v$11 = ssrHydrationKey(), _v$12 = escape(For({
			each: EXPENSE_CATEGORY_OPTIONS,
			children: (cat) => {
				var _v$33 = ssrHydrationKey(), _v$34 = () => {
					return ssrAttribute("value", escape(cat.value, true));
				}, _v$35 = scope(() => {
					return escape(cat.label);
				});
				return ssr(_tmpl$10$10, _v$33, _v$34, _v$35);
			}
		})), _v$13 = () => {
			return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).toISOString().split("T")[0], true));
		}, _v$14 = escape(For(new _P$5$10(families, (family) => {
			var _v$36 = ssrHydrationKey(), _v$37 = () => {
				return ssrAttribute("value", escape(family.id, true));
			}, _v$38 = scope(() => {
				return escape(family.familyName);
			});
			return ssr(_tmpl$10$10, _v$36, _v$37, _v$38);
		}))), _v$15 = () => {
			return ssrAttribute("disabled", escape(createSubmission.pending || void 0, true));
		};
		return ssr(_tmpl$3$17, _v$11, ssrStyleProperties("position:", "fixed", "inset:", 0, "background-color:", "rgba(0, 0, 0, 0.5)", "display:", "flex", "align-items:", "center", "justify-content:", "center", "z-index:", 1e3, "padding:", "1.5rem"), ssrStyleProperties("max-width:", "500px", "width:", "90%", "max-height:", "90vh", "overflow:", "auto"), ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), ssrAttribute("action", escape(createStandaloneExpense, true)), _v$12, _v$13, _v$14, ssrStyleProperty("justify-content:", "flex-end"), _v$15);
	},
	enumerable: true,
	configurable: true
};
function _P$6$10(_p16, _p17, _p18) {
	this[_m$$20] = _p16;
	this[_m$2$16] = _p17;
	this[_m$3$16] = _p18;
	Object.defineProperty(this, "when", _d$9$9);
	Object.defineProperty(this, "children", _d$10$9);
}
_P$6$10.prototype = Object.prototype;
var _d$11$8 = {
	get() {
		return (0, this[_m$$20])();
	},
	enumerable: true,
	configurable: true
};
function _P$7$10(_p19, _p20) {
	this[_m$$20] = _p19;
	Object.defineProperty(this, "each", _d$11$8);
	this.children = _p20;
}
_P$7$10.prototype = Object.prototype;
var _d$12$7 = {
	get() {
		return (0, this[_m$$20])();
	},
	enumerable: true,
	configurable: true
};
function _P$8$8(_p21, _p22) {
	this[_m$$20] = _p21;
	Object.defineProperty(this, "when", _d$12$7);
	this.children = _p22;
}
_P$8$8.prototype = Object.prototype;
var _d$13$6 = {
	get() {
		const families = this[_m$$20];
		const expenses = this[_m$2$16];
		const filteredExpenses = this[_m$3$16];
		const list = this[_m$4$14];
		const formatCurrency = this[_m$5$11];
		const totalExpenses = this[_m$6$9];
		const sortMark = this[_m$7$8];
		const formatDate = this[_m$8$8];
		const showNewExpense = this[_m$9$8];
		const createSubmission = this[_m$10$8];
		const editingExpense = this[_m$11$6];
		const updateSubmission = this[_m$12$6];
		var _v$, _v$2, _v$3, _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10;
		return [
			PageHeader(new _P$$21("Expenses", "Standalone business expenses. Costs logged during a care session stay on that session.")),
			ListToolbar(new _P$2$20(families, expenses, filteredExpenses, list, "Search description, category, family, or notes", [{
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
			}), ssr(_tmpl$$19, _v$, _v$2, _v$3)),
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
					return _c$() ? escape(For(new _P$3$14(filteredExpenses, (expense) => {
						var _v$19 = ssrHydrationKey(), _v$20 = scope(() => {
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
								}), ssr(_tmpl$7$12, _v$26, ssrStyleProperty("margin-top:", "0.25rem"), _v$27)) : void 0;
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
								}), ssr(_tmpl$8$10, _v$28, _g$, _g$, _v$31)) : (_v$32 = ssrHydrationKey(), ssr(_tmpl$9$10, _v$32));
							};
						})()), _v$25 = scope(() => {
							return escape(formatCurrency(expense.amount));
						});
						return ssr(_tmpl$6$13, _v$19, ssrStyleProperty("border-bottom:", "1px solid var(--wa-color-neutral-90)"), ssrStyleProperty("padding:", "1rem"), _v$20, ssrStyleProperty("padding:", "1rem"), _v$21, _v$22, ssrStyleProperty("padding:", "1rem"), _v$23, ssrStyleProperty("padding:", "1rem"), _v$24, ssrStyleProperties("padding:", "1rem", "text-align:", "right", "font-weight:", "600"), _v$25, ssrStyleProperties("padding:", "1rem", "text-align:", "center"), ssrStyleProperty("justify-content:", "center"));
					}))) : (_v$17 = ssrHydrationKey(), _v$18 = escape(EmptyState(new _P$4$11(expenses, list, () => list.clearFilters()))), ssr(_tmpl$5$14, _v$17, ssrStyleProperty("padding:", 0), _v$18));
				};
			})()), ssr(_tmpl$2$18, _v$4, ssrStyleProperties("overflow:", "hidden", "padding:", 0), ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--wa-color-neutral-95)", "border-bottom:", "2px solid var(--wa-color-neutral-90)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "cursor:", "pointer"), _v$5, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "cursor:", "pointer"), _v$6, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "cursor:", "pointer"), _v$7, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "cursor:", "pointer"), _v$8, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "cursor:", "pointer"), _v$9, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center"), _v$10)),
			Show(new _P$6$10(showNewExpense, families, createSubmission)),
			Show(new _P$8$8(editingExpense, () => {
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
						var _v$50 = ssrHydrationKey(), _v$51 = () => {
							return ssrAttribute("value", escape(cat.value, true));
						}, _v$52 = scope(() => {
							return escape(cat.label);
						});
						return ssr(_tmpl$10$10, _v$50, _v$51, _v$52);
					}
				})), _g$2 = ssrGroup(() => {
					return [ssrAttribute("value", escape(new Date(expense.expenseDate).toISOString().split("T")[0], true)), ssrAttribute("value", escape(expense.familyId || "", true))];
				}, 2), _v$47 = escape(For(new _P$7$10(families, (family) => {
					var _v$53 = ssrHydrationKey(), _v$54 = () => {
						return ssrAttribute("value", escape(family.id, true));
					}, _v$55 = scope(() => {
						return escape(family.familyName);
					});
					return ssr(_tmpl$10$10, _v$53, _v$54, _v$55);
				}))), _v$48 = () => {
					return ssrAttribute("value", escape(expense.notes || "", true));
				}, _v$49 = () => {
					return ssrAttribute("disabled", escape(updateSubmission.pending || void 0, true));
				}, _v$40 = () => {
					return ssrAttribute("value", escape(expense.id, true));
				};
				return ssr(_tmpl$11$10, _v$39, ssrStyleProperties("position:", "fixed", "inset:", 0, "background-color:", "rgba(0, 0, 0, 0.5)", "display:", "flex", "align-items:", "center", "justify-content:", "center", "z-index:", 1e3, "padding:", "1.5rem"), ssrStyleProperties("max-width:", "500px", "width:", "90%", "max-height:", "90vh", "overflow:", "auto"), ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), ssrAttribute("action", escape(updateStandaloneExpense, true)), _v$40, _g$3, _g$3, _g$3, _v$44, _g$2, _g$2, _v$47, _v$48, ssrStyleProperty("justify-content:", "flex-end"), _v$49);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$9$7(_p23, _p24, _p25, _p26, _p27, _p28, _p29, _p30, _p31, _p32, _p33, _p34) {
	this[_m$$20] = _p23;
	this[_m$2$16] = _p24;
	this[_m$3$16] = _p25;
	this[_m$4$14] = _p26;
	this[_m$5$11] = _p27;
	this[_m$6$9] = _p28;
	this[_m$7$8] = _p29;
	this[_m$8$8] = _p30;
	this[_m$9$8] = _p31;
	this[_m$10$8] = _p32;
	this[_m$11$6] = _p33;
	this[_m$12$6] = _p34;
	Object.defineProperty(this, "children", _d$13$6);
}
_P$9$7.prototype = Object.prototype;
var route$20 = { preload() {
	getFamilies();
	getExpenses();
} };
// src/routes/families/[id]/children/[childId]/edit.tsx?pick=route&lang.tsx
var _tmpl$$18 = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Child Details</wa-button>"
];
var _tmpl$2$17 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><input type=\"hidden\" name=\"id\"",
	"><input type=\"hidden\" name=\"familyId\"",
	"><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Basic Information</legend><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name *\" name=\"firstName\" required",
	" placeholder=\"Emma\"></wa-input><wa-input label=\"Last Name *\" name=\"lastName\" required",
	" placeholder=\"Smith\"></wa-input></div><wa-input label=\"Date of Birth *\" name=\"dateOfBirth\" type=\"date\" required",
	"></wa-input><wa-select label=\"Gender\" name=\"gender\"",
	"><wa-option value>Select gender...</wa-option><wa-option value=\"MALE\">Male</wa-option><wa-option value=\"FEMALE\">Female</wa-option><wa-option value=\"OTHER\">Other</wa-option><wa-option value=\"PREFER_NOT_TO_SAY\">Prefer not to say</wa-option></wa-select></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">School Information</legend><wa-input label=\"School Name\" name=\"schoolName\"",
	" placeholder=\"Lincoln Elementary School\"></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Grade\" name=\"schoolGrade\"",
	" placeholder=\"3rd Grade\"></wa-input><wa-input label=\"Teacher Name\" name=\"schoolTeacher\"",
	" placeholder=\"Ms. Johnson\"></wa-input></div></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Medical Information</legend><wa-textarea label=\"Allergies\" name=\"allergies\" rows=\"2\"",
	" placeholder=\"Peanuts, tree nuts, dairy, etc.\" hint=\"List any known allergies\"></wa-textarea><wa-textarea label=\"Medications\" name=\"medications\" rows=\"2\"",
	" placeholder=\"List any regular medications...\"></wa-textarea><wa-textarea label=\"Special Needs\" name=\"specialNeeds\" rows=\"2\"",
	" placeholder=\"Any special needs or accommodations...\"></wa-textarea></fieldset><wa-textarea label=\"Additional Notes\" name=\"notes\" rows=\"4\"",
	" placeholder=\"Any additional information about the child...\"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3$16 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _m$$19 = Symbol();
var _m$2$15 = Symbol();
var _m$3$15 = Symbol();
var _m$4$13 = Symbol();
var _d$$20 = {
	get() {
		return (0, this[_m$$19])();
	},
	enumerable: true,
	configurable: true
};
function _P$$20(_p, _p2) {
	this[_m$$19] = _p;
	Object.defineProperty(this, "when", _d$$20);
	this.children = _p2;
}
_P$$20.prototype = Object.prototype;
var _d$2$19 = {
	get() {
		const params = this[_m$$19];
		const child = this[_m$2$15];
		const formatDateForInput = this[_m$3$15];
		const submission = this[_m$4$13];
		var _v$, _v$2;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}/children/${escape(params.childId, true)}`;
			}, ssr(_tmpl$$18, _v$, _v$2)),
			PageHeader({ title: "Edit Child" }),
			Show(new _P$$20(child, (childData) => {
				var _v$3 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(childData().firstName, true)),
						ssrAttribute("value", escape(childData().lastName, true)),
						ssrAttribute("value", escape(formatDateForInput(childData().dateOfBirth), true)),
						ssrAttribute("value", escape(childData().gender || "", true))
					];
				}, 4), _v$10 = () => {
					return ssrAttribute("value", escape(childData().schoolName || "", true));
				}, _g$3 = ssrGroup(() => {
					return [ssrAttribute("value", escape(childData().schoolGrade || "", true)), ssrAttribute("value", escape(childData().schoolTeacher || "", true))];
				}, 2), _g$2 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(childData().allergies || "", true)),
						ssrAttribute("value", escape(childData().medications || "", true)),
						ssrAttribute("value", escape(childData().specialNeeds || "", true)),
						ssrAttribute("value", escape(childData().notes || "", true))
					];
				}, 4), _v$17 = scope((() => {
					var _c$ = memo(() => {
						return !!submission.result;
					});
					return () => {
						var _v$21, _v$22;
						return _c$() ? (_v$21 = ssrHydrationKey(), _v$22 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$3$16, _v$21, _v$22)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}/children/${escape(params.childId, true)}`, ssrAttribute("disabled", escape(submission.pending || void 0, true))];
				}, 2), _v$20 = () => {
					return submission.pending ? "Saving..." : "Save Changes";
				}, _v$4 = () => {
					return ssrAttribute("value", escape(childData().id, true));
				}, _v$5 = () => {
					return ssrAttribute("value", escape(childData().familyId, true));
				};
				return ssr(_tmpl$2$17, _v$3, ssrAttribute("action", escape(updateChild, true)), _v$4, _v$5, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), ssrStyleProperty("--min-column-size:", "200px"), _g$4, _g$4, _g$4, _g$4, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$10, ssrStyleProperty("--min-column-size:", "200px"), _g$3, _g$3, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _g$2, _g$2, _g$2, _g$2, _v$17, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$20);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$2$19(_p3, _p4, _p5, _p6) {
	this[_m$$19] = _p3;
	this[_m$2$15] = _p4;
	this[_m$3$15] = _p5;
	this[_m$4$13] = _p6;
	Object.defineProperty(this, "children", _d$2$19);
}
_P$2$19.prototype = Object.prototype;
var route$19 = { preload({ params }) {
	if (params.childId) getChild(params.childId);
} };
// src/components/wa/StatusBadge.tsx
var _tmpl$$17 = [
	"<wa-badge",
	"",
	" appearance=\"filled-outlined\" pill>",
	"</wa-badge>"
];
var _tmpl$2$16 = [
	"<wa-badge",
	" variant=\"neutral\" appearance=\"filled-outlined\" pill>",
	"</wa-badge>"
];
function sessionVariant(status) {
	switch (status) {
		case "SCHEDULED": return "brand";
		case "IN_PROGRESS": return "warning";
		case "COMPLETED": return "success";
		case "CANCELLED": return "danger";
		default: return "neutral";
	}
}
function paymentVariant(status) {
	switch (status) {
		case "PAID": return "success";
		case "PENDING": return "warning";
		case "OVERDUE": return "danger";
		case "CANCELLED": return "neutral";
		default: return "neutral";
	}
}
function SessionStatusBadge(props) {
	var _v$ = ssrHydrationKey(), _v$2 = () => {
		return ssrAttribute("variant", escape(sessionVariant(props.status), true));
	}, _v$3 = scope(() => {
		return escape(formatSessionStatus(props.status));
	});
	return ssr(_tmpl$$17, _v$, _v$2, _v$3);
}
function PaymentStatusBadge(props) {
	var _v$4 = ssrHydrationKey(), _v$5 = () => {
		return ssrAttribute("variant", escape(paymentVariant(props.status), true));
	}, _v$6 = scope(() => {
		return escape(formatPaymentStatus(props.status));
	});
	return ssr(_tmpl$$17, _v$4, _v$5, _v$6);
}
function severityVariant(severity) {
	switch (severity) {
		case "SEVERE": return "danger";
		case "MODERATE":
		case "MINOR": return "warning";
		default: return "neutral";
	}
}
function ReportTypeBadge(props) {
	var _v$7 = ssrHydrationKey(), _v$8 = scope(() => {
		return escape(formatReportType(props.type));
	});
	return ssr(_tmpl$2$16, _v$7, _v$8);
}
function ReportSeverityBadge(props) {
	var _v$9 = ssrHydrationKey(), _v$10 = () => {
		return ssrAttribute("variant", escape(severityVariant(props.severity), true));
	}, _v$11 = scope(() => {
		return escape(formatReportSeverity(props.severity));
	});
	return ssr(_tmpl$$17, _v$9, _v$10, _v$11);
}
// src/routes/families/[id]/children/[childId]/index.tsx?pick=route&lang.tsx
var _tmpl$$16 = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family</wa-button>"
];
var _tmpl$2$15 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">Basic Information</h2><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><div><strong class=\"wa-color-text-quiet\">Date of Birth:</strong><p>",
	"</p></div><div><strong class=\"wa-color-text-quiet\">Age:</strong><p><!--$-->",
	"<!--/--> years old</p></div><!--$-->",
	"<!--/--></div></div></wa-card>"
];
var _tmpl$3$15 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">School Information</h2><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div></wa-card>"
];
var _tmpl$4$14 = [
	"<wa-callout",
	" variant=\"danger\"><div class=\"wa-stack wa-gap-s\"><h2 class=\"wa-heading-m\">Medical Information</h2><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></wa-callout>"
];
var _tmpl$5$13 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-s\"><h2 class=\"wa-heading-l\">Additional Notes</h2><p>",
	"</p></div></wa-card>"
];
var _tmpl$6$12 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\"><h2 class=\"wa-heading-l\">Recent Care Sessions (<!--$-->",
	"<!--/-->)</h2><!--$-->",
	"<!--/--></div></wa-card>"
];
var _tmpl$7$11 = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading child details...</div>"
];
var _tmpl$8$9 = [
	"<wa-button",
	" href=\"",
	"\" variant=\"brand\" appearance=\"filled\">Edit Child</wa-button>"
];
var _tmpl$9$9 = [
	"<div",
	"><strong class=\"wa-color-text-quiet\">Gender:</strong><p>",
	"</p></div>"
];
var _tmpl$10$9 = [
	"<div",
	"><strong class=\"wa-color-text-quiet\">School:</strong><p>",
	"</p></div>"
];
var _tmpl$11$9 = [
	"<div",
	"><strong class=\"wa-color-text-quiet\">Grade:</strong><p>",
	"</p></div>"
];
var _tmpl$12$9 = [
	"<div",
	"><strong class=\"wa-color-text-quiet\">Teacher:</strong><p>",
	"</p></div>"
];
var _tmpl$13$9 = [
	"<div",
	"><strong>Allergies:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$14$8 = [
	"<div",
	"><strong>Medications:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$15$7 = [
	"<div",
	"><strong>Special Needs:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$16$7 = [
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
var _tmpl$17$6 = [
	"<p",
	" class=\"wa-color-text-quiet\" style=\"",
	"\">No care sessions recorded yet.</p>"
];
var _tmpl$18$5 = [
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
var _m$$18 = Symbol();
var _m$2$14 = Symbol();
var _m$3$14 = Symbol();
var _m$4$12 = Symbol();
var _m$5$10 = Symbol();
var _d$$19 = {
	get() {
		const child = this[_m$$18];
		return `${child()?.firstName} ${child()?.lastName}`;
	},
	enumerable: true,
	configurable: true
};
var _d$2$18 = {
	get() {
		const params = this[_m$2$14];
		var _v$21 = ssrHydrationKey(), _v$22 = () => {
			return `/families/${escape(params.id, true)}/children/${escape(params.childId, true)}/edit`;
		};
		return ssr(_tmpl$8$9, _v$21, _v$22);
	},
	enumerable: true,
	configurable: true
};
function _P$$19(_p, _p2) {
	this[_m$$18] = _p;
	this[_m$2$14] = _p2;
	Object.defineProperty(this, "title", _d$$19);
	Object.defineProperty(this, "actions", _d$2$18);
}
_P$$19.prototype = Object.prototype;
var _d$3$15 = {
	get() {
		const child = this[_m$$18];
		return child()?.schoolName || child()?.schoolGrade || child()?.schoolTeacher;
	},
	enumerable: true,
	configurable: true
};
var _d$4$11 = {
	get() {
		const child = this[_m$$18];
		var _v$7 = ssrHydrationKey(), _v$8 = scope((() => {
			var _c$4 = memo(() => {
				return !!child()?.schoolName;
			});
			return () => {
				var _v$25, _v$26;
				return _c$4() ? (_v$25 = ssrHydrationKey(), _v$26 = scope(() => {
					return escape(child()?.schoolName);
				}), ssr(_tmpl$10$9, _v$25, _v$26)) : void 0;
			};
		})()), _v$9 = scope((() => {
			var _c$5 = memo(() => {
				return !!child()?.schoolGrade;
			});
			return () => {
				var _v$27, _v$28;
				return _c$5() ? (_v$27 = ssrHydrationKey(), _v$28 = scope(() => {
					return escape(child()?.schoolGrade);
				}), ssr(_tmpl$11$9, _v$27, _v$28)) : void 0;
			};
		})()), _v$10 = scope((() => {
			var _c$6 = memo(() => {
				return !!child()?.schoolTeacher;
			});
			return () => {
				var _v$29, _v$30;
				return _c$6() ? (_v$29 = ssrHydrationKey(), _v$30 = scope(() => {
					return escape(child()?.schoolTeacher);
				}), ssr(_tmpl$12$9, _v$29, _v$30)) : void 0;
			};
		})());
		return ssr(_tmpl$3$15, _v$7, ssrStyleProperty("--min-column-size:", "200px"), _v$8, _v$9, _v$10);
	},
	enumerable: true,
	configurable: true
};
function _P$2$18(_p3) {
	this[_m$$18] = _p3;
	Object.defineProperty(this, "when", _d$3$15);
	Object.defineProperty(this, "children", _d$4$11);
}
_P$2$18.prototype = Object.prototype;
var _d$5$10 = {
	get() {
		const child = this[_m$$18];
		return child()?.allergies || child()?.medications || child()?.specialNeeds;
	},
	enumerable: true,
	configurable: true
};
var _d$6$9 = {
	get() {
		const child = this[_m$$18];
		var _v$11 = ssrHydrationKey(), _v$12 = scope((() => {
			var _c$7 = memo(() => {
				return !!child()?.allergies;
			});
			return () => {
				var _v$31, _v$32;
				return _c$7() ? (_v$31 = ssrHydrationKey(), _v$32 = scope(() => {
					return escape(child()?.allergies);
				}), ssr(_tmpl$13$9, _v$31, _v$32)) : void 0;
			};
		})()), _v$13 = scope((() => {
			var _c$8 = memo(() => {
				return !!child()?.medications;
			});
			return () => {
				var _v$33, _v$34;
				return _c$8() ? (_v$33 = ssrHydrationKey(), _v$34 = scope(() => {
					return escape(child()?.medications);
				}), ssr(_tmpl$14$8, _v$33, _v$34)) : void 0;
			};
		})()), _v$14 = scope((() => {
			var _c$9 = memo(() => {
				return !!child()?.specialNeeds;
			});
			return () => {
				var _v$35, _v$36;
				return _c$9() ? (_v$35 = ssrHydrationKey(), _v$36 = scope(() => {
					return escape(child()?.specialNeeds);
				}), ssr(_tmpl$15$7, _v$35, _v$36)) : void 0;
			};
		})());
		return ssr(_tmpl$4$14, _v$11, _v$12, _v$13, _v$14);
	},
	enumerable: true,
	configurable: true
};
function _P$3$13(_p4) {
	this[_m$$18] = _p4;
	Object.defineProperty(this, "when", _d$5$10);
	Object.defineProperty(this, "children", _d$6$9);
}
_P$3$13.prototype = Object.prototype;
var _d$7$9 = {
	get() {
		return (0, this[_m$$18])()?.notes;
	},
	enumerable: true,
	configurable: true
};
var _d$8$9 = {
	get() {
		const child = this[_m$$18];
		var _v$15 = ssrHydrationKey(), _v$16 = scope(() => {
			return escape(child()?.notes);
		});
		return ssr(_tmpl$5$13, _v$15, _v$16);
	},
	enumerable: true,
	configurable: true
};
function _P$4$10(_p5) {
	this[_m$$18] = _p5;
	Object.defineProperty(this, "when", _d$7$9);
	Object.defineProperty(this, "children", _d$8$9);
}
_P$4$10.prototype = Object.prototype;
var _d$9$8 = {
	get() {
		return this[_m$$18].status;
	},
	enumerable: true,
	configurable: true
};
function _P$5$9(_p6) {
	this[_m$$18] = _p6;
	Object.defineProperty(this, "status", _d$9$8);
}
_P$5$9.prototype = Object.prototype;
var _d$10$8 = {
	get() {
		return (0, this[_m$$18])()?.careSessions;
	},
	enumerable: true,
	configurable: true
};
function _P$6$9(_p7, _p8) {
	this[_m$$18] = _p7;
	Object.defineProperty(this, "each", _d$10$8);
	this.children = _p8;
}
_P$6$9.prototype = Object.prototype;
var _d$11$7 = {
	get() {
		const child = this[_m$$18];
		const params = this[_m$2$14];
		const formatDate = this[_m$3$14];
		const calculateAge = this[_m$4$12];
		const formatDateTime = this[_m$5$10];
		return memo(() => {
			var _v$, _v$2, _v$3, _v$4, _v$5, _v$6, _v$17, _v$18, _v$19, _v$20;
			return memo(() => {
				return !!child();
			})() ? [
				(_v$ = ssrHydrationKey(), _v$2 = () => {
					return `/families/${escape(params.id, true)}`;
				}, ssr(_tmpl$$16, _v$, _v$2)),
				PageHeader(new _P$$19(child, params)),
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
						}), ssr(_tmpl$9$9, _v$23, _v$24)) : void 0;
					};
				})()), ssr(_tmpl$2$15, _v$3, ssrStyleProperty("--min-column-size:", "200px"), _v$4, _v$5, _v$6)),
				Show(new _P$2$18(child)),
				Show(new _P$3$13(child)),
				Show(new _P$4$10(child)),
				(_v$17 = ssrHydrationKey(), _v$18 = scope(() => {
					return escape(child()?.careSessions?.length || 0);
				}), _v$19 = scope((() => {
					var _c$10 = memo(() => {
						return !!child()?.careSessions?.length;
					});
					return () => {
						var _v$37, _v$38, _v$39;
						return _c$10() ? (_v$37 = ssrHydrationKey(), _v$38 = escape(For(new _P$6$9(child, (session) => {
							var _v$40 = ssrHydrationKey(), _v$41 = scope(() => {
								return escape(formatDateTime(session.scheduledStart));
							}), _v$42 = (() => {
								var _c$11 = memo(() => {
									return !!session.scheduledEnd;
								});
								return () => {
									return _c$11() ? `${escape(Math.round((new Date(session.scheduledEnd).getTime() - new Date(session.scheduledStart).getTime()) / 36e5))} hours` : "N/A";
								};
							})(), _v$43 = escape(SessionStatusBadge(new _P$5$9(session)));
							return ssr(_tmpl$18$5, _v$40, ssrStyleProperty("border-bottom:", "1px solid var(--wa-color-neutral-90)"), ssrStyleProperty("padding:", "var(--wa-space-s)"), _v$41, ssrStyleProperty("padding:", "var(--wa-space-s)"), _v$42, ssrStyleProperty("padding:", "var(--wa-space-s)"), _v$43);
						}))), ssr(_tmpl$16$7, _v$37, ssrStyleProperty("overflow-x:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("border-bottom:", "1px solid var(--wa-color-neutral-90)"), ssrStyleProperties("padding:", "var(--wa-space-s)", "text-align:", "left"), ssrStyleProperties("padding:", "var(--wa-space-s)", "text-align:", "left"), ssrStyleProperties("padding:", "var(--wa-space-s)", "text-align:", "left"), _v$38)) : (_v$39 = ssrHydrationKey(), ssr(_tmpl$17$6, _v$39, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-xl)")));
					};
				})()), ssr(_tmpl$6$12, _v$17, _v$18, _v$19))
			] : (_v$20 = ssrHydrationKey(), ssr(_tmpl$7$11, _v$20, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-2xl)")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$7$9(_p9, _p0, _p1, _p10, _p11) {
	this[_m$$18] = _p9;
	this[_m$2$14] = _p0;
	this[_m$3$14] = _p1;
	this[_m$4$12] = _p10;
	this[_m$5$10] = _p11;
	Object.defineProperty(this, "children", _d$11$7);
}
_P$7$9.prototype = Object.prototype;
var route$18 = { preload({ params }) {
	if (params.childId) getChild(params.childId);
} };
// src/routes/families/[id]/edit.tsx?pick=route&lang.tsx
var _tmpl$$15 = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family Details</wa-button>"
];
var _tmpl$2$14 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><input type=\"hidden\" name=\"id\"",
	"><wa-input label=\"Family Name *\" id=\"familyName\" name=\"familyName\" required",
	" placeholder=\"Smith Family\"></wa-input><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Parent/Guardian Information</legend><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name *\" id=\"parentFirstName\" name=\"parentFirstName\" required",
	" placeholder=\"John\"></wa-input><wa-input label=\"Last Name *\" id=\"parentLastName\" name=\"parentLastName\" required",
	" placeholder=\"Smith\"></wa-input></div><wa-input label=\"Email *\" id=\"email\" name=\"email\" type=\"email\" required",
	" placeholder=\"john.smith@example.com\"></wa-input><wa-input label=\"Phone\" id=\"phone\" name=\"phone\" type=\"tel\"",
	" placeholder=\"(555) 123-4567\"></wa-input></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Address Information</legend><wa-input label=\"Street Address\" id=\"address\" name=\"address\"",
	" placeholder=\"123 Main St\"></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"City\" id=\"city\" name=\"city\"",
	" placeholder=\"City\"></wa-input><wa-input label=\"State\" id=\"state\" name=\"state\"",
	" placeholder=\"State\"></wa-input><wa-input label=\"ZIP Code\" id=\"zipCode\" name=\"zipCode\"",
	" placeholder=\"12345\"></wa-input></div></fieldset><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Emergency Contact</legend><wa-input label=\"Emergency Contact Name\" id=\"emergencyContact\" name=\"emergencyContact\"",
	" placeholder=\"Jane Doe\"></wa-input><wa-input label=\"Emergency Phone\" id=\"emergencyPhone\" name=\"emergencyPhone\" type=\"tel\"",
	" placeholder=\"(555) 123-4567\"></wa-input></fieldset><fieldset style=\"",
	"\"><legend style=\"",
	"\">Services</legend><p style=\"",
	"\">Select which services this family uses. This will default when creating new schedules.</p><!--$-->",
	"<!--/--></fieldset><wa-textarea label=\"Notes\" id=\"notes\" name=\"notes\" rows=\"4\"",
	" placeholder=\"Any additional information about the family...\"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3$14 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$4$13 = [
	"<div",
	" style=\"",
	"\">Loading services...</div>"
];
var _tmpl$5$12 = [
	"<label",
	" style=\"",
	"\"><input type=\"checkbox\" name=\"serviceIds\"",
	"",
	" style=\"",
	"\"><div style=\"",
	"\"><span style=\"",
	"\">",
	"</span><!--$-->",
	"<!--/--></div></label>"
];
var _tmpl$6$11 = [
	"<span",
	" style=\"",
	"\">($<!--$-->",
	"<!--/-->/hr<!--$-->",
	"<!--/-->)</span>"
];
var _tmpl$7$10 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _m$$17 = Symbol();
var _m$2$13 = Symbol();
var _m$3$13 = Symbol();
var _m$4$11 = Symbol();
var _d$$18 = {
	get() {
		return (0, this[_m$$17])();
	},
	enumerable: true,
	configurable: true
};
function _P$$18(_p, _p2) {
	this[_m$$17] = _p;
	Object.defineProperty(this, "each", _d$$18);
	this.children = _p2;
}
_P$$18.prototype = Object.prototype;
var _d$2$17 = {
	get() {
		return (0, this[_m$$17])();
	},
	enumerable: true,
	configurable: true
};
function _P$2$17(_p3, _p4) {
	this[_m$$17] = _p3;
	Object.defineProperty(this, "when", _d$2$17);
	this.children = _p4;
}
_P$2$17.prototype = Object.prototype;
var _d$3$14 = {
	get() {
		const params = this[_m$$17];
		const family = this[_m$2$13];
		const services = this[_m$3$13];
		const submission = this[_m$4$11];
		var _v$, _v$2;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}`;
			}, ssr(_tmpl$$15, _v$, _v$2)),
			PageHeader({ title: "Edit Family" }),
			Show(new _P$2$17(family, (familyData) => {
				var _v$3 = ssrHydrationKey(), _v$5 = () => {
					return ssrAttribute("value", escape(familyData().familyName, true));
				}, _g$4 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(familyData().parentFirstName, true)),
						ssrAttribute("value", escape(familyData().parentLastName, true)),
						ssrAttribute("value", escape(familyData().email, true)),
						ssrAttribute("value", escape(familyData().phone || "", true))
					];
				}, 4), _v$10 = () => {
					return ssrAttribute("value", escape(familyData().address || "", true));
				}, _g$3 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(familyData().city || "", true)),
						ssrAttribute("value", escape(familyData().state || "", true)),
						ssrAttribute("value", escape(familyData().zipCode || "", true))
					];
				}, 3), _g$2 = ssrGroup(() => {
					return [ssrAttribute("value", escape(familyData().emergencyContact || "", true)), ssrAttribute("value", escape(familyData().emergencyPhone || "", true))];
				}, 2), _v$16 = scope((() => {
					var _c$ = memo(() => {
						return !!services();
					});
					return () => {
						var _v$22, _v$23, _v$24;
						return _c$() ? (_v$22 = ssrHydrationKey(), _v$23 = escape(For(new _P$$18(services, (service) => {
							const isAssigned = familyData().services?.some((fs) => fs.service.id === service.id);
							var _v$25 = ssrHydrationKey(), _v$27 = scope(() => {
								return escape(service.name);
							}), _v$28 = scope((() => {
								var _c$3 = memo(() => {
									return !!service.defaultHourlyRate;
								});
								return () => {
									var _v$29, _v$30, _v$31;
									return _c$3() ? (_v$29 = ssrHydrationKey(), _v$30 = scope(() => {
										return escape(service.defaultHourlyRate);
									}), _v$31 = () => {
										return service.pricingType === "PER_CHILD" ? " per child" : "";
									}, ssr(_tmpl$6$11, _v$29, ssrStyleProperties("margin-left:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$30, _v$31)) : escape(service.defaultHourlyRate);
								};
							})()), _v$26 = () => {
								return ssrAttribute("value", escape(service.id, true));
							};
							return ssr(_tmpl$5$12, _v$25, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "cursor:", "pointer", "padding:", "0.5rem", "border-radius:", "4px", "transition:", "background-color 0.2s"), _v$26, ssrAttribute("checked", escape(isAssigned, true)), ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("font-weight:", "500", "color:", "var(--color-text)"), _v$27, _v$28);
						}))), ssr(_tmpl$3$14, _v$22, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.75rem"), _v$23)) : (_v$24 = ssrHydrationKey(), ssr(_tmpl$4$13, _v$24, ssrStyleProperties("padding:", "1rem", "color:", "var(--color-text-muted)")));
					};
				})()), _v$17 = () => {
					return ssrAttribute("value", escape(familyData().notes || "", true));
				}, _v$18 = scope((() => {
					var _c$2 = memo(() => {
						return !!submission.result;
					});
					return () => {
						var _v$32, _v$33;
						return _c$2() ? (_v$32 = ssrHydrationKey(), _v$33 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$7$10, _v$32, _v$33)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}`, ssrAttribute("disabled", escape(submission.pending || void 0, true))];
				}, 2), _v$21 = () => {
					return submission.pending ? "Saving..." : "Save Changes";
				}, _v$4 = () => {
					return ssrAttribute("value", escape(familyData().id, true));
				};
				return ssr(_tmpl$2$14, _v$3, ssrAttribute("action", escape(updateFamily, true)), _v$4, _v$5, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), ssrStyleProperty("--min-column-size:", "200px"), _g$4, _g$4, _g$4, _g$4, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$10, ssrStyleProperty("--min-column-size:", "140px"), _g$3, _g$3, _g$3, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _g$2, _g$2, ssrStyleProperties("border:", "1px solid var(--color-border)", "border-radius:", "4px", "padding:", "1.5rem", "margin-bottom:", "1.5rem"), ssrStyleProperties("padding:", "0 0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("margin-bottom:", "1rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$16, _v$17, _v$18, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$21);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$3$12(_p5, _p6, _p7, _p8) {
	this[_m$$17] = _p5;
	this[_m$2$13] = _p6;
	this[_m$3$13] = _p7;
	this[_m$4$11] = _p8;
	Object.defineProperty(this, "children", _d$3$14);
}
_P$3$12.prototype = Object.prototype;
var route$17 = { preload({ params }) {
	if (params.id) getFamily(params.id);
} };
// src/lib/family-members.ts
var serverFunction_1$10 = registerServerReference("getFamilyMembers-d2bd027d", async (familyId) => {
	await requireOwner();
	await assertFamilyExists(familyId);
	return await live(db.familyMember).where({ familyId }).include("user", (user) => user.select("id", "email", "username")).orderBy((member) => member.lastName.asc()).all();
});
var getFamilyMembers = query(createServerReference(serverFunction_1$10), "family-members");
var serverFunction_2$10 = registerServerReference("getFamilyMember-d2bd027d", async (id) => {
	await requireOwner();
	await requireFamilyMemberAccess(id);
	const member = await live(db.familyMember).where({ id }).include("family").include("user", (user) => user.select("id", "email", "username")).first();
	if (!member) throw new Error("Family member not found");
	return member;
});
var getFamilyMember = query(createServerReference(serverFunction_2$10), "family-member");
var serverFunction_3$10 = registerServerReference("createFamilyMember-d2bd027d", async (formData) => {
	await requireOwner();
	try {
		const familyId = String(formData.get("familyId"));
		const firstName = String(formData.get("firstName"));
		const lastName = String(formData.get("lastName"));
		const relationship = String(formData.get("relationship"));
		const email = String(formData.get("email") || "");
		const phone = String(formData.get("phone") || "");
		const canPickup = formData.get("canPickup") === "true";
		const allergies = String(formData.get("allergies") || "");
		const notes = String(formData.get("notes") || "");
		if (!firstName || !lastName) return /* @__PURE__ */ new Error("First and last name are required");
		if (!relationship) return /* @__PURE__ */ new Error("Relationship is required");
		await assertFamilyExists(familyId);
		await db.familyMember.create({
			familyId,
			firstName,
			lastName,
			relationship,
			email: email || null,
			phone: phone || null,
			canPickup,
			allergies: allergies || null,
			notes: notes || null
		});
		return serverRedirect(`/families/${familyId}`);
	} catch (err) {
		console.error("Error creating family member:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create family member");
	}
});
var createFamilyMember = action(createServerReference(serverFunction_3$10));
var serverFunction_4$8 = registerServerReference("updateFamilyMember-d2bd027d", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const familyId = String(formData.get("familyId"));
		const firstName = String(formData.get("firstName"));
		const lastName = String(formData.get("lastName"));
		const relationship = String(formData.get("relationship"));
		const email = String(formData.get("email") || "");
		const phone = String(formData.get("phone") || "");
		const canPickup = formData.get("canPickup") === "true";
		const allergies = String(formData.get("allergies") || "");
		const notes = String(formData.get("notes") || "");
		if (!firstName || !lastName) return /* @__PURE__ */ new Error("First and last name are required");
		if (!relationship) return /* @__PURE__ */ new Error("Relationship is required");
		await assertFamilyMemberInFamily(id, familyId);
		await db.familyMember.where({ id }).updateFirst({
			firstName,
			lastName,
			relationship,
			email: email || null,
			phone: phone || null,
			canPickup,
			allergies: allergies || null,
			notes: notes || null
		});
		return serverRedirect(`/families/${familyId}`);
	} catch (err) {
		console.error("Error updating family member:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update family member");
	}
});
var updateFamilyMember = action(createServerReference(serverFunction_4$8));
var serverFunction_5$7 = registerServerReference("deleteFamilyMember-d2bd027d", async (id) => {
	await requireOwner();
	try {
		await requireFamilyMemberAccess(id);
		await softDelete(db.familyMember, id);
		return reload();
	} catch (err) {
		console.error("Error deleting family member:", err);
		return new Error(err instanceof Error ? err.message : "Failed to delete family member");
	}
});
action(createServerReference(serverFunction_5$7));
var serverFunction_6$7 = registerServerReference("inviteFamilyMember-d2bd027d", async (formData) => {
	await requireOwner();
	try {
		const memberId = String(formData.get("memberId"));
		const username = String(formData.get("username"));
		const password = String(formData.get("password"));
		const member = await live(db.familyMember).where({ id: memberId }).first();
		if (!member) return /* @__PURE__ */ new Error("Family member not found");
		if (!member.email) return /* @__PURE__ */ new Error("Family member must have an email address to receive an invite");
		if (member.userId) return /* @__PURE__ */ new Error("This family member already has app access");
		if (await db.user.where({ username }).first()) return /* @__PURE__ */ new Error("Username already exists");
		if (await db.user.where({ email: member.email }).first()) return /* @__PURE__ */ new Error("Email already registered");
		const user = await db.user.create({
			email: member.email,
			username,
			password: hashPassword(password),
			firstName: member.firstName,
			lastName: member.lastName,
			phone: member.phone,
			isOwner: false
		});
		await db.familyMember.where({ id: memberId }).updateFirst({ userId: user.id });
		return {
			success: true,
			message: "Family member invited successfully"
		};
	} catch (err) {
		console.error("Error inviting family member:", err);
		return new Error(err instanceof Error ? err.message : "Failed to invite family member");
	}
});
action(createServerReference(serverFunction_6$7));
var serverFunction_7$6 = registerServerReference("revokeAccess-d2bd027d", async (memberId) => {
	await requireOwner();
	try {
		const member = await live(db.familyMember).where({ id: memberId }).include("user").first();
		if (!member || !member.userId) return /* @__PURE__ */ new Error("Family member does not have app access");
		await db.familyMember.where({ id: memberId }).updateFirst({ userId: null });
		if (member.user && !member.user.isOwner) await db.user.where({ id: member.userId }).deleteFirst();
		return reload();
	} catch (err) {
		console.error("Error revoking access:", err);
		return new Error(err instanceof Error ? err.message : "Failed to revoke access");
	}
});
action(createServerReference(serverFunction_7$6));
// src/lib/services.ts
var serverFunction_1$9 = registerServerReference("getServices-b7fcc162", async () => {
	await requireOwner();
	return serializeMoneyDeep(await live(db.service).where({ isActive: true }).orderBy((service) => service.name.asc()).all());
});
var getServices = query(createServerReference(serverFunction_1$9), "services");
var serverFunction_2$9 = registerServerReference("getAllServices-b7fcc162", async () => {
	await requireOwner();
	return serializeMoneyDeep(await live(db.service).orderBy((service) => service.name.asc()).all());
});
var getAllServices = query(createServerReference(serverFunction_2$9), "all-services");
var serverFunction_3$9 = registerServerReference("getService-b7fcc162", async (id) => {
	await requireOwner();
	const service = await live(db.service).where({ id }).first();
	if (!service) throw new Error("Service not found");
	return serializeMoneyDeep(service);
});
var getService = query(createServerReference(serverFunction_3$9), "service");
var serverFunction_4$7 = registerServerReference("getServiceByCode-b7fcc162", async (code) => {
	await requireOwner();
	const service = await live(db.service).where({ code }).first();
	return service ? serializeMoneyDeep(service) : null;
});
query(createServerReference(serverFunction_4$7), "service-by-code");
var serverFunction_5$6 = registerServerReference("createService-b7fcc162", async (formData) => {
	await requireOwner();
	try {
		const name = String(formData.get("name"));
		const code = String(formData.get("code"));
		const description = String(formData.get("description") || "");
		const defaultHourlyRate = String(formData.get("defaultHourlyRate") || "");
		const pricingType = String(formData.get("pricingType") || "FLAT");
		const requiresChildren = formData.get("requiresChildren") === "true";
		if (!name || !code) return /* @__PURE__ */ new Error("Name and code are required");
		if (await live(db.service).where({ code }).first()) return /* @__PURE__ */ new Error("Service with this code already exists");
		return {
			success: true,
			service: await db.service.create({
				name,
				code: code.toUpperCase(),
				description: description || null,
				defaultHourlyRate: defaultHourlyRate ? parseMoney(defaultHourlyRate) : null,
				pricingType,
				requiresChildren
			})
		};
	} catch (err) {
		console.error("Error creating service:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create service");
	}
});
var createService = action(createServerReference(serverFunction_5$6));
var serverFunction_6$6 = registerServerReference("updateService-b7fcc162", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const name = String(formData.get("name"));
		const description = String(formData.get("description") || "");
		const defaultHourlyRate = String(formData.get("defaultHourlyRate") || "");
		const pricingType = String(formData.get("pricingType") || "FLAT");
		const requiresChildren = formData.get("requiresChildren") === "true";
		const isActive = formData.get("isActive") === "true";
		if (!name) return /* @__PURE__ */ new Error("Name is required");
		await db.service.where({ id }).updateFirst({
			name,
			description: description || null,
			defaultHourlyRate: defaultHourlyRate ? parseMoney(defaultHourlyRate) : null,
			pricingType,
			requiresChildren,
			isActive
		});
		return { success: true };
	} catch (err) {
		console.error("Error updating service:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update service");
	}
});
var updateService = action(createServerReference(serverFunction_6$6));
var serverFunction_7$5 = registerServerReference("calculateServiceRate-b7fcc162", async (serviceId, childCount = 0) => {
	await requireOwner();
	const service = await live(db.service).where({ id: serviceId }).first();
	if (!service || !service.defaultHourlyRate) return null;
	if (service.pricingType === "PER_CHILD") return multiplyMoney(service.defaultHourlyRate, childCount);
	return service.defaultHourlyRate;
});
var calculateServiceRate = createServerReference(serverFunction_7$5);
// src/lib/care-schedules.ts
var serverFunction_1$8 = registerServerReference("getCareSchedules-f6ec08ad", async (familyId) => {
	await requireOwner();
	await assertFamilyExists(familyId);
	return await live(db.careSchedule).where({ familyId }).include("children", (children) => children.select("id", "firstName", "lastName")).include("service", (service) => service.select("id", "name", "code")).include("careSessions", (sessions) => sessions.count()).orderBy((schedule) => schedule.startDate.desc()).all();
});
var getCareSchedules = query(createServerReference(serverFunction_1$8), "care-schedules");
var serverFunction_2$8 = registerServerReference("getCareSchedule-f6ec08ad", async (id) => {
	await requireOwner();
	await requireCareScheduleAccess(id);
	const schedule = await live(db.careSchedule).where({ id }).include("family").include("children").include("careSessions", (sessions) => sessions.orderBy((session) => session.scheduledStart.desc()).limit(20)).first();
	if (!schedule) throw new Error("Care schedule not found");
	return schedule;
});
query(createServerReference(serverFunction_2$8), "care-schedule");
var serverFunction_3$8 = registerServerReference("createCareSchedule-f6ec08ad", async (formData) => {
	await requireOwner();
	try {
		const familyId = String(formData.get("familyId"));
		const name = String(formData.get("name"));
		const serviceId = String(formData.get("serviceId"));
		const recurrence = String(formData.get("recurrence"));
		const startTime = String(formData.get("startTime"));
		const endTime = String(formData.get("endTime"));
		const hourlyRate = String(formData.get("hourlyRate") || "");
		const startDate = String(formData.get("startDate"));
		const endDate = String(formData.get("endDate") || "");
		const notes = String(formData.get("notes") || "");
		const daysOfWeek = [];
		for (const day of [
			"SUNDAY",
			"MONDAY",
			"TUESDAY",
			"WEDNESDAY",
			"THURSDAY",
			"FRIDAY",
			"SATURDAY"
		]) if (formData.get(`day_${day}`) === "true") daysOfWeek.push(day);
		const childIds = [];
		const childIdData = formData.getAll("childIds");
		for (const id of childIdData) if (id) childIds.push(String(id));
		const scheduleName = name || (recurrence === "ONCE" ? `Session on ${new Date(startDate).toLocaleDateString()}` : "");
		if (!scheduleName && recurrence !== "ONCE") return /* @__PURE__ */ new Error("Schedule name is required");
		await assertFamilyExists(familyId);
		if (!startTime || !endTime) return /* @__PURE__ */ new Error("Start and end times are required");
		if (!startDate) return /* @__PURE__ */ new Error("Start date is required");
		if (recurrence !== "ONCE" && daysOfWeek.length === 0) return /* @__PURE__ */ new Error("Please select at least one day of the week");
		if (!serviceId || serviceId === "") return /* @__PURE__ */ new Error("Please select a service");
		const service = await live(db.service).where({ id: serviceId }).first();
		if (!service) return /* @__PURE__ */ new Error("Service not found");
		if (service.requiresChildren && childIds.length === 0) return /* @__PURE__ */ new Error(`Please select at least one child for ${service.name}`);
		let finalHourlyRate = null;
		if (hourlyRate) finalHourlyRate = parseMoney(hourlyRate);
		else finalHourlyRate = await calculateServiceRate(serviceId, childIds.length);
		const finalDaysOfWeek = recurrence === "ONCE" ? [] : daysOfWeek;
		const schedule = await db.careSchedule.create({
			familyId,
			name: scheduleName,
			serviceId,
			recurrence,
			daysOfWeek: finalDaysOfWeek,
			startTime,
			endTime,
			hourlyRate: finalHourlyRate,
			startDate: parseFormDate(startDate),
			endDate: endDate ? parseFormDate(endDate) : null,
			notes: notes || null,
			children: (children) => children.connect(childIds.map((id) => ({ id })))
		});
		const timezoneOffsetMinutes = formData.get("timezoneOffset") ? parseInt(String(formData.get("timezoneOffset"))) : void 0;
		const timezoneOffsetHours = timezoneOffsetMinutes !== void 0 ? timezoneOffsetMinutes / 60 : void 0;
		if (recurrence === "ONCE") {
			const sessionStart = datetimeLocalToUTC(`${startDate}T${startTime}`, timezoneOffsetHours);
			const sessionEnd = datetimeLocalToUTC(`${startDate}T${endTime}`, timezoneOffsetHours);
			await db.careSession.create({
				familyId,
				scheduleId: schedule.id,
				serviceId,
				scheduledStart: sessionStart,
				scheduledEnd: sessionEnd,
				hourlyRate: finalHourlyRate,
				status: "SCHEDULED",
				isConfirmed: true,
				notes: notes || null,
				children: (children) => children.connect(childIds.map((id) => ({ id })))
			});
			return serverRedirect(`/families/${familyId}`);
		}
		return serverRedirect(`/families/${familyId}/schedules/${schedule.id}`);
	} catch (err) {
		console.error("Error creating care schedule:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create care schedule");
	}
});
var createCareSchedule = action(createServerReference(serverFunction_3$8));
var serverFunction_4$6 = registerServerReference("updateCareSchedule-f6ec08ad", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const familyId = String(formData.get("familyId"));
		const name = String(formData.get("name"));
		const serviceId = String(formData.get("serviceId"));
		const recurrence = String(formData.get("recurrence"));
		const startTime = String(formData.get("startTime"));
		const endTime = String(formData.get("endTime"));
		const hourlyRate = String(formData.get("hourlyRate") || "");
		const startDate = String(formData.get("startDate"));
		const endDate = String(formData.get("endDate") || "");
		const notes = String(formData.get("notes") || "");
		const isActive = formData.get("isActive") === "true";
		const daysOfWeek = [];
		for (const day of [
			"SUNDAY",
			"MONDAY",
			"TUESDAY",
			"WEDNESDAY",
			"THURSDAY",
			"FRIDAY",
			"SATURDAY"
		]) if (formData.get(`day_${day}`) === "true") daysOfWeek.push(day);
		const childIds = [];
		const childIdData = formData.getAll("childIds");
		for (const childId of childIdData) if (childId) childIds.push(String(childId));
		if (!name) return /* @__PURE__ */ new Error("Schedule name is required");
		await assertScheduleInFamily(id, familyId);
		if (!startTime || !endTime) return /* @__PURE__ */ new Error("Start and end times are required");
		if (!startDate) return /* @__PURE__ */ new Error("Start date is required");
		if (recurrence === "WEEKLY" && daysOfWeek.length === 0) return /* @__PURE__ */ new Error("Please select at least one day of the week");
		const service = await live(db.service).where({ id: serviceId }).first();
		if (!service) return /* @__PURE__ */ new Error("Service not found");
		if (service.requiresChildren && childIds.length === 0) return /* @__PURE__ */ new Error(`Please select at least one child for ${service.name}`);
		const current = await live(db.careSchedule).where({ id }).include("children").first();
		await db.careSchedule.where({ id }).updateFirst({
			name,
			serviceId,
			recurrence,
			daysOfWeek,
			startTime,
			endTime,
			hourlyRate: hourlyRate ? parseMoney(hourlyRate) : null,
			startDate: parseFormDate(startDate),
			endDate: endDate ? parseFormDate(endDate) : null,
			notes: notes || null,
			isActive
		});
		if (current?.children?.length) await db.careSchedule.where({ id }).updateFirst({ children: (children) => children.disconnect(current.children.map((child) => ({ id: child.id }))) });
		if (childIds.length) await db.careSchedule.where({ id }).updateFirst({ children: (children) => children.connect(childIds.map((childId) => ({ id: childId }))) });
		return serverRedirect(`/families/${familyId}/schedules/${id}`);
	} catch (err) {
		console.error("Error updating care schedule:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update care schedule");
	}
});
var updateCareSchedule = action(createServerReference(serverFunction_4$6));
var serverFunction_5$5 = registerServerReference("deleteCareSchedule-f6ec08ad", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		if (!id) return /* @__PURE__ */ new Error("Schedule ID is required");
		await requireCareScheduleAccess(id);
		await softDelete(db.careSchedule, id);
		return reload();
	} catch (err) {
		console.error("Error deleting care schedule:", err);
		return new Error(err instanceof Error ? err.message : "Failed to delete care schedule");
	}
});
var deleteCareSchedule = action(createServerReference(serverFunction_5$5));
var serverFunction_6$5 = registerServerReference("generateSessionsFromSchedule-f6ec08ad", async (formData) => {
	await requireOwner();
	try {
		const scheduleId = String(formData.get("scheduleId"));
		const startDate = parseFormDate(String(formData.get("startDate")));
		const endDate = parseFormDate(String(formData.get("endDate")));
		await requireCareScheduleAccess(scheduleId);
		const schedule = await live(db.careSchedule).where({ id: scheduleId }).include("children").include("service").first();
		if (!schedule) return /* @__PURE__ */ new Error("Schedule not found");
		if (!schedule.isActive) return /* @__PURE__ */ new Error("Cannot generate sessions from inactive schedule");
		const sessions = [];
		const currentDate = new Date(startDate);
		while (currentDate <= endDate) {
			const dayOfWeek = [
				"SUNDAY",
				"MONDAY",
				"TUESDAY",
				"WEDNESDAY",
				"THURSDAY",
				"FRIDAY",
				"SATURDAY"
			][currentDate.getDay()];
			if ((schedule.daysOfWeek ?? []).includes(dayOfWeek)) {
				const dateString = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(currentDate.getDate()).padStart(2, "0")}`;
				const timezoneOffsetMinutes = formData.get("timezoneOffset") ? parseInt(String(formData.get("timezoneOffset"))) : void 0;
				const timezoneOffsetHours = timezoneOffsetMinutes !== void 0 ? timezoneOffsetMinutes / 60 : void 0;
				const scheduledStart = datetimeLocalToUTC(`${dateString}T${schedule.startTime}`, timezoneOffsetHours);
				const scheduledEnd = datetimeLocalToUTC(`${dateString}T${schedule.endTime}`, timezoneOffsetHours);
				if (!await live(db.careSession).where({
					scheduleId,
					scheduledStart
				}).first()) {
					let sessionHourlyRate = schedule.hourlyRate;
					if (!sessionHourlyRate && schedule.service) sessionHourlyRate = await calculateServiceRate(schedule.service.id, schedule.children.length);
					sessions.push({
						familyId: schedule.familyId,
						scheduleId: schedule.id,
						serviceId: schedule.serviceId,
						scheduledStart,
						scheduledEnd,
						hourlyRate: sessionHourlyRate,
						status: "SCHEDULED",
						isConfirmed: false,
						childIds: schedule.children.map((child) => child.id)
					});
				}
			}
			currentDate.setDate(currentDate.getDate() + 1);
		}
		for (const sessionData of sessions) await db.careSession.create({
			familyId: sessionData.familyId,
			scheduleId: sessionData.scheduleId,
			serviceId: sessionData.serviceId,
			scheduledStart: sessionData.scheduledStart,
			scheduledEnd: sessionData.scheduledEnd,
			hourlyRate: sessionData.hourlyRate,
			status: sessionData.status,
			isConfirmed: sessionData.isConfirmed,
			children: (children) => children.connect(sessionData.childIds.map((id) => ({ id })))
		});
		return {
			success: true,
			count: sessions.length,
			message: `Generated ${sessions.length} care session(s)`
		};
	} catch (err) {
		console.error("Error generating sessions:", err);
		return new Error(err instanceof Error ? err.message : "Failed to generate sessions");
	}
});
var generateSessionsFromSchedule = action(createServerReference(serverFunction_6$5));
var serverFunction_7$4 = registerServerReference("recordDropOff-f6ec08ad", async (formData) => {
	await requireOwner();
	try {
		const sessionId = String(formData.get("sessionId"));
		const dropOffBy = String(formData.get("dropOffBy"));
		const dropOffById = String(formData.get("dropOffById") || "");
		const dropOffTime = String(formData.get("dropOffTime") || "");
		if (!sessionId) return /* @__PURE__ */ new Error("Session ID is required");
		if (!dropOffBy) return /* @__PURE__ */ new Error("Drop-off person is required");
		await requireSessionFamilyAccess(sessionId);
		await db.careSession.where({ id: sessionId }).updateFirst({
			dropOffBy,
			dropOffById: dropOffById || null,
			dropOffTime: dropOffTime ? datetimeLocalToUTC(dropOffTime) : /* @__PURE__ */ new Date(),
			status: "IN_PROGRESS",
			isConfirmed: true
		});
		return reload();
	} catch (err) {
		console.error("Error recording drop-off:", err);
		return new Error(err instanceof Error ? err.message : "Failed to record drop-off");
	}
});
var recordDropOff = action(createServerReference(serverFunction_7$4));
var serverFunction_8$2 = registerServerReference("recordPickUp-f6ec08ad", async (formData) => {
	await requireOwner();
	try {
		const sessionId = String(formData.get("sessionId"));
		const pickUpBy = String(formData.get("pickUpBy"));
		const pickUpById = String(formData.get("pickUpById") || "");
		const pickUpTime = String(formData.get("pickUpTime") || "");
		if (!sessionId) return /* @__PURE__ */ new Error("Session ID is required");
		if (!pickUpBy) return /* @__PURE__ */ new Error("Pick-up person is required");
		await requireSessionFamilyAccess(sessionId);
		await db.careSession.where({ id: sessionId }).updateFirst({
			pickUpBy,
			pickUpById: pickUpById || null,
			pickUpTime: pickUpTime ? datetimeLocalToUTC(pickUpTime) : /* @__PURE__ */ new Date(),
			status: "COMPLETED",
			isConfirmed: true
		});
		return reload();
	} catch (err) {
		console.error("Error recording pick-up:", err);
		return new Error(err instanceof Error ? err.message : "Failed to record pick-up");
	}
});
var recordPickUp = action(createServerReference(serverFunction_8$2));
// src/routes/families/[id]/index.tsx?pick=route&lang.tsx
var _tmpl$$14 = [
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
var _tmpl$2$13 = [
	"<p",
	" style=\"",
	"\">Create login credentials for this family member. No email is sent &#8212; you will need to share the username and password with them directly.</p>"
];
var _tmpl$3$13 = [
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
var _tmpl$4$12 = [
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
var _tmpl$5$11 = [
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
var _tmpl$6$10 = [
	"<p",
	" style=\"",
	"\">Generate care sessions from this schedule for a specific date range.</p>"
];
var _tmpl$7$9 = [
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
var _tmpl$8$8 = [
	"<div",
	" style=\"",
	"\">Loading family details...</div>"
];
var _tmpl$9$8 = [
	"<a",
	" href=\"",
	"\"",
	"><wa-button variant=\"brand\" appearance=\"filled\">Edit Family</wa-button></a>"
];
var _tmpl$10$8 = [
	"<div",
	"><strong style=\"",
	"\">Phone:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$11$8 = [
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
var _tmpl$12$8 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Emergency Contact:</strong><p style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></p></div>"
];
var _tmpl$13$8 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Notes:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$14$7 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$15$6 = [
	"<p",
	" style=\"",
	"\">No children added yet. Add children to track their care sessions and information.</p>"
];
var _tmpl$16$6 = [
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
var _tmpl$17$5 = [
	"<span",
	" style=\"",
	"\">&#9888;&#65039; Allergies</span>"
];
var _tmpl$18$4 = [
	"<div",
	"><strong style=\"",
	"\">Gender:</strong><span style=\"",
	"\"> <!--$-->",
	"<!--/--></span></div>"
];
var _tmpl$19$4 = [
	"<div",
	"><strong style=\"",
	"\">School:</strong><span style=\"",
	"\"> <!--$-->",
	"<!--/--></span></div>"
];
var _tmpl$20$4 = [
	"<div",
	"><strong style=\"",
	"\">Grade:</strong><span style=\"",
	"\"> <!--$-->",
	"<!--/--></span></div>"
];
var _tmpl$21$3 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Allergies:</strong><span style=\"",
	"\"> <!--$-->",
	"<!--/--></span></div>"
];
var _tmpl$22$3 = [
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
var _tmpl$23$3 = [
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
var _tmpl$24$3 = [
	"<span",
	" style=\"",
	"\">&#10003; Confirmed</span>"
];
var _tmpl$25$3 = [
	"<span",
	" style=\"",
	"\">&#9888;&#65039; Not Confirmed</span>"
];
var _tmpl$26$3 = [
	"<p",
	" style=\"",
	"\">No recurring schedules created yet. Create schedules to automatically generate sessions.</p>"
];
var _tmpl$27$3 = [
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
var _tmpl$28$3 = [
	"<p",
	" style=\"",
	"\">No additional family members added yet. Add grandparents, babysitters, or other authorized contacts.</p>"
];
var _tmpl$29$3 = [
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
var _tmpl$30$3 = [
	"<span",
	" style=\"",
	"\">&#10003; Pickup Authorized</span>"
];
var _tmpl$31$3 = [
	"<span",
	" style=\"",
	"\">&#128241; App Access</span>"
];
var _tmpl$32$3 = [
	"<div",
	"><strong style=\"",
	"\">Email:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$33$3 = [
	"<div",
	"><strong style=\"",
	"\">Phone:</strong> <!--$-->",
	"<!--/--></div>"
];
var _tmpl$34$3 = [
	"<p",
	" style=\"",
	"\">",
	"</p>"
];
var _tmpl$35$3 = [
	"<button",
	" style=\"",
	"\">Invite to App</button>"
];
var _tmpl$36$2 = [
	"<button",
	" style=\"",
	"\">Revoke Access</button>"
];
var _tmpl$37$1 = [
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
var _lk$$4 = { href: "/families" };
var _lk$2$3 = { href: "#all-sessions" };
var _m$$16 = Symbol();
var _m$2$12 = Symbol();
var _m$3$12 = Symbol();
var _m$4$10 = Symbol();
var _m$5$9 = Symbol();
var _m$6$8 = Symbol();
var _m$7$7 = Symbol();
var _m$8$7 = Symbol();
var _m$9$7 = Symbol();
var _m$10$7 = Symbol();
var _m$11$5 = Symbol();
var _m$12$5 = Symbol();
var _m$13$4 = Symbol();
var _m$14$4 = Symbol();
var _m$15$4 = Symbol();
var _m$16$4 = Symbol();
var _m$17$4 = Symbol();
var _m$18$4 = Symbol();
var _m$19$4 = Symbol();
var _m$20$4 = Symbol();
var _m$21$4 = Symbol();
var _m$22$4 = Symbol();
var _m$23$4 = Symbol();
var _m$24$2 = Symbol();
var _m$25$2 = Symbol();
var _m$26$1 = Symbol();
var _m$27 = Symbol();
var _m$28 = Symbol();
var _m$29 = Symbol();
var _m$30 = Symbol();
var _d$$17 = {
	get() {
		return (0, this[_m$$16])().familyName;
	},
	enumerable: true,
	configurable: true
};
var _d$2$16 = {
	get() {
		const params = this[_m$2$12];
		var _lv$7;
		var _v$79 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
			return [escape(_lv$7 = `/families/${params.id}/edit`, true), ssrLinkClaim({ href: _lv$7 })];
		}, 2);
		return ssr(_tmpl$9$8, _v$79, _g$4, _g$4);
	},
	enumerable: true,
	configurable: true
};
function _P$$17(_p, _p2) {
	this[_m$$16] = _p;
	this[_m$2$12] = _p2;
	Object.defineProperty(this, "title", _d$$17);
	Object.defineProperty(this, "actions", _d$2$16);
}
_P$$17.prototype = Object.prototype;
var _d$3$13 = {
	get() {
		return (0, this[_m$$16])()?.children;
	},
	enumerable: true,
	configurable: true
};
function _P$2$16(_p3, _p4) {
	this[_m$$16] = _p3;
	Object.defineProperty(this, "each", _d$3$13);
	this.children = _p4;
}
_P$2$16.prototype = Object.prototype;
var _d$4$10 = {
	get() {
		return this[_m$$16].status;
	},
	enumerable: true,
	configurable: true
};
function _P$3$11(_p5) {
	this[_m$$16] = _p5;
	Object.defineProperty(this, "status", _d$4$10);
}
_P$3$11.prototype = Object.prototype;
var _d$5$9 = {
	get() {
		return (0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
function _P$4$9(_p6, _p7) {
	this[_m$$16] = _p6;
	Object.defineProperty(this, "each", _d$5$9);
	this.children = _p7;
}
_P$4$9.prototype = Object.prototype;
var _d$6$8 = {
	get() {
		return (0, this[_m$$16])().length ? "No upcoming sessions. Earlier sessions are in the full list below." : "No care sessions scheduled yet. Create one-time or recurring sessions.";
	},
	enumerable: true,
	configurable: true
};
function _P$5$8(_p8) {
	this[_m$$16] = _p8;
	Object.defineProperty(this, "message", _d$6$8);
}
_P$5$8.prototype = Object.prototype;
var _d$7$8 = {
	get() {
		return (0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
function _P$6$8(_p9, _p0) {
	this[_m$$16] = _p9;
	Object.defineProperty(this, "each", _d$7$8);
	this.children = _p0;
}
_P$6$8.prototype = Object.prototype;
var _d$8$8 = {
	get() {
		return this[_m$$16].user;
	},
	enumerable: true,
	configurable: true
};
var _d$9$7 = {
	get() {
		var _v$171 = ssrHydrationKey();
		return ssr(_tmpl$36$2, _v$171, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#feebc8", "color:", "#7c2d12", "border:", "1px solid #f6ad55", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem"));
	},
	enumerable: true,
	configurable: true
};
function _P$7$8(_p1) {
	this[_m$$16] = _p1;
	Object.defineProperty(this, "when", _d$8$8);
	Object.defineProperty(this, "children", _d$9$7);
}
_P$7$8.prototype = Object.prototype;
var _d$10$7 = {
	get() {
		return (0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
function _P$8$7(_p10, _p11) {
	this[_m$$16] = _p10;
	Object.defineProperty(this, "each", _d$10$7);
	this.children = _p11;
}
_P$8$7.prototype = Object.prototype;
var _d$11$6 = {
	get() {
		return (0, this[_m$$16])()?.children;
	},
	enumerable: true,
	configurable: true
};
function _P$9$6(_p12, _p13) {
	this[_m$$16] = _p12;
	Object.defineProperty(this, "each", _d$11$6);
	this.children = _p13;
}
_P$9$6.prototype = Object.prototype;
var _d$12$6 = {
	get() {
		return (0, this[_m$$16])().length;
	},
	enumerable: true,
	configurable: true
};
var _d$13$5 = {
	get() {
		return (0, this[_m$2$12])().length;
	},
	enumerable: true,
	configurable: true
};
function _P$10$4(_p14, _p15, _p16, _p17, _p18, _p19) {
	this[_m$$16] = _p14;
	this[_m$2$12] = _p15;
	this.query = _p16;
	this.searchPlaceholder = _p17;
	this.chipGroups = _p18;
	this.sortOptions = _p19;
	Object.defineProperty(this, "total", _d$12$6);
	Object.defineProperty(this, "visible", _d$13$5);
}
_P$10$4.prototype = Object.prototype;
var _d$14$5 = {
	get() {
		return this[_m$$16].status;
	},
	enumerable: true,
	configurable: true
};
function _P$11$4(_p20) {
	this[_m$$16] = _p20;
	Object.defineProperty(this, "status", _d$14$5);
}
_P$11$4.prototype = Object.prototype;
var _d$15$4 = {
	get() {
		return (0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
function _P$12$4(_p21, _p22) {
	this[_m$$16] = _p21;
	Object.defineProperty(this, "each", _d$15$4);
	this.children = _p22;
}
_P$12$4.prototype = Object.prototype;
var _d$16$4 = {
	get() {
		return (0, this[_m$$16])().length === 0 ? "No care sessions scheduled yet." : "No sessions match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$17$4 = {
	get() {
		return (0, this[_m$$16])().length > 0 ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$13$4(_p23, _p24) {
	this[_m$$16] = _p23;
	Object.defineProperty(this, "message", _d$16$4);
	Object.defineProperty(this, "actionLabel", _d$17$4);
	this.onAction = _p24;
}
_P$13$4.prototype = Object.prototype;
var _d$18$4 = {
	get() {
		return (0, this[_m$$16])().length;
	},
	enumerable: true,
	configurable: true
};
var _d$19$4 = {
	get() {
		return (0, this[_m$2$12])().length;
	},
	enumerable: true,
	configurable: true
};
function _P$14$2(_p25, _p26, _p27, _p28, _p29) {
	this[_m$$16] = _p25;
	this[_m$2$12] = _p26;
	this.query = _p27;
	this.searchPlaceholder = _p28;
	this.sortOptions = _p29;
	Object.defineProperty(this, "total", _d$18$4);
	Object.defineProperty(this, "visible", _d$19$4);
}
_P$14$2.prototype = Object.prototype;
var _d$20$4 = {
	get() {
		return this[_m$$16].status;
	},
	enumerable: true,
	configurable: true
};
function _P$15$2(_p30) {
	this[_m$$16] = _p30;
	Object.defineProperty(this, "status", _d$20$4);
}
_P$15$2.prototype = Object.prototype;
var _d$21$4 = {
	get() {
		return (0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
function _P$16$2(_p31, _p32) {
	this[_m$$16] = _p31;
	Object.defineProperty(this, "each", _d$21$4);
	this.children = _p32;
}
_P$16$2.prototype = Object.prototype;
var _d$22$4 = {
	get() {
		return (0, this[_m$$16])().length === 0 ? "No payment records yet." : "No payments match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$23$4 = {
	get() {
		return (0, this[_m$$16])().length > 0 ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$17$2(_p33, _p34) {
	this[_m$$16] = _p33;
	Object.defineProperty(this, "message", _d$22$4);
	Object.defineProperty(this, "actionLabel", _d$23$4);
	this.onAction = _p34;
}
_P$17$2.prototype = Object.prototype;
var _d$24$3 = {
	get() {
		return (0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
var _d$25$3 = {
	get() {
		var _v$78 = ssrHydrationKey();
		return ssr(_tmpl$8$8, _v$78, ssrStyleProperties("text-align:", "center", "padding:", "3rem"));
	},
	enumerable: true,
	configurable: true
};
var _d$26$2 = {
	get() {
		const family = this[_m$$16];
		const params = this[_m$2$12];
		const upcomingSessions = this[_m$3$12];
		const formatDateTime = this[_m$4$10];
		const allSessions = this[_m$5$9];
		const schedules = this[_m$6$8];
		const familyMembers = this[_m$7$7];
		const getRelationshipLabel = this[_m$8$7];
		const formatDate = this[_m$9$7];
		const filteredSessions = this[_m$10$7];
		const sessionList = this[_m$11$5];
		const caregiver = this[_m$12$5];
		const filteredPayments = this[_m$13$4];
		const allPayments = this[_m$14$4];
		const paymentList = this[_m$15$4];
		var _v$ = ssrHydrationKey(), _v$2 = escape(PageHeader(new _P$$17(family, params))), _v$3 = scope((() => {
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
				}), ssr(_tmpl$10$8, _v$82, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$83)) : void 0;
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
				})()), ssr(_tmpl$11$8, _v$84, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$85, _v$86, _v$87, _v$88)) : void 0;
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
				})()), ssr(_tmpl$12$8, _v$89, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$90, _v$91)) : void 0;
			};
		})()), _v$8 = scope((() => {
			var _c$5 = memo(() => {
				return !!family()?.notes;
			});
			return () => {
				var _v$92, _v$93;
				return _c$5() ? (_v$92 = ssrHydrationKey(), _v$93 = scope(() => {
					return escape(family()?.notes);
				}), ssr(_tmpl$13$8, _v$92, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("margin:", "0.25rem 0 0 0", "color:", "var(--color-text-muted)"), _v$93)) : void 0;
			};
		})()), _v$9 = scope(() => {
			return escape(family()?.children?.length || 0);
		}), _v$10 = () => {
			return escape(_lv$ = `/families/${params.id}/children/new`, true);
		}, _lv$, _v$11 = () => {
			return ssrLinkClaim({ href: _lv$ });
		}, _v$12 = scope((() => {
			var _c$6 = memo(() => {
				return !!family()?.children?.length;
			});
			return () => {
				var _v$94, _v$95, _v$96;
				return _c$6() ? (_v$94 = ssrHydrationKey(), _v$95 = escape(For(new _P$2$16(family, (child) => {
					var _lv$8, _lv$9, _v$97 = ssrHydrationKey(), _v$98 = scope(() => {
						return escape(child.firstName);
					}), _v$99 = scope(() => {
						return escape(child.lastName);
					}), _v$100 = scope((() => {
						var _c$23 = memo(() => {
							return !!child.allergies;
						});
						return () => {
							var _v$110;
							return _c$23() ? (_v$110 = ssrHydrationKey(), ssr(_tmpl$17$5, _v$110, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "var(--wa-color-danger-fill-normal)", "color:", "#c53030", "font-size:", "0.75rem", "font-weight:", "600"))) : void 0;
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
							}), ssr(_tmpl$18$4, _v$111, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$112)) : void 0;
						};
					})()), _v$103 = scope((() => {
						var _c$25 = memo(() => {
							return !!child.schoolName;
						});
						return () => {
							var _v$113, _v$114;
							return _c$25() ? (_v$113 = ssrHydrationKey(), _v$114 = scope(() => {
								return escape(child.schoolName);
							}), ssr(_tmpl$19$4, _v$113, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$114)) : void 0;
						};
					})()), _v$104 = scope((() => {
						var _c$26 = memo(() => {
							return !!child.schoolGrade;
						});
						return () => {
							var _v$115, _v$116;
							return _c$26() ? (_v$115 = ssrHydrationKey(), _v$116 = scope(() => {
								return escape(child.schoolGrade);
							}), ssr(_tmpl$20$4, _v$115, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$116)) : void 0;
						};
					})()), _v$105 = scope((() => {
						var _c$27 = memo(() => {
							return !!child.allergies;
						});
						return () => {
							var _v$117, _v$118;
							return _c$27() ? (_v$117 = ssrHydrationKey(), _v$118 = scope(() => {
								return escape(child.allergies);
							}), ssr(_tmpl$21$3, _v$117, ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem"), ssrStyleProperty("color:", "#c53030"), ssrStyleProperty("color:", "#c53030"), _v$118)) : void 0;
						};
					})()), _v$106 = () => {
						return escape(_lv$8 = `/families/${params.id}/children/${child.id}`, true);
					}, _g$5 = ssrGroup(() => {
						return [ssrLinkClaim({ href: _lv$8 }), escape(_lv$9 = `/families/${params.id}/children/${child.id}/edit`, true)];
					}, 2), _v$109 = () => {
						return ssrLinkClaim({ href: _lv$9 });
					};
					return ssr(_tmpl$16$6, _v$97, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", "0"), _v$98, _v$99, _v$100, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(200px, 1fr))", "gap:", "0.5rem", "font-size:", "0.875rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$101, _v$102, _v$103, _v$104, _v$105, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem", "margin-left:", "1rem"), _v$106, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem", "text-align:", "center"), _g$5, _g$5, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem", "text-align:", "center"), _v$109);
				}))), ssr(_tmpl$14$7, _v$94, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$95)) : (_v$96 = ssrHydrationKey(), ssr(_tmpl$15$6, _v$96, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})()), _v$13 = scope(() => {
			return escape(upcomingSessions().length);
		}), _g$ = ssrGroup(() => {
			return [escape(_lv$2 = `/schedule?view=list&family=${params.id}`, true), ssrLinkClaim({ href: _lv$2 })];
		}, 2), _lv$2, _v$16 = scope((() => {
			var _c$7 = memo(() => {
				return !!upcomingSessions().length;
			});
			return () => {
				var _v$119, _v$120;
				return _c$7() ? (_v$119 = ssrHydrationKey(), _v$120 = escape(For(new _P$4$9(upcomingSessions, (session) => {
					var _lv$10, _lv$11, _v$121 = ssrHydrationKey(), _v$122 = scope(() => {
						return escape(formatDateTime(session.scheduledStart));
					}), _v$123 = scope(() => {
						return escape(session.children?.map((c) => c.firstName).join(", ") || "N/A");
					}), _v$124 = escape(SessionStatusBadge(new _P$3$11(session))), _v$125 = scope((() => {
						var _c$28 = memo(() => {
							return !!session.isConfirmed;
						});
						return () => {
							var _v$130, _v$131;
							return _c$28() ? (_v$130 = ssrHydrationKey(), ssr(_tmpl$24$3, _v$130, ssrStyleProperty("color:", "#48bb78"))) : (_v$131 = ssrHydrationKey(), ssr(_tmpl$25$3, _v$131, ssrStyleProperty("color:", "#ed8936")));
						};
					})()), _v$126 = () => {
						return escape(_lv$10 = `/families/${params.id}/sessions/${session.id}`, true);
					}, _g$6 = ssrGroup(() => {
						return [ssrLinkClaim({ href: _lv$10 }), escape(_lv$11 = `/families/${params.id}/sessions/${session.id}/edit`, true)];
					}, 2), _v$129 = () => {
						return ssrLinkClaim({ href: _lv$11 });
					};
					return ssr(_tmpl$23$3, _v$121, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$122, ssrStyleProperty("padding:", "0.75rem"), _v$123, ssrStyleProperty("padding:", "0.75rem"), _v$124, ssrStyleProperty("padding:", "0.75rem"), _v$125, ssrStyleProperty("padding:", "0.75rem"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), _v$126, ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "var(--color-primary)", "color:", "#fff", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _g$6, _g$6, ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "#805ad5", "color:", "#fff", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$129);
				}))), ssr(_tmpl$22$3, _v$119, ssrStyleProperty("overflow-x:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), _v$120)) : escape(EmptyState(new _P$5$8(allSessions)));
			};
		})()), _v$17 = scope(() => {
			return escape(schedules()?.length || 0);
		}), _v$18 = scope((() => {
			var _c$8 = memo(() => {
				return !!schedules()?.length;
			});
			return () => {
				var _v$132, _v$133, _v$134;
				return _c$8() ? (_v$132 = ssrHydrationKey(), _v$133 = escape(For(new _P$6$8(schedules, (schedule) => {
					var _v$135 = ssrHydrationKey(), _v$136 = scope(() => {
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
					};
					return ssr(_tmpl$27$3, _v$135, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "start"), ssrStyleProperty("flex:", 1), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", 0), _v$136, _v$137, _v$138, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$139, _v$140, _v$141, _v$142, _v$143, _v$144, _v$145, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "var(--color-primary)", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "#805ad5", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.25rem 0.75rem", "background-color:", "#48bb78", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem", "font-weight:", "600"), ssrStyleProperty("display:", "inline"), _v$146);
				}))), ssr(_tmpl$14$7, _v$132, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$133)) : (_v$134 = ssrHydrationKey(), ssr(_tmpl$26$3, _v$134, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})()), _v$19 = scope(() => {
			return escape(familyMembers()?.length || 0);
		}), _v$20 = () => {
			return escape(_lv$3 = `/families/${params.id}/members/new`, true);
		}, _lv$3, _v$21 = () => {
			return ssrLinkClaim({ href: _lv$3 });
		}, _v$22 = scope((() => {
			var _c$9 = memo(() => {
				return !!familyMembers()?.length;
			});
			return () => {
				var _v$147, _v$148, _v$149;
				return _c$9() ? (_v$147 = ssrHydrationKey(), _v$148 = escape(For(new _P$8$7(familyMembers, (member) => {
					var _lv$12, _v$150 = ssrHydrationKey(), _v$151 = scope(() => {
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
							return _c$29() ? (_v$162 = ssrHydrationKey(), ssr(_tmpl$30$3, _v$162, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "#c6f6d5", "color:", "#276749", "font-size:", "0.75rem", "font-weight:", "600"))) : void 0;
						};
					})()), _v$155 = scope((() => {
						var _c$30 = memo(() => {
							return !!member.user;
						});
						return () => {
							var _v$163;
							return _c$30() ? (_v$163 = ssrHydrationKey(), ssr(_tmpl$31$3, _v$163, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "var(--wa-color-brand-fill-normal)", "color:", "#2c5282", "font-size:", "0.75rem", "font-weight:", "600"))) : void 0;
						};
					})()), _v$156 = scope((() => {
						var _c$31 = memo(() => {
							return !!member.email;
						});
						return () => {
							var _v$164, _v$165;
							return _c$31() ? (_v$164 = ssrHydrationKey(), _v$165 = scope(() => {
								return escape(member.email);
							}), ssr(_tmpl$32$3, _v$164, ssrStyleProperty("color:", "var(--color-text)"), _v$165)) : void 0;
						};
					})()), _v$157 = scope((() => {
						var _c$32 = memo(() => {
							return !!member.phone;
						});
						return () => {
							var _v$166, _v$167;
							return _c$32() ? (_v$166 = ssrHydrationKey(), _v$167 = scope(() => {
								return escape(member.phone);
							}), ssr(_tmpl$33$3, _v$166, ssrStyleProperty("color:", "var(--color-text)"), _v$167)) : void 0;
						};
					})()), _v$158 = scope((() => {
						var _c$33 = memo(() => {
							return !!member.notes;
						});
						return () => {
							var _v$168, _v$169;
							return _c$33() ? (_v$168 = ssrHydrationKey(), _v$169 = scope(() => {
								return escape(member.notes);
							}), ssr(_tmpl$34$3, _v$168, ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$169)) : void 0;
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
							return _c$34() ? (_v$170 = ssrHydrationKey(), ssr(_tmpl$35$3, _v$170, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#c6f6d5", "color:", "#276749", "border:", "1px solid #9ae6b4", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem"))) : escape(Show(new _P$7$8(member)));
						};
					})());
					return ssr(_tmpl$29$3, _v$150, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "start"), ssrStyleProperty("flex:", 1), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", 0), _v$151, _v$152, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "#e6fffa", "color:", "#234e52", "font-size:", "0.75rem", "font-weight:", "600"), _v$153, _v$154, _v$155, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(200px, 1fr))", "gap:", "0.5rem", "font-size:", "0.875rem"), _v$156, _v$157, _v$158, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem", "margin-left:", "1rem"), _v$159, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem", "text-align:", "center"), _v$160, _v$161);
				}))), ssr(_tmpl$14$7, _v$147, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$148)) : (_v$149 = ssrHydrationKey(), ssr(_tmpl$28$3, _v$149, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})()), _v$23 = scope(() => {
			return escape(family()?.children?.length || 0);
		}), _v$24 = () => {
			return escape(_lv$4 = `/families/${params.id}/children/new`, true);
		}, _lv$4, _v$25 = () => {
			return ssrLinkClaim({ href: _lv$4 });
		}, _v$26 = scope((() => {
			var _c$10 = memo(() => {
				return !!family()?.children?.length;
			});
			return () => {
				var _v$172, _v$173, _v$174;
				return _c$10() ? (_v$172 = ssrHydrationKey(), _v$173 = escape(For(new _P$9$6(family, (child) => {
					var _lv$13, _v$175 = ssrHydrationKey(), _v$176 = scope(() => {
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
					};
					return ssr(_tmpl$38, _v$175, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between"), ssrStyleProperties("margin-bottom:", "0.5rem", "color:", "var(--color-text)"), _v$176, _v$177, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$178, _v$179, _v$180, _v$181, _v$182, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem", "height:", "fit-content"), _v$183);
				}))), ssr(_tmpl$14$7, _v$172, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$173)) : (_v$174 = ssrHydrationKey(), ssr(_tmpl$37$1, _v$174, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})()), _v$27 = scope(() => {
			return escape(filteredSessions().length);
		}), _v$28 = () => {
			return escape(_lv$5 = `/families/${params.id}/schedules/new`, true);
		}, _lv$5, _v$29 = () => {
			return ssrLinkClaim({ href: _lv$5 });
		}, _v$30 = escape(ListToolbar(new _P$10$4(allSessions, filteredSessions, sessionList, "Search child, service, or status", [{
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
				return _c$11() ? (_v$190 = ssrHydrationKey(), _v$191 = escape(For(new _P$12$4(filteredSessions, (session) => {
					var _v$192 = ssrHydrationKey(), _v$193 = scope(() => {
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
					}), _v$196 = escape(SessionStatusBadge(new _P$11$4(session)));
					return ssr(_tmpl$43, _v$192, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$193, ssrStyleProperty("padding:", "0.75rem"), _v$194, ssrStyleProperty("padding:", "0.75rem"), _v$195, ssrStyleProperty("padding:", "0.75rem"), _v$196);
				}))), ssr(_tmpl$42, _v$190, ssrStyleProperty("overflow-x:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), _v$191)) : escape(EmptyState(new _P$13$4(allSessions, () => sessionList.clearFilters())));
			};
		})()), _v$32 = scope(() => {
			return escape(filteredPayments().length);
		}), _v$33 = () => {
			return escape(_lv$6 = `/payments?family=${params.id}&record=1`, true);
		}, _lv$6, _v$34 = () => {
			return ssrLinkClaim({ href: _lv$6 });
		}, _v$35 = escape(ListToolbar(new _P$14$2(allPayments, filteredPayments, paymentList, "Search invoice, method, notes, or status", [{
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
				return _c$12() ? (_v$197 = ssrHydrationKey(), _v$198 = escape(For(new _P$16$2(filteredPayments, (payment) => {
					var _v$199 = ssrHydrationKey(), _v$200 = scope(() => {
						return escape(formatDate(payment.createdAt));
					}), _v$201 = scope(() => {
						return escape(formatMoneyDisplay(payment.amount));
					}), _v$202 = scope(() => {
						return escape(payment.method || "N/A");
					}), _v$203 = escape(PaymentStatusBadge(new _P$15$2(payment))), _v$204 = scope(() => {
						return escape(payment.invoiceNumber || "-");
					});
					return ssr(_tmpl$45, _v$199, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$200, ssrStyleProperties("padding:", "0.75rem", "font-weight:", "600"), _v$201, ssrStyleProperty("padding:", "0.75rem"), _v$202, ssrStyleProperty("padding:", "0.75rem"), _v$203, ssrStyleProperties("padding:", "0.75rem", "font-size:", "0.875rem"), _v$204);
				}))), ssr(_tmpl$44, _v$197, ssrStyleProperty("overflow-x:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), _v$198)) : escape(EmptyState(new _P$17$2(allPayments, () => paymentList.clearFilters())));
			};
		})());
		return ssr(_tmpl$$14, _v$, ssrLinkClaim(_lk$$4), _v$2, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "margin-bottom:", "1rem", "color:", "var(--color-text)"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(250px, 1fr))", "gap:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$3, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$4, _v$5, _v$6, _v$7, _v$8, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$9, _v$10, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$11, _v$12, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$13, ssrLinkClaim(_lk$2$3), _g$, _g$, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#805ad5", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem", "font-weight:", "600"), _v$16, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$17, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#805ad5", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.875rem", "font-weight:", "600"), _v$18, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$19, _v$20, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$21, _v$22, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$23, _v$24, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$25, _v$26, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$27, _v$28, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$29, _v$30, _v$31, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)"), _v$32, _v$33, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "text-decoration:", "none", "font-size:", "0.875rem"), _v$34, _v$35, _v$36);
	},
	enumerable: true,
	configurable: true
};
function _P$18$2(_p35, _p36, _p37, _p38, _p39, _p40, _p41, _p42, _p43, _p44, _p45, _p46, _p47, _p48, _p49) {
	this[_m$$16] = _p35;
	this[_m$2$12] = _p36;
	this[_m$3$12] = _p37;
	this[_m$4$10] = _p38;
	this[_m$5$9] = _p39;
	this[_m$6$8] = _p40;
	this[_m$7$7] = _p41;
	this[_m$8$7] = _p42;
	this[_m$9$7] = _p43;
	this[_m$10$7] = _p44;
	this[_m$11$5] = _p45;
	this[_m$12$5] = _p46;
	this[_m$13$4] = _p47;
	this[_m$14$4] = _p48;
	this[_m$15$4] = _p49;
	Object.defineProperty(this, "when", _d$24$3);
	Object.defineProperty(this, "fallback", _d$25$3);
	Object.defineProperty(this, "children", _d$26$2);
}
_P$18$2.prototype = Object.prototype;
var _d$27$2 = {
	get() {
		return !!(0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
var _d$28$2 = {
	get() {
		const showInviteModal = this[_m$$16];
		var _v$37, _v$38, _v$39;
		return [(_v$37 = ssrHydrationKey(), ssr(_tmpl$2$13, _v$37, ssrStyleProperties("margin-bottom:", "1.5rem", "color:", "var(--color-text-muted)", "font-size:", "0.875rem"))), (_v$38 = ssrHydrationKey(), _v$39 = () => {
			return ssrAttribute("value", escape(showInviteModal(), true));
		}, ssr(_tmpl$3$13, _v$38, _v$39, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrStyleProperties("margin-top:", "0.5rem", "font-size:", "0.75rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("display:", "flex", "gap:", "1rem", "justify-content:", "flex-end"), ssrStyleProperties("padding:", "0.75rem 1.5rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600"), ssrStyleProperties("padding:", "0.75rem 1.5rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600")))];
	},
	enumerable: true,
	configurable: true
};
function _P$19$2(_p50, _p51, _p52) {
	this[_m$$16] = _p50;
	Object.defineProperty(this, "open", _d$27$2);
	this.title = _p51;
	this.onClose = _p52;
	Object.defineProperty(this, "children", _d$28$2);
}
_P$19$2.prototype = Object.prototype;
var _d$29$2 = {
	get() {
		const showScheduleDialog = this[_m$$16];
		const selectedSchedule = this[_m$2$12];
		return memo(() => {
			return showScheduleDialog() === "view";
		})() && selectedSchedule();
	},
	enumerable: true,
	configurable: true
};
var _d$30$2 = {
	get() {
		const selectedSchedule = this[_m$2$12];
		var _v$40 = ssrHydrationKey(), _v$41 = scope(() => {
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
		})());
		return ssr(_tmpl$4$12, _v$40, ssrStyleProperties("display:", "grid", "gap:", "1rem", "margin-bottom:", "1.5rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$41, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$42, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$43, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$44, _v$45, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$46, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$47, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$48, _v$49, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$50, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$51, _v$52, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#805ad5", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600"), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-border)", "color:", "var(--color-text)", "border:", "none", "border-radius:", "4px", "cursor:", "pointer"));
	},
	enumerable: true,
	configurable: true
};
function _P$20$2(_p53, _p54) {
	this[_m$$16] = _p53;
	this[_m$2$12] = _p54;
	Object.defineProperty(this, "when", _d$29$2);
	Object.defineProperty(this, "children", _d$30$2);
}
_P$20$2.prototype = Object.prototype;
var _d$31$1 = {
	get() {
		return (0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
function _P$21$2(_p55, _p56) {
	this[_m$$16] = _p55;
	Object.defineProperty(this, "each", _d$31$1);
	this.children = _p56;
}
_P$21$2.prototype = Object.prototype;
var _d$32$1 = {
	get() {
		return (0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
function _P$22$1(_p57, _p58) {
	this[_m$$16] = _p57;
	Object.defineProperty(this, "each", _d$32$1);
	this.children = _p58;
}
_P$22$1.prototype = Object.prototype;
var _d$33$1 = {
	get() {
		const showScheduleDialog = this[_m$$16];
		return showScheduleDialog() === "create" || showScheduleDialog() === "edit";
	},
	enumerable: true,
	configurable: true
};
var _d$34$1 = {
	get() {
		const showScheduleDialog = this[_m$$16];
		const selectedScheduleId = this[_m$2$12];
		const selectedSchedule = this[_m$3$12];
		const services = this[_m$4$10];
		const children = this[_m$5$9];
		const createScheduleSubmission = this[_m$6$8];
		const updateScheduleSubmission = this[_m$7$7];
		const params = this[_m$8$7];
		var _v$53 = ssrHydrationKey(), _v$54 = () => {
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
			return escape(For(new _P$21$2(services, (service) => {
				var _v$211 = ssrHydrationKey(), _v$213 = () => {
					return ssrOption(service.id);
				}, _v$214 = scope(() => {
					return escape(service.name);
				}), _v$212 = () => {
					return ssrAttribute("value", escape(service.id, true));
				};
				return ssr(_tmpl$49, _v$211, _v$212, _v$213, _v$214);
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
				var _v$215 = ssrHydrationKey(), _v$217 = scope(() => {
					return escape(day.slice(0, 3));
				}), _v$216 = () => {
					return ssrAttribute("checked", escape((selectedSchedule()?.daysOfWeek ?? []).includes(day), true));
				};
				return ssr(_tmpl$50, _v$215, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.25rem"), ssrAttribute("value", escape(day, true)), _v$216, ssrStyleProperty("font-size:", "0.875rem"), _v$217);
			}
		})), _v$64 = escape(For(new _P$22$1(children, (child) => {
			var _v$218 = ssrHydrationKey(), _v$221 = scope(() => {
				return escape(child.firstName);
			}), _v$222 = scope(() => {
				return escape(child.lastName);
			}), _v$219 = () => {
				return ssrAttribute("value", escape(child.id, true));
			}, _v$220 = () => {
				return ssrAttribute("checked", escape(selectedSchedule()?.children.some((c) => c.id === child.id), true));
			};
			return ssr(_tmpl$51, _v$218, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem"), _v$219, _v$220, _v$221, _v$222);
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
		};
		return ssr(_tmpl$5$11, _v$53, _v$54, _v$55, _v$56, _v$57, ssrStyleProperties("display:", "grid", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$58, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrOption("", _s$), _v$59, ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrOption("ONCE", _s$2), ssrOption("WEEKLY", _s$2), ssrOption("BIWEEKLY", _s$2), ssrOption("MONTHLY", _s$2), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(4, 1fr)", "gap:", "0.5rem"), _v$60, ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$61, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$62, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$63, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$64, ssrStyleProperties("display:", "grid", "grid-template-columns:", "1fr 1fr", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$65, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), _v$66, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem"), _v$67, ssrStyleProperties("font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-family:", "inherit"), _v$68, ssrStyleProperties("display:", "flex", "gap:", "1rem", "justify-content:", "flex-end", "margin-top:", "1.5rem"), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-border)", "color:", "var(--color-text)", "border:", "none", "border-radius:", "4px", "cursor:", "pointer"), _g$2, _g$2, _v$71);
	},
	enumerable: true,
	configurable: true
};
function _P$23$1(_p59, _p60, _p61, _p62, _p63, _p64, _p65, _p66) {
	this[_m$$16] = _p59;
	this[_m$2$12] = _p60;
	this[_m$3$12] = _p61;
	this[_m$4$10] = _p62;
	this[_m$5$9] = _p63;
	this[_m$6$8] = _p64;
	this[_m$7$7] = _p65;
	this[_m$8$7] = _p66;
	Object.defineProperty(this, "when", _d$33$1);
	Object.defineProperty(this, "children", _d$34$1);
}
_P$23$1.prototype = Object.prototype;
var _d$35$1 = {
	get() {
		return !!(0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
var _d$36$1 = {
	get() {
		return (0, this[_m$2$12])();
	},
	enumerable: true,
	configurable: true
};
var _d$37$1 = {
	get() {
		const showScheduleDialog = this[_m$$16];
		const selectedSchedule = this[_m$3$12];
		const selectedScheduleId = this[_m$4$10];
		const services = this[_m$5$9];
		const children = this[_m$6$8];
		const createScheduleSubmission = this[_m$7$7];
		const updateScheduleSubmission = this[_m$8$7];
		const params = this[_m$9$7];
		return [Show(new _P$20$2(showScheduleDialog, selectedSchedule)), Show(new _P$23$1(showScheduleDialog, selectedScheduleId, selectedSchedule, services, children, createScheduleSubmission, updateScheduleSubmission, params))];
	},
	enumerable: true,
	configurable: true
};
function _P$24$1(_p67, _p68, _p69, _p70, _p71, _p72, _p73, _p74, _p75, _p76, _p77) {
	this[_m$$16] = _p67;
	this[_m$2$12] = _p68;
	this[_m$3$12] = _p69;
	this[_m$4$10] = _p70;
	this[_m$5$9] = _p71;
	this[_m$6$8] = _p72;
	this[_m$7$7] = _p73;
	this[_m$8$7] = _p74;
	this[_m$9$7] = _p75;
	Object.defineProperty(this, "open", _d$35$1);
	Object.defineProperty(this, "title", _d$36$1);
	this.maxWidth = _p76;
	this.onClose = _p77;
	Object.defineProperty(this, "children", _d$37$1);
}
_P$24$1.prototype = Object.prototype;
var _d$38$1 = {
	get() {
		return (0, this[_m$$16])();
	},
	enumerable: true,
	configurable: true
};
var _d$39$1 = {
	get() {
		const generateSessionsSubmission = this[_m$2$12];
		const generateScheduleId = this[_m$3$12];
		var _v$72, _v$73, _g$3, _v$77, _v$74;
		return [(_v$72 = ssrHydrationKey(), ssr(_tmpl$6$10, _v$72, ssrStyleProperties("color:", "var(--color-text-muted)", "margin-bottom:", "1.5rem"))), (_v$73 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
			return [ssrAttribute("disabled", escape(generateSessionsSubmission.pending, true)), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", generateSessionsSubmission.pending ? "not-allowed" : "pointer", "opacity:", generateSessionsSubmission.pending ? "0.6" : "1", "font-weight:", "600")];
		}, 2), _v$77 = () => {
			return generateSessionsSubmission.pending ? "Generating..." : "Generate Sessions";
		}, _v$74 = () => {
			return ssrAttribute("value", escape(generateScheduleId(), true));
		}, ssr(_tmpl$7$9, _v$73, ssrAttribute("action", escape(generateSessionsFromSchedule, true)), _v$74, ssrStyleProperties("display:", "grid", "gap:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "500", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "gap:", "1rem", "justify-content:", "flex-end", "margin-top:", "1.5rem"), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-border)", "color:", "var(--color-text)", "border:", "none", "border-radius:", "4px", "cursor:", "pointer"), _g$3, _g$3, _v$77))];
	},
	enumerable: true,
	configurable: true
};
function _P$25$1(_p78, _p79, _p80, _p81, _p82) {
	this[_m$$16] = _p78;
	this[_m$2$12] = _p79;
	this[_m$3$12] = _p80;
	Object.defineProperty(this, "open", _d$38$1);
	this.title = _p81;
	this.onClose = _p82;
	Object.defineProperty(this, "children", _d$39$1);
}
_P$25$1.prototype = Object.prototype;
var _d$40$1 = {
	get() {
		const family = this[_m$$16];
		const params = this[_m$2$12];
		const upcomingSessions = this[_m$3$12];
		const formatDateTime = this[_m$4$10];
		const allSessions = this[_m$5$9];
		const schedules = this[_m$6$8];
		const familyMembers = this[_m$7$7];
		const getRelationshipLabel = this[_m$8$7];
		const formatDate = this[_m$9$7];
		const filteredSessions = this[_m$10$7];
		const sessionList = this[_m$11$5];
		const caregiver = this[_m$12$5];
		const filteredPayments = this[_m$13$4];
		const allPayments = this[_m$14$4];
		const paymentList = this[_m$15$4];
		const showInviteModal = this[_m$16$4];
		const setShowInviteModal = this[_m$17$4];
		const showScheduleDialog = this[_m$18$4];
		const scheduleDialogTitle = this[_m$19$4];
		const selectedSchedule = this[_m$20$4];
		const selectedScheduleId = this[_m$21$4];
		const services = this[_m$22$4];
		const children = this[_m$23$4];
		const createScheduleSubmission = this[_m$24$2];
		const updateScheduleSubmission = this[_m$25$2];
		const closeScheduleDialog = this[_m$26$1];
		const showGenerateDialog = this[_m$27];
		const generateSessionsSubmission = this[_m$28];
		const generateScheduleId = this[_m$29];
		const closeGenerateDialog = this[_m$30];
		return [
			Show(new _P$18$2(family, params, upcomingSessions, formatDateTime, allSessions, schedules, familyMembers, getRelationshipLabel, formatDate, filteredSessions, sessionList, caregiver, filteredPayments, allPayments, paymentList)),
			Dialog(new _P$19$2(showInviteModal, "Create App Access", () => setShowInviteModal(null))),
			Dialog(new _P$24$1(showScheduleDialog, scheduleDialogTitle, selectedSchedule, selectedScheduleId, services, children, createScheduleSubmission, updateScheduleSubmission, params, "800px", closeScheduleDialog)),
			Dialog(new _P$25$1(showGenerateDialog, generateSessionsSubmission, generateScheduleId, "Generate Sessions", closeGenerateDialog))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$26$1(_p83, _p84, _p85, _p86, _p87, _p88, _p89, _p90, _p91, _p92, _p93, _p94, _p95, _p96, _p97, _p98, _p99, _p100, _p101, _p102, _p103, _p104, _p105, _p106, _p107, _p108, _p109, _p110, _p111, _p112) {
	this[_m$$16] = _p83;
	this[_m$2$12] = _p84;
	this[_m$3$12] = _p85;
	this[_m$4$10] = _p86;
	this[_m$5$9] = _p87;
	this[_m$6$8] = _p88;
	this[_m$7$7] = _p89;
	this[_m$8$7] = _p90;
	this[_m$9$7] = _p91;
	this[_m$10$7] = _p92;
	this[_m$11$5] = _p93;
	this[_m$12$5] = _p94;
	this[_m$13$4] = _p95;
	this[_m$14$4] = _p96;
	this[_m$15$4] = _p97;
	this[_m$16$4] = _p98;
	this[_m$17$4] = _p99;
	this[_m$18$4] = _p100;
	this[_m$19$4] = _p101;
	this[_m$20$4] = _p102;
	this[_m$21$4] = _p103;
	this[_m$22$4] = _p104;
	this[_m$23$4] = _p105;
	this[_m$24$2] = _p106;
	this[_m$25$2] = _p107;
	this[_m$26$1] = _p108;
	this[_m$27] = _p109;
	this[_m$28] = _p110;
	this[_m$29] = _p111;
	this[_m$30] = _p112;
	Object.defineProperty(this, "children", _d$40$1);
}
_P$26$1.prototype = Object.prototype;
var route$16 = {
	preload({ params }) {
		if (params.id) {
			getFamily(params.id);
			getFamilyMembers(params.id);
			getCareSchedules(params.id);
			getChildren(params.id);
			getServices();
		}
	},
	info: { ssr: false }
};
// src/routes/families/[id]/members/[memberId]/edit.tsx?pick=route&lang.tsx
var _tmpl$$13 = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family</wa-button>"
];
var _tmpl$2$12 = ["<p", " class=\"wa-color-text-quiet\">Loading...</p>"];
var _tmpl$3$12 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"id\"",
	"><input type=\"hidden\" name=\"familyId\"",
	"><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"First Name *\" name=\"firstName\" required",
	"></wa-input><wa-input label=\"Last Name *\" name=\"lastName\" required",
	"></wa-input></div><wa-select label=\"Relationship *\" name=\"relationship\" required",
	"><wa-option value=\"PARENT\">Parent</wa-option><wa-option value=\"GRANDPARENT\">Grandparent</wa-option><wa-option value=\"AUNT_UNCLE\">Aunt/Uncle</wa-option><wa-option value=\"SIBLING\">Sibling</wa-option><wa-option value=\"BABYSITTER\">Babysitter</wa-option><wa-option value=\"NANNY\">Nanny</wa-option><wa-option value=\"OTHER\">Other</wa-option></wa-select><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Email\" name=\"email\" type=\"email\"",
	"></wa-input><wa-input label=\"Phone\" name=\"phone\" type=\"tel\"",
	"></wa-input></div><wa-textarea label=\"Allergies\" name=\"allergies\" rows=\"2\"",
	"></wa-textarea><wa-checkbox name=\"canPickup\" value=\"true\"",
	">Authorized to pick up children</wa-checkbox><wa-textarea label=\"Notes\" name=\"notes\" rows=\"4\"",
	"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$4$11 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _m$$15 = Symbol();
var _m$2$11 = Symbol();
var _m$3$11 = Symbol();
var _d$$16 = {
	get() {
		return (0, this[_m$$15])();
	},
	enumerable: true,
	configurable: true
};
var _d$2$15 = {
	get() {
		var _v$3 = ssrHydrationKey();
		return ssr(_tmpl$2$12, _v$3);
	},
	enumerable: true,
	configurable: true
};
function _P$$16(_p, _p2) {
	this[_m$$15] = _p;
	Object.defineProperty(this, "when", _d$$16);
	Object.defineProperty(this, "fallback", _d$2$15);
	this.children = _p2;
}
_P$$16.prototype = Object.prototype;
var _d$3$12 = {
	get() {
		const params = this[_m$$15];
		const member = this[_m$2$11];
		const submission = this[_m$3$11];
		var _v$, _v$2;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = () => {
				return `/families/${escape(params.id, true)}`;
			}, ssr(_tmpl$$13, _v$, _v$2)),
			PageHeader({ title: "Edit Family Member" }),
			Show(new _P$$16(member, (m) => {
				var _v$4 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(m().firstName, true)),
						ssrAttribute("value", escape(m().lastName, true)),
						ssrAttribute("value", escape(m().relationship, true))
					];
				}, 3), _g$2 = ssrGroup(() => {
					return [
						ssrAttribute("value", escape(m().email || "", true)),
						ssrAttribute("value", escape(m().phone || "", true)),
						ssrAttribute("value", escape(m().allergies || "", true)),
						ssrAttribute("checked", escape(m().canPickup || void 0, true)),
						ssrAttribute("value", escape(m().notes || "", true))
					];
				}, 5), _v$15 = scope((() => {
					var _c$ = memo(() => {
						return submission.result instanceof Error;
					});
					return () => {
						var _v$19, _v$20;
						return _c$() ? (_v$19 = ssrHydrationKey(), _v$20 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$4$11, _v$19, _v$20)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}`, ssrAttribute("disabled", escape(submission.pending || void 0, true))];
				}, 2), _v$18 = () => {
					return submission.pending ? "Saving..." : "Save Changes";
				}, _v$5 = () => {
					return ssrAttribute("value", escape(m().id, true));
				}, _v$6 = () => {
					return ssrAttribute("value", escape(params.id, true));
				};
				return ssr(_tmpl$3$12, _v$4, ssrAttribute("action", escape(updateFamilyMember, true)), _v$5, _v$6, ssrStyleProperty("--min-column-size:", "200px"), _g$3, _g$3, _g$3, ssrStyleProperty("--min-column-size:", "200px"), _g$2, _g$2, _g$2, _g$2, _g$2, _v$15, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$18);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$2$15(_p3, _p4, _p5) {
	this[_m$$15] = _p3;
	this[_m$2$11] = _p4;
	this[_m$3$11] = _p5;
	Object.defineProperty(this, "children", _d$3$12);
}
_P$2$15.prototype = Object.prototype;
var route$15 = { preload({ params }) {
	return getFamilyMember(params.memberId);
} };
// src/lib/schedule.ts
var serverFunction_1$7 = registerServerReference("getCareSessionsForRange-a4324201", async (startDate, endDate) => {
	await requireOwner();
	return serializeMoneyDeep((await live(db.careSession).where((session) => session.scheduledStart.gte(startDate)).where((session) => session.scheduledStart.lte(endDate)).include("family", (family) => family.select("id", "familyName")).include("service", (service) => service.select("id", "name", "code")).include("children", (children) => children.select("id", "firstName", "lastName")).orderBy((session) => session.scheduledStart.asc()).all()).map((session) => ({
		...session,
		scheduledStart: session.scheduledStart instanceof Date ? session.scheduledStart.toISOString() : session.scheduledStart,
		scheduledEnd: session.scheduledEnd instanceof Date ? session.scheduledEnd.toISOString() : session.scheduledEnd,
		actualStart: session.actualStart instanceof Date ? session.actualStart.toISOString() : session.actualStart || null,
		actualEnd: session.actualEnd instanceof Date ? session.actualEnd.toISOString() : session.actualEnd || null,
		dropOffTime: session.dropOffTime instanceof Date ? session.dropOffTime.toISOString() : session.dropOffTime || null,
		pickUpTime: session.pickUpTime instanceof Date ? session.pickUpTime.toISOString() : session.pickUpTime || null,
		createdAt: session.createdAt instanceof Date ? session.createdAt.toISOString() : session.createdAt,
		updatedAt: session.updatedAt instanceof Date ? session.updatedAt.toISOString() : session.updatedAt
	})));
});
var getCareSessionsForRange = query(createServerReference(serverFunction_1$7), "care-sessions-range");
var serverFunction_2$7 = registerServerReference("getSessionsForDay-a4324201", async (date) => {
	await requireOwner();
	const startOfDay = startOfDayUTC(date);
	const endOfDay = endOfDayUTC(date);
	return serializeMoneyDeep(await live(db.careSession).where((session) => session.scheduledStart.gte(startOfDay)).where((session) => session.scheduledStart.lte(endOfDay)).where((session) => session.status.neq("CANCELLED")).include("family", (family) => family.select("id", "familyName")).include("service", (service) => service.select("id", "name", "code")).include("children", (children) => children.select("id", "firstName", "lastName")).orderBy((session) => session.scheduledStart.asc()).all());
});
var getSessionsForDay = query(createServerReference(serverFunction_2$7), "sessions-for-day");
var serverFunction_3$7 = registerServerReference("getUpcomingSessions-a4324201", async (limit = 10) => {
	await requireOwner();
	const now = /* @__PURE__ */ new Date();
	const futureDate = /* @__PURE__ */ new Date();
	futureDate.setDate(futureDate.getDate() + 7);
	return serializeMoneyDeep(await live(db.careSession).where((session) => session.scheduledStart.gte(now)).where((session) => session.scheduledStart.lte(futureDate)).where((session) => session.status.neq("CANCELLED")).include("family", (family) => family.select("id", "familyName")).include("service", (service) => service.select("id", "name", "code")).include("children", (children) => children.select("id", "firstName", "lastName")).orderBy((session) => session.scheduledStart.asc()).limit(limit).all());
});
var getUpcomingSessions = query(createServerReference(serverFunction_3$7), "upcoming-sessions");
var serverFunction_4$5 = registerServerReference("getCareSession-a4324201", async (id) => {
	await requireOwner();
	await requireSessionFamilyAccess(id);
	const session = await live(db.careSession).where({ id }).include("family", (family) => family.select("id", "familyName", "parentFirstName", "parentLastName")).include("service", (service) => service.select("id", "name", "code")).include("children", (children) => children.select("id", "firstName", "lastName")).include("schedule", (schedule) => schedule.select("id", "name", "recurrence")).first();
	if (!session) throw new Error("Care session not found");
	return serializeMoneyDeep(session);
});
var getCareSession = query(createServerReference(serverFunction_4$5), "care-session");
var serverFunction_5$4 = registerServerReference("getUnavailabilitiesForRange-a4324201", async (startDate, endDate) => {
	await requireOwner();
	return await live(db.unavailability).where((row) => or(and(row.startDate.gte(startDate), row.startDate.lte(endDate)), and(row.endDate.gte(startDate), row.endDate.lte(endDate)), and(row.startDate.lte(startDate), row.endDate.gte(endDate)))).orderBy((row) => row.startDate.asc()).all();
});
var getUnavailabilitiesForRange = query(createServerReference(serverFunction_5$4), "unavailabilities-range");
var serverFunction_6$4 = registerServerReference("updateCareSession-a4324201", async (formData) => {
	await requireOwner();
	try {
		const sessionId = String(formData.get("sessionId"));
		const breakfastCount = parseInt(String(formData.get("breakfastCount") || "0"));
		const morningSnackCount = parseInt(String(formData.get("morningSnackCount") || "0"));
		const lunchCount = parseInt(String(formData.get("lunchCount") || "0"));
		const afternoonSnackCount = parseInt(String(formData.get("afternoonSnackCount") || "0"));
		const dinnerCount = parseInt(String(formData.get("dinnerCount") || "0"));
		const notes = String(formData.get("notes") || "");
		if (!sessionId) return /* @__PURE__ */ new Error("Session ID is required");
		await requireSessionFamilyAccess(sessionId);
		return serverRedirect(`/families/${(await db.careSession.where({ id: sessionId }).select("familyId").updateFirst({
			breakfastCount,
			morningSnackCount,
			lunchCount,
			afternoonSnackCount,
			dinnerCount,
			notes: notes || null
		}))?.familyId}/sessions/${sessionId}`);
	} catch (err) {
		console.error("Error updating care session:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update care session");
	}
});
var updateCareSession = action(createServerReference(serverFunction_6$4));
var serverFunction_7$3 = registerServerReference("editCareSessionFull-a4324201", async (formData) => {
	await requireOwner();
	try {
		const sessionId = String(formData.get("sessionId"));
		const scheduledStart = String(formData.get("scheduledStart"));
		const scheduledEnd = String(formData.get("scheduledEnd"));
		const hourlyRate = formData.get("hourlyRate") ? parseMoney(String(formData.get("hourlyRate"))) : null;
		const notes = String(formData.get("notes") || "");
		const isConfirmed = formData.get("isConfirmed") === "true";
		const status = String(formData.get("status"));
		const childIds = [];
		formData.forEach((value, key) => {
			if (key.startsWith("child_")) childIds.push(String(value));
		});
		if (!sessionId || !scheduledStart || !scheduledEnd) return /* @__PURE__ */ new Error("Session ID, start time, and end time are required");
		await requireSessionFamilyAccess(sessionId);
		const { datetimeLocalToUTC } = await Promise.resolve().then(() => datetime_exports);
		const timezoneOffsetMinutes = formData.get("timezoneOffset") ? parseInt(String(formData.get("timezoneOffset"))) : void 0;
		const timezoneOffsetHours = timezoneOffsetMinutes !== void 0 ? timezoneOffsetMinutes / 60 : void 0;
		const current = await live(db.careSession).where({ id: sessionId }).include("children").first();
		const updatedSession = await db.careSession.where({ id: sessionId }).updateFirst({
			scheduledStart: datetimeLocalToUTC(scheduledStart, timezoneOffsetHours),
			scheduledEnd: datetimeLocalToUTC(scheduledEnd, timezoneOffsetHours),
			hourlyRate,
			notes: notes || null,
			isConfirmed,
			status
		});
		if (current?.children?.length) await db.careSession.where({ id: sessionId }).updateFirst({ children: (children) => children.disconnect(current.children.map((child) => ({ id: child.id }))) });
		if (childIds.length) await db.careSession.where({ id: sessionId }).updateFirst({ children: (children) => children.connect(childIds.map((id) => ({ id }))) });
		return serverRedirect(`/families/${updatedSession?.familyId ?? current?.familyId}/sessions/${sessionId}`);
	} catch (err) {
		console.error("Error editing care session:", err);
		return new Error(err instanceof Error ? err.message : "Failed to edit care session");
	}
});
var editCareSessionFull = action(createServerReference(serverFunction_7$3));
var serverFunction_8$1 = registerServerReference("deleteCareSession-a4324201", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		if (!id) return /* @__PURE__ */ new Error("Session ID is required");
		await requireSessionFamilyAccess(id);
		await softDelete(db.careSession, id);
		return reload();
	} catch (err) {
		console.error("Error deleting care session:", err);
		return new Error(err instanceof Error ? err.message : "Failed to delete care session");
	}
});
action(createServerReference(serverFunction_8$1));
// src/routes/families/[id]/sessions/[sessionId]/edit.tsx?pick=route&lang.tsx
var _tmpl$$12 = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Session</wa-button>"
];
var _tmpl$2$11 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"sessionId\"",
	"><input type=\"hidden\" name=\"timezoneOffset\"",
	"><wa-input label=\"Scheduled Start Time *\" name=\"scheduledStart\" type=\"datetime-local\" required",
	"></wa-input><wa-input label=\"Scheduled End Time *\" name=\"scheduledEnd\" type=\"datetime-local\" required",
	"></wa-input><wa-select label=\"Status *\" name=\"status\" required",
	"><wa-option value=\"SCHEDULED\">Scheduled</wa-option><wa-option value=\"IN_PROGRESS\">In Progress</wa-option><wa-option value=\"COMPLETED\">Completed</wa-option><wa-option value=\"CANCELLED\">Cancelled</wa-option></wa-select><wa-input label=\"Hourly Rate (optional)\" name=\"hourlyRate\" type=\"number\" step=\"0.01\" min=\"0\"",
	" placeholder=\"Leave empty to use service default\"></wa-input><wa-checkbox name=\"isConfirmed\" value=\"true\"",
	">Session Confirmed</wa-checkbox><!--$-->",
	"<!--/--><wa-textarea label=\"Notes\" name=\"notes\" rows=\"4\"",
	" placeholder=\"Add any notes about this session...\"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"",
	"\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"brand\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$3$11 = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading...</div>"
];
var _tmpl$4$10 = [
	"<div",
	" class=\"wa-stack wa-gap-s\"><label class=\"wa-heading-s\">Children (select all that apply)</label><div class=\"wa-stack wa-gap-s\" style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$5$10 = [
	"<wa-checkbox",
	" name=\"",
	"\"",
	"",
	"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></wa-checkbox>"
];
var _tmpl$6$9 = [
	"<wa-callout",
	" variant=\"danger\">Error: <!--$-->",
	"<!--/--></wa-callout>"
];
var _m$$14 = Symbol();
var _m$2$10 = Symbol();
var _m$3$10 = Symbol();
var _m$4$9 = Symbol();
var _m$5$8 = Symbol();
var _d$$15 = {
	get() {
		return (0, this[_m$$14])();
	},
	enumerable: true,
	configurable: true
};
function _P$$15(_p, _p2) {
	this[_m$$14] = _p;
	Object.defineProperty(this, "each", _d$$15);
	this.children = _p2;
}
_P$$15.prototype = Object.prototype;
var _d$2$14 = {
	get() {
		const session = this[_m$$14];
		const children = this[_m$2$10];
		const params = this[_m$3$10];
		const isChildSelected = this[_m$4$9];
		const editSubmission = this[_m$5$8];
		return memo(() => {
			var _v$, _v$2, _v$3, _g$2, _v$11, _v$12, _v$13, _g$, _v$16, _v$4, _v$5, _v$17;
			return memo(() => {
				return !!(session() && children());
			})() ? [
				(_v$ = ssrHydrationKey(), _v$2 = () => {
					return `/families/${escape(params.id, true)}/sessions/${escape(params.sessionId, true)}`;
				}, ssr(_tmpl$$12, _v$, _v$2)),
				PageHeader({
					title: "Edit Care Session",
					description: "Update session details, times, and assigned children"
				}),
				(_v$3 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
					return [
						ssrAttribute("value", session()?.scheduledStart ? escape(utcToDatetimeLocal(session().scheduledStart), true) : ""),
						ssrAttribute("value", session()?.scheduledEnd ? escape(utcToDatetimeLocal(session().scheduledEnd), true) : ""),
						ssrAttribute("value", escape(session()?.status || "SCHEDULED", true)),
						ssrAttribute("value", escape(session()?.hourlyRate?.toString() || "", true)),
						ssrAttribute("checked", escape(session()?.isConfirmed || void 0, true))
					];
				}, 5), _v$11 = scope((() => {
					var _c$ = memo(() => {
						return !!(children() && children().length > 0);
					});
					return () => {
						var _v$18, _v$19;
						return _c$() ? (_v$18 = ssrHydrationKey(), _v$19 = escape(For(new _P$$15(children, (child) => {
							var _v$20 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
								return [
									`child_${escape(child.id, true)}`,
									ssrAttribute("value", escape(child.id, true)),
									ssrAttribute("checked", escape(isChildSelected(child.id) || void 0, true))
								];
							}, 3), _v$24 = scope(() => {
								return escape(child.firstName);
							}), _v$25 = scope(() => {
								return escape(child.lastName);
							});
							return ssr(_tmpl$5$10, _v$20, _g$3, _g$3, _g$3, _v$24, _v$25);
						}))), ssr(_tmpl$4$10, _v$18, ssrStyleProperties("padding:", "var(--wa-space-m)", "background-color:", "var(--wa-color-neutral-95)", "border-radius:", "var(--wa-border-radius-m)"), _v$19)) : void 0;
					};
				})()), _v$12 = () => {
					return ssrAttribute("value", escape(session()?.notes || "", true));
				}, _v$13 = scope((() => {
					var _c$2 = memo(() => {
						return editSubmission.result instanceof Error;
					});
					return () => {
						var _v$26, _v$27;
						return _c$2() ? (_v$26 = ssrHydrationKey(), _v$27 = scope(() => {
							return escape(editSubmission.result.message);
						}), ssr(_tmpl$6$9, _v$26, _v$27)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [`/families/${escape(params.id, true)}/sessions/${escape(params.sessionId, true)}`, ssrAttribute("disabled", escape(editSubmission.pending || void 0, true))];
				}, 2), _v$16 = () => {
					return editSubmission.pending ? "Saving..." : "Save Changes";
				}, _v$4 = () => {
					return ssrAttribute("value", escape(params.sessionId, true));
				}, _v$5 = () => {
					return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).getTimezoneOffset(), true) * -1);
				}, ssr(_tmpl$2$11, _v$3, ssrAttribute("action", escape(editCareSessionFull, true)), _v$4, _v$5, _g$2, _g$2, _g$2, _g$2, _g$2, _v$11, _v$12, _v$13, ssrStyleProperty("justify-content:", "flex-end"), _g$, _g$, _v$16))
			] : (_v$17 = ssrHydrationKey(), ssr(_tmpl$3$11, _v$17, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-2xl)")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$2$14(_p3, _p4, _p5, _p6, _p7) {
	this[_m$$14] = _p3;
	this[_m$2$10] = _p4;
	this[_m$3$10] = _p5;
	this[_m$4$9] = _p6;
	this[_m$5$8] = _p7;
	Object.defineProperty(this, "children", _d$2$14);
}
_P$2$14.prototype = Object.prototype;
var route$14 = { preload({ params }) {
	if (params.id && params.sessionId) {
		getCareSession(params.sessionId);
		getChildren(params.id);
	}
} };
// src/lib/notification-helpers.ts
async function createNotification(input) {
	return db.notification.create({
		userId: input.userId,
		type: input.type,
		title: input.title,
		body: input.body,
		familyId: input.familyId ?? null,
		careSessionId: input.careSessionId ?? null
	});
}
async function notifyIncidentReport(params) {
	const recipientIds = /* @__PURE__ */ new Set();
	(await db.user.where({ isOwner: true }).select("id").all()).forEach((owner) => recipientIds.add(owner.id));
	(await live(db.familyMember).where({ familyId: params.familyId }).where((member) => member.userId.isNotNull()).select("userId").all()).forEach((member) => {
		if (member.userId) recipientIds.add(member.userId);
	});
	const type = params.severity === "SEVERE" ? "INCIDENT_SEVERE" : "INCIDENT_FOLLOWUP";
	await Promise.all(Array.from(recipientIds).map((userId) => createNotification({
		userId,
		type,
		title: params.title,
		body: params.body,
		familyId: params.familyId,
		careSessionId: params.careSessionId
	})));
}
/** Extension point for future email/cron daily digest. */
async function sendDailySummary(_familyId, _date) {}
// src/lib/session-reports.ts
var serverFunction_1$6 = registerServerReference("getSessionReports-e3ee11d2", async (careSessionId) => {
	await requireOwner();
	await requireSessionFamilyAccess(careSessionId);
	return await live(db.sessionReport).where({ careSessionId }).include("child", (child) => child.select("id", "firstName", "lastName")).include("reportedBy", (user) => user.select("id", "firstName", "lastName")).orderBy((report) => report.timestamp.desc()).all();
});
var getSessionReports = query(createServerReference(serverFunction_1$6), "session-reports");
var serverFunction_2$6 = registerServerReference("getChildReports-e3ee11d2", async (childId, limit) => {
	await requireOwner();
	await requireChildAccess(childId);
	let queryBuilder = live(db.sessionReport).where({ childId }).include("careSession", (session) => session.select("id", "scheduledStart", "scheduledEnd")).include("reportedBy", (user) => user.select("id", "firstName", "lastName")).orderBy((report) => report.timestamp.desc());
	if (limit) queryBuilder = queryBuilder.limit(limit);
	return queryBuilder.all();
});
query(createServerReference(serverFunction_2$6), "child-reports");
var serverFunction_3$6 = registerServerReference("getFamilyReports-e3ee11d2", async (familyId, limit) => {
	await requireOwner();
	await assertFamilyExists(familyId);
	let queryBuilder = live(db.sessionReport).where((report) => report.careSession.some({ familyId })).include("child", (child) => child.select("id", "firstName", "lastName")).include("careSession", (session) => session.select("id", "scheduledStart", "scheduledEnd")).include("reportedBy", (user) => user.select("id", "firstName", "lastName")).orderBy((report) => report.timestamp.desc());
	if (limit) queryBuilder = queryBuilder.limit(limit);
	return queryBuilder.all();
});
query(createServerReference(serverFunction_3$6), "family-reports");
var serverFunction_4$4 = registerServerReference("getSessionReport-e3ee11d2", async (id) => {
	await requireOwner();
	const report = await live(db.sessionReport).where({ id }).include("child").include("careSession", (session) => session.include("family")).include("reportedBy", (user) => user.select("id", "firstName", "lastName", "email")).first();
	if (!report) throw new Error("Report not found");
	return report;
});
query(createServerReference(serverFunction_4$4), "session-report");
var serverFunction_5$3 = registerServerReference("createSessionReport-e3ee11d2", async (formData) => {
	await requireOwner();
	try {
		const careSessionId = String(formData.get("careSessionId"));
		const childId = String(formData.get("childId"));
		const type = String(formData.get("type"));
		const severity = String(formData.get("severity"));
		const title = String(formData.get("title"));
		const description = String(formData.get("description"));
		const timestamp = String(formData.get("timestamp"));
		const actionTaken = String(formData.get("actionTaken") || "");
		const followUpNeeded = formData.get("followUpNeeded") === "true";
		const reportedById = String(formData.get("reportedById") || "");
		if (!title) return /* @__PURE__ */ new Error("Title is required");
		if (!description) return /* @__PURE__ */ new Error("Description is required");
		if (!careSessionId) return /* @__PURE__ */ new Error("Care session is required");
		if (!childId) return /* @__PURE__ */ new Error("Child is required");
		await requireSessionFamilyAccess(careSessionId);
		await requireChildAccess(childId);
		await db.sessionReport.create({
			careSessionId,
			childId,
			type,
			severity,
			title,
			description,
			timestamp: timestamp ? new Date(timestamp) : /* @__PURE__ */ new Date(),
			actionTaken: actionTaken || null,
			followUpNeeded,
			reportedById: reportedById || null
		});
		const session = await live(db.careSession).where({ id: careSessionId }).select("familyId").first();
		if (session && (severity === "SEVERE" || followUpNeeded)) await notifyIncidentReport({
			familyId: session.familyId,
			careSessionId,
			title,
			body: description,
			severity,
			followUpNeeded
		});
		return serverRedirect(`/families/${session?.familyId}/sessions/${careSessionId}`);
	} catch (err) {
		console.error("Error creating session report:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create report");
	}
});
var createSessionReport = action(createServerReference(serverFunction_5$3));
var serverFunction_6$3 = registerServerReference("updateSessionReport-e3ee11d2", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const type = String(formData.get("type"));
		const severity = String(formData.get("severity"));
		const title = String(formData.get("title"));
		const description = String(formData.get("description"));
		const timestamp = String(formData.get("timestamp"));
		const actionTaken = String(formData.get("actionTaken") || "");
		const followUpNeeded = formData.get("followUpNeeded") === "true";
		if (!title) return /* @__PURE__ */ new Error("Title is required");
		if (!description) return /* @__PURE__ */ new Error("Description is required");
		await db.sessionReport.where({ id }).updateFirst({
			type,
			severity,
			title,
			description,
			timestamp: timestamp ? new Date(timestamp) : /* @__PURE__ */ new Date(),
			actionTaken: actionTaken || null,
			followUpNeeded
		});
		return reload();
	} catch (err) {
		console.error("Error updating session report:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update report");
	}
});
action(createServerReference(serverFunction_6$3));
var serverFunction_7$2 = registerServerReference("deleteSessionReport-e3ee11d2", async (id) => {
	await requireOwner();
	try {
		await softDelete(db.sessionReport, id);
		return reload();
	} catch (err) {
		console.error("Error deleting session report:", err);
		return new Error(err instanceof Error ? err.message : "Failed to delete report");
	}
});
action(createServerReference(serverFunction_7$2));
var serverFunction_8 = registerServerReference("getFollowUpReports-e3ee11d2", async () => {
	await requireOwner();
	return await live(db.sessionReport).where({ followUpNeeded: true }).include("child", (child) => child.select("id", "firstName", "lastName")).include("careSession", (session) => session.include("family", (family) => family.select("id", "familyName"))).include("reportedBy", (user) => user.select("id", "firstName", "lastName")).orderBy((report) => report.timestamp.desc()).all();
});
query(createServerReference(serverFunction_8), "follow-up-reports");
var serverFunction_9 = registerServerReference("getRecentReports-e3ee11d2", async (limit = 10) => {
	await requireOwner();
	return await live(db.sessionReport).include("child", (child) => child.select("id", "firstName", "lastName")).include("careSession", (session) => session.include("family", (family) => family.select("id", "familyName"))).include("reportedBy", (user) => user.select("id", "firstName", "lastName")).orderBy((report) => report.timestamp.desc()).limit(limit).all();
});
var getRecentReports = query(createServerReference(serverFunction_9), "recent-reports");
var serverFunction_10 = registerServerReference("getReportLog-e3ee11d2", async () => {
	await requireOwner();
	return await live(db.sessionReport).include("child", (child) => child.select("id", "firstName", "lastName")).include("careSession", (session) => session.include("family", (family) => family.select("id", "familyName"))).include("reportedBy", (user) => user.select("id", "firstName", "lastName")).orderBy((report) => report.timestamp.desc()).all();
});
var getReportLog = query(createServerReference(serverFunction_10), "report-log");
// src/routes/families/[id]/sessions/[sessionId]/index.tsx?pick=route&lang.tsx
var _tmpl$$11 = [
	"<wa-button",
	" href=\"",
	"\" appearance=\"plain\" size=\"small\">&#8592; Back to Family</wa-button>"
];
var _tmpl$2$10 = [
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
var _tmpl$3$10 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Drop-off</h2><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$4$9 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Pick-up</h2><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$5$9 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Meal Counts</h2><!--$-->",
	"<!--/--></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$6$8 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><h2 style=\"",
	"\">Reports & Notes (<!--$-->",
	"<!--/-->)</h2><wa-button href=\"",
	"\" variant=\"brand\" appearance=\"filled\" size=\"small\">+ Add Report</wa-button></div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$7$8 = [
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
var _tmpl$8$7 = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading session details...</div>"
];
var _tmpl$9$7 = [
	"<wa-button",
	" href=\"",
	"\" variant=\"brand\" appearance=\"filled\">Edit Session</wa-button>"
];
var _tmpl$10$7 = ["<wa-button", " variant=\"danger\" appearance=\"filled\">Delete Session</wa-button>"];
var _tmpl$11$7 = [
	"<div",
	"><strong style=\"",
	"\">Rate:</strong><p style=\"",
	"\">$<!--$-->",
	"<!--/-->/hour</p></div>"
];
var _tmpl$12$7 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Children:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$13$7 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Notes:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$14$6 = [
	"<button",
	" style=\"",
	"\">Record Drop-off</button>"
];
var _tmpl$15$5 = [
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
var _tmpl$16$5 = [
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
var _tmpl$17$4 = [
	"<p",
	" style=\"",
	"\">Not yet recorded</p>"
];
var _tmpl$18$3 = [
	"<option",
	" value=\"",
	"\"",
	"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--> (<!--$-->",
	"<!--/-->)</option>"
];
var _tmpl$19$3 = [
	"<button",
	" style=\"",
	"\">Record Pick-up</button>"
];
var _tmpl$20$3 = [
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
var _tmpl$21$2 = [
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
var _tmpl$22$2 = [
	"<button",
	" style=\"",
	"\">Edit Meal Counts</button>"
];
var _tmpl$23$2 = [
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
var _tmpl$24$2 = [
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
var _tmpl$25$2 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$26$2 = [
	"<p",
	" style=\"",
	"\">No reports yet. Add incidents, meals, naps, or activities.</p>"
];
var _tmpl$27$2 = [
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
var _tmpl$28$2 = [
	"<span",
	" style=\"",
	"\">Follow-up Needed</span>"
];
var _tmpl$29$2 = [
	"<div",
	" style=\"",
	"\"><strong style=\"",
	"\">Action Taken:</strong><p style=\"",
	"\">",
	"</p></div>"
];
var _tmpl$30$2 = [
	"<p",
	" style=\"",
	"\">Total: <strong style=\"",
	"\">",
	"</strong></p>"
];
var _tmpl$31$2 = [
	"<button",
	" style=\"",
	"\">+ Add Expense</button>"
];
var _tmpl$32$2 = [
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
var _tmpl$33$2 = [
	"<input",
	" type=\"hidden\" name=\"id\"",
	">"
];
var _tmpl$34$2 = [
	"<p",
	" style=\"",
	"\">No expenses recorded yet. Add lunch, trips, supplies, or other expenses.</p>"
];
var _tmpl$35$2 = [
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
var _tmpl$36$1 = [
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
var _m$$13 = Symbol();
var _m$2$9 = Symbol();
var _m$3$9 = Symbol();
var _m$4$8 = Symbol();
var _m$5$7 = Symbol();
var _m$6$7 = Symbol();
var _m$7$6 = Symbol();
var _m$8$6 = Symbol();
var _m$9$6 = Symbol();
var _m$10$6 = Symbol();
var _m$11$4 = Symbol();
var _m$12$4 = Symbol();
var _m$13$3 = Symbol();
var _m$14$3 = Symbol();
var _m$15$3 = Symbol();
var _m$16$3 = Symbol();
var _m$17$3 = Symbol();
var _m$18$3 = Symbol();
var _m$19$3 = Symbol();
var _m$20$3 = Symbol();
var _m$21$3 = Symbol();
var _m$22$3 = Symbol();
var _m$23$3 = Symbol();
var _m$24$1 = Symbol();
var _m$25$1 = Symbol();
var _d$$14 = {
	get() {
		return (0, this[_m$$13])()?.status || "";
	},
	enumerable: true,
	configurable: true
};
function _P$$14(_p) {
	this[_m$$13] = _p;
	Object.defineProperty(this, "status", _d$$14);
}
_P$$14.prototype = Object.prototype;
var _d$2$13 = {
	get() {
		const session = this[_m$$13];
		const formatDateTime = this[_m$2$9];
		return memo(() => {
			return !!session()?.scheduledStart;
		})() ? formatDateTime(session().scheduledStart) : session()?.scheduledStart;
	},
	enumerable: true,
	configurable: true
};
var _d$3$11 = {
	get() {
		const params = this[_m$3$9];
		const session = this[_m$$13];
		var _v$30, _v$31, _v$32;
		return [
			(_v$30 = ssrHydrationKey(), _v$31 = () => {
				return `/families/${escape(params.id, true)}/sessions/${escape(params.sessionId, true)}/edit`;
			}, ssr(_tmpl$9$7, _v$30, _v$31)),
			(_v$32 = ssrHydrationKey(), ssr(_tmpl$10$7, _v$32)),
			SessionStatusBadge(new _P$$14(session))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$2$13(_p2, _p3, _p4, _p5) {
	this[_m$$13] = _p2;
	this[_m$2$9] = _p3;
	this[_m$3$9] = _p4;
	this.title = _p5;
	Object.defineProperty(this, "description", _d$2$13);
	Object.defineProperty(this, "actions", _d$3$11);
}
_P$2$13.prototype = Object.prototype;
var _d$4$9 = {
	get() {
		return (0, this[_m$$13])();
	},
	enumerable: true,
	configurable: true
};
function _P$3$10(_p6, _p7) {
	this[_m$$13] = _p6;
	Object.defineProperty(this, "each", _d$4$9);
	this.children = _p7;
}
_P$3$10.prototype = Object.prototype;
var _d$5$8 = {
	get() {
		return (0, this[_m$$13])();
	},
	enumerable: true,
	configurable: true
};
var _d$6$7 = {
	get() {
		var _v$50 = ssrHydrationKey();
		return ssr(_tmpl$17$4, _v$50, ssrStyleProperties("color:", "var(--color-text-muted)", "margin:", 0));
	},
	enumerable: true,
	configurable: true
};
var _d$7$7 = {
	get() {
		const allPeople = this[_m$2$9];
		const dropOffSubmission = this[_m$3$9];
		const params = this[_m$4$8];
		var _v$43 = ssrHydrationKey(), _v$45 = escape(For(new _P$3$10(allPeople, (member) => {
			var _v$51 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
				return [`${escape(member.firstName, true)} ${escape(member.lastName, true)}`, ssrOption(`${member.firstName} ${member.lastName}`)];
			}, 2), _v$54 = scope(() => {
				return escape(member.firstName);
			}), _v$55 = scope(() => {
				return escape(member.lastName);
			}), _v$56 = scope(() => {
				return escape(member.relationship);
			});
			return ssr(_tmpl$18$3, _v$51, _g$2, _g$2, _v$54, _v$55, _v$56);
		}))), _g$ = ssrGroup(() => {
			return [ssrAttribute("disabled", escape(dropOffSubmission.pending, true)), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", dropOffSubmission.pending ? "not-allowed" : "pointer", "font-weight:", "600")];
		}, 2), _v$49 = () => {
			return dropOffSubmission.pending ? "Saving..." : "Save";
		}, _v$44 = () => {
			return ssrAttribute("value", escape(params.sessionId, true));
		}, _v$46 = () => {
			return ssrAttribute("value", escape(utcToDatetimeLocal(/* @__PURE__ */ new Date()), true));
		};
		return ssr(_tmpl$16$5, _v$43, ssrAttribute("action", escape(recordDropOff, true)), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "padding:", "1rem", "border-radius:", "4px"), _v$44, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), _v$45, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$46, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), _g$, _g$, _v$49, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer"));
	},
	enumerable: true,
	configurable: true
};
function _P$4$8(_p8, _p9, _p0, _p1) {
	this[_m$$13] = _p8;
	this[_m$2$9] = _p9;
	this[_m$3$9] = _p0;
	this[_m$4$8] = _p1;
	Object.defineProperty(this, "when", _d$5$8);
	Object.defineProperty(this, "fallback", _d$6$7);
	Object.defineProperty(this, "children", _d$7$7);
}
_P$4$8.prototype = Object.prototype;
var _d$8$7 = {
	get() {
		return (0, this[_m$$13])();
	},
	enumerable: true,
	configurable: true
};
function _P$5$7(_p10, _p11) {
	this[_m$$13] = _p10;
	Object.defineProperty(this, "each", _d$8$7);
	this.children = _p11;
}
_P$5$7.prototype = Object.prototype;
var _d$9$6 = {
	get() {
		return (0, this[_m$$13])();
	},
	enumerable: true,
	configurable: true
};
var _d$10$6 = {
	get() {
		var _v$68 = ssrHydrationKey();
		return ssr(_tmpl$17$4, _v$68, ssrStyleProperties("color:", "var(--color-text-muted)", "margin:", 0));
	},
	enumerable: true,
	configurable: true
};
var _d$11$5 = {
	get() {
		const allPeople = this[_m$2$9];
		const pickUpSubmission = this[_m$3$9];
		const params = this[_m$4$8];
		var _v$61 = ssrHydrationKey(), _v$63 = escape(For(new _P$5$7(allPeople, (member) => {
			var _v$69 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
				return [`${escape(member.firstName, true)} ${escape(member.lastName, true)}`, ssrOption(`${member.firstName} ${member.lastName}`)];
			}, 2), _v$72 = scope(() => {
				return escape(member.firstName);
			}), _v$73 = scope(() => {
				return escape(member.lastName);
			}), _v$74 = scope(() => {
				return escape(member.relationship);
			});
			return ssr(_tmpl$18$3, _v$69, _g$4, _g$4, _v$72, _v$73, _v$74);
		}))), _g$3 = ssrGroup(() => {
			return [ssrAttribute("disabled", escape(pickUpSubmission.pending, true)), ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", pickUpSubmission.pending ? "not-allowed" : "pointer", "font-weight:", "600")];
		}, 2), _v$67 = () => {
			return pickUpSubmission.pending ? "Saving..." : "Save";
		}, _v$62 = () => {
			return ssrAttribute("value", escape(params.sessionId, true));
		}, _v$64 = () => {
			return ssrAttribute("value", escape(utcToDatetimeLocal(/* @__PURE__ */ new Date()), true));
		};
		return ssr(_tmpl$21$2, _v$61, ssrAttribute("action", escape(recordPickUp, true)), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "padding:", "1rem", "border-radius:", "4px"), _v$62, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), _v$63, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$64, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), _g$3, _g$3, _v$67, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer"));
	},
	enumerable: true,
	configurable: true
};
function _P$6$7(_p12, _p13, _p14, _p15) {
	this[_m$$13] = _p12;
	this[_m$2$9] = _p13;
	this[_m$3$9] = _p14;
	this[_m$4$8] = _p15;
	Object.defineProperty(this, "when", _d$9$6);
	Object.defineProperty(this, "fallback", _d$10$6);
	Object.defineProperty(this, "children", _d$11$5);
}
_P$6$7.prototype = Object.prototype;
var _d$12$5 = {
	get() {
		return (0, this[_m$$13])();
	},
	enumerable: true,
	configurable: true
};
function _P$7$7(_p16, _p17) {
	this[_m$$13] = _p16;
	Object.defineProperty(this, "each", _d$12$5);
	this.children = _p17;
}
_P$7$7.prototype = Object.prototype;
var _d$13$4 = {
	get() {
		return (0, this[_m$$13])();
	},
	enumerable: true,
	configurable: true
};
function _P$8$6(_p18, _p19) {
	this[_m$$13] = _p18;
	Object.defineProperty(this, "each", _d$13$4);
	this.children = _p19;
}
_P$8$6.prototype = Object.prototype;
var _d$14$4 = {
	get() {
		const session = this[_m$$13];
		const params = this[_m$2$9];
		const formatDateTime = this[_m$3$9];
		const formatTime = this[_m$4$8];
		const showDropOffForm = this[_m$5$7];
		const allPeople = this[_m$6$7];
		const dropOffSubmission = this[_m$7$6];
		const showPickUpForm = this[_m$8$6];
		const pickUpSubmission = this[_m$9$6];
		const editingMeals = this[_m$10$6];
		const updateSessionSubmission = this[_m$11$4];
		const breakfastCount = this[_m$12$4];
		const morningSnackCount = this[_m$13$3];
		const lunchCount = this[_m$14$3];
		const afternoonSnackCount = this[_m$15$3];
		const dinnerCount = this[_m$16$3];
		const reports = this[_m$17$3];
		const getSeverityColor = this[_m$18$3];
		const expenses = this[_m$19$3];
		const expenseTotal = this[_m$20$3];
		const showExpenseForm = this[_m$21$3];
		const editingExpenseId = this[_m$22$3];
		const expenseSubmission = this[_m$23$3];
		const updateExpenseSubmission = this[_m$24$1];
		const deleteExpenseSubmission = this[_m$25$1];
		return memo(() => {
			var _v$, _v$2, _v$3, _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12, _v$13, _v$14, _v$15, _v$16, _v$17, _v$18, _v$19, _v$20, _v$21, _v$22, _v$23, _v$24, _v$25, _v$26, _v$27, _v$28, _v$29;
			return memo(() => {
				return !!session();
			})() ? [
				(_v$ = ssrHydrationKey(), _v$2 = () => {
					return `/families/${escape(params.id, true)}`;
				}, ssr(_tmpl$$11, _v$, _v$2)),
				PageHeader(new _P$2$13(session, formatDateTime, params, "Care Session")),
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
						}), ssr(_tmpl$11$7, _v$33, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$34)) : void 0;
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
						}), ssr(_tmpl$12$7, _v$35, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$36)) : void 0;
					};
				})()), _v$9 = scope((() => {
					var _c$5 = memo(() => {
						return !!session()?.notes;
					});
					return () => {
						var _v$37, _v$38;
						return _c$5() ? (_v$37 = ssrHydrationKey(), _v$38 = scope(() => {
							return escape(session()?.notes);
						}), ssr(_tmpl$13$7, _v$37, ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperties("margin:", "0.25rem 0 0 0", "color:", "var(--color-text-muted)"), _v$38)) : void 0;
					};
				})()), ssr(_tmpl$2$10, _v$3, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "margin-bottom:", "1rem", "color:", "var(--color-text)"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(250px, 1fr))", "gap:", "1rem"), ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$4, _v$5, _v$6, ssrStyleProperty("color:", "var(--color-text)"), ssrStyleProperty("margin:", "0.25rem 0 0 0"), _v$7, _v$8, _v$9)),
				(_v$10 = ssrHydrationKey(), _v$11 = scope((() => {
					var _c$6 = memo(() => {
						return !!(!session()?.dropOffTime && !showDropOffForm());
					});
					return () => {
						var _v$39;
						return _c$6() ? (_v$39 = ssrHydrationKey(), ssr(_tmpl$14$6, _v$39, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "font-size:", "0.875rem"))) : void 0;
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
						}), ssr(_tmpl$15$5, _v$40, ssrStyleProperties("background-color:", "#f0fff4", "padding:", "1rem", "border-radius:", "4px", "border:", "1px solid #c6f6d5"), ssrStyleProperty("margin-bottom:", "0.5rem"), ssrStyleProperty("color:", "#276749"), ssrStyleProperty("color:", "var(--color-text)"), _v$41, ssrStyleProperty("color:", "#276749"), ssrStyleProperty("color:", "var(--color-text)"), _v$42)) : escape(Show(new _P$4$8(showDropOffForm, allPeople, dropOffSubmission, params)));
					};
				})()), ssr(_tmpl$3$10, _v$10, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$11, _v$12)),
				(_v$13 = ssrHydrationKey(), _v$14 = scope((() => {
					var _c$8 = memo(() => {
						return !!(!session()?.pickUpTime && !showPickUpForm());
					});
					return () => {
						var _v$57;
						return _c$8() ? (_v$57 = ssrHydrationKey(), ssr(_tmpl$19$3, _v$57, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-primary)", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "font-size:", "0.875rem"))) : void 0;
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
						}), ssr(_tmpl$20$3, _v$58, ssrStyleProperties("background-color:", "#ebf8ff", "padding:", "1rem", "border-radius:", "4px", "border:", "1px solid var(--wa-color-brand-fill-normal)"), ssrStyleProperty("margin-bottom:", "0.5rem"), ssrStyleProperty("color:", "#2c5282"), ssrStyleProperty("color:", "var(--color-text)"), _v$59, ssrStyleProperty("color:", "#2c5282"), ssrStyleProperty("color:", "var(--color-text)"), _v$60)) : escape(Show(new _P$6$7(showPickUpForm, allPeople, pickUpSubmission, params)));
					};
				})()), ssr(_tmpl$4$9, _v$13, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$14, _v$15)),
				(_v$16 = ssrHydrationKey(), _v$17 = scope((() => {
					var _c$10 = memo(() => {
						return !editingMeals();
					});
					return () => {
						var _v$75;
						return _c$10() ? (_v$75 = ssrHydrationKey(), ssr(_tmpl$22$2, _v$75, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "font-size:", "0.875rem"))) : void 0;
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
						}, ssr(_tmpl$23$2, _v$76, ssrAttribute("action", escape(updateCareSession, true)), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "padding:", "1rem", "border-radius:", "4px"), _v$77, _v$78, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(150px, 1fr))", "gap:", "1rem", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$79, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$80, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$81, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$82, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$83, ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem", "justify-content:", "flex-end"), _g$5, _g$5, _v$86, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer"))) : (_v$87 = ssrHydrationKey(), _v$88 = scope(() => {
							return escape(session()?.breakfastCount || 0);
						}), _v$89 = scope(() => {
							return escape(session()?.morningSnackCount || 0);
						}), _v$90 = scope(() => {
							return escape(session()?.lunchCount || 0);
						}), _v$91 = scope(() => {
							return escape(session()?.afternoonSnackCount || 0);
						}), _v$92 = scope(() => {
							return escape(session()?.dinnerCount || 0);
						}), ssr(_tmpl$24$2, _v$87, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(150px, 1fr))", "gap:", "1rem"), ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$88, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$89, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$90, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$91, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$92));
					};
				})()), ssr(_tmpl$5$9, _v$16, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$17, _v$18)),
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
						return _c$12() ? (_v$93 = ssrHydrationKey(), _v$94 = escape(For(new _P$7$7(reports, (report) => {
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
									return _c$19() ? (_v$106 = ssrHydrationKey(), ssr(_tmpl$28$2, _v$106, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "4px", "background-color:", "#fef3c7", "color:", "#92400e", "font-size:", "0.75rem", "font-weight:", "600"))) : void 0;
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
									}), ssr(_tmpl$29$2, _v$107, ssrStyleProperties("margin-top:", "0.5rem", "padding-top:", "0.5rem", "border-top:", "1px solid var(--color-border)"), ssrStyleProperties("color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin:", "0.25rem 0 0 0"), _v$108)) : void 0;
								};
							})());
							return ssr(_tmpl$27$2, _v$96, ssrStyleProperties("padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "margin-bottom:", "0.5rem"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", 0), _v$97, _v$98, _v$99, _v$100, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$101, ssrStyleProperties("color:", "var(--color-text)", "margin-bottom:", "0.5rem"), _v$102, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$103, _v$104, _v$105);
						}))), ssr(_tmpl$25$2, _v$93, ssrStyleProperties("display:", "grid", "gap:", "1rem"), _v$94)) : (_v$95 = ssrHydrationKey(), ssr(_tmpl$26$2, _v$95, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
					};
				})()), ssr(_tmpl$6$8, _v$19, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$20, _v$21, _v$22)),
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
						}), ssr(_tmpl$30$2, _v$109, ssrStyleProperties("margin:", "0.25rem 0 0 0", "color:", "var(--color-text-muted)", "font-size:", "0.875rem"), ssrStyleProperty("color:", "var(--color-text)"), _v$110)) : void 0;
					};
				})()), _v$26 = scope((() => {
					var _c$14 = memo(() => {
						return !!(!showExpenseForm() && editingExpenseId() === null);
					});
					return () => {
						var _v$111;
						return _c$14() ? (_v$111 = ssrHydrationKey(), ssr(_tmpl$31$2, _v$111, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "#48bb78", "color:", "white", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "font-size:", "0.875rem"))) : void 0;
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
								}, ssr(_tmpl$33$2, _v$119, _v$120)) : void 0;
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
						}, ssr(_tmpl$32$2, _v$112, _v$113, ssrStyleProperties("background-color:", "var(--color-surface-muted)", "padding:", "1rem", "border-radius:", "4px", "margin-bottom:", "1rem"), _v$114, _v$115, ssrStyleProperties("display:", "grid", "grid-template-columns:", "2fr 1fr 1fr", "gap:", "1rem", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px"), ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("width:", "100%", "padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-family:", "inherit"), ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), _g$6, _g$6, _v$118, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer"))) : void 0;
					};
				})()), _v$28 = scope((() => {
					var _c$16 = memo(() => {
						return !!expenses()?.length;
					});
					return () => {
						var _v$121, _v$122, _v$123;
						return _c$16() ? (_v$121 = ssrHydrationKey(), _v$122 = escape(For(new _P$8$6(expenses, (expense) => {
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
									}), ssr(_tmpl$36$1, _v$132, ssrStyleProperties("padding:", "0.125rem 0.5rem", "border-radius:", "4px", "background-color:", "#e6fffa", "color:", "#234e52", "font-size:", "0.75rem", "font-weight:", "600"), _v$133)) : escape(expense.category);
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
							return ssr(_tmpl$35$2, _v$124, ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "flex-start", "padding:", "1rem", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "background-color:", "var(--color-surface-muted)"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.25rem"), ssrStyleProperty("color:", "var(--color-text)"), _v$125, _v$126, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$127, _v$128, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "1rem"), ssrStyleProperty("text-align:", "right"), ssrStyleProperties("font-size:", "1.125rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$129, ssrStyleProperties("display:", "flex", "gap:", "0.5rem"), ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.75rem"), ssrAttribute("action", escape(deleteExpense, true)), ssrStyleProperty("display:", "inline"), _v$130, _v$131);
						}))), ssr(_tmpl$25$2, _v$121, ssrStyleProperties("display:", "grid", "gap:", "0.75rem"), _v$122)) : (_v$123 = ssrHydrationKey(), ssr(_tmpl$34$2, _v$123, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
					};
				})()), ssr(_tmpl$7$8, _v$23, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "color:", "var(--color-text)", "margin:", 0), _v$24, _v$25, _v$26, _v$27, _v$28))
			] : (_v$29 = ssrHydrationKey(), ssr(_tmpl$8$7, _v$29, ssrStyleProperties("text-align:", "center", "padding:", "var(--wa-space-2xl)")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$9$5(_p20, _p21, _p22, _p23, _p24, _p25, _p26, _p27, _p28, _p29, _p30, _p31, _p32, _p33, _p34, _p35, _p36, _p37, _p38, _p39, _p40, _p41, _p42, _p43, _p44) {
	this[_m$$13] = _p20;
	this[_m$2$9] = _p21;
	this[_m$3$9] = _p22;
	this[_m$4$8] = _p23;
	this[_m$5$7] = _p24;
	this[_m$6$7] = _p25;
	this[_m$7$6] = _p26;
	this[_m$8$6] = _p27;
	this[_m$9$6] = _p28;
	this[_m$10$6] = _p29;
	this[_m$11$4] = _p30;
	this[_m$12$4] = _p31;
	this[_m$13$3] = _p32;
	this[_m$14$3] = _p33;
	this[_m$15$3] = _p34;
	this[_m$16$3] = _p35;
	this[_m$17$3] = _p36;
	this[_m$18$3] = _p37;
	this[_m$19$3] = _p38;
	this[_m$20$3] = _p39;
	this[_m$21$3] = _p40;
	this[_m$22$3] = _p41;
	this[_m$23$3] = _p42;
	this[_m$24$1] = _p43;
	this[_m$25$1] = _p44;
	Object.defineProperty(this, "children", _d$14$4);
}
_P$9$5.prototype = Object.prototype;
var route$13 = {
	preload({ params }) {
		if (params.sessionId) {
			getCareSession(params.sessionId);
			getSessionReports(params.sessionId);
			getSessionExpenses(params.sessionId);
			getSessionExpenseTotal(params.sessionId);
			if (params.id) getFamilyMembers(params.id);
		}
	},
	info: { ssr: false }
};
// src/routes/families/index.tsx?pick=route&lang.tsx
var _tmpl$$10 = [
	"<div",
	" class=\"wa-stack wa-gap-m\"><a href=\"/\" class=\"wa-body-s wa-color-text-quiet\"",
	">&#8592; Back to Dashboard</a><!--$-->",
	"<!--/--></div>"
];
var _tmpl$2$9 = [
	"<div",
	" class=\"wa-cluster wa-gap-xs\"><wa-button",
	"",
	">Families</wa-button><wa-button",
	"",
	">All Children</wa-button></div>"
];
var _tmpl$3$9 = [
	"<a",
	" href=\"/families/new\"",
	"><wa-button variant=\"brand\" appearance=\"filled\">+ Add New Family</wa-button></a>"
];
var _tmpl$4$8 = [
	"<a",
	" href=\"/families\"",
	"><wa-button variant=\"brand\" appearance=\"filled\">+ Add Child (via Families)</wa-button></a>"
];
var _tmpl$5$8 = [
	"<div",
	" style=\"",
	"\">Loading families...</div>"
];
var _tmpl$6$7 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Last</th><th style=\"",
	"\">Parents</th><th style=\"",
	"\">Children Names</th><th style=\"",
	"\">Amount Owed</th><th style=\"",
	"\">Watched Since</th><th style=\"",
	"\">Actions</th></tr></thead><tbody>",
	"</tbody></table></div></div>"
];
var _tmpl$7$7 = [
	"<tr",
	" style=\"",
	"\" tabindex=\"0\" role=\"link\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div style=\"",
	"\" data-dropdown-container><button data-dropdown-button style=\"",
	"\">Actions<span style=\"",
	"\">&#9660;</span></button><!--$-->",
	"<!--/--></div></td></tr>"
];
var _tmpl$8$6 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></a>"
];
var _tmpl$9$6 = [
	"<span",
	"",
	"",
	"> (allergy)</span>"
];
var _tmpl$10$6 = [
	"<span",
	" style=\"",
	"\">None</span>"
];
var _tmpl$11$6 = [
	"<span",
	" style=\"",
	"\">",
	"</span>"
];
var _tmpl$12$6 = [
	"<span",
	" style=\"",
	"\">$0.00</span>"
];
var _tmpl$13$6 = [
	"<div",
	" style=\"",
	"\">(<!--$-->",
	"<!--/--> unpaid)</div>"
];
var _tmpl$14$5 = [
	"<div",
	" data-dropdown-menu style=\"",
	"\"><a href=\"",
	"\" style=\"",
	"\"",
	"><span>&#128065;&#65039;</span><span>View</span></a><a href=\"",
	"\" style=\"",
	"\"",
	"><span>&#9999;&#65039;</span><span>Edit</span></a><wa-button variant=\"danger\" appearance=\"plain\" style=\"",
	"\">&#128465;&#65039; Delete</wa-button></div>"
];
var _tmpl$15$4 = [
	"<div",
	" style=\"",
	"\">Loading children...</div>"
];
var _tmpl$16$4 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><table style=\"",
	"\"><thead><tr style=\"",
	"\"><th style=\"",
	"\">Last</th><th style=\"",
	"\">First</th><th style=\"",
	"\">Age/Birthday</th><th style=\"",
	"\">Gender</th><th style=\"",
	"\">Watched Since</th><th style=\"",
	"\">Actions</th></tr></thead><tbody>",
	"</tbody></table></div></div>"
];
var _tmpl$17$3 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div style=\"",
	"\"><span>",
	"</span><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></td><td style=\"",
	"\"><!--$-->",
	"<!--/--> (<!--$-->",
	"<!--/-->)</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><div style=\"",
	"\" data-dropdown-container><button data-dropdown-button style=\"",
	"\">Actions<span style=\"",
	"\">&#9660;</span></button><!--$-->",
	"<!--/--></div></td></tr>"
];
var _tmpl$18$2 = [
	"<span",
	" style=\"",
	"\" title=\"Has allergies\">&#9888;&#65039;</span>"
];
var _tmpl$19$2 = [
	"<span",
	" style=\"",
	"\" title=\"Has medications\">&#128138;</span>"
];
var _tmpl$20$2 = [
	"<span",
	" style=\"",
	"\" title=\"Has special needs\">&#9855;</span>"
];
var _lk$$3 = { href: "/" };
var _lk$2$2 = { href: "/families/new" };
var _lk$3$2 = { href: "/families" };
var _m$$12 = Symbol();
var _m$2$8 = Symbol();
var _m$3$8 = Symbol();
var _m$4$7 = Symbol();
var _m$5$6 = Symbol();
var _m$6$6 = Symbol();
var _m$7$5 = Symbol();
var _m$8$5 = Symbol();
var _m$9$5 = Symbol();
var _m$10$5 = Symbol();
var _d$$13 = {
	get() {
		return (0, this[_m$$12])() === "families";
	},
	enumerable: true,
	configurable: true
};
var _d$2$12 = {
	get() {
		var _v$9 = ssrHydrationKey();
		return ssr(_tmpl$4$8, _v$9, ssrLinkClaim(_lk$3$2));
	},
	enumerable: true,
	configurable: true
};
var _d$3$10 = {
	get() {
		var _v$8 = ssrHydrationKey();
		return ssr(_tmpl$3$9, _v$8, ssrLinkClaim(_lk$2$2));
	},
	enumerable: true,
	configurable: true
};
function _P$$13(_p) {
	this[_m$$12] = _p;
	Object.defineProperty(this, "when", _d$$13);
	Object.defineProperty(this, "fallback", _d$2$12);
	Object.defineProperty(this, "children", _d$3$10);
}
_P$$13.prototype = Object.prototype;
var _d$4$8 = {
	get() {
		return (0, this[_m$$12])() === "families" ? "Manage Families" : "All Children";
	},
	enumerable: true,
	configurable: true
};
var _d$5$7 = {
	get() {
		const view = this[_m$$12];
		return Show(new _P$$13(view));
	},
	enumerable: true,
	configurable: true
};
function _P$2$12(_p2) {
	this[_m$$12] = _p2;
	Object.defineProperty(this, "title", _d$4$8);
	Object.defineProperty(this, "actions", _d$5$7);
}
_P$2$12.prototype = Object.prototype;
var _d$6$6 = {
	get() {
		return (0, this[_m$$12])() === "families" ? "Search name, email, phone, city, or child" : "Search name, family, allergies, or school";
	},
	enumerable: true,
	configurable: true
};
var _d$7$6 = {
	get() {
		const view = this[_m$$12];
		const families = this[_m$2$8];
		return memo(() => {
			return view() === "children";
		})() ? families() ?? [] : void 0;
	},
	enumerable: true,
	configurable: true
};
var _d$8$6 = {
	get() {
		return (0, this[_m$$12])() === "families" ? FAMILY_SORTS : CHILD_SORTS;
	},
	enumerable: true,
	configurable: true
};
var _d$9$5 = {
	get() {
		const view = this[_m$$12];
		const list = this[_m$3$8];
		return memo(() => {
			return !!(view() === "families" ? FAMILY_SORTS : CHILD_SORTS).some((option) => option.value === list.sort());
		})() ? list.sort() : "name";
	},
	enumerable: true,
	configurable: true
};
var _d$10$5 = {
	get() {
		const view = this[_m$$12];
		const families = this[_m$2$8];
		const children = this[_m$4$7];
		return memo(() => {
			return view() === "families";
		})() ? families()?.length ?? 0 : children()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$11$4 = {
	get() {
		const view = this[_m$$12];
		const filteredFamilies = this[_m$5$6];
		const filteredChildren = this[_m$6$6];
		return memo(() => {
			return view() === "families";
		})() ? filteredFamilies().length : filteredChildren().length;
	},
	enumerable: true,
	configurable: true
};
function _P$3$9(_p3, _p4, _p5, _p6, _p7, _p8, _p9) {
	this[_m$$12] = _p3;
	this[_m$2$8] = _p4;
	this[_m$3$8] = _p5;
	this[_m$4$7] = _p6;
	this[_m$5$6] = _p7;
	this[_m$6$6] = _p8;
	this.query = _p9;
	Object.defineProperty(this, "searchPlaceholder", _d$6$6);
	Object.defineProperty(this, "families", _d$7$6);
	Object.defineProperty(this, "sortOptions", _d$8$6);
	Object.defineProperty(this, "sortValue", _d$9$5);
	Object.defineProperty(this, "total", _d$10$5);
	Object.defineProperty(this, "visible", _d$11$4);
}
_P$3$9.prototype = Object.prototype;
var _d$12$4 = {
	get() {
		return this[_m$$12].children;
	},
	enumerable: true,
	configurable: true
};
function _P$4$7(_p0, _p1) {
	this[_m$$12] = _p0;
	Object.defineProperty(this, "each", _d$12$4);
	this.children = _p1;
}
_P$4$7.prototype = Object.prototype;
var _d$13$3 = {
	get() {
		const openDropdown = this[_m$$12];
		const family = this[_m$2$8];
		const dropdownPosition = this[_m$3$8];
		return memo(() => {
			return openDropdown() === family.id;
		})() && dropdownPosition();
	},
	enumerable: true,
	configurable: true
};
function _P$5$6(_p10, _p11, _p12, _p13) {
	this[_m$$12] = _p10;
	this[_m$2$8] = _p11;
	this[_m$3$8] = _p12;
	Object.defineProperty(this, "when", _d$13$3);
	this.children = _p13;
}
_P$5$6.prototype = Object.prototype;
var _d$14$3 = {
	get() {
		return (0, this[_m$$12])();
	},
	enumerable: true,
	configurable: true
};
function _P$6$6(_p14, _p15) {
	this[_m$$12] = _p14;
	Object.defineProperty(this, "each", _d$14$3);
	this.children = _p15;
}
_P$6$6.prototype = Object.prototype;
var _d$15$3 = {
	get() {
		return ((0, this[_m$$12])()?.length ?? 0) === 0 ? "No families yet. Add a family to get started." : "No families match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$16$3 = {
	get() {
		const families = this[_m$$12];
		const list = this[_m$2$8];
		return (families()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$7$6(_p16, _p17, _p18) {
	this[_m$$12] = _p16;
	this[_m$2$8] = _p17;
	Object.defineProperty(this, "message", _d$15$3);
	Object.defineProperty(this, "actionLabel", _d$16$3);
	this.onAction = _p18;
}
_P$7$6.prototype = Object.prototype;
var _d$17$3 = {
	get() {
		return (0, this[_m$$12])() === "families";
	},
	enumerable: true,
	configurable: true
};
var _d$18$3 = {
	get() {
		const families = this[_m$2$8];
		const filteredFamilies = this[_m$3$8];
		const formatDate = this[_m$4$7];
		const openDropdown = this[_m$5$6];
		const dropdownPosition = this[_m$6$6];
		const list = this[_m$7$5];
		return memo(() => {
			var _v$10;
			return memo(() => {
				return !!families();
			})() ? memo(() => {
				var _v$11, _v$12;
				return memo(() => {
					return !!filteredFamilies()?.length;
				})() ? (_v$11 = ssrHydrationKey(), _v$12 = escape(For(new _P$6$6(filteredFamilies, (family, index) => {
					var _v$13 = ssrHydrationKey(), _v$14 = () => {
						return ssrStyleProperties("borderBottom:", "1px solid var(--color-border)", "cursor:", "pointer", "transition:", "background-color 0.2s", "background-color:", index() % 2 === 0 ? "var(--color-surface)" : "var(--color-surface-muted)");
					}, _v$15 = scope(() => {
						return escape(family.familyName);
					}), _v$16 = scope(() => {
						return escape(formatParentNames(family.parentFirstName, family.parentLastName, family.familyMembers));
					}), _v$17 = escape(For(new _P$4$7(family, (child) => {
						var _lv$, _v$22 = ssrHydrationKey(), _v$23 = () => {
							return escape(_lv$ = `/families/${family.id}/children/${child.id}`, true);
						}, _v$24 = () => {
							return ssrLinkClaim({ href: _lv$ });
						}, _v$25 = scope(() => {
							return escape(child.firstName);
						}), _v$26 = scope(() => {
							return escape(child.lastName);
						}), _v$27 = scope((() => {
							var _c$3 = memo(() => {
								return !!child.allergies;
							});
							return () => {
								var _v$28, _g$2;
								return _c$3() ? (_v$28 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
									return [ssrAttribute("aria-label", escape(allergyLabel(child.allergies), true)), ssrAttribute("title", escape(allergyLabel(child.allergies), true))];
								}, 2), ssr(_tmpl$9$6, _v$28, _g$2, _g$2)) : escape(child.allergies);
							};
						})());
						return ssr(_tmpl$8$6, _v$22, _v$23, ssrStyleProperties("color:", "var(--color-primary)", "text-decoration:", "none", "font-size:", "0.8125rem"), _v$24, _v$25, _v$26, _v$27);
					}))), _v$18 = scope((() => {
						var _c$ = memo(() => {
							return !!(!family.children || family.children.length === 0);
						});
						return () => {
							var _v$31;
							return _c$() ? (_v$31 = ssrHydrationKey(), ssr(_tmpl$10$6, _v$31, ssrStyleProperties("color:", "var(--color-text-subtle)", "font-size:", "0.8125rem"))) : escape(!family.children || family.children.length === 0);
						};
					})()), _v$19 = scope((() => {
						var _c$2 = memo(() => {
							return family.amountOwed !== void 0;
						});
						return () => {
							var _v$32, _v$33, _v$34, _v$35;
							return _c$2() ? escape([(_v$32 = ssrHydrationKey(), _v$33 = () => {
								return ssrStyleProperties("font-weight:", "700", "color:", Number(moneyDisplay(family.amountOwed)) > 0 ? "#c53030" : "#276749");
							}, _v$34 = scope(() => {
								return escape(formatMoneyDisplay(family.amountOwed));
							}), ssr(_tmpl$11$6, _v$32, _v$33, _v$34)), memo(() => {
								var _v$36, _v$37;
								return memo(() => {
									return family.unpaidSessionCount > 0;
								})() && (_v$36 = ssrHydrationKey(), _v$37 = scope(() => {
									return escape(family.unpaidSessionCount);
								}), ssr(_tmpl$13$6, _v$36, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.75rem", "margin-top:", "0.125rem"), _v$37));
							})]) : (_v$35 = ssrHydrationKey(), ssr(_tmpl$12$6, _v$35, ssrStyleProperty("color:", "var(--color-text-subtle)")));
						};
					})()), _v$20 = scope(() => {
						return escape(formatDate(family.createdAt));
					}), _v$21 = escape(Show(new _P$5$6(openDropdown, family, dropdownPosition, (pos) => {
						var _lv$2, _lv$3, _v$38 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
							return [ssrStyleProperties("position:", "fixed", "top:", `${escape(pos().top, true)}px`, "right:", `${escape(pos().right, true)}px`, "background-color:", "var(--color-surface)", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "box-shadow:", "0 4px 6px rgba(0, 0, 0, 0.1)", "z-index:", 1e3, "min-width:", "120px"), escape(_lv$2 = `/families/${family.id}`, true)];
						}, 2), _g$3 = ssrGroup(() => {
							return [ssrLinkClaim({ href: _lv$2 }), escape(_lv$3 = `/families/${family.id}/edit`, true)];
						}, 2), _v$43 = () => {
							return ssrLinkClaim({ href: _lv$3 });
						};
						return ssr(_tmpl$14$5, _v$38, _g$4, _g$4, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem 0.75rem", "color:", "var(--color-text)", "text-decoration:", "none", "font-size:", "0.875rem", "transition:", "background-color 0.2s"), _g$3, _g$3, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem 0.75rem", "color:", "var(--color-text)", "text-decoration:", "none", "font-size:", "0.875rem", "transition:", "background-color 0.2s"), _v$43, ssrStyleProperties("width:", "100%", "justify-content:", "flex-start"));
					})));
					return ssr(_tmpl$7$7, _v$13, _v$14, ssrStyleProperties("padding:", "0.75rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$15, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$16, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("display:", "flex", "flex-wrap:", "wrap", "gap:", "0.25rem"), _v$17, _v$18, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-size:", "0.875rem"), _v$19, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$20, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center"), ssrStyleProperties("position:", "relative", "display:", "inline-block"), ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.75rem", "display:", "flex", "align-items:", "center", "gap:", "0.25rem"), ssrStyleProperty("font-size:", "0.625rem"), _v$21);
				}))), ssr(_tmpl$6$7, _v$11, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "borderBottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$12)) : EmptyState(new _P$7$6(families, list, () => list.clearFilters()));
			}) : (_v$10 = ssrHydrationKey(), ssr(_tmpl$5$8, _v$10, ssrStyleProperties("text-align:", "center", "padding:", "2rem")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$8$5(_p19, _p20, _p21, _p22, _p23, _p24, _p25) {
	this[_m$$12] = _p19;
	this[_m$2$8] = _p20;
	this[_m$3$8] = _p21;
	this[_m$4$7] = _p22;
	this[_m$5$6] = _p23;
	this[_m$6$6] = _p24;
	this[_m$7$5] = _p25;
	Object.defineProperty(this, "when", _d$17$3);
	Object.defineProperty(this, "children", _d$18$3);
}
_P$8$5.prototype = Object.prototype;
var _d$19$3 = {
	get() {
		const openDropdown = this[_m$$12];
		const child = this[_m$2$8];
		const dropdownPosition = this[_m$3$8];
		return memo(() => {
			return openDropdown() === child.id;
		})() && dropdownPosition();
	},
	enumerable: true,
	configurable: true
};
function _P$9$4(_p26, _p27, _p28, _p29) {
	this[_m$$12] = _p26;
	this[_m$2$8] = _p27;
	this[_m$3$8] = _p28;
	Object.defineProperty(this, "when", _d$19$3);
	this.children = _p29;
}
_P$9$4.prototype = Object.prototype;
var _d$20$3 = {
	get() {
		return (0, this[_m$$12])();
	},
	enumerable: true,
	configurable: true
};
function _P$10$3(_p30, _p31) {
	this[_m$$12] = _p30;
	Object.defineProperty(this, "each", _d$20$3);
	this.children = _p31;
}
_P$10$3.prototype = Object.prototype;
var _d$21$3 = {
	get() {
		return ((0, this[_m$$12])()?.length ?? 0) === 0 ? "No children yet. Add children from a family." : "No children match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$22$3 = {
	get() {
		const children = this[_m$$12];
		const list = this[_m$2$8];
		return (children()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$11$3(_p32, _p33, _p34) {
	this[_m$$12] = _p32;
	this[_m$2$8] = _p33;
	Object.defineProperty(this, "message", _d$21$3);
	Object.defineProperty(this, "actionLabel", _d$22$3);
	this.onAction = _p34;
}
_P$11$3.prototype = Object.prototype;
var _d$23$3 = {
	get() {
		return (0, this[_m$$12])() === "children";
	},
	enumerable: true,
	configurable: true
};
var _d$24$2 = {
	get() {
		const children = this[_m$2$8];
		const filteredChildren = this[_m$3$8];
		const calculateAge = this[_m$4$7];
		const formatDate = this[_m$5$6];
		const openDropdown = this[_m$6$6];
		const dropdownPosition = this[_m$7$5];
		const list = this[_m$8$5];
		return memo(() => {
			var _v$44;
			return memo(() => {
				return !!children();
			})() ? memo(() => {
				var _v$45, _v$46;
				return memo(() => {
					return !!filteredChildren()?.length;
				})() ? (_v$45 = ssrHydrationKey(), _v$46 = escape(For(new _P$10$3(filteredChildren, (child, index) => {
					var _v$47 = ssrHydrationKey(), _v$48 = () => {
						return ssrStyleProperties("borderBottom:", "1px solid var(--color-border)", "cursor:", "pointer", "transition:", "background-color 0.2s", "background-color:", index() % 2 === 0 ? "var(--color-surface)" : "var(--color-surface-muted)");
					}, _v$49 = scope(() => {
						return escape(child.lastName);
					}), _v$50 = scope(() => {
						return escape(child.firstName);
					}), _v$51 = scope((() => {
						var _c$4 = memo(() => {
							return !!child.allergies;
						});
						return () => {
							var _v$59;
							return _c$4() ? (_v$59 = ssrHydrationKey(), ssr(_tmpl$18$2, _v$59, ssrStyleProperty("color:", "#c53030"))) : void 0;
						};
					})()), _v$52 = scope((() => {
						var _c$5 = memo(() => {
							return !!child.medications;
						});
						return () => {
							var _v$60;
							return _c$5() ? (_v$60 = ssrHydrationKey(), ssr(_tmpl$19$2, _v$60, ssrStyleProperty("color:", "#7c2d12"))) : void 0;
						};
					})()), _v$53 = scope((() => {
						var _c$6 = memo(() => {
							return !!child.specialNeeds;
						});
						return () => {
							var _v$61;
							return _c$6() ? (_v$61 = ssrHydrationKey(), ssr(_tmpl$20$2, _v$61, ssrStyleProperty("color:", "#2c5282"))) : void 0;
						};
					})()), _v$54 = scope(() => {
						return escape(calculateAge(child.dateOfBirth));
					}), _v$55 = scope(() => {
						return escape(formatDate(child.dateOfBirth));
					}), _v$56 = scope(() => {
						return escape(child.gender?.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase()) || "-");
					}), _v$57 = scope(() => {
						return escape(formatDate(child.createdAt));
					}), _v$58 = escape(Show(new _P$9$4(openDropdown, child, dropdownPosition, (pos) => {
						var _lv$4, _lv$5, _v$62 = ssrHydrationKey(), _g$6 = ssrGroup(() => {
							return [ssrStyleProperties("position:", "fixed", "top:", `${escape(pos().top, true)}px`, "right:", `${escape(pos().right, true)}px`, "background-color:", "var(--color-surface)", "border:", "1px solid var(--color-border)", "border-radius:", "4px", "box-shadow:", "0 4px 6px rgba(0, 0, 0, 0.1)", "z-index:", 1e3, "min-width:", "120px"), escape(_lv$4 = `/families/${child.familyId}/children/${child.id}`, true)];
						}, 2), _g$5 = ssrGroup(() => {
							return [ssrLinkClaim({ href: _lv$4 }), escape(_lv$5 = `/families/${child.familyId}/children/${child.id}/edit`, true)];
						}, 2), _v$67 = () => {
							return ssrLinkClaim({ href: _lv$5 });
						};
						return ssr(_tmpl$14$5, _v$62, _g$6, _g$6, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem 0.75rem", "color:", "var(--color-text)", "text-decoration:", "none", "font-size:", "0.875rem", "transition:", "background-color 0.2s"), _g$5, _g$5, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "padding:", "0.5rem 0.75rem", "color:", "var(--color-text)", "text-decoration:", "none", "font-size:", "0.875rem", "transition:", "background-color 0.2s"), _v$67, ssrStyleProperties("width:", "100%", "justify-content:", "flex-start"));
					})));
					return ssr(_tmpl$17$3, _v$47, _v$48, ssrStyleProperties("padding:", "0.75rem", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$49, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.25rem"), _v$50, _v$51, _v$52, _v$53, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$54, _v$55, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$56, ssrStyleProperties("padding:", "0.75rem", "color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$57, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center"), ssrStyleProperties("position:", "relative", "display:", "inline-block"), ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", "var(--color-hover)", "color:", "var(--color-text)", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "cursor:", "pointer", "font-size:", "0.75rem", "display:", "flex", "align-items:", "center", "gap:", "0.25rem"), ssrStyleProperty("font-size:", "0.625rem"), _v$58);
				}))), ssr(_tmpl$16$4, _v$45, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "borderBottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$46)) : EmptyState(new _P$11$3(children, list, () => list.clearFilters()));
			}) : (_v$44 = ssrHydrationKey(), ssr(_tmpl$15$4, _v$44, ssrStyleProperties("text-align:", "center", "padding:", "2rem")));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$12$3(_p35, _p36, _p37, _p38, _p39, _p40, _p41, _p42) {
	this[_m$$12] = _p35;
	this[_m$2$8] = _p36;
	this[_m$3$8] = _p37;
	this[_m$4$7] = _p38;
	this[_m$5$6] = _p39;
	this[_m$6$6] = _p40;
	this[_m$7$5] = _p41;
	this[_m$8$5] = _p42;
	Object.defineProperty(this, "when", _d$23$3);
	Object.defineProperty(this, "children", _d$24$2);
}
_P$12$3.prototype = Object.prototype;
var _d$25$2 = {
	get() {
		const view = this[_m$$12];
		const families = this[_m$2$8];
		const list = this[_m$3$8];
		const children = this[_m$4$7];
		const filteredFamilies = this[_m$5$6];
		const filteredChildren = this[_m$6$6];
		const formatDate = this[_m$7$5];
		const openDropdown = this[_m$8$5];
		const dropdownPosition = this[_m$9$5];
		const calculateAge = this[_m$10$5];
		var _v$, _v$2, _v$3, _g$;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = escape(PageHeader(new _P$2$12(view))), ssr(_tmpl$$10, _v$, ssrLinkClaim(_lk$$3), _v$2)),
			(_v$3 = ssrHydrationKey(), _g$ = ssrGroup(() => {
				return [
					ssrAttribute("appearance", view() === "families" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "families" ? "brand" : "neutral"),
					ssrAttribute("appearance", view() === "children" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "children" ? "brand" : "neutral")
				];
			}, 4), ssr(_tmpl$2$9, _v$3, _g$, _g$, _g$, _g$)),
			ListToolbar(new _P$3$9(view, families, list, children, filteredFamilies, filteredChildren, list)),
			Show(new _P$8$5(view, families, filteredFamilies, formatDate, openDropdown, dropdownPosition, list)),
			Show(new _P$12$3(view, children, filteredChildren, calculateAge, formatDate, openDropdown, dropdownPosition, list))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$13$3(_p43, _p44, _p45, _p46, _p47, _p48, _p49, _p50, _p51, _p52) {
	this[_m$$12] = _p43;
	this[_m$2$8] = _p44;
	this[_m$3$8] = _p45;
	this[_m$4$7] = _p46;
	this[_m$5$6] = _p47;
	this[_m$6$6] = _p48;
	this[_m$7$5] = _p49;
	this[_m$8$5] = _p50;
	this[_m$9$5] = _p51;
	this[_m$10$5] = _p52;
	Object.defineProperty(this, "children", _d$25$2);
}
_P$13$3.prototype = Object.prototype;
var route$12 = { preload() {
	getFamilies();
	getAllChildren();
} };
var FAMILY_SORTS = [
	{
		value: "name",
		label: "Name"
	},
	{
		value: "children",
		label: "Children"
	},
	{
		value: "owed",
		label: "Amount owed"
	},
	{
		value: "since",
		label: "Watched since"
	}
];
var CHILD_SORTS = [
	{
		value: "name",
		label: "Name"
	},
	{
		value: "birthday",
		label: "Birthday"
	},
	{
		value: "family",
		label: "Family"
	}
];
// src/lib/stats.ts
var serverFunction_1$5 = registerServerReference("getStatsForPeriod-8847209d", async (period) => {
	await requireOwner();
	const now = /* @__PURE__ */ new Date();
	let startDate;
	let endDate = new Date(now);
	endDate.setHours(23, 59, 59, 999);
	switch (period) {
		case "lastWeek": {
			const lastWeekStart = new Date(now);
			lastWeekStart.setDate(now.getDate() - now.getDay() - 6);
			lastWeekStart.setHours(0, 0, 0, 0);
			startDate = lastWeekStart;
			const lastWeekEnd = new Date(lastWeekStart);
			lastWeekEnd.setDate(lastWeekStart.getDate() + 6);
			endDate = lastWeekEnd;
			endDate.setHours(23, 59, 59, 999);
			break;
		}
		case "thisWeek": {
			const thisWeekStart = new Date(now);
			thisWeekStart.setDate(now.getDate() - now.getDay() + 1);
			thisWeekStart.setHours(0, 0, 0, 0);
			startDate = thisWeekStart;
			const thisWeekEnd = new Date(thisWeekStart);
			thisWeekEnd.setDate(thisWeekStart.getDate() + 6);
			endDate = thisWeekEnd;
			endDate.setHours(23, 59, 59, 999);
			break;
		}
		case "month":
			startDate = new Date(now.getFullYear(), now.getMonth(), 1);
			startDate.setHours(0, 0, 0, 0);
			endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
			break;
		case "ytd":
			startDate = new Date(now.getFullYear(), 0, 1);
			startDate.setHours(0, 0, 0, 0);
	}
	const sessions = await live(db.careSession).where((session) => session.scheduledStart.gte(startDate)).where((session) => session.scheduledStart.lte(endDate)).where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"])).include("expenses", (expenses) => expenses.select("amount")).all();
	const hours = sessions.reduce((total, session) => {
		return total + calculateHours(new Date(session.scheduledStart), new Date(session.scheduledEnd));
	}, 0);
	const moneyAmounts = [];
	for (const session of sessions) {
		const sessionAmount = calculateSessionCost(calculateHours(new Date(session.scheduledStart), new Date(session.scheduledEnd)), session.hourlyRate || 0);
		moneyAmounts.push(sessionAmount);
		const expenseTotal = sumMoney((session.expenses || []).map((exp) => exp.amount));
		if (isPositiveMoney(expenseTotal)) moneyAmounts.push(expenseTotal);
	}
	return {
		hours,
		money: roundMoney(sumMoney(moneyAmounts)),
		period
	};
});
var getStatsForPeriod = query(createServerReference(serverFunction_1$5), "stats-for-period");
var serverFunction_2$5 = registerServerReference("getWeeklyStats-8847209d", async () => {
	await requireOwner();
	const now = /* @__PURE__ */ new Date();
	const thisWeekStart = new Date(now);
	thisWeekStart.setDate(now.getDate() - now.getDay() + 1);
	thisWeekStart.setHours(0, 0, 0, 0);
	const thisWeekEnd = new Date(thisWeekStart);
	thisWeekEnd.setDate(thisWeekStart.getDate() + 6);
	thisWeekEnd.setHours(23, 59, 59, 999);
	const lastWeekStart = new Date(thisWeekStart);
	lastWeekStart.setDate(thisWeekStart.getDate() - 7);
	const lastWeekEnd = new Date(thisWeekEnd);
	lastWeekEnd.setDate(thisWeekEnd.getDate() - 7);
	const thisWeekSessions = await live(db.careSession).where((session) => session.scheduledStart.gte(thisWeekStart)).where((session) => session.scheduledStart.lte(thisWeekEnd)).where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"])).include("expenses", (expenses) => expenses.select("amount")).all();
	const lastWeekSessions = await live(db.careSession).where((session) => session.scheduledStart.gte(lastWeekStart)).where((session) => session.scheduledStart.lte(lastWeekEnd)).where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"])).include("expenses", (expenses) => expenses.select("amount")).all();
	const calculateHours$1 = (sessions) => {
		return sessions.reduce((total, session) => {
			return total + calculateHours(new Date(session.scheduledStart), new Date(session.scheduledEnd));
		}, 0);
	};
	const calculateMoney = (sessions) => {
		const moneyAmounts = [];
		for (const session of sessions) {
			const sessionAmount = calculateSessionCost(calculateHours(new Date(session.scheduledStart), new Date(session.scheduledEnd)), session.hourlyRate || 0);
			moneyAmounts.push(sessionAmount);
			const expenseTotal = sumMoney((session.expenses || []).map((exp) => exp.amount));
			if (isPositiveMoney(expenseTotal)) moneyAmounts.push(expenseTotal);
		}
		return roundMoney(sumMoney(moneyAmounts));
	};
	const thisWeekHours = calculateHours$1(thisWeekSessions);
	const lastWeekHours = calculateHours$1(lastWeekSessions);
	const thisWeekMoney = calculateMoney(thisWeekSessions);
	const lastWeekMoney = calculateMoney(lastWeekSessions);
	return {
		thisWeek: {
			hours: thisWeekHours,
			money: thisWeekMoney
		},
		lastWeek: {
			hours: lastWeekHours,
			money: lastWeekMoney
		}
	};
});
var getWeeklyStats = query(createServerReference(serverFunction_2$5), "weekly-stats");
var serverFunction_3$5 = registerServerReference("getDashboardStats-8847209d", async () => {
	await requireOwner();
	const now = /* @__PURE__ */ new Date();
	const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
	const thisMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
	const activeFamiliesCount = await countRows(live(db.family).where((family) => family.careSessions.some((session) => session.scheduledStart.gte(thisMonthStart))));
	const upcomingDate = /* @__PURE__ */ new Date();
	upcomingDate.setDate(upcomingDate.getDate() + 7);
	const upcomingSessionsCount = await countRows(live(db.careSession).where((session) => session.scheduledStart.gte(now)).where((session) => session.scheduledStart.lte(upcomingDate)).where((session) => session.status.neq("CANCELLED")));
	const unpaidSessionsCount = await countRows(live(db.careSession).where({ isConfirmed: true }).where((session) => session.status.in([
		"SCHEDULED",
		"IN_PROGRESS",
		"COMPLETED"
	])).where((session) => session.payments.none({ status: "PAID" })));
	const thisMonthSessions = await live(db.careSession).where((session) => session.scheduledStart.gte(thisMonthStart)).where((session) => session.scheduledStart.lte(thisMonthEnd)).where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"])).all();
	const thisMonthHours = thisMonthSessions.reduce((total, session) => {
		return total + calculateHours(new Date(session.scheduledStart), new Date(session.scheduledEnd));
	}, 0);
	const thisMonthSessionsWithExpenses = await live(db.careSession).where((session) => session.scheduledStart.gte(thisMonthStart)).where((session) => session.scheduledStart.lte(thisMonthEnd)).where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"])).include("expenses", (expenses) => expenses.select("amount")).all();
	const thisMonthMoneyAmounts = [];
	for (const session of thisMonthSessionsWithExpenses) {
		const sessionAmount = calculateSessionCost(calculateHours(new Date(session.scheduledStart), new Date(session.scheduledEnd)), session.hourlyRate || 0);
		thisMonthMoneyAmounts.push(sessionAmount);
		const expenseTotal = sumMoney((session.expenses || []).map((exp) => exp.amount));
		if (isPositiveMoney(expenseTotal)) thisMonthMoneyAmounts.push(expenseTotal);
	}
	const thisMonthMoney = roundMoney(sumMoney(thisMonthMoneyAmounts));
	const sessionsWithRates = thisMonthSessions.filter((s) => isPositiveMoney(s.hourlyRate));
	return {
		activeFamilies: activeFamiliesCount,
		upcomingSessions: upcomingSessionsCount,
		unpaidSessions: unpaidSessionsCount,
		thisMonthHours,
		thisMonthMoney,
		averageHourlyRate: sessionsWithRates.length > 0 ? toDecimal(sumMoney(sessionsWithRates.map((s) => s.hourlyRate)).dividedBy(sessionsWithRates.length)).toNumber() : 0
	};
});
var getDashboardStats = query(createServerReference(serverFunction_3$5), "dashboard-stats");
// src/routes/index.tsx?pick=route&lang.tsx
var _tmpl$$9 = [
	"<wa-callout",
	" variant=\"brand\">View your family&apos;s schedule, sessions, and updates on the <a href=\"",
	"\"",
	">family page</a>.</wa-callout>"
];
var _tmpl$2$8 = [
	"<wa-card",
	" style=\"",
	"\"><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><wa-button appearance=\"outlined\" size=\"small\">&#8592;</wa-button><h3 class=\"wa-heading-s\" style=\"",
	"\">",
	"</h3><wa-button appearance=\"outlined\" size=\"small\">&#8594;</wa-button></div><div class=\"calendar-grid\"><div class=\"calendar-grid-inner\" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div></wa-card>"
];
var _tmpl$3$8 = [
	"<div",
	" class=\"wa-grid wa-gap-m grid-responsive\" style=\"",
	"\"><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Yesterday</h2><wa-badge variant=\"neutral\" appearance=\"filled-outlined\" pill>",
	"</wa-badge></div><!--$-->",
	"<!--/--></wa-card><wa-card style=\"",
	"\"><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Today</h2><wa-badge variant=\"brand\" appearance=\"filled-outlined\" pill>",
	"</wa-badge></div><!--$-->",
	"<!--/--></wa-card><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Tomorrow</h2><wa-badge variant=\"neutral\" appearance=\"filled-outlined\" pill>",
	"</wa-badge></div><!--$-->",
	"<!--/--></wa-card></div>"
];
var _tmpl$4$7 = [
	"<div",
	" class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><div class=\"wa-heading-m\">Hours</div><div class=\"wa-cluster wa-gap-xs\"><wa-button size=\"small\"",
	"",
	">Last Week</wa-button><wa-button size=\"small\"",
	"",
	">Week</wa-button><wa-button size=\"small\"",
	"",
	">Month</wa-button><wa-button size=\"small\"",
	"",
	">YTD</wa-button></div></div><!--$-->",
	"<!--/--></wa-card><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><div class=\"wa-heading-m\">Money</div><div class=\"wa-cluster wa-gap-xs\"><wa-button size=\"small\"",
	"",
	">Last Week</wa-button><wa-button size=\"small\"",
	"",
	">Week</wa-button><wa-button size=\"small\"",
	"",
	">Month</wa-button><wa-button size=\"small\"",
	"",
	">YTD</wa-button></div></div><!--$-->",
	"<!--/--></wa-card></div>"
];
var _tmpl$5$7 = [
	"<div",
	" class=\"wa-grid wa-gap-m\" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><wa-card><div class=\"wa-body-s wa-color-text-quiet\">Upcoming Sessions</div><div class=\"wa-heading-xl\" style=\"",
	"\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\">Next 7 days</div></wa-card><!--$-->",
	"<!--/--></div>"
];
var _tmpl$6$6 = [
	"<div",
	" class=\"wa-grid wa-gap-m grid-responsive\" style=\"",
	"\"><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Upcoming Sessions</h2><a href=\"/schedule\"",
	">View All &#8594;</a></div><!--$-->",
	"<!--/--></wa-card><wa-card><div class=\"wa-flank wa-gap-s\" style=\"",
	"\"><h2 class=\"wa-heading-m\">Recent Incidents & Reports</h2><a href=\"/reports/activity\"",
	">View All &#8594;</a></div><!--$-->",
	"<!--/--></wa-card></div>"
];
var _tmpl$7$6 = [
	"<form",
	"",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"recurrence\" value=\"ONCE\"><input type=\"hidden\" name=\"timezoneOffset\"",
	"><!--$-->",
	"<!--/--><wa-select label=\"Family *\" name=\"familyId\" required",
	"><wa-option value>Select a family...</wa-option><!--$-->",
	"<!--/--></wa-select><!--$-->",
	"<!--/--><wa-input label=\"Date *\" name=\"startDate\" type=\"date\" required",
	"></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Start Time *\" name=\"startTime\" type=\"time\" required",
	"></wa-input><wa-input label=\"End Time *\" name=\"endTime\" type=\"time\" required></wa-input></div><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button type=\"button\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"success\" appearance=\"filled\"",
	">",
	"</wa-button></div></form>"
];
var _tmpl$8$5 = ["<wa-button", " variant=\"success\" appearance=\"filled\">+ Add Care Session</wa-button>"];
var _tmpl$9$5 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$10$5 = [
	"<button",
	" style=\"",
	"\">",
	"</button>"
];
var _tmpl$11$5 = [
	"<p",
	" style=\"",
	"\">No sessions</p>"
];
var _tmpl$12$5 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></div><div style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></a>"
];
var _tmpl$13$5 = [
	"<div",
	" class=\"wa-heading-xl\">",
	"</div>"
];
var _tmpl$14$4 = [
	"<div",
	" class=\"wa-heading-xl\" style=\"",
	"\">",
	"</div>"
];
var _tmpl$15$3 = [
	"<wa-card",
	"><div class=\"wa-body-s wa-color-text-quiet\">Hours This Month</div><div class=\"wa-heading-xl\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\"><!--$-->",
	"<!--/--> earned</div></wa-card>"
];
var _tmpl$16$3 = [
	"<wa-card",
	"><div class=\"wa-body-s wa-color-text-quiet\">Care Hours This Month</div><div class=\"wa-heading-xl\">",
	"</div></wa-card>"
];
var _tmpl$17$2 = [
	"<a",
	" href=\"/payments?queue=unpaid\" style=\"",
	"\"",
	"><wa-card><div class=\"wa-body-s wa-color-text-quiet\">Unpaid Sessions</div><div class=\"wa-heading-xl\" style=\"",
	"\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\">View unpaid sessions</div></wa-card></a>"
];
var _tmpl$18$1 = [
	"<wa-card",
	"><div class=\"wa-body-s wa-color-text-quiet\">Active Families</div><div class=\"wa-heading-xl\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\">This month</div></wa-card>"
];
var _tmpl$19$1 = [
	"<wa-card",
	"><div class=\"wa-body-s wa-color-text-quiet\">Avg Hourly Rate</div><div class=\"wa-heading-xl\">",
	"</div><div class=\"wa-body-s wa-color-text-quiet\">This month</div></wa-card>"
];
var _tmpl$20$1 = [
	"<div",
	" style=\"",
	"\">Loading...</div>"
];
var _tmpl$21$1 = [
	"<div",
	" style=\"",
	"\">No upcoming sessions scheduled</div>"
];
var _tmpl$22$1 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><div style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><h3 class=\"wa-heading-s\">",
	"</h3><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\">",
	"</div></div></div></a>"
];
var _tmpl$23$1 = ["<wa-badge", " variant=\"success\" appearance=\"filled-outlined\" pill>&#10003; Confirmed</wa-badge>"];
var _tmpl$24$1 = [
	"<div",
	" style=\"",
	"\">No recent incidents or reports</div>"
];
var _tmpl$25$1 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><div style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><span style=\"",
	"\">",
	"</span><h3 style=\"",
	"\">",
	"</h3><span style=\"",
	"\">",
	"</span><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--> &#8226; <!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\">",
	"</div></div></div></a>"
];
var _tmpl$26$1 = [
	"<span",
	" style=\"",
	"\">Follow-up Needed</span>"
];
var _tmpl$27$1 = [
	"<wa-select",
	" label=\"Service *\" name=\"serviceId\" required",
	">",
	"</wa-select>"
];
var _tmpl$28$1 = [
	"<p",
	" class=\"wa-body-s wa-color-text-quiet\">No services assigned to this family. <a href=\"",
	"\"",
	">Assign services</a> to default this selection.</p>"
];
var _tmpl$29$1 = ["<div", " class=\"wa-color-text-quiet\">Loading services...</div>"];
var _tmpl$30$1 = ["<wa-option", " value>Select a service...</wa-option>"];
var _tmpl$31$1 = [
	"<wa-option",
	"",
	"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></wa-option>"
];
var _tmpl$32$1 = [
	"<wa-option",
	"",
	">",
	"</wa-option>"
];
var _tmpl$33$1 = [
	"<div",
	" style=\"",
	"\"><label style=\"",
	"\">",
	"</label><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$34$1 = [
	"<label",
	" style=\"",
	"\"><input type=\"checkbox\" name=\"childIds\"",
	" style=\"",
	"\"><span><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></label>"
];
var _tmpl$35$1 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _lk$$2 = { href: "/schedule" };
var _lk$2$1 = { href: "/reports/activity" };
var _lk$3$1 = { href: "/payments?queue=unpaid" };
var _m$$11 = Symbol();
var _m$2$7 = Symbol();
var _m$3$7 = Symbol();
var _m$4$6 = Symbol();
var _m$5$5 = Symbol();
var _m$6$5 = Symbol();
var _m$7$4 = Symbol();
var _m$8$4 = Symbol();
var _m$9$4 = Symbol();
var _m$10$4 = Symbol();
var _m$11$3 = Symbol();
var _m$12$3 = Symbol();
var _m$13$2 = Symbol();
var _m$14$2 = Symbol();
var _m$15$2 = Symbol();
var _m$16$2 = Symbol();
var _m$17$2 = Symbol();
var _m$18$2 = Symbol();
var _m$19$2 = Symbol();
var _m$20$2 = Symbol();
var _m$21$2 = Symbol();
var _m$22$2 = Symbol();
var _m$23$2 = Symbol();
var _m$24 = Symbol();
var _m$25 = Symbol();
var _m$26 = Symbol();
var _d$$12 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
var _d$2$11 = {
	get() {
		var _v$53 = ssrHydrationKey();
		return ssr(_tmpl$8$5, _v$53);
	},
	enumerable: true,
	configurable: true
};
function _P$$12(_p) {
	this[_m$$11] = _p;
	Object.defineProperty(this, "when", _d$$12);
	Object.defineProperty(this, "children", _d$2$11);
}
_P$$12.prototype = Object.prototype;
var _d$3$9 = {
	get() {
		const user = this[_m$$11];
		return memo(() => {
			return !!user();
		})() ? `Welcome back, ${user()?.firstName || user()?.username}` : void 0;
	},
	enumerable: true,
	configurable: true
};
var _d$4$7 = {
	get() {
		const isOwner = this[_m$2$7];
		return Show(new _P$$12(isOwner));
	},
	enumerable: true,
	configurable: true
};
function _P$2$11(_p2, _p3, _p4) {
	this[_m$$11] = _p2;
	this[_m$2$7] = _p3;
	this.title = _p4;
	Object.defineProperty(this, "description", _d$3$9);
	Object.defineProperty(this, "actions", _d$4$7);
}
_P$2$11.prototype = Object.prototype;
var _d$5$6 = {
	get() {
		const user = this[_m$$11];
		const isOwner = this[_m$2$7];
		return memo(() => {
			return !!(user() && !isOwner());
		})() ? user().familyId : user() && !isOwner();
	},
	enumerable: true,
	configurable: true
};
var _d$6$5 = {
	get() {
		const user = this[_m$$11];
		var _v$ = ssrHydrationKey(), _g$ = ssrGroup(() => {
			return [escape(_lv$ = `/families/${user().familyId}`, true), ssrLinkClaim({ href: _lv$ })];
		}, 2), _lv$;
		return ssr(_tmpl$$9, _v$, _g$, _g$);
	},
	enumerable: true,
	configurable: true
};
function _P$3$8(_p5, _p6) {
	this[_m$$11] = _p5;
	this[_m$2$7] = _p6;
	Object.defineProperty(this, "when", _d$5$6);
	Object.defineProperty(this, "children", _d$6$5);
}
_P$3$8.prototype = Object.prototype;
var _d$7$5 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
function _P$4$6(_p7, _p8) {
	this[_m$$11] = _p7;
	Object.defineProperty(this, "each", _d$7$5);
	this.children = _p8;
}
_P$4$6.prototype = Object.prototype;
var _d$8$5 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
function _P$5$5(_p9, _p0) {
	this[_m$$11] = _p9;
	Object.defineProperty(this, "each", _d$8$5);
	this.children = _p0;
}
_P$5$5.prototype = Object.prototype;
var _d$9$4 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
function _P$6$5(_p1, _p10) {
	this[_m$$11] = _p1;
	Object.defineProperty(this, "each", _d$9$4);
	this.children = _p10;
}
_P$6$5.prototype = Object.prototype;
var _d$10$4 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
function _P$7$5(_p11, _p12) {
	this[_m$$11] = _p11;
	Object.defineProperty(this, "each", _d$10$4);
	this.children = _p12;
}
_P$7$5.prototype = Object.prototype;
var _d$11$3 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
var _d$12$3 = {
	get() {
		const hoursPeriod = this[_m$2$7];
		const hoursStats = this[_m$3$7];
		const moneyPeriod = this[_m$4$6];
		const moneyStats = this[_m$5$5];
		var _v$15 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
			return [
				ssrAttribute("appearance", hoursPeriod() === "lastWeek" ? "filled" : "outlined"),
				ssrAttribute("variant", hoursPeriod() === "lastWeek" ? "brand" : "neutral"),
				ssrAttribute("appearance", hoursPeriod() === "thisWeek" ? "filled" : "outlined"),
				ssrAttribute("variant", hoursPeriod() === "thisWeek" ? "brand" : "neutral"),
				ssrAttribute("appearance", hoursPeriod() === "month" ? "filled" : "outlined"),
				ssrAttribute("variant", hoursPeriod() === "month" ? "brand" : "neutral"),
				ssrAttribute("appearance", hoursPeriod() === "ytd" ? "filled" : "outlined"),
				ssrAttribute("variant", hoursPeriod() === "ytd" ? "brand" : "neutral")
			];
		}, 8), _v$24 = scope((() => {
			var _c$4 = memo(() => {
				return !!hoursStats();
			});
			return () => {
				var _v$92, _v$93;
				return _c$4() ? (_v$92 = ssrHydrationKey(), _v$93 = scope(() => {
					return escape(hoursDisplay(hoursStats()?.hours));
				}), ssr(_tmpl$13$5, _v$92, _v$93)) : void 0;
			};
		})()), _g$2 = ssrGroup(() => {
			return [
				ssrAttribute("appearance", moneyPeriod() === "lastWeek" ? "filled" : "outlined"),
				ssrAttribute("variant", moneyPeriod() === "lastWeek" ? "brand" : "neutral"),
				ssrAttribute("appearance", moneyPeriod() === "thisWeek" ? "filled" : "outlined"),
				ssrAttribute("variant", moneyPeriod() === "thisWeek" ? "brand" : "neutral"),
				ssrAttribute("appearance", moneyPeriod() === "month" ? "filled" : "outlined"),
				ssrAttribute("variant", moneyPeriod() === "month" ? "brand" : "neutral"),
				ssrAttribute("appearance", moneyPeriod() === "ytd" ? "filled" : "outlined"),
				ssrAttribute("variant", moneyPeriod() === "ytd" ? "brand" : "neutral")
			];
		}, 8), _v$33 = scope((() => {
			var _c$5 = memo(() => {
				return !!moneyStats();
			});
			return () => {
				var _v$94, _v$95;
				return _c$5() ? (_v$94 = ssrHydrationKey(), _v$95 = scope(() => {
					return escape(formatMoneyDisplay(moneyStats()?.money));
				}), ssr(_tmpl$14$4, _v$94, ssrStyleProperty("color:", "var(--wa-color-success-40)"), _v$95)) : void 0;
			};
		})());
		return ssr(_tmpl$4$7, _v$15, ssrStyleProperty("--min-column-size:", "280px"), ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), _g$3, _g$3, _g$3, _g$3, _g$3, _g$3, _g$3, _g$3, _v$24, ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), _g$2, _g$2, _g$2, _g$2, _g$2, _g$2, _g$2, _g$2, _v$33);
	},
	enumerable: true,
	configurable: true
};
function _P$8$4(_p13, _p14, _p15, _p16, _p17) {
	this[_m$$11] = _p13;
	this[_m$2$7] = _p14;
	this[_m$3$7] = _p15;
	this[_m$4$6] = _p16;
	this[_m$5$5] = _p17;
	Object.defineProperty(this, "when", _d$11$3);
	Object.defineProperty(this, "children", _d$12$3);
}
_P$8$4.prototype = Object.prototype;
var _d$13$2 = {
	get() {
		const dashboardStats = this[_m$$11];
		return Number(moneyDisplay(dashboardStats()?.averageHourlyRate)) > 0;
	},
	enumerable: true,
	configurable: true
};
var _d$14$2 = {
	get() {
		const dashboardStats = this[_m$$11];
		var _v$105 = ssrHydrationKey(), _v$106 = scope(() => {
			return escape(formatMoneyDisplay(dashboardStats()?.averageHourlyRate));
		});
		return ssr(_tmpl$19$1, _v$105, _v$106);
	},
	enumerable: true,
	configurable: true
};
function _P$9$3(_p18) {
	this[_m$$11] = _p18;
	Object.defineProperty(this, "when", _d$13$2);
	Object.defineProperty(this, "children", _d$14$2);
}
_P$9$3.prototype = Object.prototype;
var _d$15$2 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
var _d$16$2 = {
	get() {
		const isOwner = this[_m$2$7];
		const dashboardStats = this[_m$$11];
		var _v$34 = ssrHydrationKey(), _v$35 = scope((() => {
			var _c$6 = memo(() => {
				return !!isOwner();
			});
			return () => {
				var _v$96, _v$97, _v$98;
				return _c$6() ? (_v$96 = ssrHydrationKey(), _v$97 = scope(() => {
					return escape(hoursDisplay(dashboardStats()?.thisMonthHours));
				}), _v$98 = scope(() => {
					return escape(formatMoneyDisplay(dashboardStats()?.thisMonthMoney));
				}), ssr(_tmpl$15$3, _v$96, _v$97, _v$98)) : void 0;
			};
		})()), _v$36 = scope((() => {
			var _c$7 = memo(() => {
				return !isOwner();
			});
			return () => {
				var _v$99, _v$100;
				return _c$7() ? (_v$99 = ssrHydrationKey(), _v$100 = scope(() => {
					return escape(hoursDisplay(dashboardStats()?.thisMonthHours));
				}), ssr(_tmpl$16$3, _v$99, _v$100)) : void 0;
			};
		})()), _v$37 = scope(() => {
			return escape(dashboardStats()?.upcomingSessions || 0);
		}), _v$38 = scope((() => {
			var _c$8 = memo(() => {
				return !!isOwner();
			});
			return () => {
				var _v$101, _v$102, _v$103, _v$104;
				return _c$8() ? escape([
					(_v$101 = ssrHydrationKey(), _v$102 = scope(() => {
						return escape(dashboardStats()?.unpaidSessions || 0);
					}), ssr(_tmpl$17$2, _v$101, ssrStyleProperties("text-decoration:", "none", "color:", "inherit"), ssrLinkClaim(_lk$3$1), ssrStyleProperty("color:", "var(--wa-color-warning-40)"), _v$102)),
					(_v$103 = ssrHydrationKey(), _v$104 = scope(() => {
						return escape(dashboardStats()?.activeFamilies || 0);
					}), ssr(_tmpl$18$1, _v$103, _v$104)),
					Show(new _P$9$3(dashboardStats))
				]) : void 0;
			};
		})());
		return ssr(_tmpl$5$7, _v$34, ssrStyleProperty("--min-column-size:", "180px"), _v$35, _v$36, ssrStyleProperty("color:", "var(--wa-color-brand-50)"), _v$37, _v$38);
	},
	enumerable: true,
	configurable: true
};
function _P$10$2(_p19, _p20) {
	this[_m$$11] = _p19;
	this[_m$2$7] = _p20;
	Object.defineProperty(this, "when", _d$15$2);
	Object.defineProperty(this, "children", _d$16$2);
}
_P$10$2.prototype = Object.prototype;
var _d$17$2 = {
	get() {
		return this[_m$$11].status;
	},
	enumerable: true,
	configurable: true
};
function _P$11$2(_p21) {
	this[_m$$11] = _p21;
	Object.defineProperty(this, "status", _d$17$2);
}
_P$11$2.prototype = Object.prototype;
var _d$18$2 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
function _P$12$2(_p22, _p23) {
	this[_m$$11] = _p22;
	Object.defineProperty(this, "each", _d$18$2);
	this.children = _p23;
}
_P$12$2.prototype = Object.prototype;
var _d$19$2 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
function _P$13$2(_p24, _p25) {
	this[_m$$11] = _p24;
	Object.defineProperty(this, "each", _d$19$2);
	this.children = _p25;
}
_P$13$2.prototype = Object.prototype;
var _d$20$2 = {
	get() {
		return (0, this[_m$$11])()?.services || [];
	},
	enumerable: true,
	configurable: true
};
function _P$14$1(_p26, _p27) {
	this[_m$$11] = _p26;
	Object.defineProperty(this, "each", _d$20$2);
	this.children = _p27;
}
_P$14$1.prototype = Object.prototype;
var _d$21$2 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
function _P$15$1(_p28, _p29) {
	this[_m$$11] = _p28;
	Object.defineProperty(this, "each", _d$21$2);
	this.children = _p29;
}
_P$15$1.prototype = Object.prototype;
var _d$22$2 = {
	get() {
		const selectedFamilyId = this[_m$$11];
		const selectedFamily = this[_m$2$7];
		return memo(() => {
			return !!selectedFamilyId();
		})() ? !selectedFamily()?.services || selectedFamily().services.length === 0 : selectedFamilyId();
	},
	enumerable: true,
	configurable: true
};
var _d$23$2 = {
	get() {
		const selectedFamilyId = this[_m$$11];
		var _v$143 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
			return [escape(_lv$7 = `/families/${selectedFamilyId()}/edit`, true), ssrLinkClaim({ href: _lv$7 })];
		}, 2), _lv$7;
		return ssr(_tmpl$28$1, _v$143, _g$4, _g$4);
	},
	enumerable: true,
	configurable: true
};
function _P$16$1(_p30, _p31) {
	this[_m$$11] = _p30;
	this[_m$2$7] = _p31;
	Object.defineProperty(this, "when", _d$22$2);
	Object.defineProperty(this, "children", _d$23$2);
}
_P$16$1.prototype = Object.prototype;
var _d$24$1 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
function _P$17$1(_p32, _p33) {
	this[_m$$11] = _p32;
	Object.defineProperty(this, "each", _d$24$1);
	this.children = _p33;
}
_P$17$1.prototype = Object.prototype;
var _d$25$1 = {
	get() {
		const selectedFamilyId = this[_m$$11];
		const selectedFamily = this[_m$2$7];
		return (selectedFamilyId() && selectedFamily()).children;
	},
	enumerable: true,
	configurable: true
};
function _P$18$1(_p34, _p35, _p36) {
	this[_m$$11] = _p34;
	this[_m$2$7] = _p35;
	Object.defineProperty(this, "each", _d$25$1);
	this.children = _p36;
}
_P$18$1.prototype = Object.prototype;
var _d$26$1 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
var _d$27$1 = {
	get() {
		const services = this[_m$2$7];
		const serviceId = this[_m$3$7];
		const selectedFamily = this[_m$4$6];
		const selectedFamilyId = this[_m$5$5];
		const families = this[_m$6$5];
		const getCurrentDate = this[_m$7$4];
		const getCurrentTime = this[_m$8$4];
		const submission = this[_m$9$4];
		var _v$42 = ssrHydrationKey(), _v$44 = scope((() => {
			var _c$11 = memo(() => {
				return !!services();
			});
			return () => {
				var _v$140, _v$141, _v$142, _v$146;
				return _c$11() ? escape([(_v$140 = ssrHydrationKey(), _v$141 = () => {
					return ssrAttribute("value", escape(serviceId(), true));
				}, _v$142 = scope((() => {
					var _c$20 = memo(() => {
						return !!(selectedFamily()?.services && selectedFamily().services.length > 0);
					});
					return () => {
						var _v$147;
						return _c$20() ? escape(For(new _P$14$1(selectedFamily, (fs) => {
							var _v$148 = ssrHydrationKey(), _v$149 = () => {
								return ssrAttribute("value", escape(fs.service.id, true));
							}, _v$150 = scope(() => {
								return escape(fs.service.name);
							}), _v$151 = scope((() => {
								var _c$21 = memo(() => {
									return !!fs.service.defaultHourlyRate;
								});
								return () => {
									return _c$21() ? ` ($${escape(fs.service.defaultHourlyRate)}/hr${fs.service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(fs.service.defaultHourlyRate);
								};
							})());
							return ssr(_tmpl$31$1, _v$148, _v$149, _v$150, _v$151);
						}))) : escape([(_v$147 = ssrHydrationKey(), ssr(_tmpl$30$1, _v$147)), For(new _P$15$1(services, (service) => {
							var _v$152 = ssrHydrationKey(), _v$153 = () => {
								return ssrAttribute("value", escape(service.id, true));
							}, _v$154 = scope(() => {
								return escape(service.name);
							}), _v$155 = scope((() => {
								var _c$22 = memo(() => {
									return !!service.defaultHourlyRate;
								});
								return () => {
									return _c$22() ? ` ($${escape(service.defaultHourlyRate)}/hr${service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(service.defaultHourlyRate);
								};
							})());
							return ssr(_tmpl$31$1, _v$152, _v$153, _v$154, _v$155);
						}))]);
					};
				})()), ssr(_tmpl$27$1, _v$140, _v$141, _v$142)), Show(new _P$16$1(selectedFamilyId, selectedFamily))]) : (_v$146 = ssrHydrationKey(), ssr(_tmpl$29$1, _v$146));
			};
		})()), _v$45 = () => {
			return ssrAttribute("value", escape(selectedFamilyId(), true));
		}, _v$46 = escape(For(new _P$17$1(families, (family) => {
			var _v$156 = ssrHydrationKey(), _v$157 = () => {
				return ssrAttribute("value", escape(family.id, true));
			}, _v$158 = scope(() => {
				return escape(family.familyName);
			});
			return ssr(_tmpl$32$1, _v$156, _v$157, _v$158);
		}))), _v$47 = scope((() => {
			var _c$12 = memo(() => {
				return !!(selectedFamilyId() && selectedFamily());
			});
			return () => {
				return _c$12() ? escape(memo(() => {
					var _v$159, _v$160, _v$161;
					return memo(() => {
						return !!(() => {
							return !(services()?.find((s) => s.id === serviceId()))?.requiresChildren || (selectedFamilyId() && selectedFamily()).children.length > 0;
						})();
					})() ? (_v$159 = ssrHydrationKey(), _v$160 = scope(() => {
						return (() => {
							return (services()?.find((s) => s.id === serviceId()))?.requiresChildren ? "Children *" : "Student (optional)";
						})();
					}), _v$161 = escape(For(new _P$18$1(selectedFamilyId, selectedFamily, (child) => {
						var _v$162 = ssrHydrationKey(), _v$164 = scope(() => {
							return escape(child.firstName);
						}), _v$165 = scope(() => {
							return escape(child.lastName);
						}), _v$166 = scope(() => {
							return child.allergies && " ⚠️";
						}), _v$163 = () => {
							return ssrAttribute("value", escape(child.id, true));
						};
						return ssr(_tmpl$34$1, _v$162, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "cursor:", "pointer", "padding:", "0.5rem", "border-radius:", "4px", "transition:", "background-color 0.2s"), _v$163, ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), _v$164, _v$165, _v$166);
					}))), ssr(_tmpl$33$1, _v$159, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$160, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$161)) : void 0;
				})) : void 0;
			};
		})()), _v$48 = () => {
			return ssrAttribute("value", escape(getCurrentDate(), true));
		}, _v$49 = () => {
			return ssrAttribute("value", escape(getCurrentTime(), true));
		}, _v$50 = scope((() => {
			var _c$13 = memo(() => {
				return submission.result instanceof Error;
			});
			return () => {
				var _v$167, _v$168;
				return _c$13() ? (_v$167 = ssrHydrationKey(), _v$168 = scope(() => {
					return escape(submission.result.message);
				}), ssr(_tmpl$35$1, _v$167, _v$168)) : void 0;
			};
		})()), _v$51 = () => {
			return ssrAttribute("disabled", escape(submission.pending || void 0, true));
		}, _v$52 = () => {
			return submission.pending ? "Creating..." : "Create Session";
		}, _v$43 = () => {
			return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).getTimezoneOffset(), true) * -1);
		};
		return ssr(_tmpl$7$6, _v$42, ssrAttribute("action", escape(createCareSchedule, true)), _v$43, _v$44, _v$45, _v$46, _v$47, _v$48, ssrStyleProperty("--min-column-size:", "140px"), _v$49, _v$50, ssrStyleProperty("justify-content:", "flex-end"), _v$51, _v$52);
	},
	enumerable: true,
	configurable: true
};
function _P$19$1(_p37, _p38, _p39, _p40, _p41, _p42, _p43, _p44, _p45, _p46, _p47) {
	this[_m$$11] = _p37;
	this[_m$2$7] = _p38;
	this[_m$3$7] = _p39;
	this[_m$4$6] = _p40;
	this[_m$5$5] = _p41;
	this[_m$6$5] = _p42;
	this[_m$7$4] = _p43;
	this[_m$8$4] = _p44;
	this[_m$9$4] = _p45;
	Object.defineProperty(this, "open", _d$26$1);
	this.title = _p46;
	this.onClose = _p47;
	Object.defineProperty(this, "children", _d$27$1);
}
_P$19$1.prototype = Object.prototype;
var _d$28$1 = {
	get() {
		return (0, this[_m$$11])();
	},
	enumerable: true,
	configurable: true
};
var _d$29$1 = {
	get() {
		return Dialog(new _P$19$1(this[_m$2$7], this[_m$3$7], this[_m$4$6], this[_m$5$5], this[_m$6$5], this[_m$7$4], this[_m$8$4], this[_m$9$4], this[_m$10$4], "Quick Add Session", this[_m$11$3]));
	},
	enumerable: true,
	configurable: true
};
function _P$20$1(_p48, _p49, _p50, _p51, _p52, _p53, _p54, _p55, _p56, _p57, _p58) {
	this[_m$$11] = _p48;
	this[_m$2$7] = _p49;
	this[_m$3$7] = _p50;
	this[_m$4$6] = _p51;
	this[_m$5$5] = _p52;
	this[_m$6$5] = _p53;
	this[_m$7$4] = _p54;
	this[_m$8$4] = _p55;
	this[_m$9$4] = _p56;
	this[_m$10$4] = _p57;
	this[_m$11$3] = _p58;
	Object.defineProperty(this, "when", _d$28$1);
	Object.defineProperty(this, "children", _d$29$1);
}
_P$20$1.prototype = Object.prototype;
var _d$30$1 = {
	get() {
		const user = this[_m$$11];
		const isOwner = this[_m$2$7];
		const calendarMonth = this[_m$3$7];
		const getCalendarDays = this[_m$4$6];
		const isCurrentMonth = this[_m$5$5];
		const isToday = this[_m$6$5];
		const yesterdaySessions = this[_m$7$4];
		const todaySessions = this[_m$8$4];
		const tomorrowSessions = this[_m$9$4];
		const hoursPeriod = this[_m$10$4];
		const hoursStats = this[_m$11$3];
		const moneyPeriod = this[_m$12$3];
		const moneyStats = this[_m$13$2];
		const dashboardStats = this[_m$14$2];
		const upcomingSessions = this[_m$15$2];
		const recentIncidents = this[_m$16$2];
		const showQuickAddModal = this[_m$17$2];
		const services = this[_m$18$2];
		const serviceId = this[_m$19$2];
		const selectedFamily = this[_m$20$2];
		const selectedFamilyId = this[_m$21$2];
		const families = this[_m$22$2];
		const getCurrentDate = this[_m$23$2];
		const getCurrentTime = this[_m$24];
		const submission = this[_m$25];
		const handleCloseModal = this[_m$26];
		var _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12, _v$13, _v$14, _v$39, _v$40, _v$41;
		return [
			PageHeader(new _P$2$11(user, isOwner, "Dashboard")),
			Show(new _P$3$8(user, isOwner)),
			(_v$4 = ssrHydrationKey(), _v$5 = scope(() => {
				return escape(calendarMonth().toLocaleDateString("en-US", {
					month: "long",
					year: "numeric"
				}));
			}), _v$6 = escape(For({
				each: [
					"Sun",
					"Mon",
					"Tue",
					"Wed",
					"Thu",
					"Fri",
					"Sat"
				],
				children: (day) => {
					var _v$54 = ssrHydrationKey(), _v$55 = escape(day);
					return ssr(_tmpl$9$5, _v$54, ssrStyleProperties("padding:", "0.25rem", "text-align:", "center", "font-size:", "0.75rem", "font-weight:", "600", "color:", "var(--color-text-muted)"), _v$55);
				}
			})), _v$7 = escape(For(new _P$4$6(getCalendarDays, (day) => {
				const isCurrentMonthDay = isCurrentMonth(day);
				const isTodayDay = isToday(day);
				var _v$56 = ssrHydrationKey(), _v$57 = () => {
					return ssrStyleProperties("padding:", "0.5rem", "background-color:", isTodayDay ? "var(--wa-color-brand-fill-normal)" : isCurrentMonthDay ? "var(--color-surface)" : "var(--color-surface-muted)", "color:", isCurrentMonthDay ? "var(--color-text)" : "var(--color-text-subtle)", "border:", isTodayDay ? "2px solid var(--color-primary)" : "1px solid var(--color-border)", "border-radius:", "4px", "cursor:", isOwner() ? "pointer" : "default", "font-size:", "0.75rem", "font-weight:", isTodayDay ? "700" : "400", "transition:", "all 0.2s", "min-height:", "32px", "display:", "flex", "align-items:", "center", "justify-content:", "center");
				}, _v$58 = scope(() => {
					return escape(day.getDate());
				});
				return ssr(_tmpl$10$5, _v$56, _v$57, _v$58);
			}))), ssr(_tmpl$2$8, _v$4, ssrStyleProperty("max-width:", "350px"), ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), ssrStyleProperties("margin:", 0, "flex:", 1, "text-align:", "center"), _v$5, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)", "gap:", "0.25rem"), _v$6, _v$7)),
			(_v$8 = ssrHydrationKey(), _v$9 = scope(() => {
				return escape(yesterdaySessions()?.length || 0);
			}), _v$10 = scope((() => {
				var _c$ = memo(() => {
					return !!(yesterdaySessions() && yesterdaySessions().length > 0);
				});
				return () => {
					var _v$59, _v$60, _v$61;
					return _c$() ? (_v$59 = ssrHydrationKey(), _v$60 = escape(For(new _P$5$5(yesterdaySessions, (session) => {
						var _lv$2, _v$62 = ssrHydrationKey(), _v$63 = () => {
							return escape(_lv$2 = `/families/${session.family.id}/sessions/${session.id}`, true);
						}, _v$64 = () => {
							return ssrLinkClaim({ href: _lv$2 });
						}, _v$65 = scope(() => {
							return escape(session.family.familyName);
						}), _v$66 = scope(() => {
							return escape(formatTimeLocal(session.scheduledStart));
						}), _v$67 = scope(() => {
							return escape(formatTimeLocal(session.scheduledEnd));
						}), _v$68 = scope(() => {
							return escape(session.service.name);
						}), _v$69 = (() => {
							var _c$14 = memo(() => {
								return session.children.length > 0;
							});
							return () => {
								return _c$14() && ` • ${escape(session.children.length)} child${session.children.length > 1 ? "ren" : ""}`;
							};
						})();
						return ssr(_tmpl$12$5, _v$62, _v$63, ssrStyleProperties("padding:", "0.5rem 0.75rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)", "text-decoration:", "none", "color:", "inherit", "transition:", "all 0.2s"), _v$64, ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.125rem", "font-size:", "0.875rem"), _v$65, ssrStyleProperties("font-size:", "0.8125rem", "color:", "var(--color-text-muted)"), _v$66, _v$67, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "margin-top:", "0.125rem"), _v$68, _v$69);
					}))), ssr(_tmpl$9$5, _v$59, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.375rem"), _v$60)) : (_v$61 = ssrHydrationKey(), ssr(_tmpl$11$5, _v$61, ssrStyleProperties("color:", "var(--color-text-subtle)", "font-size:", "0.875rem", "text-align:", "center", "padding:", "0.75rem")));
				};
			})()), _v$11 = scope(() => {
				return escape(todaySessions()?.length || 0);
			}), _v$12 = scope((() => {
				var _c$2 = memo(() => {
					return !!(todaySessions() && todaySessions().length > 0);
				});
				return () => {
					var _v$70, _v$71, _v$72;
					return _c$2() ? (_v$70 = ssrHydrationKey(), _v$71 = escape(For(new _P$6$5(todaySessions, (session) => {
						var _lv$3, _v$73 = ssrHydrationKey(), _v$74 = () => {
							return escape(_lv$3 = `/families/${session.family.id}/sessions/${session.id}`, true);
						}, _v$75 = () => {
							return ssrLinkClaim({ href: _lv$3 });
						}, _v$76 = scope(() => {
							return escape(session.family.familyName);
						}), _v$77 = scope(() => {
							return escape(formatTimeLocal(session.scheduledStart));
						}), _v$78 = scope(() => {
							return escape(formatTimeLocal(session.scheduledEnd));
						}), _v$79 = scope(() => {
							return escape(session.service.name);
						}), _v$80 = (() => {
							var _c$15 = memo(() => {
								return session.children.length > 0;
							});
							return () => {
								return _c$15() && ` • ${escape(session.children.length)} child${session.children.length > 1 ? "ren" : ""}`;
							};
						})();
						return ssr(_tmpl$12$5, _v$73, _v$74, ssrStyleProperties("padding:", "0.5rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)", "text-decoration:", "none", "color:", "inherit", "transition:", "all 0.2s"), _v$75, ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.125rem", "font-size:", "0.875rem"), _v$76, ssrStyleProperties("font-size:", "0.8125rem", "color:", "var(--color-text-muted)"), _v$77, _v$78, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "margin-top:", "0.125rem"), _v$79, _v$80);
					}))), ssr(_tmpl$9$5, _v$70, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$71)) : (_v$72 = ssrHydrationKey(), ssr(_tmpl$11$5, _v$72, ssrStyleProperties("color:", "var(--color-text-subtle)", "font-size:", "0.875rem", "text-align:", "center", "padding:", "0.75rem")));
				};
			})()), _v$13 = scope(() => {
				return escape(tomorrowSessions()?.length || 0);
			}), _v$14 = scope((() => {
				var _c$3 = memo(() => {
					return !!(tomorrowSessions() && tomorrowSessions().length > 0);
				});
				return () => {
					var _v$81, _v$82, _v$83;
					return _c$3() ? (_v$81 = ssrHydrationKey(), _v$82 = escape(For(new _P$7$5(tomorrowSessions, (session) => {
						var _lv$4, _v$84 = ssrHydrationKey(), _v$85 = () => {
							return escape(_lv$4 = `/families/${session.family.id}/sessions/${session.id}`, true);
						}, _v$86 = () => {
							return ssrLinkClaim({ href: _lv$4 });
						}, _v$87 = scope(() => {
							return escape(session.family.familyName);
						}), _v$88 = scope(() => {
							return escape(formatTimeLocal(session.scheduledStart));
						}), _v$89 = scope(() => {
							return escape(formatTimeLocal(session.scheduledEnd));
						}), _v$90 = scope(() => {
							return escape(session.service.name);
						}), _v$91 = (() => {
							var _c$16 = memo(() => {
								return session.children.length > 0;
							});
							return () => {
								return _c$16() && ` • ${escape(session.children.length)} child${session.children.length > 1 ? "ren" : ""}`;
							};
						})();
						return ssr(_tmpl$12$5, _v$84, _v$85, ssrStyleProperties("padding:", "0.5rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)", "text-decoration:", "none", "color:", "inherit", "transition:", "all 0.2s"), _v$86, ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.125rem", "font-size:", "0.875rem"), _v$87, ssrStyleProperties("font-size:", "0.8125rem", "color:", "var(--color-text-muted)"), _v$88, _v$89, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "margin-top:", "0.125rem"), _v$90, _v$91);
					}))), ssr(_tmpl$9$5, _v$81, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$82)) : (_v$83 = ssrHydrationKey(), ssr(_tmpl$11$5, _v$83, ssrStyleProperties("color:", "var(--color-text-subtle)", "font-size:", "0.875rem", "text-align:", "center", "padding:", "0.75rem")));
				};
			})()), ssr(_tmpl$3$8, _v$8, ssrStyleProperty("--min-column-size:", "280px"), ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), _v$9, _v$10, ssrStyleProperty("border:", "2px solid var(--wa-color-brand-50)"), ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), _v$11, _v$12, ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), _v$13, _v$14)),
			Show(new _P$8$4(isOwner, hoursPeriod, hoursStats, moneyPeriod, moneyStats)),
			Show(new _P$10$2(dashboardStats, isOwner)),
			(_v$39 = ssrHydrationKey(), _v$40 = scope((() => {
				var _c$9 = memo(() => {
					return !!(!upcomingSessions.loading && upcomingSessions());
				});
				return () => {
					var _v$107;
					return _c$9() ? escape(memo(() => {
						var _v$108, _v$109, _v$110;
						return memo(() => {
							return !!upcomingSessions()?.length;
						})() ? (_v$108 = ssrHydrationKey(), _v$109 = escape(For(new _P$12$2(upcomingSessions, (session) => {
							var _lv$5;
							const sessionDate = ensureDate(session.scheduledStart);
							const today = /* @__PURE__ */ new Date();
							const tomorrow = new Date(today);
							tomorrow.setDate(tomorrow.getDate() + 1);
							const isToday = isSameDay(sessionDate, today);
							const isTomorrow = isSameDay(sessionDate, tomorrow);
							var _v$111 = ssrHydrationKey(), _v$112 = () => {
								return escape(_lv$5 = `/families/${session.familyId}/sessions/${session.id}`, true);
							}, _v$113 = () => {
								return ssrLinkClaim({ href: _lv$5 });
							}, _v$114 = scope(() => {
								return escape(session.family.familyName);
							}), _v$115 = escape(SessionStatusBadge(new _P$11$2(session))), _v$116 = scope((() => {
								var _c$17 = memo(() => {
									return !!session.isConfirmed;
								});
								return () => {
									var _v$120;
									return _c$17() ? (_v$120 = ssrHydrationKey(), ssr(_tmpl$23$1, _v$120)) : escape(session.isConfirmed);
								};
							})()), _v$117 = scope(() => {
								return escape(session.children.map((c) => c.firstName).join(", "));
							}), _v$118 = scope(() => {
								return isToday ? "Today" : isTomorrow ? "Tomorrow" : escape(sessionDate.toLocaleDateString("en-US", {
									weekday: "short",
									month: "short",
									day: "numeric"
								}));
							}), _v$119 = scope(() => {
								return escape(formatTimeLocal(sessionDate));
							});
							return ssr(_tmpl$22$1, _v$111, _v$112, ssrStyleProperties("padding:", "0.75rem", "background-color:", "var(--color-surface-muted)", "border:", "1px solid var(--color-border)", "border-radius:", "6px", "text-decoration:", "none", "color:", "inherit", "display:", "block", "transition:", "all 0.2s"), _v$113, ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "start", "margin-bottom:", "0.375rem"), ssrStyleProperty("flex:", 1), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.25rem"), _v$114, _v$115, _v$116, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text)"), _v$117, ssrStyleProperty("text-align:", "right"), ssrStyleProperties("font-size:", "0.875rem", "font-weight:", "600", "color:", isToday ? "#e53e3e" : isTomorrow ? "#ed8936" : "var(--color-text)"), _v$118, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$119);
						}))), ssr(_tmpl$9$5, _v$108, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$109)) : (_v$110 = ssrHydrationKey(), ssr(_tmpl$21$1, _v$110, ssrStyleProperties("text-align:", "center", "padding:", "1.5rem", "color:", "var(--color-text-muted)")));
					})) : (_v$107 = ssrHydrationKey(), ssr(_tmpl$20$1, _v$107, ssrStyleProperties("text-align:", "center", "padding:", "1.5rem", "color:", "var(--color-text-muted)")));
				};
			})()), _v$41 = scope((() => {
				var _c$10 = memo(() => {
					return !!(!recentIncidents.loading && recentIncidents());
				});
				return () => {
					var _v$121;
					return _c$10() ? escape(memo(() => {
						var _v$122, _v$123, _v$124;
						return memo(() => {
							return !!recentIncidents()?.length;
						})() ? (_v$122 = ssrHydrationKey(), _v$123 = escape(For(new _P$13$2(recentIncidents, (report) => {
							var _lv$6;
							const severityColors = {
								INFO: {
									bg: "#e6fffa",
									color: "#234e52",
									icon: "ℹ️"
								},
								MINOR: {
									bg: "#feebc8",
									color: "#7c2d12",
									icon: "⚠️"
								},
								MODERATE: {
									bg: "#fed7aa",
									color: "#7c2d12",
									icon: "⚡"
								},
								SEVERE: {
									bg: "var(--wa-color-danger-fill-normal)",
									color: "#c53030",
									icon: "🚨"
								}
							}[report.severity] || {
								bg: "var(--color-border)",
								color: "var(--color-text)",
								icon: "📝"
							};
							const typeLabels = {
								INCIDENT: "Incident",
								ACCIDENT: "Accident",
								BEHAVIOR: "Behavior",
								MEAL: "Meal",
								NAP: "Nap",
								ACTIVITY: "Activity",
								MEDICATION: "Medication",
								MILESTONE: "Milestone",
								GENERAL: "General"
							};
							const reportDate = new Date(report.timestamp);
							const isToday = reportDate.toDateString() === (/* @__PURE__ */ new Date()).toDateString();
							var _v$125 = ssrHydrationKey(), _v$126 = () => {
								return escape(_lv$6 = `/families/${report.careSession.family.id}/sessions/${report.careSessionId}`, true);
							}, _v$127 = () => {
								return ssrLinkClaim({ href: _lv$6 });
							}, _v$128 = scope(() => {
								return escape(severityColors.icon);
							}), _v$129 = scope(() => {
								return escape(report.title);
							}), _v$130 = () => {
								return ssrStyleProperties("padding:", "0.125rem 0.5rem", "border-radius:", "9999px", "background-color:", escape(severityColors.bg, true), "color:", escape(severityColors.color, true), "font-size:", "0.75rem", "font-weight:", "600");
							}, _v$131 = scope(() => {
								return escape(typeLabels[report.type] || report.type);
							}), _v$132 = scope((() => {
								var _c$18 = memo(() => {
									return !!report.followUpNeeded;
								});
								return () => {
									var _v$139;
									return _c$18() ? (_v$139 = ssrHydrationKey(), ssr(_tmpl$26$1, _v$139, ssrStyleProperties("padding:", "0.125rem 0.5rem", "border-radius:", "9999px", "background-color:", "var(--wa-color-danger-fill-normal)", "color:", "#c53030", "font-size:", "0.75rem", "font-weight:", "600"))) : escape(report.followUpNeeded);
								};
							})()), _v$133 = scope(() => {
								return escape(report.child.firstName);
							}), _v$134 = scope(() => {
								return escape(report.child.lastName);
							}), _v$135 = scope(() => {
								return escape(report.careSession.family.familyName);
							}), _v$136 = scope((() => {
								var _c$19 = memo(() => {
									return report.description.length > 100;
								});
								return () => {
									return _c$19() ? `${escape(report.description.substring(0, 100))}...` : escape(report.description);
								};
							})()), _v$137 = scope(() => {
								return isToday ? "Today" : escape(reportDate.toLocaleDateString("en-US", {
									month: "short",
									day: "numeric"
								}));
							}), _v$138 = scope(() => {
								return escape(formatTimeLocal(reportDate));
							});
							return ssr(_tmpl$25$1, _v$125, _v$126, ssrStyleProperties("padding:", "0.75rem", "background-color:", "var(--color-surface-muted)", "border:", "1px solid var(--color-border)", "border-radius:", "6px", "text-decoration:", "none", "color:", "inherit", "display:", "block", "transition:", "all 0.2s"), _v$127, ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "start", "margin-bottom:", "0.375rem"), ssrStyleProperty("flex:", 1), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "margin-bottom:", "0.25rem"), ssrStyleProperty("font-size:", "1.25rem"), _v$128, ssrStyleProperties("font-size:", "1rem", "color:", "var(--color-text)", "margin:", 0, "font-weight:", "600"), _v$129, _v$130, _v$131, _v$132, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text)"), _v$133, _v$134, _v$135, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-top:", "0.25rem"), _v$136, ssrStyleProperty("text-align:", "right"), ssrStyleProperties("font-size:", "0.875rem", "color:", isToday ? "#e53e3e" : "var(--color-text-muted)", "font-weight:", isToday ? "600" : "400"), _v$137, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)"), _v$138);
						}))), ssr(_tmpl$9$5, _v$122, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$123)) : (_v$124 = ssrHydrationKey(), ssr(_tmpl$24$1, _v$124, ssrStyleProperties("text-align:", "center", "padding:", "1.5rem", "color:", "var(--color-text-muted)")));
					})) : (_v$121 = ssrHydrationKey(), ssr(_tmpl$20$1, _v$121, ssrStyleProperties("text-align:", "center", "padding:", "1.5rem", "color:", "var(--color-text-muted)")));
				};
			})()), ssr(_tmpl$6$6, _v$39, ssrStyleProperty("--min-column-size:", "280px"), ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), ssrLinkClaim(_lk$$2), _v$40, ssrStyleProperty("margin-bottom:", "var(--wa-space-s)"), ssrLinkClaim(_lk$2$1), _v$41)),
			Show(new _P$20$1(isOwner, showQuickAddModal, services, serviceId, selectedFamily, selectedFamilyId, families, getCurrentDate, getCurrentTime, submission, handleCloseModal))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$21$1(_p59, _p60, _p61, _p62, _p63, _p64, _p65, _p66, _p67, _p68, _p69, _p70, _p71, _p72, _p73, _p74, _p75, _p76, _p77, _p78, _p79, _p80, _p81, _p82, _p83, _p84) {
	this[_m$$11] = _p59;
	this[_m$2$7] = _p60;
	this[_m$3$7] = _p61;
	this[_m$4$6] = _p62;
	this[_m$5$5] = _p63;
	this[_m$6$5] = _p64;
	this[_m$7$4] = _p65;
	this[_m$8$4] = _p66;
	this[_m$9$4] = _p67;
	this[_m$10$4] = _p68;
	this[_m$11$3] = _p69;
	this[_m$12$3] = _p70;
	this[_m$13$2] = _p71;
	this[_m$14$2] = _p72;
	this[_m$15$2] = _p73;
	this[_m$16$2] = _p74;
	this[_m$17$2] = _p75;
	this[_m$18$2] = _p76;
	this[_m$19$2] = _p77;
	this[_m$20$2] = _p78;
	this[_m$21$2] = _p79;
	this[_m$22$2] = _p80;
	this[_m$23$2] = _p81;
	this[_m$24] = _p82;
	this[_m$25] = _p83;
	this[_m$26] = _p84;
	Object.defineProperty(this, "children", _d$30$1);
}
_P$21$1.prototype = Object.prototype;
var route$11 = {
	preload() {
		getUser();
		getUpcomingSessions(10);
		getRecentReports(10);
		getFamilies();
		getWeeklyStats();
		getDashboardStats();
		getStatsForPeriod("thisWeek");
		getStatsForPeriod("lastWeek");
		const today = /* @__PURE__ */ new Date();
		const yesterday = new Date(today);
		yesterday.setDate(yesterday.getDate() - 1);
		const tomorrow = new Date(today);
		tomorrow.setDate(tomorrow.getDate() + 1);
		getSessionsForDay(yesterday);
		getSessionsForDay(today);
		getSessionsForDay(tomorrow);
	},
	info: { ssr: false }
};
// src/lib/payments.ts
var unpaidSessionsQuery = function unpaidSessionsQuery(familyId) {
	let queryBuilder = live(db.careSession).where({ isConfirmed: true }).where((session) => session.status.in([
		"SCHEDULED",
		"IN_PROGRESS",
		"COMPLETED"
	])).where((session) => session.payments.none({ status: "PAID" }));
	if (familyId) queryBuilder = queryBuilder.where({ familyId });
	return queryBuilder.include("service", (service) => service.select("id", "name", "code")).include("children").include("expenses", (expenses) => expenses.select("amount")).include("family", (family) => family.select("id", "familyName")).orderBy((session) => session.scheduledStart.asc());
};
var serverFunction_1$4 = registerServerReference("getUnpaidSessions-1d0bf669", async (familyId) => {
	await requireOwner();
	await assertFamilyExists(familyId);
	return serializeMoneyDeep(await unpaidSessionsQuery(familyId).all());
});
var getUnpaidSessions = query(createServerReference(serverFunction_1$4), "unpaidSessions");
var serverFunction_2$4 = registerServerReference("getUnpaidQueue-1d0bf669", async (familyId) => {
	await requireOwner();
	if (familyId) await assertFamilyExists(familyId);
	return serializeMoneyDeep(await unpaidSessionsQuery(familyId).all());
});
var getUnpaidQueue = query(createServerReference(serverFunction_2$4), "unpaidQueue");
var serverFunction_3$4 = registerServerReference("createPayment-1d0bf669", async (formData) => {
	await requireOwner();
	try {
		const familyId = String(formData.get("familyId"));
		const sessionIds = formData.getAll("sessionIds");
		const tips = String(formData.get("tips") || "0");
		const method = String(formData.get("method") || "");
		const notes = String(formData.get("notes") || "");
		const paidDate = String(formData.get("paidDate") || (/* @__PURE__ */ new Date()).toISOString());
		if (!familyId) return /* @__PURE__ */ new Error("Family is required");
		await assertFamilyExists(familyId);
		if (sessionIds.length === 0) return /* @__PURE__ */ new Error("Please select at least one session");
		const sessions = await live(db.careSession).where({ familyId }).where((session) => session.id.in(sessionIds)).include("children").all();
		if (sessions.length === 0) return /* @__PURE__ */ new Error("No sessions found");
		const sessionAmounts = [];
		for (const session of sessions) {
			const sessionCost = calculateSessionCost(calculateHours(new Date(session.scheduledStart), new Date(session.scheduledEnd)), session.hourlyRate);
			sessionAmounts.push(sessionCost);
			const expenses = await live(db.sessionExpense).where({ sessionId: session.id }).select("amount").all();
			sessionAmounts.push(sumMoney(expenses.map((exp) => exp.amount)));
		}
		const tipsAmount = parseMoney(tips);
		if (isPositiveMoney(tipsAmount)) sessionAmounts.push(tipsAmount);
		if (!isPositiveMoney(sumMoney(sessionAmounts))) return /* @__PURE__ */ new Error("Total amount must be greater than 0");
		const today = /* @__PURE__ */ new Date();
		const baseInvoiceNumber = `INV-${today.toISOString().split("T")[0].replace(/-/g, "")}-${Math.floor(Math.random() * 1e3).toString().padStart(3, "0")}`;
		let sessionIndex = 0;
		for (const sessionId of sessionIds) {
			const session = sessions.find((s) => s.id === sessionId);
			if (session) {
				const totalSessionAmount = addMoney(calculateSessionCost(calculateHours(new Date(session.scheduledStart), new Date(session.scheduledEnd)), session.hourlyRate), sumMoney((await live(db.sessionExpense).where({ sessionId }).select("amount").all()).map((exp) => exp.amount)));
				await db.payment.create({
					familyId,
					careSessionId: sessionId,
					amount: totalSessionAmount,
					status: "PAID",
					paidDate: new Date(paidDate),
					method: method || null,
					notes: notes || null,
					invoiceNumber: `${baseInvoiceNumber}-${(sessionIndex + 1).toString().padStart(2, "0")}`,
					taxYear: today.getFullYear()
				});
				sessionIndex++;
			}
		}
		if (isPositiveMoney(tipsAmount)) await db.payment.create({
			familyId,
			amount: tipsAmount,
			status: "PAID",
			paidDate: new Date(paidDate),
			method: method || null,
			notes: `Tips/Bonus${notes ? ` - ${notes}` : ""}`,
			invoiceNumber: `${baseInvoiceNumber}-TIPS`,
			taxYear: today.getFullYear()
		});
		return serverRedirect(`/payments?success=true`);
	} catch (err) {
		console.error("Error creating payment:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create payment");
	}
});
var createPayment = action(createServerReference(serverFunction_3$4));
var serverFunction_4$3 = registerServerReference("getPayments-1d0bf669", async (year) => {
	await requireOwner();
	let queryBuilder = live(db.payment);
	if (year) {
		const startOfYear = new Date(year, 0, 1);
		const endOfYear = new Date(year, 11, 31, 23, 59, 59);
		queryBuilder = queryBuilder.where((payment) => or(and(payment.paidDate.gte(startOfYear), payment.paidDate.lte(endOfYear)), and(payment.paidDate.isNull(), payment.createdAt.gte(startOfYear), payment.createdAt.lte(endOfYear))));
	}
	return serializeMoneyDeep(await queryBuilder.include("family", (family) => family.select("id", "familyName")).include("careSession", (session) => session.select("id", "scheduledStart", "scheduledEnd")).orderBy((payment) => payment.createdAt.desc()).all());
});
var getPayments = query(createServerReference(serverFunction_4$3), "payments");
// src/routes/payments/index.tsx?pick=route&lang.tsx
var _tmpl$$8 = [
	"<wa-card",
	">",
	"</wa-card>"
];
var _tmpl$2$7 = [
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
var _tmpl$3$7 = [
	"<wa-button",
	" variant=\"success\" appearance=\"filled\">",
	"</wa-button>"
];
var _tmpl$4$6 = [
	"<wa-select",
	" label=\"Year\"",
	">",
	"</wa-select>"
];
var _tmpl$5$6 = [
	"<wa-option",
	"",
	">",
	"</wa-option>"
];
var _tmpl$6$5 = [
	"<p",
	" class=\"wa-body-m wa-color-text-quiet\" style=\"",
	"\">Loading unpaid sessions...</p>"
];
var _tmpl$7$5 = [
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
var _tmpl$8$4 = [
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
var _tmpl$9$4 = [
	"<div",
	" style=\"",
	"\">Loading payments...</div>"
];
var _tmpl$10$4 = [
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
var _tmpl$11$4 = [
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
var _tmpl$12$4 = [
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
var _tmpl$13$4 = [
	"<div",
	" style=\"",
	"\">No unpaid confirmed sessions found for this family.</div>"
];
var _tmpl$14$3 = [
	"<wa-button",
	" type=\"button\" appearance=\"outlined\" size=\"small\">",
	"</wa-button>"
];
var _tmpl$15$2 = [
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
var _tmpl$16$2 = [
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
var _tmpl$17$1 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _m$$10 = Symbol();
var _m$2$6 = Symbol();
var _m$3$6 = Symbol();
var _m$4$5 = Symbol();
var _m$5$4 = Symbol();
var _m$6$4 = Symbol();
var _m$7$3 = Symbol();
var _m$8$3 = Symbol();
var _m$9$3 = Symbol();
var _m$10$3 = Symbol();
var _m$11$2 = Symbol();
var _m$12$2 = Symbol();
var _m$13$1 = Symbol();
var _m$14$1 = Symbol();
var _m$15$1 = Symbol();
var _m$16$1 = Symbol();
var _m$17$1 = Symbol();
var _m$18$1 = Symbol();
var _m$19$1 = Symbol();
var _m$20$1 = Symbol();
var _m$21$1 = Symbol();
var _m$22$1 = Symbol();
var _m$23$1 = Symbol();
var _d$$11 = {
	get() {
		const showRecordPayment = this[_m$$10];
		var _v$13 = ssrHydrationKey(), _v$14 = () => {
			return showRecordPayment() ? "Hide Record Payment" : "+ Record Payment";
		};
		return ssr(_tmpl$3$7, _v$13, _v$14);
	},
	enumerable: true,
	configurable: true
};
function _P$$11(_p, _p2, _p3) {
	this[_m$$10] = _p;
	this.title = _p2;
	this.description = _p3;
	Object.defineProperty(this, "actions", _d$$11);
}
_P$$11.prototype = Object.prototype;
var _d$2$10 = {
	get() {
		return (0, this[_m$$10])() ?? [];
	},
	enumerable: true,
	configurable: true
};
var _d$3$8 = {
	get() {
		return this[_m$2$6].queue() === "unpaid" ? [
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
var _d$4$6 = {
	get() {
		const list = this[_m$2$6];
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
var _d$5$5 = {
	get() {
		const list = this[_m$2$6];
		const unpaidQueue = this[_m$3$6];
		const allPayments = this[_m$4$5];
		return memo(() => {
			return list.queue() === "unpaid";
		})() ? unpaidQueue()?.length ?? 0 : allPayments()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$6$4 = {
	get() {
		const list = this[_m$2$6];
		const filteredUnpaid = this[_m$5$4];
		const filteredAndSortedPayments = this[_m$6$4];
		return memo(() => {
			return list.queue() === "unpaid";
		})() ? filteredUnpaid().length : filteredAndSortedPayments().length;
	},
	enumerable: true,
	configurable: true
};
var _d$7$4 = {
	get() {
		const list = this[_m$2$6];
		const selectedYear = this[_m$7$3];
		const currentYear = this[_m$8$3];
		return memo(() => {
			var _v$15, _v$16, _v$17;
			return memo(() => {
				return list.queue() !== "unpaid";
			})() ? (_v$15 = ssrHydrationKey(), _v$16 = () => {
				return ssrAttribute("value", escape(String(selectedYear()), true));
			}, _v$17 = scope(() => {
				return escape(Array.from({ length: 5 }, (_, i) => currentYear - i).map((year) => {
					var _v$18 = ssrHydrationKey(), _v$19 = () => {
						return ssrAttribute("value", escape(String(year), true));
					}, _v$20 = escape(year);
					return ssr(_tmpl$5$6, _v$18, _v$19, _v$20);
				}));
			}), ssr(_tmpl$4$6, _v$15, _v$16, _v$17)) : void 0;
		});
	},
	enumerable: true,
	configurable: true
};
function _P$2$10(_p4, _p5, _p6, _p7, _p8, _p9, _p0, _p1, _p10, _p11, _p12) {
	this[_m$$10] = _p4;
	this[_m$2$6] = _p5;
	this[_m$3$6] = _p6;
	this[_m$4$5] = _p7;
	this[_m$5$4] = _p8;
	this[_m$6$4] = _p9;
	this[_m$7$3] = _p0;
	this[_m$8$3] = _p1;
	this.query = _p10;
	this.searchPlaceholder = _p11;
	Object.defineProperty(this, "families", _d$2$10);
	this.chipGroups = _p12;
	Object.defineProperty(this, "sortOptions", _d$3$8);
	Object.defineProperty(this, "sortValue", _d$4$6);
	Object.defineProperty(this, "total", _d$5$5);
	Object.defineProperty(this, "visible", _d$6$4);
	Object.defineProperty(this, "children", _d$7$4);
}
_P$2$10.prototype = Object.prototype;
var _d$8$4 = {
	get() {
		return this[_m$$10].status;
	},
	enumerable: true,
	configurable: true
};
function _P$3$7(_p13) {
	this[_m$$10] = _p13;
	Object.defineProperty(this, "status", _d$8$4);
}
_P$3$7.prototype = Object.prototype;
var _d$9$3 = {
	get() {
		return (0, this[_m$$10])();
	},
	enumerable: true,
	configurable: true
};
function _P$4$5(_p14, _p15) {
	this[_m$$10] = _p14;
	Object.defineProperty(this, "each", _d$9$3);
	this.children = _p15;
}
_P$4$5.prototype = Object.prototype;
var _d$10$3 = {
	get() {
		return ((0, this[_m$$10])()?.length ?? 0) === 0 ? "No unpaid sessions. Confirmed sessions without a paid payment show up here." : "No unpaid sessions match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$11$2 = {
	get() {
		const unpaidQueue = this[_m$$10];
		const list = this[_m$2$6];
		return (unpaidQueue()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$5$4(_p16, _p17, _p18) {
	this[_m$$10] = _p16;
	this[_m$2$6] = _p17;
	Object.defineProperty(this, "message", _d$10$3);
	Object.defineProperty(this, "actionLabel", _d$11$2);
	this.onAction = _p18;
}
_P$5$4.prototype = Object.prototype;
var _d$12$2 = {
	get() {
		return this[_m$$10].status;
	},
	enumerable: true,
	configurable: true
};
function _P$6$4(_p19) {
	this[_m$$10] = _p19;
	Object.defineProperty(this, "status", _d$12$2);
}
_P$6$4.prototype = Object.prototype;
var _d$13$1 = {
	get() {
		return (0, this[_m$$10])();
	},
	enumerable: true,
	configurable: true
};
function _P$7$4(_p20, _p21) {
	this[_m$$10] = _p20;
	Object.defineProperty(this, "each", _d$13$1);
	this.children = _p21;
}
_P$7$4.prototype = Object.prototype;
var _d$14$1 = {
	get() {
		const allPayments = this[_m$$10];
		const selectedYear = this[_m$2$6];
		return memo(() => {
			return (allPayments()?.length ?? 0) === 0;
		})() ? `No payments recorded for ${selectedYear()}.` : "No payments match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$15$1 = {
	get() {
		const allPayments = this[_m$$10];
		const list = this[_m$3$6];
		return (allPayments()?.length ?? 0) > 0 && list.hasFilters() ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$8$3(_p22, _p23, _p24, _p25) {
	this[_m$$10] = _p22;
	this[_m$2$6] = _p23;
	this[_m$3$6] = _p24;
	Object.defineProperty(this, "message", _d$14$1);
	Object.defineProperty(this, "actionLabel", _d$15$1);
	this.onAction = _p25;
}
_P$8$3.prototype = Object.prototype;
var _d$16$1 = {
	get() {
		return this[_m$$10].queue() !== "unpaid";
	},
	enumerable: true,
	configurable: true
};
var _d$17$1 = {
	get() {
		const unpaidQueue = this[_m$2$6];
		const filteredUnpaid = this[_m$3$6];
		const formatDate = this[_m$4$5];
		const formatTime = this[_m$5$4];
		const sessionAmount = this[_m$6$4];
		const list = this[_m$$10];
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
					})() ? (_v$24 = ssrHydrationKey(), _v$25 = escape(For(new _P$4$5(filteredUnpaid, (session) => {
						var _lv$, _v$26 = ssrHydrationKey(), _g$ = ssrGroup(() => {
							return [escape(_lv$ = `/families/${session.familyId}/sessions/${session.id}`, true), ssrLinkClaim({ href: _lv$ })];
						}, 2), _v$29 = scope(() => {
							return escape(formatDate(session.scheduledStart));
						}), _v$30 = scope(() => {
							return escape(formatTime(session.scheduledStart));
						}), _v$31 = scope(() => {
							return escape(session.family?.familyName || "N/A");
						}), _v$32 = scope(() => {
							return escape(session.children?.map((child) => child.firstName).join(", ") || "—");
						}), _v$33 = escape(SessionStatusBadge(new _P$3$7(session))), _v$34 = scope(() => {
							return escape(formatMoneyDisplay(sessionAmount(session)));
						});
						return ssr(_tmpl$8$4, _v$26, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _g$, _g$, _v$29, _v$30, ssrStyleProperty("padding:", "0.75rem"), _v$31, ssrStyleProperty("padding:", "0.75rem"), _v$32, ssrStyleProperty("padding:", "0.75rem"), _v$33, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600"), _v$34, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"));
					}))), ssr(_tmpl$7$5, _v$24, ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), _v$25)) : EmptyState(new _P$5$4(unpaidQueue, list, () => list.clearFilters()));
				})) : (_v$23 = ssrHydrationKey(), ssr(_tmpl$6$5, _v$23, ssrStyleProperty("text-align:", "center")));
			};
		})());
		return ssr(_tmpl$$8, _v$21, _v$22);
	},
	enumerable: true,
	configurable: true
};
var _d$18$1 = {
	get() {
		const allPayments = this[_m$7$3];
		const filteredAndSortedPayments = this[_m$8$3];
		const sortMark = this[_m$9$3];
		const formatDate = this[_m$4$5];
		const selectedYear = this[_m$10$3];
		const list = this[_m$$10];
		var _v$ = ssrHydrationKey(), _v$2 = scope((() => {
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
					}), _v$41 = escape(For(new _P$7$4(filteredAndSortedPayments, (payment) => {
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
						}), _v$50 = escape(PaymentStatusBadge(new _P$6$4(payment)));
						return ssr(_tmpl$11$4, _v$44, ssrStyleProperties("border-bottom:", "1px solid var(--color-border)", "transition:", "background-color 0.2s"), ssrStyleProperty("padding:", "0.75rem"), _v$45, ssrStyleProperty("padding:", "0.75rem"), _v$46, ssrStyleProperties("padding:", "0.75rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$47, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600"), _v$48, ssrStyleProperties("padding:", "0.75rem", "font-size:", "0.875rem"), _v$49, ssrStyleProperty("padding:", "0.75rem"), _v$50);
					}))), _v$42 = scope(() => {
						return escape(filteredAndSortedPayments().length);
					}), _v$43 = scope(() => {
						return escape(formatMoneyDisplay(filteredAndSortedPayments().reduce((sum, p) => sum + Number(moneyDisplay(p.amount)), 0)));
					}), ssr(_tmpl$10$4, _v$36, ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)", "cursor:", "pointer", "user-select:", "none"), _v$37, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)", "cursor:", "pointer", "user-select:", "none"), _v$38, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "border-bottom:", "2px solid var(--color-border)", "cursor:", "pointer", "user-select:", "none"), _v$39, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)", "cursor:", "pointer", "user-select:", "none"), _v$40, ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "2px solid var(--color-border)"), _v$41, ssrStyleProperties("background-color:", "var(--color-surface-muted)", "border-top:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "font-weight:", "700", "text-align:", "right"), _v$42, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "700", "font-size:", "1.125rem", "color:", "#48bb78"), _v$43)) : EmptyState(new _P$8$3(allPayments, selectedYear, list, () => list.clearFilters()));
				})) : (_v$35 = ssrHydrationKey(), ssr(_tmpl$9$4, _v$35, ssrStyleProperties("text-align:", "center", "padding:", "3rem", "color:", "var(--color-text-muted)")));
			};
		})());
		return ssr(_tmpl$$8, _v$, _v$2);
	},
	enumerable: true,
	configurable: true
};
function _P$9$2(_p26, _p27, _p28, _p29, _p30, _p31, _p32, _p33, _p34, _p35) {
	this[_m$$10] = _p26;
	this[_m$2$6] = _p27;
	this[_m$3$6] = _p28;
	this[_m$4$5] = _p29;
	this[_m$5$4] = _p30;
	this[_m$6$4] = _p31;
	this[_m$7$3] = _p32;
	this[_m$8$3] = _p33;
	this[_m$9$3] = _p34;
	this[_m$10$3] = _p35;
	Object.defineProperty(this, "when", _d$16$1);
	Object.defineProperty(this, "fallback", _d$17$1);
	Object.defineProperty(this, "children", _d$18$1);
}
_P$9$2.prototype = Object.prototype;
var _d$19$1 = {
	get() {
		return (0, this[_m$$10])();
	},
	enumerable: true,
	configurable: true
};
function _P$10$1(_p36, _p37) {
	this[_m$$10] = _p36;
	Object.defineProperty(this, "each", _d$19$1);
	this.children = _p37;
}
_P$10$1.prototype = Object.prototype;
var _d$20$1 = {
	get() {
		return (0, this[_m$$10])();
	},
	enumerable: true,
	configurable: true
};
function _P$11$1(_p38, _p39) {
	this[_m$$10] = _p38;
	Object.defineProperty(this, "each", _d$20$1);
	this.children = _p39;
}
_P$11$1.prototype = Object.prototype;
var _d$21$1 = {
	get() {
		return (0, this[_m$$10])();
	},
	enumerable: true,
	configurable: true
};
var _d$22$1 = {
	get() {
		const selectedFamilyId = this[_m$2$6];
		const families = this[_m$3$6];
		const unpaidSessions = this[_m$4$5];
		const selectedSessionIds = this[_m$5$4];
		const formatDate = this[_m$6$4];
		const formatTime = this[_m$7$3];
		const formatDuration = this[_m$8$3];
		const tips = this[_m$9$3];
		const method = this[_m$10$3];
		const notes = this[_m$11$2];
		const calculateTotal = this[_m$12$2];
		const submission = this[_m$13$1];
		var _v$3 = ssrHydrationKey(), _v$6 = () => {
			return ssrAttribute("value", escape(selectedFamilyId(), true));
		}, _v$7 = escape(For(new _P$10$1(families, (family) => {
			var _v$51 = ssrHydrationKey(), _v$52 = () => {
				return ssrAttribute("value", escape(family.id, true));
			}, _v$53 = scope(() => {
				return escape(family.familyName);
			});
			return ssr(_tmpl$5$6, _v$51, _v$52, _v$53);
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
							}, ssr(_tmpl$14$3, _v$59, _v$60)) : void 0;
						};
					})()), _v$57 = escape(For(new _P$11$1(unpaidSessions, (session) => {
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
						return ssr(_tmpl$15$2, _v$61, ssrStyleProperties("border-bottom:", "1px solid var(--color-border)", "background-color:", isSelected ? "#f0fff4" : "transparent"), ssrStyleProperty("padding:", "0.75rem"), _v$62, ssrAttribute("checked", escape(isSelected, true)), ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperty("padding:", "0.75rem"), ssrStyleProperty("font-weight:", "500"), _v$63, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$64, _v$65, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "margin-top:", "0.25rem"), _v$66, ssrStyleProperty("padding:", "0.75rem"), _v$67, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), _v$68, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), _v$69, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600"), _v$70);
					}))), _v$56 = () => {
						return ssrAttribute("checked", unpaidSessions() && unpaidSessions().length > 0 && escape(selectedSessionIds().length, true) === escape(unpaidSessions().length, true));
					}, ssr(_tmpl$12$4, _v$54, ssrStyleProperty("margin-bottom:", "1rem"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$55, ssrStyleProperties("max-height:", "400px", "overflow:", "auto", "border:", "1px solid var(--color-border)", "border-radius:", "4px"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "position:", "sticky", "top:", 0), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)", "width:", "40px"), _v$56, ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "border-bottom:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "border-bottom:", "1px solid var(--color-border)"), _v$57)) : (_v$58 = ssrHydrationKey(), ssr(_tmpl$13$4, _v$58, ssrStyleProperties("padding:", "1rem", "text-align:", "center", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "color:", "var(--color-text-muted)", "margin-bottom:", "1rem")));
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
				}), ssr(_tmpl$16$2, _v$71, ssrStyleProperties("padding:", "1.5rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "margin-bottom:", "1rem"), ssrStyleProperties("color:", "var(--color-text)", "font-size:", "1rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("display:", "grid", "gap:", "0.75rem", "margin-bottom:", "1rem"), _g$2, _g$2, _g$2, ssrStyleProperties("padding:", "0.75rem", "background-color:", "var(--color-surface)", "border-radius:", "4px", "border:", "2px solid #48bb78"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "font-size:", "1.25rem", "font-weight:", "700", "color:", "var(--color-text)"), ssrStyleProperty("color:", "#48bb78"), _v$75)) : void 0;
			};
		})()), _v$10 = scope((() => {
			var _c$4 = memo(() => {
				return !!(submission.result && submission.result instanceof Error);
			});
			return () => {
				var _v$76, _v$77;
				return _c$4() ? (_v$76 = ssrHydrationKey(), _v$77 = scope(() => {
					return escape(submission.result?.message);
				}), ssr(_tmpl$17$1, _v$76, ssrStyleProperties("padding:", "0.75rem", "background-color:", "var(--wa-color-danger-fill-quiet)", "border:", "1px solid #feb2b2", "border-radius:", "4px", "color:", "#c53030", "margin-bottom:", "0.75rem"), _v$77)) : void 0;
			};
		})()), _v$11 = () => {
			return ssrAttribute("disabled", escape(submission.pending || selectedSessionIds().length === 0 || void 0, true));
		}, _v$12 = () => {
			return submission.pending ? "Recording Payment..." : "Record Payment";
		}, _v$4 = () => {
			return ssrAttribute("value", escape(selectedFamilyId(), true));
		}, _v$5 = () => {
			return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).toISOString(), true));
		};
		return ssr(_tmpl$2$7, _v$3, ssrAttribute("action", escape(createPayment, true)), _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, ssrStyleProperty("justify-content:", "flex-end"), _v$11, _v$12);
	},
	enumerable: true,
	configurable: true
};
function _P$12$1(_p40, _p41, _p42, _p43, _p44, _p45, _p46, _p47, _p48, _p49, _p50, _p51, _p52, _p53, _p54, _p55) {
	this[_m$$10] = _p40;
	this[_m$2$6] = _p41;
	this[_m$3$6] = _p42;
	this[_m$4$5] = _p43;
	this[_m$5$4] = _p44;
	this[_m$6$4] = _p45;
	this[_m$7$3] = _p46;
	this[_m$8$3] = _p47;
	this[_m$9$3] = _p48;
	this[_m$10$3] = _p49;
	this[_m$11$2] = _p50;
	this[_m$12$2] = _p51;
	this[_m$13$1] = _p52;
	Object.defineProperty(this, "open", _d$21$1);
	this.title = _p53;
	this.maxWidth = _p54;
	this.onClose = _p55;
	Object.defineProperty(this, "children", _d$22$1);
}
_P$12$1.prototype = Object.prototype;
var _d$23$1 = {
	get() {
		const showRecordPayment = this[_m$$10];
		const families = this[_m$2$6];
		const list = this[_m$3$6];
		const unpaidQueue = this[_m$4$5];
		const allPayments = this[_m$5$4];
		const filteredUnpaid = this[_m$6$4];
		const filteredAndSortedPayments = this[_m$7$3];
		const selectedYear = this[_m$8$3];
		const currentYear = this[_m$9$3];
		const formatDate = this[_m$10$3];
		const formatTime = this[_m$11$2];
		const sessionAmount = this[_m$12$2];
		const sortMark = this[_m$13$1];
		const selectedFamilyId = this[_m$14$1];
		const unpaidSessions = this[_m$15$1];
		const selectedSessionIds = this[_m$16$1];
		const formatDuration = this[_m$17$1];
		const tips = this[_m$18$1];
		const method = this[_m$19$1];
		const notes = this[_m$20$1];
		const calculateTotal = this[_m$21$1];
		const submission = this[_m$22$1];
		const setShowRecordPayment = this[_m$23$1];
		return [
			PageHeader(new _P$$11(showRecordPayment, "Payments", "Recorded payments are stored as paid. Unpaid sessions are confirmed care that does not have a paid payment yet.")),
			ListToolbar(new _P$2$10(families, list, unpaidQueue, allPayments, filteredUnpaid, filteredAndSortedPayments, selectedYear, currentYear, list, "Search family, invoice, method, notes, or status", [{
				param: "queue",
				label: "Show",
				options: [{
					value: "unpaid",
					label: "Unpaid sessions"
				}]
			}])),
			Show(new _P$9$2(list, unpaidQueue, filteredUnpaid, formatDate, formatTime, sessionAmount, allPayments, filteredAndSortedPayments, sortMark, selectedYear)),
			Dialog(new _P$12$1(showRecordPayment, selectedFamilyId, families, unpaidSessions, selectedSessionIds, formatDate, formatTime, formatDuration, tips, method, notes, calculateTotal, submission, "Record Payment", "900px", () => setShowRecordPayment(false)))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$13$1(_p56, _p57, _p58, _p59, _p60, _p61, _p62, _p63, _p64, _p65, _p66, _p67, _p68, _p69, _p70, _p71, _p72, _p73, _p74, _p75, _p76, _p77, _p78) {
	this[_m$$10] = _p56;
	this[_m$2$6] = _p57;
	this[_m$3$6] = _p58;
	this[_m$4$5] = _p59;
	this[_m$5$4] = _p60;
	this[_m$6$4] = _p61;
	this[_m$7$3] = _p62;
	this[_m$8$3] = _p63;
	this[_m$9$3] = _p64;
	this[_m$10$3] = _p65;
	this[_m$11$2] = _p66;
	this[_m$12$2] = _p67;
	this[_m$13$1] = _p68;
	this[_m$14$1] = _p69;
	this[_m$15$1] = _p70;
	this[_m$16$1] = _p71;
	this[_m$17$1] = _p72;
	this[_m$18$1] = _p73;
	this[_m$19$1] = _p74;
	this[_m$20$1] = _p75;
	this[_m$21$1] = _p76;
	this[_m$22$1] = _p77;
	this[_m$23$1] = _p78;
	Object.defineProperty(this, "children", _d$23$1);
}
_P$13$1.prototype = Object.prototype;
var route$10 = { preload() {
	getFamilies();
	getPayments((/* @__PURE__ */ new Date()).getFullYear());
	getUnpaidQueue();
} };
// src/lib/route-guards.ts
var serverFunction_1$3 = registerServerReference("ensureOwner-6896560", async () => {
	await requireOwner();
});
/** Route preload guard: owner only. Redirects parents to /portal. */
var ensureOwner = query(createServerReference(serverFunction_1$3), "ensure-owner");
var serverFunction_2$3 = registerServerReference("ensureAuth-6896560", async () => {
	await requireUser();
});
query(createServerReference(serverFunction_2$3), "ensure-auth");
var serverFunction_3$3 = registerServerReference("ensureParent-6896560", async () => {
	await requireParent();
});
/** Route preload guard: parent portal users only. Redirects owners to /. */
var ensureParent = query(createServerReference(serverFunction_3$3), "ensure-parent");
// src/lib/portal.ts
var serverFunction_1$2 = registerServerReference("getMyFamily-83d26547", async () => {
	const user = await requireParent();
	const family = await live(db.family).where({ id: user.familyId }).include("children", (children) => children.orderBy((child) => child.firstName.asc())).first();
	if (!family) throw new Error("Family not found");
	return family;
});
var getMyFamily = query(createServerReference(serverFunction_1$2), "portal-family");
var serverFunction_2$2 = registerServerReference("getMyUpcomingSessions-83d26547", async () => {
	const user = await requireParent();
	const now = /* @__PURE__ */ new Date();
	return serializeMoneyDeep(await live(db.careSession).where({ familyId: user.familyId }).where((session) => session.scheduledStart.gte(now)).where((session) => session.status.neq("CANCELLED")).include("service", (service) => service.select("name")).include("children", (children) => children.select("id", "firstName", "lastName")).orderBy((session) => session.scheduledStart.asc()).limit(10).all());
});
var getMyUpcomingSessions = query(createServerReference(serverFunction_2$2), "portal-upcoming-sessions");
var serverFunction_3$2 = registerServerReference("getMyChildren-83d26547", async () => {
	const user = await requireParent();
	return live(db.child).where({ familyId: user.familyId }).orderBy((child) => child.firstName.asc()).all();
});
query(createServerReference(serverFunction_3$2), "portal-children");
var serverFunction_4$2 = registerServerReference("getMyChildReports-83d26547", async (limit = 20) => {
	const user = await requireParent();
	const childIds = (await live(db.child).where({ familyId: user.familyId }).select("id").all()).map((child) => child.id);
	if (childIds.length === 0) return [];
	return live(db.sessionReport).where((report) => report.childId.in(childIds)).include("child", (child) => child.select("id", "firstName", "lastName")).include("careSession", (session) => session.select("id", "scheduledStart", "breakfastCount", "morningSnackCount", "lunchCount", "afternoonSnackCount", "dinnerCount")).orderBy((report) => report.timestamp.desc()).limit(limit).all();
});
var getMyChildReports = query(createServerReference(serverFunction_4$2), "portal-child-reports");
var serverFunction_5$2 = registerServerReference("getMyDailyDigest-83d26547", async (date) => {
	const user = await requireParent();
	const day = date ?? /* @__PURE__ */ new Date();
	const start = new Date(day);
	start.setHours(0, 0, 0, 0);
	const end = new Date(day);
	end.setHours(23, 59, 59, 999);
	await /* @__PURE__ */ sendDailySummary(user.familyId, start);
	return (await live(db.careSession).where({ familyId: user.familyId }).where((session) => session.scheduledStart.gte(start)).where((session) => session.scheduledStart.lte(end)).where((session) => session.status.neq("CANCELLED")).include("children", (children) => children.select("firstName", "lastName")).include("reports", (reports) => reports.include("child", (child) => child.select("firstName", "lastName"))).orderBy((session) => session.scheduledStart.asc()).all()).map((session) => ({
		id: session.id,
		scheduledStart: session.scheduledStart,
		scheduledEnd: session.scheduledEnd,
		hours: calculateHours(session.scheduledStart, session.scheduledEnd),
		children: session.children,
		mealCounts: {
			breakfast: session.breakfastCount,
			morningSnack: session.morningSnackCount,
			lunch: session.lunchCount,
			afternoonSnack: session.afternoonSnackCount,
			dinner: session.dinnerCount
		},
		reports: session.reports
	}));
});
var getMyDailyDigest = query(createServerReference(serverFunction_5$2), "portal-daily-digest");
var serverFunction_6$2 = registerServerReference("confirmMySession-83d26547", async (sessionId) => {
	const user = await requireParent();
	if (!await live(db.careSession).where({
		id: sessionId,
		familyId: user.familyId
	}).first()) return /* @__PURE__ */ new Error("Session not found");
	await db.careSession.where({ id: sessionId }).updateFirst({ isConfirmed: true });
	return reload();
});
var confirmMySession = action(createServerReference(serverFunction_6$2));
var serverFunction_7$1 = registerServerReference("getPortalContext-83d26547", async () => {
	return { familyId: await getCurrentFamilyId() };
});
query(createServerReference(serverFunction_7$1), "portal-context");
// src/routes/portal/index.tsx?pick=route&lang.tsx
var _m$$9 = Symbol();
var _d$$10 = {
	get() {
		return (0, this[_m$$9])();
	},
	enumerable: true,
	configurable: true
};
function _P$$10(_p, _p2) {
	this[_m$$9] = _p;
	Object.defineProperty(this, "when", _d$$10);
	this.children = _p2;
}
_P$$10.prototype = Object.prototype;
var _d$2$9 = {
	get() {
		return (0, this[_m$$9])();
	},
	enumerable: true,
	configurable: true
};
function _P$2$9(_p3, _p4) {
	this[_m$$9] = _p3;
	Object.defineProperty(this, "each", _d$2$9);
	this.children = _p4;
}
_P$2$9.prototype = Object.prototype;
var _d$3$7 = {
	get() {
		return (0, this[_m$$9])();
	},
	enumerable: true,
	configurable: true
};
function _P$3$6(_p5, _p6) {
	this[_m$$9] = _p5;
	Object.defineProperty(this, "each", _d$3$7);
	this.children = _p6;
}
_P$3$6.prototype = Object.prototype;
var route$9 = { preload() {
	ensureParent();
	getUser();
	getMyFamily();
	getMyUpcomingSessions();
	getMyChildReports();
} };
// src/routes/portal/today.tsx?pick=route&lang.tsx
var _m$$8 = Symbol();
var _d$$9 = {
	get() {
		return this[_m$$8].reports;
	},
	enumerable: true,
	configurable: true
};
function _P$$9(_p, _p2) {
	this[_m$$8] = _p;
	Object.defineProperty(this, "each", _d$$9);
	this.children = _p2;
}
_P$$9.prototype = Object.prototype;
var _d$2$8 = {
	get() {
		return (0, this[_m$$8])();
	},
	enumerable: true,
	configurable: true
};
function _P$2$8(_p3, _p4) {
	this[_m$$8] = _p3;
	Object.defineProperty(this, "each", _d$2$8);
	this.children = _p4;
}
_P$2$8.prototype = Object.prototype;
var route$8 = { preload() {
	ensureParent();
	getUser();
	getMyDailyDigest();
} };
// src/routes/reports/activity.tsx?pick=route&lang.tsx
var _tmpl$$7 = [
	"<a",
	" href=\"/reports\"",
	"><wa-button appearance=\"outlined\">Back to reports</wa-button></a>"
];
var _tmpl$2$6 = [
	"<p",
	" class=\"wa-body-m wa-color-text-quiet\" style=\"",
	"\">Loading reports...</p>"
];
var _tmpl$3$6 = [
	"<wa-card",
	" style=\"",
	"\"><div style=\"",
	"\" class=\"table-responsive\"><table style=\"",
	"\"><thead style=\"",
	"\"><tr><th style=\"",
	"\">When</th><th style=\"",
	"\">Child</th><th style=\"",
	"\">Family</th><th style=\"",
	"\">Type</th><th style=\"",
	"\">Severity</th><th style=\"",
	"\">Title</th></tr></thead><tbody>",
	"</tbody></table></div></wa-card>"
];
var _tmpl$4$5 = [
	"<tr",
	" style=\"",
	"\"><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--></td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\">",
	"</td><td style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></td></tr>"
];
var _tmpl$5$5 = [
	"<a",
	" href=\"",
	"\"",
	">",
	"</a>"
];
var _tmpl$6$4 = [
	"<span",
	">",
	"</span>"
];
var _tmpl$7$4 = ["<div", " class=\"wa-body-s wa-color-text-quiet\">Follow-up needed</div>"];
var _lk$$1 = { href: "/reports" };
var _m$$7 = Symbol();
var _m$2$5 = Symbol();
var _m$3$5 = Symbol();
var _m$4$4 = Symbol();
var _d$$8 = {
	get() {
		var _v$ = ssrHydrationKey();
		return ssr(_tmpl$$7, _v$, ssrLinkClaim(_lk$$1));
	},
	enumerable: true,
	configurable: true
};
function _P$$8(_p, _p2) {
	this.title = _p;
	this.description = _p2;
	Object.defineProperty(this, "actions", _d$$8);
}
_P$$8.prototype = Object.prototype;
var _d$2$7 = {
	get() {
		return (0, this[_m$$7])()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$3$6 = {
	get() {
		return (0, this[_m$2$5])().length;
	},
	enumerable: true,
	configurable: true
};
function _P$2$7(_p3, _p4, _p5, _p6, _p7, _p8) {
	this[_m$$7] = _p3;
	this[_m$2$5] = _p4;
	this.query = _p5;
	this.searchPlaceholder = _p6;
	this.chipGroups = _p7;
	this.sortOptions = _p8;
	Object.defineProperty(this, "total", _d$2$7);
	Object.defineProperty(this, "visible", _d$3$6);
}
_P$2$7.prototype = Object.prototype;
var _d$4$5 = {
	get() {
		return this[_m$$7].type;
	},
	enumerable: true,
	configurable: true
};
function _P$3$5(_p9) {
	this[_m$$7] = _p9;
	Object.defineProperty(this, "type", _d$4$5);
}
_P$3$5.prototype = Object.prototype;
var _d$5$4 = {
	get() {
		return this[_m$$7].severity;
	},
	enumerable: true,
	configurable: true
};
function _P$4$4(_p0) {
	this[_m$$7] = _p0;
	Object.defineProperty(this, "severity", _d$5$4);
}
_P$4$4.prototype = Object.prototype;
var _d$6$3 = {
	get() {
		return (0, this[_m$$7])();
	},
	enumerable: true,
	configurable: true
};
function _P$5$3(_p1, _p10) {
	this[_m$$7] = _p1;
	Object.defineProperty(this, "each", _d$6$3);
	this.children = _p10;
}
_P$5$3.prototype = Object.prototype;
var _d$7$3 = {
	get() {
		return ((0, this[_m$$7])()?.length ?? 0) === 0 ? "No session reports yet." : "No reports match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$8$3 = {
	get() {
		return ((0, this[_m$$7])()?.length ?? 0) > 0 ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$6$3(_p11, _p12) {
	this[_m$$7] = _p11;
	Object.defineProperty(this, "message", _d$7$3);
	Object.defineProperty(this, "actionLabel", _d$8$3);
	this.onAction = _p12;
}
_P$6$3.prototype = Object.prototype;
var _d$9$2 = {
	get() {
		return (0, this[_m$$7])();
	},
	enumerable: true,
	configurable: true
};
var _d$10$2 = {
	get() {
		var _v$2 = ssrHydrationKey();
		return ssr(_tmpl$2$6, _v$2, ssrStyleProperty("text-align:", "center"));
	},
	enumerable: true,
	configurable: true
};
var _d$11$1 = {
	get() {
		const filtered = this[_m$2$5];
		const formatWhen = this[_m$3$5];
		const reports = this[_m$$7];
		const list = this[_m$4$4];
		return memo(() => {
			var _v$3, _v$4;
			return memo(() => {
				return filtered().length > 0;
			})() ? (_v$3 = ssrHydrationKey(), _v$4 = escape(For(new _P$5$3(filtered, (report) => {
				var _v$5 = ssrHydrationKey(), _v$6 = scope(() => {
					return escape(formatWhen(report.timestamp));
				}), _v$7 = scope(() => {
					return escape(report.child.firstName);
				}), _v$8 = scope(() => {
					return escape(report.child.lastName);
				}), _v$9 = scope(() => {
					return escape(report.careSession.family?.familyName ?? "—");
				}), _v$10 = escape(ReportTypeBadge(new _P$3$5(report))), _v$11 = escape(ReportSeverityBadge(new _P$4$4(report))), _v$12 = scope((() => {
					var _c$ = memo(() => {
						return !!report.careSession.family;
					});
					return () => {
						var _lv$, _v$14, _g$, _v$17, _v$18, _v$19;
						return _c$() ? (_v$14 = ssrHydrationKey(), _g$ = ssrGroup(() => {
							return [escape(_lv$ = `/families/${report.careSession.family?.id}/sessions/${report.careSessionId}`, true), ssrLinkClaim({ href: _lv$ })];
						}, 2), _v$17 = scope(() => {
							return escape(report.title);
						}), ssr(_tmpl$5$5, _v$14, _g$, _g$, _v$17)) : (_v$18 = ssrHydrationKey(), _v$19 = scope(() => {
							return escape(report.title);
						}), ssr(_tmpl$6$4, _v$18, _v$19));
					};
				})()), _v$13 = scope((() => {
					var _c$2 = memo(() => {
						return !!report.followUpNeeded;
					});
					return () => {
						var _v$20;
						return _c$2() ? (_v$20 = ssrHydrationKey(), ssr(_tmpl$7$4, _v$20)) : void 0;
					};
				})());
				return ssr(_tmpl$4$5, _v$5, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$6, ssrStyleProperty("padding:", "0.75rem"), _v$7, _v$8, ssrStyleProperty("padding:", "0.75rem"), _v$9, ssrStyleProperty("padding:", "0.75rem"), _v$10, ssrStyleProperty("padding:", "0.75rem"), _v$11, ssrStyleProperty("padding:", "0.75rem"), _v$12, _v$13);
			}))), ssr(_tmpl$3$6, _v$3, ssrStyleProperties("overflow:", "hidden", "padding:", 0), ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left"), _v$4)) : EmptyState(new _P$6$3(reports, () => list.clearFilters()));
		});
	},
	enumerable: true,
	configurable: true
};
function _P$7$3(_p13, _p14, _p15, _p16) {
	this[_m$$7] = _p13;
	this[_m$2$5] = _p14;
	this[_m$3$5] = _p15;
	this[_m$4$4] = _p16;
	Object.defineProperty(this, "when", _d$9$2);
	Object.defineProperty(this, "fallback", _d$10$2);
	Object.defineProperty(this, "children", _d$11$1);
}
_P$7$3.prototype = Object.prototype;
var _d$12$1 = {
	get() {
		const reports = this[_m$$7];
		const filtered = this[_m$2$5];
		const list = this[_m$3$5];
		const formatWhen = this[_m$4$4];
		return [
			PageHeader(new _P$$8("Session reports", "Incidents, meals, naps, and other notes logged during care.")),
			ListToolbar(new _P$2$7(reports, filtered, list, "Search child, family, title, type, or severity", [{
				param: "status",
				label: "Type",
				options: REPORT_TYPE_OPTIONS
			}, {
				param: "severity",
				label: "Severity",
				options: REPORT_SEVERITY_OPTIONS
			}], [
				{
					value: "date",
					label: "Date"
				},
				{
					value: "child",
					label: "Child"
				},
				{
					value: "type",
					label: "Type"
				},
				{
					value: "severity",
					label: "Severity"
				}
			])),
			Show(new _P$7$3(reports, filtered, formatWhen, list))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$8$2(_p17, _p18, _p19, _p20) {
	this[_m$$7] = _p17;
	this[_m$2$5] = _p18;
	this[_m$3$5] = _p19;
	this[_m$4$4] = _p20;
	Object.defineProperty(this, "children", _d$12$1);
}
_P$8$2.prototype = Object.prototype;
var route$7 = { preload() {
	getReportLog();
} };
// src/routes/reports/calendar.tsx?pick=route&lang.tsx
var _tmpl$$6 = [
	"<div",
	" class=\"no-print wa-stack wa-gap-m\"><wa-button href=\"/reports\" appearance=\"plain\" size=\"small\">&#8592; Back to Reports</wa-button><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-m\" style=\"",
	"\"><div><label style=\"",
	"\">Month</label><select style=\"",
	"\">",
	"</select></div><div><label style=\"",
	"\">Year</label><select style=\"",
	"\">",
	"</select></div></div></div>"
];
var _tmpl$2$5 = [
	"<div",
	" style=\"",
	"\" class=\"print-header\"><h1 style=\"",
	"\" class=\"print-title no-print\">Care Sessions Calendar</h1><div style=\"",
	"\" class=\"print-month\">",
	"</div><div style=\"",
	"\" class=\"print-summary\">Total Sessions: <!--$-->",
	"<!--/--> | Total Hours: <!--$-->",
	"<!--/-->h</div></div>"
];
var _tmpl$3$5 = [
	"<div",
	" style=\"",
	"\" class=\"calendar-container\"><div style=\"",
	"\" class=\"calendar-day-headers\">",
	"</div><!--$-->",
	"<!--/--></div>"
];
var _tmpl$4$4 = ["<style", ">\n          @media print {\n            .no-print {\n              display: none !important;\n            }\n\n            /* Optimize for landscape orientation - single page */\n            @page {\n              size: landscape;\n              margin: 0.05in 0.2in;\n            }\n\n            * {\n              box-sizing: border-box;\n            }\n\n            html, body {\n              margin: 0 !important;\n              padding: 0 !important;\n              height: 100% !important;\n            }\n\n            /* Container optimization */\n            div[style*=\"max-width\"] {\n              max-width: 100% !important;\n              padding: 0 !important;\n              margin: 0 !important;\n              height: 100% !important;\n            }\n\n            /* Ultra-compact header for single page - override all inline styles */\n            .print-header {\n              page-break-after: avoid;\n              margin-bottom: 0.05rem !important;\n              padding: 0 !important;\n              line-height: 1 !important;\n              height: auto !important;\n              text-align: center !important;\n            }\n\n            /* Hide title in print */\n            .print-header h1.print-title,\n            .print-title {\n              display: none !important;\n            }\n\n            /* Month name - bigger for print */\n            .print-header .print-month,\n            .print-month {\n              font-size: 0.85rem !important;\n              margin: 0 0 0.02rem 0 !important;\n              padding: 0 !important;\n              line-height: 1 !important;\n              display: block !important;\n              font-weight: 600 !important;\n            }\n\n            /* Summary - show in print with appropriate size */\n            .print-header .print-summary,\n            .print-summary {\n              font-size: 0.65rem !important;\n              margin: 0 !important;\n              padding: 0 !important;\n              line-height: 1 !important;\n              display: block !important;\n            }\n\n            /* Calendar container - maximize space */\n            .calendar-container {\n              page-break-inside: avoid;\n              border-radius: 0 !important;\n              border: 1px solid #2d3748 !important;\n              margin-top: 0.02rem !important;\n              height: calc(100% - 0.2in) !important;\n              display: flex !important;\n              flex-direction: column !important;\n            }\n\n            /* Day headers - ultra compact */\n            .calendar-day-headers {\n              padding: 0.08rem 0.06rem !important;\n              border-bottom: 1px solid #2d3748 !important;\n              flex-shrink: 0 !important;\n            }\n\n            .calendar-day-header {\n              padding: 0.08rem 0.06rem !important;\n              font-size: 0.6rem !important;\n              font-weight: 700 !important;\n              line-height: 1 !important;\n            }\n\n            /* Calendar grid - ensure proper layout */\n            .calendar-grid {\n              display: grid !important;\n              grid-template-columns: repeat(7, 1fr) !important;\n              flex: 1 !important;\n              min-height: 0 !important;\n            }\n\n            /* Calendar day cells - fit on single page with header */\n            /* Landscape: 11in - 0.1in margins = 10.9in usable */\n            /* Header ~0.12in + Day headers ~0.12in = 0.24in */\n            /* Remaining ~10.66in / 6 rows = ~1.78in per row, use 1.15in to be safe */\n            .calendar-day-cell {\n              min-height: 0 !important;\n              height: 1.15in !important;\n              max-height: 1.15in !important;\n              padding: 0.08rem 0.08rem !important;\n              border: 1px solid #cbd5e0 !important;\n              overflow: hidden !important;\n              display: flex !important;\n              flex-direction: column !important;\n            }\n\n            /* Date numbers - compact */\n            .calendar-day-number {\n              font-size: 0.7rem !important;\n              margin-bottom: 0.08rem !important;\n              line-height: 1 !important;\n              flex-shrink: 0 !important;\n            }\n\n            /* Sessions container */\n            .calendar-sessions {\n              gap: 0.08rem !important;\n              flex: 1 !important;\n              overflow: hidden !important;\n              min-height: 0 !important;\n            }\n\n            /* Hide \"No sessions\" text in print */\n            .no-sessions-text {\n              display: none !important;\n            }\n\n            /* Session blocks - ultra compact for print */\n            .session-block {\n              padding: 0.1rem 0.15rem !important;\n              margin-bottom: 0.06rem !important;\n              font-size: 0.55rem !important;\n              line-height: 1.1 !important;\n              border-left-width: 1.5px !important;\n            }\n\n            .session-family {\n              font-size: 0.6rem !important;\n              font-weight: 700 !important;\n              margin-bottom: 0.03rem !important;\n              line-height: 1.1 !important;\n            }\n\n            .session-children {\n              font-size: 0.5rem !important;\n              margin-bottom: 0.03rem !important;\n              line-height: 1.1 !important;\n            }\n\n            .session-time {\n              font-size: 0.5rem !important;\n              line-height: 1.1 !important;\n            }\n          }\n        </style>"];
var _tmpl$5$4 = ["<wa-button", " variant=\"brand\" appearance=\"filled\">Print Calendar</wa-button>"];
var _tmpl$6$3 = [
	"<option",
	"",
	"",
	">",
	"</option>"
];
var _tmpl$7$3 = [
	"<div",
	" style=\"",
	"\" class=\"calendar-day-header\">",
	"</div>"
];
var _tmpl$8$3 = [
	"<div",
	" style=\"",
	"\" class=\"calendar-grid\">",
	"</div>"
];
var _tmpl$9$3 = [
	"<div",
	" style=\"",
	"\">Loading sessions...</div>"
];
var _tmpl$10$3 = [
	"<div",
	" style=\"",
	"\" class=\"calendar-day-cell\"><div style=\"",
	"\" class=\"calendar-day-number\">",
	"</div><div style=\"",
	"\" class=\"calendar-sessions\">",
	"</div></div>"
];
var _tmpl$11$3 = [
	"<div",
	" style=\"",
	"\" class=\"no-sessions-text\">No sessions</div>"
];
var _tmpl$12$3 = [
	"<div",
	" style=\"",
	"\" class=\"session-block\"><div style=\"",
	"\" class=\"session-family\">",
	"</div><!--$-->",
	"<!--/--><div style=\"",
	"\" class=\"session-time\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--> (<!--$-->",
	"<!--/-->)</div></div>"
];
var _tmpl$13$3 = [
	"<div",
	" style=\"",
	"\" class=\"session-children\">",
	"</div>"
];
var _m$$6 = Symbol();
var _m$2$4 = Symbol();
var _m$3$4 = Symbol();
var _m$4$3 = Symbol();
var _m$5$3 = Symbol();
var _m$6$3 = Symbol();
var _m$7$2 = Symbol();
var _m$8$2 = Symbol();
var _m$9$2 = Symbol();
var _m$10$2 = Symbol();
var _m$11$1 = Symbol();
var _m$12$1 = Symbol();
var _d$$7 = {
	get() {
		return (0, this[_m$$6])();
	},
	enumerable: true,
	configurable: true
};
var _d$2$6 = {
	get() {
		var _v$13 = ssrHydrationKey();
		return ssr(_tmpl$5$4, _v$13);
	},
	enumerable: true,
	configurable: true
};
function _P$$7(_p, _p2) {
	this[_m$$6] = _p;
	this.title = _p2;
	Object.defineProperty(this, "description", _d$$7);
	Object.defineProperty(this, "actions", _d$2$6);
}
_P$$7.prototype = Object.prototype;
var _d$3$5 = {
	get() {
		return (0, this[_m$$6])(this[_m$2$4]);
	},
	enumerable: true,
	configurable: true
};
function _P$2$6(_p3, _p4, _p5) {
	this[_m$$6] = _p3;
	this[_m$2$4] = _p4;
	Object.defineProperty(this, "each", _d$3$5);
	this.children = _p5;
}
_P$2$6.prototype = Object.prototype;
var _d$4$4 = {
	get() {
		return (0, this[_m$$6])();
	},
	enumerable: true,
	configurable: true
};
function _P$3$4(_p6, _p7) {
	this[_m$$6] = _p6;
	Object.defineProperty(this, "each", _d$4$4);
	this.children = _p7;
}
_P$3$4.prototype = Object.prototype;
var _d$5$3 = {
	get() {
		const monthName = this[_m$$6];
		const selectedMonth = this[_m$2$4];
		const selectedYear = this[_m$3$4];
		const today = this[_m$4$3];
		const totalSessions = this[_m$5$3];
		const totalHours = this[_m$6$3];
		const sessions = this[_m$7$2];
		const calendarDays = this[_m$8$2];
		const getSessionsForDay = this[_m$9$2];
		const isCurrentMonth = this[_m$10$2];
		const formatDuration = this[_m$11$1];
		const formatTime = this[_m$12$1];
		var _v$, _v$2, _s$, _v$3, _s$2, _v$4, _v$5, _v$6, _v$7, _v$8, _v$9, _v$10, _v$11, _v$12;
		return [
			(_v$ = ssrHydrationKey(), _v$2 = escape(PageHeader(new _P$$7(monthName, "Care Sessions Calendar"))), _s$ = ssrSelect(selectedMonth()), _v$3 = scope(() => {
				return ssrIn(_s$, () => {
					return escape(Array.from({ length: 12 }, (_, i) => {
						var _v$14 = ssrHydrationKey(), _v$15 = () => {
							return ssrOption(i);
						}, _v$16 = scope(() => {
							return escape(new Date(selectedYear(), i, 1).toLocaleDateString("en-US", { month: "long" }));
						});
						return ssr(_tmpl$6$3, _v$14, ssrAttribute("value", escape(i, true)), _v$15, _v$16);
					}));
				});
			}), _s$2 = ssrSelect(selectedYear()), _v$4 = scope(() => {
				return ssrIn(_s$2, () => {
					return escape(Array.from({ length: 5 }, (_, i) => {
						const year = today.getFullYear() - i;
						var _v$17 = ssrHydrationKey(), _v$18 = () => {
							return ssrOption(year);
						}, _v$19 = escape(year);
						return ssr(_tmpl$6$3, _v$17, ssrAttribute("value", escape(year, true)), _v$18, _v$19);
					}));
				});
			}), ssr(_tmpl$$6, _v$, _v$2, ssrStyleProperty("flex-wrap:", "wrap"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.25rem", "font-size:", "0.875rem", "color:", "var(--color-text)", "font-weight:", "500"), ssrStyleProperties("padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "0.875rem"), _v$3, ssrStyleProperties("display:", "block", "margin-bottom:", "0.25rem", "font-size:", "0.875rem", "color:", "var(--color-text)", "font-weight:", "500"), ssrStyleProperties("padding:", "0.5rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "0.875rem"), _v$4)),
			(_v$5 = ssrHydrationKey(), _v$6 = scope(() => {
				return escape(monthName());
			}), _v$7 = scope(() => {
				return escape(totalSessions());
			}), _v$8 = scope(() => {
				return escape(totalHours());
			}), ssr(_tmpl$2$5, _v$5, ssrStyleProperties("margin-bottom:", "1rem", "text-align:", "center"), ssrStyleProperties("font-size:", "1.75rem", "font-weight:", "700", "color:", "var(--color-text)", "margin:", "0 0 0.5rem 0"), ssrStyleProperties("font-size:", "1.125rem", "color:", "var(--color-text)", "margin-bottom:", "0.5rem"), _v$6, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$7, _v$8)),
			(_v$9 = ssrHydrationKey(), _v$10 = escape(For({
				each: [
					"Sun",
					"Mon",
					"Tue",
					"Wed",
					"Thu",
					"Fri",
					"Sat"
				],
				children: (day) => {
					var _v$20 = ssrHydrationKey(), _v$21 = escape(day);
					return ssr(_tmpl$7$3, _v$20, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)", "font-size:", "0.875rem"), _v$21);
				}
			})), _v$11 = scope((() => {
				var _c$ = memo(() => {
					return sessions() !== void 0;
				});
				return () => {
					var _v$22, _v$23, _v$24;
					return _c$() ? (_v$22 = ssrHydrationKey(), _v$23 = escape(For(new _P$3$4(calendarDays, (day) => {
						const daySessions = createMemo(() => {
							if (!sessions()) return [];
							return getSessionsForDay(day);
						});
						const isCurrentMonthDay = isCurrentMonth(day);
						const isToday = day.getDate() === today.getDate() && day.getMonth() === today.getMonth() && day.getFullYear() === today.getFullYear();
						var _v$25 = ssrHydrationKey(), _v$26 = scope(() => {
							return escape(day.getDate());
						}), _v$27 = scope((() => {
							var _c$2 = memo(() => {
								return daySessions().length > 0;
							});
							return () => {
								var _v$28;
								return _c$2() ? escape(For(new _P$2$6(getSessionsForDay, day, (session) => {
									const startTime = ensureDate(session.scheduledStart);
									const endTime = ensureDate(session.scheduledEnd);
									const duration = formatDuration(startTime, endTime);
									var _v$29 = ssrHydrationKey(), _v$30 = scope(() => {
										return escape(session.family.familyName);
									}), _v$31 = scope((() => {
										var _c$3 = memo(() => {
											return !!(session.children && session.children.length > 0);
										});
										return () => {
											var _v$35, _v$36;
											return _c$3() ? (_v$35 = ssrHydrationKey(), _v$36 = scope(() => {
												return escape(session.children.map((c) => `${c.firstName} ${c.lastName}`).join(", "));
											}), ssr(_tmpl$13$3, _v$35, ssrStyleProperties("font-size:", "0.65rem", "color:", "var(--color-text)", "margin-bottom:", "0.125rem"), _v$36)) : void 0;
										};
									})()), _v$32 = scope(() => {
										return escape(formatTime(startTime));
									}), _v$33 = scope(() => {
										return escape(formatTime(endTime));
									}), _v$34 = escape(duration);
									return ssr(_tmpl$12$3, _v$29, ssrStyleProperties("padding:", "0.25rem 0.375rem", "background-color:", "var(--wa-color-brand-fill-normal)", "color:", "#2c5282", "border-radius:", "4px", "font-size:", "0.7rem", "line-height:", "1.3", "border-left:", "2px solid #2c5282", "margin-bottom:", "0.2rem"), ssrStyleProperties("font-weight:", "600", "font-size:", "0.7rem", "margin-bottom:", "0.125rem"), _v$30, _v$31, ssrStyleProperties("font-size:", "0.65rem", "color:", "#1a365d", "font-weight:", "500"), _v$32, _v$33, _v$34);
								}))) : (_v$28 = ssrHydrationKey(), ssr(_tmpl$11$3, _v$28, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-subtle)", "font-style:", "italic")));
							};
						})());
						return ssr(_tmpl$10$3, _v$25, ssrStyleProperties("minHeight:", "120px", "border:", "1px solid var(--color-border)", "padding:", "0.5rem", "background-color:", isCurrentMonthDay ? "var(--color-surface)" : "var(--color-surface-muted)", "position:", "relative"), ssrStyleProperties("font-weight:", isToday ? "700" : "400", "color:", isCurrentMonthDay ? "var(--color-text)" : "var(--color-text-subtle)", "margin-bottom:", "0.25rem", "font-size:", isToday ? "1rem" : "0.875rem"), _v$26, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.25rem"), _v$27);
					}))), ssr(_tmpl$8$3, _v$22, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)"), _v$23)) : (_v$24 = ssrHydrationKey(), ssr(_tmpl$9$3, _v$24, ssrStyleProperties("padding:", "2rem", "text-align:", "center", "color:", "var(--color-text-muted)")));
				};
			})()), ssr(_tmpl$3$5, _v$9, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)", "background-color:", "var(--color-surface-muted)", "borderBottom:", "2px solid var(--color-border)"), _v$10, _v$11)),
			(_v$12 = ssrHydrationKey(), ssr(_tmpl$4$4, _v$12))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$4$3(_p8, _p9, _p0, _p1, _p10, _p11, _p12, _p13, _p14, _p15, _p16, _p17) {
	this[_m$$6] = _p8;
	this[_m$2$4] = _p9;
	this[_m$3$4] = _p0;
	this[_m$4$3] = _p1;
	this[_m$5$3] = _p10;
	this[_m$6$3] = _p11;
	this[_m$7$2] = _p12;
	this[_m$8$2] = _p13;
	this[_m$9$2] = _p14;
	this[_m$10$2] = _p15;
	this[_m$11$1] = _p16;
	this[_m$12$1] = _p17;
	Object.defineProperty(this, "children", _d$5$3);
}
_P$4$3.prototype = Object.prototype;
var route$6 = { preload() {
	const today = /* @__PURE__ */ new Date();
	getCareSessionsForRange(new Date(today.getFullYear(), today.getMonth() - 1, 1), new Date(today.getFullYear(), today.getMonth(), 0, 23, 59, 59));
} };
// src/routes/reports/index.tsx?pick=route&lang.tsx
var _tmpl$$5 = [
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
var _tmpl$2$4 = ["<wa-button", " variant=\"brand\">+ Add Service</wa-button>"];
var _tmpl$3$4 = [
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
var _tmpl$4$3 = [
	"<input",
	" type=\"hidden\" name=\"id\"",
	">"
];
var _tmpl$5$3 = ["<wa-callout", " variant=\"neutral\">Code cannot be changed after creation</wa-callout>"];
var _tmpl$6$2 = [
	"<wa-checkbox",
	" name=\"isActive\" value=\"true\"",
	">Active</wa-checkbox>"
];
var _tmpl$7$2 = [
	"<p",
	" class=\"wa-body-m wa-color-text-quiet\" style=\"",
	"\">Loading services...</p>"
];
var _tmpl$8$2 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\">",
	"</div></wa-card>"
];
var _tmpl$9$2 = [
	"<wa-card",
	"><div class=\"wa-stack wa-gap-m\" style=\"",
	"\"><p class=\"wa-body-m wa-color-text-quiet\">No services yet.</p><wa-button variant=\"brand\">Create Your First Service</wa-button></div></wa-card>"
];
var _tmpl$10$2 = [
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
var _tmpl$11$2 = ["<wa-tag", " variant=\"warning\" appearance=\"filled-outlined\">Per Child</wa-tag>"];
var _tmpl$12$2 = [
	"<p",
	" class=\"wa-body-s wa-color-text-quiet\">",
	"</p>"
];
var _tmpl$13$2 = [
	"<span",
	" class=\"wa-body-s wa-color-text-quiet\"><strong class=\"wa-color-text-normal\">Rate:</strong> <!--$-->",
	"<!--/-->/hr<!--$-->",
	"<!--/--></span>"
];
var _tmpl$14$2 = ["<span", " class=\"wa-body-s wa-color-text-quiet\"><strong class=\"wa-color-text-normal\">Requires:</strong> Children</span>"];
var _lk$ = { href: "/reports/activity" };
var _lk$2 = { href: "/reports/year-end" };
var _lk$3 = { href: "/reports/calendar" };
var _lk$4 = { href: "/reports/income" };
var _m$$5 = Symbol();
var _m$2$3 = Symbol();
var _m$3$3 = Symbol();
var _m$4$2 = Symbol();
var _m$5$2 = Symbol();
var _m$6$2 = Symbol();
var _d$$6 = {
	get() {
		return (0, this[_m$$5])();
	},
	enumerable: true,
	configurable: true
};
function _P$$6(_p, _p2) {
	this[_m$$5] = _p;
	Object.defineProperty(this, "each", _d$$6);
	this.children = _p2;
}
_P$$6.prototype = Object.prototype;
var _d$2$5 = {
	get() {
		const showCreateForm = this[_m$$5];
		const editingServiceId = this[_m$2$3];
		const editingService = this[_m$3$3];
		const createSubmission = this[_m$4$2];
		const updateSubmission = this[_m$5$2];
		const allServices = this[_m$6$2];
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
				return _c$() ? (_v$5 = ssrHydrationKey(), ssr(_tmpl$2$4, _v$5)) : void 0;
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
						}, ssr(_tmpl$4$3, _v$22, _v$23)) : void 0;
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
						return _c$5() ? (_v$24 = ssrHydrationKey(), ssr(_tmpl$5$3, _v$24)) : void 0;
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
						}, ssr(_tmpl$6$2, _v$25, _v$26)) : void 0;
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
				})(), ssr(_tmpl$3$4, _v$6, _v$7, _v$8, _v$9, ssrStyleProperty("--min-column-size:", "16rem"), _g$2, _g$2, _g$2, _g$2, _v$14, _v$15, ssrStyleProperty("--min-column-size:", "14rem"), _g$, _g$, ssrStyleProperty("font-weight:", "600"), _v$18, _v$19, _v$20, _v$21)) : void 0;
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
					})() ? (_v$28 = ssrHydrationKey(), _v$29 = escape(For(new _P$$6(allServices, (service) => {
						var _v$31 = ssrHydrationKey(), _v$32 = scope(() => {
							return escape(service.name);
						}), _v$33 = scope(() => {
							return escape(service.code);
						}), _v$34 = scope((() => {
							var _c$8 = memo(() => {
								return service.pricingType === "PER_CHILD";
							});
							return () => {
								var _v$38;
								return _c$8() ? (_v$38 = ssrHydrationKey(), ssr(_tmpl$11$2, _v$38)) : void 0;
							};
						})()), _v$35 = scope((() => {
							var _c$9 = memo(() => {
								return !!service.description;
							});
							return () => {
								var _v$39, _v$40;
								return _c$9() ? (_v$39 = ssrHydrationKey(), _v$40 = scope(() => {
									return escape(service.description);
								}), ssr(_tmpl$12$2, _v$39, _v$40)) : void 0;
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
								}, ssr(_tmpl$13$2, _v$41, _v$42, _v$43)) : void 0;
							};
						})()), _v$37 = scope((() => {
							var _c$11 = memo(() => {
								return !!service.requiresChildren;
							});
							return () => {
								var _v$44;
								return _c$11() ? (_v$44 = ssrHydrationKey(), ssr(_tmpl$14$2, _v$44)) : void 0;
							};
						})());
						return ssr(_tmpl$10$2, _v$31, ssrStyleProperty("flex:", "1"), _v$32, _v$33, _v$34, _v$35, _v$36, _v$37);
					}))), ssr(_tmpl$8$2, _v$28, _v$29)) : (_v$30 = ssrHydrationKey(), ssr(_tmpl$9$2, _v$30, ssrStyleProperty("text-align:", "center")));
				})) : (_v$27 = ssrHydrationKey(), ssr(_tmpl$7$2, _v$27, ssrStyleProperties("text-align:", "center", "padding:", "3rem")));
			};
		})()), ssr(_tmpl$$5, _v$, ssrStyleProperty("--min-column-size:", "18rem"), ssrLinkClaim(_lk$), ssrStyleProperty("font-size:", "2rem"), ssrLinkClaim(_lk$2), ssrStyleProperty("font-size:", "2rem"), ssrLinkClaim(_lk$3), ssrStyleProperty("font-size:", "2rem"), ssrLinkClaim(_lk$4), _v$2, _v$3, _v$4))];
	},
	enumerable: true,
	configurable: true
};
function _P$2$5(_p3, _p4, _p5, _p6, _p7, _p8) {
	this[_m$$5] = _p3;
	this[_m$2$3] = _p4;
	this[_m$3$3] = _p5;
	this[_m$4$2] = _p6;
	this[_m$5$2] = _p7;
	this[_m$6$2] = _p8;
	Object.defineProperty(this, "children", _d$2$5);
}
_P$2$5.prototype = Object.prototype;
var route$5 = { preload() {
	getUser();
	getAllServices();
} };
// src/lib/reports.ts
var buildYearEndCsv = function buildYearEndCsv(report, taxSummary) {
	const rows = [];
	rows.push(`Year-End Report ${taxSummary.year},${csvEscape(report.familyName)}`);
	rows.push(`Parent,${csvEscape(report.parentName)}`);
	rows.push(`Email,${csvEscape(report.email)}`);
	rows.push("");
	rows.push("Annual Summary (cash basis - payments received)");
	rows.push(`Gross Income,${csvEscape(taxSummary.grossIncome)}`);
	rows.push(`Total Expenses,${csvEscape(taxSummary.totalExpenses)}`);
	rows.push(`Net Income,${csvEscape(taxSummary.netIncome)}`);
	rows.push("");
	rows.push("Expenses by Category");
	rows.push("Category,Amount,Count");
	taxSummary.byCategory.forEach((row) => {
		rows.push(`${csvEscape(row.category)},${csvEscape(row.amount)},${row.count}`);
	});
	rows.push("");
	rows.push("Sessions");
	rows.push("Date,Service,Hours,Rate,Session Amount,Expenses,Total,Status");
	report.sessions.forEach((session) => {
		rows.push([
			csvEscape(new Date(session.date).toLocaleDateString()),
			csvEscape(session.serviceName),
			session.hours.toFixed(2),
			csvEscape(session.hourlyRate ?? ""),
			csvEscape(session.sessionAmount),
			csvEscape(session.expenses),
			csvEscape(session.totalAmount),
			csvEscape(session.status)
		].join(","));
	});
	rows.push("");
	rows.push(`Total Hours,${report.totalHours.toFixed(2)}`);
	rows.push(`Total Sessions,${report.totalSessions}`);
	rows.push(`Total Amount,${csvEscape(report.totalAmount)}`);
	rows.push(`Total Paid,${csvEscape(report.totalPaid)}`);
	rows.push(`Outstanding,${csvEscape(report.totalOutstanding)}`);
	return rows.join("\n");
};
var csvEscape = function csvEscape(value) {
	const str = value == null ? "" : String(value);
	if (str.includes(",") || str.includes("\"") || str.includes("\n")) return `"${str.replace(/"/g, "\"\"")}"`;
	return str;
};
var getExpenseCategoriesForYear = async function getExpenseCategoriesForYear(year, familyId) {
	const startDate = new Date(year, 0, 1);
	const endDate = new Date(year, 11, 31, 23, 59, 59, 999);
	let standaloneQuery = dbIncludingDeleted.expense.where((expense) => expense.expenseDate.gte(startDate)).where((expense) => expense.expenseDate.lte(endDate));
	if (familyId) standaloneQuery = standaloneQuery.where({ familyId });
	const standalone = await standaloneQuery.select("amount", "category").all();
	let sessionsQuery = dbIncludingDeleted.careSession.where((session) => session.scheduledStart.gte(startDate)).where((session) => session.scheduledStart.lte(endDate));
	if (familyId) sessionsQuery = sessionsQuery.where({ familyId });
	const sessionIds = (await sessionsQuery.select("id").all()).map((s) => s.id);
	const sessionExpenses = sessionIds.length ? await dbIncludingDeleted.sessionExpense.where((expense) => expense.sessionId.in(sessionIds)).select("amount", "category").all() : [];
	const categoryMap = /* @__PURE__ */ new Map();
	for (const expense of [...standalone, ...sessionExpenses]) {
		const category = expense.category || "UNCATEGORIZED";
		const existing = categoryMap.get(category) ?? {
			total: sumMoney([]),
			count: 0
		};
		categoryMap.set(category, {
			total: addMoney(existing.total, expense.amount),
			count: existing.count + 1
		});
	}
	return Array.from(categoryMap.entries()).map(([category, data]) => ({
		category,
		amount: moneyToString(data.total),
		count: data.count
	})).sort((a, b) => compareMoney(b.amount, a.amount));
};
var generateYearEndReport = async function generateYearEndReport(familyId, year) {
	const startDate = new Date(year, 0, 1);
	const endDate = new Date(year, 11, 31, 23, 59, 59, 999);
	const family = await dbIncludingDeleted.family.where({ id: familyId }).include("children", (children) => children.select("id", "firstName", "lastName", "dateOfBirth").orderBy((child) => child.firstName.asc())).include("familyMembers", (members) => members.where({ relationship: "PARENT" }).select("firstName", "lastName", "relationship")).first();
	if (!family) throw new Error("Family not found");
	const sessions = await dbIncludingDeleted.careSession.where({ familyId }).where((session) => session.scheduledStart.gte(startDate)).where((session) => session.scheduledStart.lte(endDate)).where((session) => session.status.in([
		"COMPLETED",
		"IN_PROGRESS",
		"SCHEDULED"
	])).include("service", (service) => service.select("id", "name")).include("children", (children) => children.select("id", "firstName", "lastName")).include("expenses", (expenses) => expenses.select("amount")).include("payments", (payments) => payments.where({ status: "PAID" }).select("amount", "paidDate")).orderBy((session) => session.scheduledStart.asc()).all();
	let totalHours = 0;
	let totalAmount = sumMoney([]);
	let totalPaid = sumMoney([]);
	const sessionReports = sessions.map((session) => {
		const hours = calculateHours(session.scheduledStart, session.scheduledEnd);
		const sessionAmount = calculateSessionCost(hours, session.hourlyRate);
		const expenses = sumMoney(session.expenses.map((exp) => exp.amount));
		const sessionTotal = addMoney(sessionAmount, expenses);
		totalHours += hours;
		totalAmount = addMoney(totalAmount, sessionTotal);
		const sessionPaid = sumMoney(session.payments.map((pay) => pay.amount));
		totalPaid = addMoney(totalPaid, sessionPaid);
		return {
			id: session.id,
			date: session.scheduledStart,
			startTime: session.scheduledStart,
			endTime: session.scheduledEnd,
			serviceName: session.service?.name ?? "Unknown",
			children: session.children,
			hours,
			hourlyRate: session.hourlyRate != null ? moneyToString(session.hourlyRate) : null,
			sessionAmount: moneyToString(sessionAmount),
			expenses: moneyToString(expenses),
			totalAmount: moneyToString(sessionTotal),
			status: session.status
		};
	});
	const totalPaidFromPayments = sumMoney((await dbIncludingDeleted.payment.where({
		familyId,
		status: "PAID"
	}).where((payment) => payment.paidDate.gte(startDate)).where((payment) => payment.paidDate.lte(endDate)).select("amount").all()).map((pay) => pay.amount));
	if (compareMoney(totalPaidFromPayments, totalPaid) > 0) totalPaid = totalPaidFromPayments;
	const standaloneExpenses = await dbIncludingDeleted.expense.where({ familyId: family.id }).where((expense) => expense.expenseDate.gte(startDate)).where((expense) => expense.expenseDate.lte(endDate)).select("amount", "description", "category", "expenseDate").all();
	const totalStandaloneExpenses = sumMoney(standaloneExpenses.map((exp) => exp.amount));
	const totalOutstanding = subtractMoney(totalAmount, totalPaid);
	return serializeMoneyDeep({
		familyId: family.id,
		familyName: family.familyName,
		parentName: formatParentNames(family.parentFirstName, family.parentLastName, family.familyMembers),
		email: family.email,
		phone: family.phone,
		address: family.address,
		city: family.city,
		state: family.state,
		zipCode: family.zipCode,
		children: family.children,
		sessions: sessionReports,
		standaloneExpenses,
		totalHours,
		totalSessions: sessions.length,
		totalAmount: moneyToString(totalAmount),
		totalPaid: moneyToString(totalPaid),
		totalOutstanding: moneyToString(totalOutstanding),
		totalStandaloneExpenses: moneyToString(totalStandaloneExpenses)
	});
};
var serverFunction_1$1 = registerServerReference("getYearEndFamilyReport-ea5a4f78", async (familyId, year) => {
	await requireOwner();
	return generateYearEndReport(familyId, year);
});
var getYearEndFamilyReport = query(createServerReference(serverFunction_1$1), "year-end-family-report");
var serverFunction_2$1 = registerServerReference("getAllFamiliesForReports-ea5a4f78", async () => {
	await requireOwner();
	return await dbIncludingDeleted.family.select("id", "familyName", "parentFirstName", "parentLastName").include("familyMembers", (members) => members.where({ relationship: "PARENT" }).select("firstName", "lastName", "relationship")).orderBy((family) => family.familyName.asc()).all();
});
var getAllFamiliesForReports = query(createServerReference(serverFunction_2$1), "all-families-for-reports");
var serverFunction_3$1 = registerServerReference("getAllYearEndReports-ea5a4f78", async (year) => {
	await requireOwner();
	const families = await dbIncludingDeleted.family.select("id").orderBy((family) => family.familyName.asc()).all();
	return await Promise.all(families.map((family) => generateYearEndReport(family.id, year)));
});
var getAllYearEndReports = query(createServerReference(serverFunction_3$1), "all-year-end-reports");
var serverFunction_4$1 = registerServerReference("getIncomeReport-ea5a4f78", async (year, month) => {
	await requireOwner();
	let startDate;
	let endDate;
	let period;
	if (month !== void 0 && month !== null) {
		startDate = new Date(year, month - 1, 1);
		endDate = new Date(year, month, 0, 23, 59, 59, 999);
		period = `${year}-${String(month).padStart(2, "0")}`;
	} else {
		startDate = new Date(year, 0, 1);
		endDate = new Date(year, 11, 31, 23, 59, 59, 999);
		period = String(year);
	}
	const payments = await dbIncludingDeleted.payment.where({ status: "PAID" }).where((payment) => payment.paidDate.gte(startDate)).where((payment) => payment.paidDate.lte(endDate)).include("family", (family) => family.select("id", "familyName")).all();
	const grossIncome = sumMoney(payments.map((payment) => payment.amount));
	const sessions = await dbIncludingDeleted.careSession.where((session) => session.scheduledStart.gte(startDate)).where((session) => session.scheduledStart.lte(endDate)).select("id", "scheduledStart").all();
	const sessionIds = sessions.map((s) => s.id);
	const expenses = sessionIds.length ? await dbIncludingDeleted.sessionExpense.where((expense) => expense.sessionId.in(sessionIds)).all() : [];
	const totalExpenses = sumMoney(expenses.map((exp) => exp.amount));
	const netIncome = subtractMoney(grossIncome, totalExpenses);
	const familyMap = /* @__PURE__ */ new Map();
	payments.forEach((payment) => {
		if (payment.familyId && payment.family) {
			const existing = familyMap.get(payment.familyId) || {
				familyName: payment.family.familyName,
				amount: sumMoney([]),
				paymentCount: 0
			};
			existing.amount = addMoney(existing.amount, payment.amount);
			existing.paymentCount += 1;
			familyMap.set(payment.familyId, existing);
		}
	});
	const byFamily = Array.from(familyMap.entries()).map(([familyId, data]) => ({
		familyId,
		familyName: data.familyName,
		amount: moneyToString(data.amount),
		paymentCount: data.paymentCount
	}));
	const monthMap = /* @__PURE__ */ new Map();
	if (month !== void 0 && month !== null) monthMap.set(period, {
		grossIncome: sumMoney([]),
		expenses: sumMoney([])
	});
	else for (let m = 1; m <= 12; m++) monthMap.set(`${year}-${String(m).padStart(2, "0")}`, {
		grossIncome: sumMoney([]),
		expenses: sumMoney([])
	});
	payments.forEach((payment) => {
		if (payment.paidDate) {
			const paymentDate = new Date(payment.paidDate);
			const monthKey = `${paymentDate.getFullYear()}-${String(paymentDate.getMonth() + 1).padStart(2, "0")}`;
			const existing = monthMap.get(monthKey);
			if (existing) {
				existing.grossIncome = addMoney(existing.grossIncome, payment.amount);
				monthMap.set(monthKey, existing);
			}
		}
	});
	expenses.forEach((expense) => {
		const session = sessions.find((s) => s.id === expense.sessionId);
		if (session && session.scheduledStart) {
			const sessionDate = new Date(session.scheduledStart);
			const monthKey = `${sessionDate.getFullYear()}-${String(sessionDate.getMonth() + 1).padStart(2, "0")}`;
			const existing = monthMap.get(monthKey);
			if (existing) {
				existing.expenses = addMoney(existing.expenses, expense.amount);
				monthMap.set(monthKey, existing);
			}
		}
	});
	const byMonth = Array.from(monthMap.entries()).map(([month, data]) => ({
		month,
		grossIncome: moneyToString(data.grossIncome),
		expenses: moneyToString(data.expenses),
		netIncome: moneyToString(subtractMoney(data.grossIncome, data.expenses))
	})).sort((a, b) => a.month.localeCompare(b.month));
	return {
		period,
		startDate,
		endDate,
		grossIncome: moneyToString(grossIncome),
		totalExpenses: moneyToString(totalExpenses),
		netIncome: moneyToString(netIncome),
		paymentCount: payments.length,
		expenseCount: expenses.length,
		byFamily: byFamily.sort((a, b) => compareMoney(b.amount, a.amount)),
		byMonth
	};
});
query(createServerReference(serverFunction_4$1), "income-report");
var serverFunction_5$1 = registerServerReference("getAnnualTaxSummary-ea5a4f78", async (year, familyId) => {
	await requireOwner();
	if (familyId) await assertFamilyExists(familyId);
	const startDate = new Date(year, 0, 1);
	const endDate = new Date(year, 11, 31, 23, 59, 59, 999);
	let paymentsQuery = dbIncludingDeleted.payment.where({ status: "PAID" }).where((payment) => or(payment.taxYear.eq(year), and(payment.paidDate.gte(startDate), payment.paidDate.lte(endDate))));
	if (familyId) paymentsQuery = paymentsQuery.where({ familyId });
	const payments = await paymentsQuery.select("amount").all();
	const grossIncome = sumMoney(payments.map((p) => p.amount));
	const byCategory = await getExpenseCategoriesForYear(year, familyId);
	const totalExpenses = sumMoney(byCategory.map((c) => c.amount));
	return {
		year,
		grossIncome: moneyToString(grossIncome),
		totalExpenses: moneyToString(totalExpenses),
		netIncome: moneyToString(subtractMoney(grossIncome, totalExpenses)),
		paymentCount: payments.length,
		byCategory
	};
});
var getAnnualTaxSummary = query(createServerReference(serverFunction_5$1), "annual-tax-summary");
var serverFunction_6$1 = registerServerReference("exportYearEndCsv-ea5a4f78", async (year, familyId) => {
	await requireOwner();
	if (familyId) {
		const report = await generateYearEndReport(familyId, year);
		const taxSummary = await getExpenseCategoriesForYear(year, familyId).then(async (byCategory) => {
			const payments = await dbIncludingDeleted.payment.where({
				status: "PAID",
				familyId
			}).where((payment) => or(payment.taxYear.eq(year), and(payment.paidDate.gte(new Date(year, 0, 1)), payment.paidDate.lte(new Date(year, 11, 31, 23, 59, 59, 999))))).select("amount").all();
			const grossIncome = sumMoney(payments.map((p) => p.amount));
			const totalExpenses = sumMoney(byCategory.map((c) => c.amount));
			return {
				year,
				grossIncome: moneyToString(grossIncome),
				totalExpenses: moneyToString(totalExpenses),
				netIncome: moneyToString(subtractMoney(grossIncome, totalExpenses)),
				paymentCount: payments.length,
				byCategory
			};
		});
		return {
			filename: `year-end-${year}-${report.familyName.replace(/\s+/g, "-").toLowerCase()}.csv`,
			content: buildYearEndCsv(report, taxSummary)
		};
	}
	const families = await dbIncludingDeleted.family.select("id").all();
	const sections = [];
	for (const family of families) {
		const report = await generateYearEndReport(family.id, year);
		const taxSummary = {
			year,
			grossIncome: report.totalPaid,
			totalExpenses: moneyToString(addMoney(report.totalStandaloneExpenses, sumMoney(report.sessions.map((s) => s.expenses)))),
			netIncome: moneyToString(subtractMoney(report.totalPaid, report.totalAmount)),
			paymentCount: 0,
			byCategory: await getExpenseCategoriesForYear(year, family.id)
		};
		sections.push(buildYearEndCsv(report, taxSummary));
		sections.push("");
	}
	return {
		filename: `year-end-${year}-all-families.csv`,
		content: sections.join("\n")
	};
});
query(createServerReference(serverFunction_6$1), "export-year-end-csv");
// src/routes/reports/tax-summary.tsx?pick=route&lang.tsx
var _tmpl$3$3 = ["<p", " class=\"empty-state\">Loading tax summary&#8230;</p>"];
var _m$$4 = Symbol();
var _d$$5 = {
	get() {
		return (0, this[_m$$4])();
	},
	enumerable: true,
	configurable: true
};
function _P$$5(_p, _p2) {
	this[_m$$4] = _p;
	Object.defineProperty(this, "each", _d$$5);
	this.children = _p2;
}
_P$$5.prototype = Object.prototype;
var _d$2$4 = {
	get() {
		return (0, this[_m$$4])().byCategory;
	},
	enumerable: true,
	configurable: true
};
function _P$2$4(_p3, _p4) {
	this[_m$$4] = _p3;
	Object.defineProperty(this, "each", _d$2$4);
	this.children = _p4;
}
_P$2$4.prototype = Object.prototype;
var _d$3$4 = {
	get() {
		return (0, this[_m$$4])();
	},
	enumerable: true,
	configurable: true
};
var _d$4$3 = {
	get() {
		var _v$12 = ssrHydrationKey();
		return ssr(_tmpl$3$3, _v$12);
	},
	enumerable: true,
	configurable: true
};
function _P$3$3(_p5, _p6) {
	this[_m$$4] = _p5;
	Object.defineProperty(this, "when", _d$3$4);
	Object.defineProperty(this, "fallback", _d$4$3);
	this.children = _p6;
}
_P$3$3.prototype = Object.prototype;
var route$4 = { preload() {
	ensureOwner();
	getUser();
	getAllFamiliesForReports();
} };
// src/routes/reports/year-end.tsx?pick=route&lang.tsx
var _tmpl$$4 = ["<wa-button", " href=\"/reports\" appearance=\"plain\" size=\"small\">&#8592; Back to Reports</wa-button>"];
var _tmpl$2$3 = [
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
var _tmpl$3$2 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\">Select a family to view their year-end report</div><div style=\"",
	"\">Choose a family from the dropdown above to generate their report for <!--$-->",
	"<!--/-->.</div></div>"
];
var _tmpl$4$2 = [
	"<option",
	"",
	"",
	">",
	"</option>"
];
var _tmpl$5$2 = [
	"<div",
	" style=\"",
	"\"><label style=\"",
	"\">Family</label><select style=\"",
	"\"><option value",
	">Select a family...</option><!--$-->",
	"<!--/--></select></div>"
];
var _tmpl$6$1 = [
	"<option",
	"",
	"",
	"><!--$-->",
	"<!--/--> (<!--$-->",
	"<!--/-->)</option>"
];
var _tmpl$7$1 = [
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
var _tmpl$8$1 = [
	"<div",
	"><div style=\"",
	"\">Email</div><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$9$1 = [
	"<div",
	"><div style=\"",
	"\">Phone</div><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$10$1 = [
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
var _tmpl$11$1 = [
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
var _tmpl$12$1 = [
	"<div",
	"><div style=\"",
	"\">Outstanding</div><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$13$1 = [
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
var _tmpl$14$1 = [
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
var _tmpl$15$1 = [
	"<div",
	" style=\"",
	"\"><h2 style=\"",
	"\">All Families - <!--$-->",
	"<!--/--> Reports</h2><!--$-->",
	"<!--/--></div>"
];
var _tmpl$16$1 = [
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
var _m$$3 = Symbol();
var _m$2$2 = Symbol();
var _m$3$2 = Symbol();
var _m$4$1 = Symbol();
var _m$5$1 = Symbol();
var _m$6$1 = Symbol();
var _m$7$1 = Symbol();
var _m$8$1 = Symbol();
var _m$9$1 = Symbol();
var _m$10$1 = Symbol();
var _d$$4 = {
	get() {
		return (0, this[_m$$3])();
	},
	enumerable: true,
	configurable: true
};
function _P$$4(_p, _p2) {
	this[_m$$3] = _p;
	Object.defineProperty(this, "each", _d$$4);
	this.children = _p2;
}
_P$$4.prototype = Object.prototype;
var _d$2$3 = {
	get() {
		return (0, this[_m$$3])().children;
	},
	enumerable: true,
	configurable: true
};
function _P$2$3(_p3, _p4) {
	this[_m$$3] = _p3;
	Object.defineProperty(this, "each", _d$2$3);
	this.children = _p4;
}
_P$2$3.prototype = Object.prototype;
var _d$3$3 = {
	get() {
		return (0, this[_m$$3])().sessions;
	},
	enumerable: true,
	configurable: true
};
function _P$3$2(_p5, _p6) {
	this[_m$$3] = _p5;
	Object.defineProperty(this, "each", _d$3$3);
	this.children = _p6;
}
_P$3$2.prototype = Object.prototype;
var _d$4$2 = {
	get() {
		return (0, this[_m$$3])().standaloneExpenses;
	},
	enumerable: true,
	configurable: true
};
function _P$4$2(_p7, _p8) {
	this[_m$$3] = _p7;
	Object.defineProperty(this, "each", _d$4$2);
	this.children = _p8;
}
_P$4$2.prototype = Object.prototype;
var _d$5$2 = {
	get() {
		const viewMode = this[_m$$3];
		const singleReport = this[_m$2$2];
		return memo(() => {
			return viewMode() === "single";
		})() && singleReport();
	},
	enumerable: true,
	configurable: true
};
function _P$5$2(_p9, _p0, _p1) {
	this[_m$$3] = _p9;
	this[_m$2$2] = _p0;
	Object.defineProperty(this, "when", _d$5$2);
	this.children = _p1;
}
_P$5$2.prototype = Object.prototype;
var _d$6$2 = {
	get() {
		return (0, this[_m$$3])();
	},
	enumerable: true,
	configurable: true
};
function _P$6$2(_p10, _p11) {
	this[_m$$3] = _p10;
	Object.defineProperty(this, "each", _d$6$2);
	this.children = _p11;
}
_P$6$2.prototype = Object.prototype;
var _d$7$2 = {
	get() {
		const viewMode = this[_m$$3];
		const allReports = this[_m$2$2];
		return memo(() => {
			return viewMode() === "all";
		})() && allReports();
	},
	enumerable: true,
	configurable: true
};
function _P$7$2(_p12, _p13, _p14) {
	this[_m$$3] = _p12;
	this[_m$2$2] = _p13;
	Object.defineProperty(this, "when", _d$7$2);
	this.children = _p14;
}
_P$7$2.prototype = Object.prototype;
var _d$8$2 = {
	get() {
		const viewMode = this[_m$$3];
		const selectedFamilyId = this[_m$2$2];
		return memo(() => {
			return viewMode() === "single";
		})() && !selectedFamilyId();
	},
	enumerable: true,
	configurable: true
};
var _d$9$1 = {
	get() {
		const selectedYear = this[_m$3$2];
		var _v$5 = ssrHydrationKey(), _v$6 = scope(() => {
			return escape(selectedYear());
		});
		return ssr(_tmpl$3$2, _v$5, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "3rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "text-align:", "center"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.5rem"), ssrStyleProperty("color:", "var(--color-text-muted)"), _v$6);
	},
	enumerable: true,
	configurable: true
};
function _P$8$1(_p15, _p16, _p17) {
	this[_m$$3] = _p15;
	this[_m$2$2] = _p16;
	this[_m$3$2] = _p17;
	Object.defineProperty(this, "when", _d$8$2);
	Object.defineProperty(this, "children", _d$9$1);
}
_P$8$1.prototype = Object.prototype;
var _d$10$1 = {
	get() {
		const selectedYear = this[_m$$3];
		const currentYear = this[_m$2$2];
		const viewMode = this[_m$3$2];
		const selectedFamilyId = this[_m$4$1];
		const families = this[_m$5$1];
		const singleReport = this[_m$6$1];
		const formatDate = this[_m$7$1];
		const formatTime = this[_m$8$1];
		const formatCurrency = this[_m$9$1];
		const allReports = this[_m$10$1];
		var _v$, _v$2, _s$, _v$3, _s$2, _v$4;
		return [
			(_v$ = ssrHydrationKey(), ssr(_tmpl$$4, _v$)),
			PageHeader({
				title: "Year-End Receipt Report",
				description: "Generate detailed year-end reports for families with session details, hours, and payment information."
			}),
			(_v$2 = ssrHydrationKey(), _s$ = ssrSelect(selectedYear()), _v$3 = scope(() => {
				return ssrIn(_s$, () => {
					return escape(Array.from({ length: 5 }, (_, i) => currentYear - i).map((year) => {
						var _v$7 = ssrHydrationKey(), _v$8 = () => {
							return ssrOption(year);
						}, _v$9 = escape(year);
						return ssr(_tmpl$4$2, _v$7, ssrAttribute("value", escape(year, true)), _v$8, _v$9);
					}));
				});
			}), _s$2 = ssrSelect(viewMode()), _v$4 = scope((() => {
				var _c$ = memo(() => {
					return viewMode() === "single";
				});
				return () => {
					var _v$10, _s$3, _v$11;
					return _c$() ? (_v$10 = ssrHydrationKey(), _s$3 = ssrSelect(selectedFamilyId()), _v$11 = ssrIn(_s$3, () => {
						return escape(For(new _P$$4(families, (family) => {
							var _v$12 = ssrHydrationKey(), _v$14 = () => {
								return ssrOption(family.id);
							}, _v$15 = scope(() => {
								return escape(family.familyName);
							}), _v$16 = scope(() => {
								return escape(formatParentNames(family.parentFirstName, family.parentLastName, family.familyMembers));
							}), _v$13 = () => {
								return ssrAttribute("value", escape(family.id, true));
							};
							return ssr(_tmpl$6$1, _v$12, _v$13, _v$14, _v$15, _v$16);
						})));
					}), ssr(_tmpl$5$2, _v$10, ssrStyleProperties("flex:", "2", "min-width:", "250px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrOption("", _s$3), _v$11)) : void 0;
				};
			})()), ssr(_tmpl$2$3, _v$2, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "box-shadow:", "0 1px 3px rgba(0,0,0,0.1)", "margin-bottom:", "2rem"), ssrStyleProperties("display:", "flex", "gap:", "1rem", "flex-wrap:", "wrap", "align-items:", "end"), ssrStyleProperties("flex:", "1", "min-width:", "200px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), _v$3, ssrStyleProperties("flex:", "1", "min-width:", "200px"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("width:", "100%", "padding:", "0.75rem", "border:", "1px solid var(--color-border-strong)", "border-radius:", "4px", "font-size:", "1rem"), ssrOption("all", _s$2), ssrOption("single", _s$2), _v$4)),
			Show(new _P$5$2(viewMode, singleReport, (report) => {
				var _v$17 = ssrHydrationKey(), _v$18 = scope(() => {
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
						}), ssr(_tmpl$8$1, _v$33, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$34)) : escape(report().email);
					};
				})()), _v$23 = scope((() => {
					var _c$3 = memo(() => {
						return !!report().phone;
					});
					return () => {
						var _v$35, _v$36;
						return _c$3() ? (_v$35 = ssrHydrationKey(), _v$36 = scope(() => {
							return escape(report().phone);
						}), ssr(_tmpl$9$1, _v$35, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$36)) : escape(report().phone);
					};
				})()), _v$24 = escape(For(new _P$2$3(report, (child) => {
					const dob = new Date(child.dateOfBirth);
					const age = selectedYear() - dob.getFullYear();
					var _v$37 = ssrHydrationKey(), _v$38 = scope(() => {
						return escape(child.firstName);
					}), _v$39 = scope(() => {
						return escape(child.lastName);
					}), _v$40 = escape(age), _v$41 = scope(() => {
						return escape(selectedYear());
					});
					return ssr(_tmpl$10$1, _v$37, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "4px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$38, _v$39, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$40, _v$41);
				}))), _v$25 = scope(() => {
					return escape(report().totalSessions);
				}), _v$26 = escape(For(new _P$3$2(report, (session) => {
					var _v$42 = ssrHydrationKey(), _v$43 = scope(() => {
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
					});
					return ssr(_tmpl$11$1, _v$42, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)"), _v$43, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)"), _v$44, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)"), _v$45, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)"), _v$46, _v$47, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)", "text-align:", "right"), _v$48, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)", "text-align:", "right"), _v$49, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)", "text-align:", "right"), _v$50, ssrStyleProperties("padding:", "0.75rem", "border:", "1px solid var(--color-border)", "text-align:", "right", "font-weight:", "600"), _v$51);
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
						}), ssr(_tmpl$12$1, _v$52, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "#e53e3e"), _v$53));
					};
				})()), _v$32 = scope((() => {
					var _c$5 = memo(() => {
						return !!(report().standaloneExpenses && report().standaloneExpenses.length > 0);
					});
					return () => {
						var _v$54, _v$55, _v$56, _v$57;
						return _c$5() ? (_v$54 = ssrHydrationKey(), _v$55 = scope(() => {
							return escape(report().standaloneExpenses.length);
						}), _v$56 = escape(For(new _P$4$2(report, (expense) => {
							var _v$58 = ssrHydrationKey(), _v$59 = scope(() => {
								return escape(formatDate(expense.expenseDate));
							}), _v$60 = scope(() => {
								return escape(expense.description);
							}), _v$61 = scope(() => {
								return escape(expense.category || "Uncategorized");
							}), _v$62 = scope(() => {
								return escape(formatCurrency(expense.amount));
							});
							return ssr(_tmpl$14$1, _v$58, ssrStyleProperty("border-bottom:", "1px solid var(--color-border)"), ssrStyleProperty("padding:", "0.75rem"), _v$59, ssrStyleProperty("padding:", "0.75rem"), _v$60, ssrStyleProperty("padding:", "0.75rem"), ssrStyleProperties("display:", "inline-block", "padding:", "0.25rem 0.75rem", "border-radius:", "12px", "font-size:", "0.875rem", "font-weight:", "600", "background-color:", "#e6fffa", "color:", "#234e52"), _v$61, ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600"), _v$62);
						}))), _v$57 = scope(() => {
							return escape(formatCurrency(report().totalStandaloneExpenses));
						}), ssr(_tmpl$13$1, _v$54, ssrStyleProperty("margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), _v$55, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperties("background-color:", "var(--color-surface-muted)", "border-bottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)"), _v$56, ssrStyleProperties("background-color:", "var(--color-surface-muted)", "font-weight:", "700"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right"), _v$57)) : void 0;
					};
				})());
				return ssr(_tmpl$7$1, _v$17, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "2rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "box-shadow:", "0 1px 3px rgba(0,0,0,0.1)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "2rem", "flex-wrap:", "wrap", "gap:", "1rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$18, _v$19, ssrStyleProperties("display:", "flex", "gap:", "0.5rem", "flex-wrap:", "wrap"), ssrStyleProperties("padding:", "0.75rem 1.5rem", "background-color:", "var(--color-text)", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "transition:", "background-color 0.2s"), ssrStyleProperties("padding:", "0.75rem 1.5rem", "background-color:", "#38a169", "color:", "#fff", "border:", "none", "border-radius:", "4px", "cursor:", "pointer", "font-weight:", "600", "transition:", "background-color 0.2s"), ssrStyleProperty("margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(250px, 1fr))", "gap:", "1rem"), ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$20, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$21, _v$22, _v$23, ssrStyleProperty("margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "flex", "flex-wrap:", "wrap", "gap:", "1rem"), _v$24, ssrStyleProperty("margin-bottom:", "2rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), _v$25, ssrStyleProperty("overflow:", "auto"), ssrStyleProperties("width:", "100%", "border-collapse:", "collapse"), ssrStyleProperty("background-color:", "var(--color-surface-muted)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "left", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), ssrStyleProperties("padding:", "0.75rem", "text-align:", "right", "font-weight:", "600", "color:", "var(--color-text)", "border:", "1px solid var(--color-border)"), _v$26, ssrStyleProperties("padding:", "1.5rem", "background-color:", "var(--color-surface-muted)", "border-radius:", "8px", "border:", "1px solid var(--color-border)"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "1rem"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(200px, 1fr))", "gap:", "1rem"), ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$27, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$28, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$29, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)", "margin-bottom:", "0.25rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "#38a169"), _v$30, _v$31, _v$32);
			})),
			Show(new _P$7$2(viewMode, allReports, (reports) => {
				var _v$63 = ssrHydrationKey(), _v$64 = scope(() => {
					return escape(selectedYear());
				}), _v$65 = escape(For(new _P$6$2(reports, (report) => {
					var _lv$, _v$66 = ssrHydrationKey(), _v$67 = scope(() => {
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
							}), ssr(_tmpl$12$1, _v$76, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "#e53e3e"), _v$77));
						};
					})());
					return ssr(_tmpl$16$1, _v$66, ssrStyleProperties("background-color:", "var(--color-surface)", "padding:", "1.5rem", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "box-shadow:", "0 1px 3px rgba(0,0,0,0.1)"), ssrStyleProperties("display:", "flex", "justify-content:", "space-between", "align-items:", "center", "margin-bottom:", "1rem", "flex-wrap:", "wrap", "gap:", "1rem"), ssrStyleProperties("font-size:", "1.25rem", "font-weight:", "600", "color:", "var(--color-text)", "margin-bottom:", "0.25rem"), _v$67, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), _v$68, _v$69, ssrStyleProperties("padding:", "0.5rem 1rem", "background-color:", "var(--color-text)", "color:", "#fff", "text-decoration:", "none", "border-radius:", "4px", "font-weight:", "600", "transition:", "background-color 0.2s"), _v$70, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(auto-fit, minmax(150px, 1fr))", "gap:", "1rem"), ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$71, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$72, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$73, ssrStyleProperties("font-size:", "0.875rem", "color:", "var(--color-text-muted)"), ssrStyleProperties("font-weight:", "600", "color:", "#38a169"), _v$74, _v$75);
				})));
				return ssr(_tmpl$15$1, _v$63, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "1.5rem"), ssrStyleProperties("font-size:", "1.5rem", "font-weight:", "700", "color:", "var(--color-text)"), _v$64, _v$65);
			})),
			Show(new _P$8$1(viewMode, selectedFamilyId, selectedYear))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$9$1(_p18, _p19, _p20, _p21, _p22, _p23, _p24, _p25, _p26, _p27) {
	this[_m$$3] = _p18;
	this[_m$2$2] = _p19;
	this[_m$3$2] = _p20;
	this[_m$4$1] = _p21;
	this[_m$5$1] = _p22;
	this[_m$6$1] = _p23;
	this[_m$7$1] = _p24;
	this[_m$8$1] = _p25;
	this[_m$9$1] = _p26;
	this[_m$10$1] = _p27;
	Object.defineProperty(this, "children", _d$10$1);
}
_P$9$1.prototype = Object.prototype;
var route$3 = { preload() {
	getUser();
	getAllFamiliesForReports();
} };
// src/components/ClientTime.tsx
var _tmpl$$3 = [
	"<span",
	"",
	"",
	">",
	"</span>"
];
var _tmpl$2$2 = [
	"<span",
	"",
	"",
	">\xA0</span>"
];
function ClientTime(props) {
	const [formattedTime, setFormattedTime] = createSignal("");
	const [mounted, setMounted] = createSignal(false);
	onSettled(() => {
		setMounted(true);
		if (props.date) {
			const date = typeof props.date === "string" ? new Date(props.date) : ensureDate(props.date);
			if (isNaN(date.getTime())) {
				console.error("[ClientTime] Invalid date:", props.date);
				setFormattedTime("");
				return;
			}
			setFormattedTime(formatTimeLocal(date));
		}
	});
	createEffect(() => [mounted(), props.date], ([isMounted, dateValue]) => {
		if (!isMounted || !dateValue) return;
		const date = typeof dateValue === "string" ? new Date(dateValue) : ensureDate(dateValue);
		if (!isNaN(date.getTime())) setFormattedTime(formatTimeLocal(date));
	});
	return memo(() => {
		var _v$, _g$, _v$6, _v$7, _g$2;
		return memo(() => {
			return !!mounted();
		})() ? (_v$ = ssrHydrationKey(), _g$ = ssrGroup(() => {
			return [((_v$2) => _v$2 == null ? "" : ssrAttribute("class", ssrClassName(_v$2)))(props.class), ((_v$4) => _v$4 == null ? "" : ssrAttribute("style", ssrStyle(_v$4)))(props.style)];
		}, 2), _v$6 = scope(() => {
			return escape(formattedTime());
		}), ssr(_tmpl$$3, _v$, _g$, _g$, _v$6)) : (_v$7 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
			return [((_v$8) => _v$8 == null ? "" : ssrAttribute("class", ssrClassName(_v$8)))(props.class), ((_v$10) => _v$10 == null ? "" : ssrAttribute("style", ssrStyle(_v$10)))(props.style)];
		}, 2), ssr(_tmpl$2$2, _v$7, _g$2, _g$2));
	});
}
// src/routes/schedule/index.tsx?pick=route&lang.tsx
var _tmpl$$2 = [
	"<div",
	" class=\"wa-flank wa-gap-m calendar-controls flex-row-mobile\" style=\"",
	"\"><div class=\"wa-cluster wa-gap-s calendar-view-buttons\"><wa-button",
	"",
	">Month</wa-button><wa-button",
	"",
	">Week</wa-button><wa-button",
	"",
	">Day</wa-button><wa-button",
	"",
	">List</wa-button></div><div class=\"wa-cluster wa-gap-s\"><wa-button appearance=\"outlined\">&#8592;</wa-button><wa-button variant=\"brand\" appearance=\"filled\">Today</wa-button><wa-button appearance=\"outlined\">&#8594;</wa-button><span class=\"wa-body-m\">",
	"</span><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$2$1 = [
	"<wa-card",
	"><div class=\"wa-flank wa-gap-m\" style=\"",
	"\"><h2 class=\"wa-heading-l\">Upcoming Unavailable Times</h2><wa-button href=\"/unavailability/new\" variant=\"danger\" appearance=\"filled\" size=\"small\">+ Add New</wa-button></div><!--$-->",
	"<!--/--></wa-card>"
];
var _tmpl$3$1 = [
	"<form",
	"",
	" method=\"post\" class=\"wa-stack wa-gap-m\"><input type=\"hidden\" name=\"recurrence\" value=\"ONCE\"><input type=\"hidden\" name=\"timezoneOffset\"",
	"><!--$-->",
	"<!--/--><wa-select label=\"Family *\" name=\"familyId\" required",
	"><wa-option value>Select a family...</wa-option><!--$-->",
	"<!--/--></wa-select><!--$-->",
	"<!--/--><wa-input label=\"Date *\" name=\"startDate\" type=\"date\" required",
	"></wa-input><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Start Time *\" name=\"startTime\" type=\"time\" required",
	"></wa-input><wa-input label=\"End Time *\" name=\"endTime\" type=\"time\" required></wa-input></div><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button type=\"button\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"success\" appearance=\"filled\"",
	">",
	"</wa-button></div></form>"
];
var _tmpl$4$1 = [
	"<div",
	" class=\"wa-cluster wa-gap-s calendar-view-buttons\"><wa-button",
	"",
	"><!--$-->",
	"<!--/--> Unavailability</wa-button><wa-button variant=\"success\" appearance=\"filled\">+ Add Care Session</wa-button><wa-button href=\"/unavailability/new\" variant=\"danger\" appearance=\"filled\">+ Block Time</wa-button></div>"
];
var _tmpl$5$1 = ["<span", " class=\"wa-body-s wa-color-text-quiet\">List uses this month</span>"];
var _tmpl$6 = [
	"<div",
	" style=\"",
	"\">",
	"</div>"
];
var _tmpl$7 = [
	"<p",
	" style=\"",
	"\">No upcoming unavailable times. Click \"+ Add New\" to block out time.</p>"
];
var _tmpl$8 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\"><h3 style=\"",
	"\">",
	"</h3><span style=\"",
	"\">",
	"</span></div><div style=\"",
	"\"><div><span style=\"",
	"\">From: </span><span style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></div><div><span style=\"",
	"\">To: </span><span style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></div></div><!--$-->",
	"<!--/--></div><div class=\"wa-cluster wa-gap-s\"><wa-button href=\"",
	"\" appearance=\"outlined\" size=\"small\">Edit</wa-button><wa-button variant=\"danger\" appearance=\"outlined\" size=\"small\">Delete</wa-button></div></div>"
];
var _tmpl$9 = [
	"<p",
	" style=\"",
	"\">",
	"</p>"
];
var _tmpl$10 = [
	"<div",
	" style=\"",
	"\">Loading schedule...</div>"
];
var _tmpl$11 = [
	"<wa-select",
	" label=\"Service *\" name=\"serviceId\" required",
	">",
	"</wa-select>"
];
var _tmpl$12 = [
	"<p",
	" class=\"wa-body-s wa-color-text-quiet\">No services assigned to this family. <a href=\"",
	"\"",
	">Assign services</a> to default this selection.</p>"
];
var _tmpl$13 = [
	"<div",
	" style=\"",
	"\" class=\"wa-color-text-quiet\">Loading services...</div>"
];
var _tmpl$14 = ["<wa-option", " value>Select a service...</wa-option>"];
var _tmpl$15 = [
	"<wa-option",
	"",
	"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></wa-option>"
];
var _tmpl$16 = [
	"<wa-option",
	"",
	">",
	"</wa-option>"
];
var _tmpl$17 = [
	"<div",
	" style=\"",
	"\"><label style=\"",
	"\">",
	"</label><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$18 = [
	"<label",
	" style=\"",
	"\"><input type=\"checkbox\" name=\"childIds\"",
	" style=\"",
	"\"><span><!--$-->",
	"<!--/--> <!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></span></label>"
];
var _tmpl$19 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _tmpl$20 = [
	"<wa-card",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\">",
	"</div></div></wa-card>"
];
var _tmpl$21 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\"",
	"><div style=\"",
	"\"><div style=\"",
	"\"><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div><div style=\"",
	"\">",
	"</div></div><div style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div></div><!--$-->",
	"<!--/--></div></a>"
];
var _tmpl$22 = ["<wa-badge", " variant=\"success\" appearance=\"filled-outlined\" pill>&#10003; Confirmed</wa-badge>"];
var _tmpl$23 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\">Rate</div><div style=\"",
	"\">$<!--$-->",
	"<!--/-->/hr</div></div>"
];
var _tmpl$24 = [
	"<div",
	" class=\"calendar-grid\" style=\"",
	"\"><div class=\"calendar-grid-inner\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\">",
	"</div></div></div>"
];
var _tmpl$25 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\">",
	"</div><div style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$26 = [
	"<div",
	" style=\"",
	"\"",
	">",
	"</div>"
];
var _tmpl$27 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\" title=\"",
	"\"",
	"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></a>"
];
var _tmpl$28 = [
	"<div",
	" style=\"",
	"\">+<!--$-->",
	"<!--/--> more</div>"
];
var _tmpl$29 = [
	"<div",
	" class=\"calendar-grid\" style=\"",
	"\"><div class=\"calendar-grid-inner calendar-week-grid\" style=\"",
	"\"><div style=\"",
	"\">Time</div><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$30 = [
	"<div",
	" style=\"",
	"\"><div>",
	"</div><div style=\"",
	"\">",
	"</div></div>"
];
var _tmpl$31 = [
	"<div",
	" style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div>"
];
var _tmpl$32 = [
	"<div",
	" style=\"",
	"\"></div>"
];
var _tmpl$33 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\" title=\"",
	"\"",
	"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></a>"
];
var _tmpl$34 = [
	"<div",
	" style=\"",
	"\"><div style=\"",
	"\"><div style=\"",
	"\">Time</div><div style=\"",
	"\">",
	"</div><!--$-->",
	"<!--/--></div></div>"
];
var _tmpl$35 = [
	"<div",
	" style=\"",
	"\"",
	"></div>"
];
var _tmpl$36 = [
	"<a",
	" href=\"",
	"\" style=\"",
	"\" title=\"",
	"\"",
	"><div style=\"",
	"\"><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--><!--$-->",
	"<!--/--></div><div style=\"",
	"\"><!--$-->",
	"<!--/--> - <!--$-->",
	"<!--/--></div><div style=\"",
	"\">",
	"</div></a>"
];
var _m$$2 = Symbol();
var _m$2$1 = Symbol();
var _m$3$1 = Symbol();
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
var _d$$3 = {
	get() {
		const showUnavailabilityPanel = this[_m$$2];
		var _v$25 = ssrHydrationKey(), _g$2 = ssrGroup(() => {
			return [ssrAttribute("appearance", showUnavailabilityPanel() ? "filled" : "outlined"), ssrAttribute("variant", showUnavailabilityPanel() ? "brand" : "neutral")];
		}, 2), _v$28 = () => {
			return showUnavailabilityPanel() ? "Hide" : "Show";
		};
		return ssr(_tmpl$4$1, _v$25, _g$2, _g$2, _v$28);
	},
	enumerable: true,
	configurable: true
};
function _P$$3(_p, _p2) {
	this[_m$$2] = _p;
	this.title = _p2;
	Object.defineProperty(this, "actions", _d$$3);
}
_P$$3.prototype = Object.prototype;
var _d$2$2 = {
	get() {
		return (0, this[_m$$2])();
	},
	enumerable: true,
	configurable: true
};
function _P$2$2(_p3, _p4) {
	this[_m$$2] = _p3;
	Object.defineProperty(this, "each", _d$2$2);
	this.children = _p4;
}
_P$2$2.prototype = Object.prototype;
var _d$3$2 = {
	get() {
		return (0, this[_m$$2])();
	},
	enumerable: true,
	configurable: true
};
var _d$4$1 = {
	get() {
		const upcomingUnavailabilities = this[_m$2$1];
		const formatDate = this[_m$3$1];
		const formatTime = this[_m$4];
		var _v$12 = ssrHydrationKey(), _v$13 = scope((() => {
			var _c$2 = memo(() => {
				return !!upcomingUnavailabilities()?.length;
			});
			return () => {
				var _v$30, _v$31, _v$32;
				return _c$2() ? (_v$30 = ssrHydrationKey(), _v$31 = escape(For(new _P$2$2(upcomingUnavailabilities, (unavailability) => {
					var _v$33 = ssrHydrationKey(), _v$34 = scope(() => {
						return escape(unavailability.reason || "Time Off");
					}), _v$35 = () => {
						return unavailability.allDay ? "All Day" : "Specific Hours";
					}, _v$36 = scope(() => {
						return escape(formatDate(unavailability.startDate));
					}), _v$37 = scope((() => {
						var _c$6 = memo(() => {
							return !!(!unavailability.allDay && unavailability.startTime);
						});
						return () => {
							return _c$6() ? ` at ${escape(formatTime(unavailability.startTime))}` : !unavailability.allDay && escape(unavailability.startTime);
						};
					})()), _v$38 = scope(() => {
						return escape(formatDate(unavailability.endDate));
					}), _v$39 = scope((() => {
						var _c$7 = memo(() => {
							return !!(!unavailability.allDay && unavailability.endTime);
						});
						return () => {
							return _c$7() ? ` at ${escape(formatTime(unavailability.endTime))}` : !unavailability.allDay && escape(unavailability.endTime);
						};
					})()), _v$40 = scope((() => {
						var _c$8 = memo(() => {
							return !!unavailability.notes;
						});
						return () => {
							var _v$42, _v$43;
							return _c$8() ? (_v$42 = ssrHydrationKey(), _v$43 = scope(() => {
								return escape(unavailability.notes);
							}), ssr(_tmpl$9, _v$42, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin:", "0.5rem 0 0 0"), _v$43)) : void 0;
						};
					})()), _v$41 = () => {
						return `/unavailability/${escape(unavailability.id, true)}/edit`;
					};
					return ssr(_tmpl$8, _v$33, ssrStyleProperties("padding:", "1rem", "background-color:", "var(--wa-color-danger-fill-quiet)", "border:", "1px solid #feb2b2", "border-radius:", "4px", "display:", "flex", "justify-content:", "space-between", "align-items:", "start"), ssrStyleProperty("flex:", "1"), ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.75rem", "margin-bottom:", "0.5rem"), ssrStyleProperties("color:", "var(--color-text)", "margin:", 0, "font-size:", "1rem"), _v$34, ssrStyleProperties("padding:", "0.25rem 0.5rem", "border-radius:", "9999px", "background-color:", "var(--wa-color-danger-fill-normal)", "color:", "#c53030", "font-size:", "0.75rem", "font-weight:", "600"), _v$35, ssrStyleProperties("display:", "flex", "gap:", "2rem", "font-size:", "0.875rem"), ssrStyleProperty("color:", "var(--color-text-muted)"), ssrStyleProperties("color:", "var(--color-text)", "font-weight:", "500"), _v$36, _v$37, ssrStyleProperty("color:", "var(--color-text-muted)"), ssrStyleProperties("color:", "var(--color-text)", "font-weight:", "500"), _v$38, _v$39, _v$40, _v$41);
				}))), ssr(_tmpl$6, _v$30, ssrStyleProperties("display:", "grid", "gap:", "0.5rem"), _v$31)) : (_v$32 = ssrHydrationKey(), ssr(_tmpl$7, _v$32, ssrStyleProperties("color:", "var(--color-text-muted)", "text-align:", "center", "padding:", "2rem")));
			};
		})());
		return ssr(_tmpl$2$1, _v$12, ssrStyleProperty("margin-bottom:", "var(--wa-space-m)"), _v$13);
	},
	enumerable: true,
	configurable: true
};
function _P$3$1(_p5, _p6, _p7, _p8) {
	this[_m$$2] = _p5;
	this[_m$2$1] = _p6;
	this[_m$3$1] = _p7;
	this[_m$4] = _p8;
	Object.defineProperty(this, "when", _d$3$2);
	Object.defineProperty(this, "children", _d$4$1);
}
_P$3$1.prototype = Object.prototype;
var _d$5$1 = {
	get() {
		return (0, this[_m$$2])() ?? [];
	},
	enumerable: true,
	configurable: true
};
var _d$6$1 = {
	get() {
		return (0, this[_m$2$1])() ?? [];
	},
	enumerable: true,
	configurable: true
};
var _d$7$1 = {
	get() {
		return (0, this[_m$3$1])()?.length ?? 0;
	},
	enumerable: true,
	configurable: true
};
var _d$8$1 = {
	get() {
		return (0, this[_m$4])().length;
	},
	enumerable: true,
	configurable: true
};
function _P$4$1(_p9, _p0, _p1, _p10, _p11, _p12, _p13, _p14) {
	this[_m$$2] = _p9;
	this[_m$2$1] = _p0;
	this[_m$3$1] = _p1;
	this[_m$4] = _p10;
	this.query = _p11;
	this.searchPlaceholder = _p12;
	Object.defineProperty(this, "families", _d$5$1);
	Object.defineProperty(this, "services", _d$6$1);
	this.chipGroups = _p13;
	this.sortOptions = _p14;
	Object.defineProperty(this, "total", _d$7$1);
	Object.defineProperty(this, "visible", _d$8$1);
}
_P$4$1.prototype = Object.prototype;
var _d$9 = {
	get() {
		const sessions = this[_m$$2];
		const view = this[_m$2$1];
		return memo(() => {
			return (sessions()?.length ?? 0) === 0;
		})() ? memo(() => {
			return view() === "week";
		})() ? "No sessions this week." : view() === "day" ? "No sessions on this day." : "No sessions in this month." : "No sessions match these filters.";
	},
	enumerable: true,
	configurable: true
};
var _d$10 = {
	get() {
		return ((0, this[_m$$2])()?.length ?? 0) > 0 ? "Clear filters" : void 0;
	},
	enumerable: true,
	configurable: true
};
function _P$5$1(_p15, _p16, _p17) {
	this[_m$$2] = _p15;
	this[_m$2$1] = _p16;
	Object.defineProperty(this, "message", _d$9);
	Object.defineProperty(this, "actionLabel", _d$10);
	this.onAction = _p17;
}
_P$5$1.prototype = Object.prototype;
var _d$11 = {
	get() {
		const filteredSessions = this[_m$$2];
		const sessions = this[_m$2$1];
		const view = this[_m$3$1];
		return memo(() => {
			return filteredSessions().length === 0;
		})() && ((sessions()?.length ?? 0) > 0 || view() === "list");
	},
	enumerable: true,
	configurable: true
};
var _d$12 = {
	get() {
		const sessions = this[_m$2$1];
		const view = this[_m$3$1];
		const list = this[_m$4];
		return EmptyState(new _P$5$1(sessions, view, () => list.clearFilters()));
	},
	enumerable: true,
	configurable: true
};
function _P$6$1(_p18, _p19, _p20, _p21) {
	this[_m$$2] = _p18;
	this[_m$2$1] = _p19;
	this[_m$3$1] = _p20;
	this[_m$4] = _p21;
	Object.defineProperty(this, "when", _d$11);
	Object.defineProperty(this, "children", _d$12);
}
_P$6$1.prototype = Object.prototype;
var _d$13 = {
	get() {
		return (0, this[_m$$2])();
	},
	enumerable: true,
	configurable: true
};
var _d$14 = {
	get() {
		return (0, this[_m$2$1])();
	},
	enumerable: true,
	configurable: true
};
var _d$15 = {
	get() {
		return (0, this[_m$3$1])() || [];
	},
	enumerable: true,
	configurable: true
};
function _P$7$1(_p22, _p23, _p24, _p25) {
	this[_m$$2] = _p22;
	this[_m$2$1] = _p23;
	this[_m$3$1] = _p24;
	Object.defineProperty(this, "currentDate", _d$13);
	Object.defineProperty(this, "sessions", _d$14);
	Object.defineProperty(this, "unavailabilities", _d$15);
	this.onDateClick = _p25;
}
_P$7$1.prototype = Object.prototype;
var _d$16 = {
	get() {
		return (0, this[_m$$2])();
	},
	enumerable: true,
	configurable: true
};
var _d$17 = {
	get() {
		return (0, this[_m$2$1])();
	},
	enumerable: true,
	configurable: true
};
var _d$18 = {
	get() {
		return (0, this[_m$3$1])() || [];
	},
	enumerable: true,
	configurable: true
};
function _P$8(_p26, _p27, _p28) {
	this[_m$$2] = _p26;
	this[_m$2$1] = _p27;
	this[_m$3$1] = _p28;
	Object.defineProperty(this, "currentDate", _d$16);
	Object.defineProperty(this, "sessions", _d$17);
	Object.defineProperty(this, "unavailabilities", _d$18);
}
_P$8.prototype = Object.prototype;
var _d$19 = {
	get() {
		return (0, this[_m$$2])();
	},
	enumerable: true,
	configurable: true
};
var _d$20 = {
	get() {
		return (0, this[_m$2$1])();
	},
	enumerable: true,
	configurable: true
};
var _d$21 = {
	get() {
		return (0, this[_m$3$1])() || [];
	},
	enumerable: true,
	configurable: true
};
function _P$9(_p29, _p30, _p31) {
	this[_m$$2] = _p29;
	this[_m$2$1] = _p30;
	this[_m$3$1] = _p31;
	Object.defineProperty(this, "currentDate", _d$19);
	Object.defineProperty(this, "sessions", _d$20);
	Object.defineProperty(this, "unavailabilities", _d$21);
}
_P$9.prototype = Object.prototype;
var _d$22 = {
	get() {
		return (0, this[_m$$2])();
	},
	enumerable: true,
	configurable: true
};
function _P$10(_p32) {
	this[_m$$2] = _p32;
	Object.defineProperty(this, "sessions", _d$22);
}
_P$10.prototype = Object.prototype;
var _d$23 = {
	get() {
		const sessions = this[_m$$2];
		const unavailabilities = this[_m$2$1];
		return memo(() => {
			return !!sessions();
		})() ? unavailabilities() : sessions();
	},
	enumerable: true,
	configurable: true
};
var _d$24 = {
	get() {
		var _v$44 = ssrHydrationKey();
		return ssr(_tmpl$10, _v$44, ssrStyleProperties("text-align:", "center", "padding:", "3rem"));
	},
	enumerable: true,
	configurable: true
};
var _d$25 = {
	get() {
		const filteredSessions = this[_m$3$1];
		const sessions = this[_m$$2];
		const view = this[_m$4];
		const list = this[_m$5];
		const currentDate = this[_m$6];
		const unavailabilities = this[_m$2$1];
		const handleDateClick = this[_m$7];
		const sortedSessions = this[_m$8];
		return [
			Show(new _P$6$1(filteredSessions, sessions, view, list)),
			memo(() => {
				return memo(() => {
					return view() === "month";
				})() && MonthView(new _P$7$1(currentDate, filteredSessions, unavailabilities, handleDateClick));
			}),
			memo(() => {
				return memo(() => {
					return view() === "week";
				})() && WeekView(new _P$8(currentDate, filteredSessions, unavailabilities));
			}),
			memo(() => {
				return memo(() => {
					return view() === "day";
				})() && DayView(new _P$9(currentDate, filteredSessions, unavailabilities));
			}),
			memo(() => {
				return memo(() => {
					return !!(view() === "list" && filteredSessions().length > 0);
				})() ? ListView(new _P$10(sortedSessions)) : view() === "list" && filteredSessions().length > 0;
			})
		];
	},
	enumerable: true,
	configurable: true
};
function _P$11(_p33, _p34, _p35, _p36, _p37, _p38, _p39, _p40) {
	this[_m$$2] = _p33;
	this[_m$2$1] = _p34;
	this[_m$3$1] = _p35;
	this[_m$4] = _p36;
	this[_m$5] = _p37;
	this[_m$6] = _p38;
	this[_m$7] = _p39;
	this[_m$8] = _p40;
	Object.defineProperty(this, "when", _d$23);
	Object.defineProperty(this, "fallback", _d$24);
	Object.defineProperty(this, "children", _d$25);
}
_P$11.prototype = Object.prototype;
var _d$26 = {
	get() {
		return (0, this[_m$$2])()?.services || [];
	},
	enumerable: true,
	configurable: true
};
function _P$12(_p41, _p42) {
	this[_m$$2] = _p41;
	Object.defineProperty(this, "each", _d$26);
	this.children = _p42;
}
_P$12.prototype = Object.prototype;
var _d$27 = {
	get() {
		return (0, this[_m$$2])();
	},
	enumerable: true,
	configurable: true
};
function _P$13(_p43, _p44) {
	this[_m$$2] = _p43;
	Object.defineProperty(this, "each", _d$27);
	this.children = _p44;
}
_P$13.prototype = Object.prototype;
var _d$28 = {
	get() {
		const selectedFamilyId = this[_m$$2];
		const selectedFamily = this[_m$2$1];
		return memo(() => {
			return !!selectedFamilyId();
		})() ? !selectedFamily()?.services || selectedFamily().services.length === 0 : selectedFamilyId();
	},
	enumerable: true,
	configurable: true
};
var _d$29 = {
	get() {
		const selectedFamilyId = this[_m$$2];
		var _v$48 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
			return [escape(_lv$ = `/families/${selectedFamilyId()}/edit`, true), ssrLinkClaim({ href: _lv$ })];
		}, 2), _lv$;
		return ssr(_tmpl$12, _v$48, _g$3, _g$3);
	},
	enumerable: true,
	configurable: true
};
function _P$14(_p45, _p46) {
	this[_m$$2] = _p45;
	this[_m$2$1] = _p46;
	Object.defineProperty(this, "when", _d$28);
	Object.defineProperty(this, "children", _d$29);
}
_P$14.prototype = Object.prototype;
var _d$30 = {
	get() {
		return (0, this[_m$$2])();
	},
	enumerable: true,
	configurable: true
};
function _P$15(_p47, _p48) {
	this[_m$$2] = _p47;
	Object.defineProperty(this, "each", _d$30);
	this.children = _p48;
}
_P$15.prototype = Object.prototype;
var _d$31 = {
	get() {
		const selectedFamilyId = this[_m$$2];
		const selectedFamily = this[_m$2$1];
		return (selectedFamilyId() && selectedFamily()).children;
	},
	enumerable: true,
	configurable: true
};
function _P$16(_p49, _p50, _p51) {
	this[_m$$2] = _p49;
	this[_m$2$1] = _p50;
	Object.defineProperty(this, "each", _d$31);
	this.children = _p51;
}
_P$16.prototype = Object.prototype;
var _d$32 = {
	get() {
		return (0, this[_m$$2])();
	},
	enumerable: true,
	configurable: true
};
var _d$33 = {
	get() {
		const services = this[_m$2$1];
		const serviceId = this[_m$3$1];
		const selectedFamily = this[_m$4];
		const selectedFamilyId = this[_m$5];
		const families = this[_m$6];
		const getCurrentDate = this[_m$7];
		const getCurrentTime = this[_m$8];
		const submission = this[_m$9];
		var _v$14 = ssrHydrationKey(), _v$16 = scope((() => {
			var _c$3 = memo(() => {
				return !!services();
			});
			return () => {
				var _v$45, _v$46, _v$47, _v$51;
				return _c$3() ? escape([(_v$45 = ssrHydrationKey(), _v$46 = () => {
					return ssrAttribute("value", escape(serviceId(), true));
				}, _v$47 = scope((() => {
					var _c$9 = memo(() => {
						return !!(selectedFamily()?.services && selectedFamily().services.length > 0);
					});
					return () => {
						var _v$52;
						return _c$9() ? escape(For(new _P$12(selectedFamily, (fs) => {
							var _v$53 = ssrHydrationKey(), _v$54 = () => {
								return ssrAttribute("value", escape(fs.service.id, true));
							}, _v$55 = scope(() => {
								return escape(fs.service.name);
							}), _v$56 = scope((() => {
								var _c$10 = memo(() => {
									return !!fs.service.defaultHourlyRate;
								});
								return () => {
									return _c$10() ? ` ($${escape(fs.service.defaultHourlyRate)}/hr${fs.service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(fs.service.defaultHourlyRate);
								};
							})());
							return ssr(_tmpl$15, _v$53, _v$54, _v$55, _v$56);
						}))) : escape([(_v$52 = ssrHydrationKey(), ssr(_tmpl$14, _v$52)), For(new _P$13(services, (service) => {
							var _v$57 = ssrHydrationKey(), _v$58 = () => {
								return ssrAttribute("value", escape(service.id, true));
							}, _v$59 = scope(() => {
								return escape(service.name);
							}), _v$60 = scope((() => {
								var _c$11 = memo(() => {
									return !!service.defaultHourlyRate;
								});
								return () => {
									return _c$11() ? ` ($${escape(service.defaultHourlyRate)}/hr${service.pricingType === "PER_CHILD" ? " per child" : ""})` : escape(service.defaultHourlyRate);
								};
							})());
							return ssr(_tmpl$15, _v$57, _v$58, _v$59, _v$60);
						}))]);
					};
				})()), ssr(_tmpl$11, _v$45, _v$46, _v$47)), Show(new _P$14(selectedFamilyId, selectedFamily))]) : (_v$51 = ssrHydrationKey(), ssr(_tmpl$13, _v$51, ssrStyleProperty("padding:", "0.75rem")));
			};
		})()), _v$17 = () => {
			return ssrAttribute("value", escape(selectedFamilyId(), true));
		}, _v$18 = escape(For(new _P$15(families, (family) => {
			var _v$61 = ssrHydrationKey(), _v$62 = () => {
				return ssrAttribute("value", escape(family.id, true));
			}, _v$63 = scope(() => {
				return escape(family.familyName);
			});
			return ssr(_tmpl$16, _v$61, _v$62, _v$63);
		}))), _v$19 = scope((() => {
			var _c$4 = memo(() => {
				return !!(selectedFamilyId() && selectedFamily());
			});
			return () => {
				return _c$4() ? escape(memo(() => {
					var _v$64, _v$65, _v$66;
					return memo(() => {
						return !!(() => {
							return !(services()?.find((s) => s.id === serviceId()))?.requiresChildren || (selectedFamilyId() && selectedFamily()).children.length > 0;
						})();
					})() ? (_v$64 = ssrHydrationKey(), _v$65 = scope(() => {
						return (() => {
							return (services()?.find((s) => s.id === serviceId()))?.requiresChildren ? "Children *" : "Student (optional)";
						})();
					}), _v$66 = escape(For(new _P$16(selectedFamilyId, selectedFamily, (child) => {
						var _v$67 = ssrHydrationKey(), _v$69 = scope(() => {
							return escape(child.firstName);
						}), _v$70 = scope(() => {
							return escape(child.lastName);
						}), _v$71 = scope(() => {
							return child.allergies && " ⚠️";
						}), _v$68 = () => {
							return ssrAttribute("value", escape(child.id, true));
						};
						return ssr(_tmpl$18, _v$67, ssrStyleProperties("display:", "flex", "align-items:", "center", "gap:", "0.5rem", "cursor:", "pointer", "padding:", "0.5rem", "border-radius:", "4px", "transition:", "background-color 0.2s"), _v$68, ssrStyleProperties("width:", "1.25rem", "height:", "1.25rem", "cursor:", "pointer"), _v$69, _v$70, _v$71);
					}))), ssr(_tmpl$17, _v$64, ssrStyleProperty("margin-bottom:", "1.5rem"), ssrStyleProperties("display:", "block", "margin-bottom:", "0.5rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$65, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.5rem"), _v$66)) : void 0;
				})) : void 0;
			};
		})()), _v$20 = () => {
			return ssrAttribute("value", escape(getCurrentDate(), true));
		}, _v$21 = () => {
			return ssrAttribute("value", escape(getCurrentTime(), true));
		}, _v$22 = scope((() => {
			var _c$5 = memo(() => {
				return submission.result instanceof Error;
			});
			return () => {
				var _v$72, _v$73;
				return _c$5() ? (_v$72 = ssrHydrationKey(), _v$73 = scope(() => {
					return escape(submission.result.message);
				}), ssr(_tmpl$19, _v$72, _v$73)) : void 0;
			};
		})()), _v$23 = () => {
			return ssrAttribute("disabled", escape(submission.pending || void 0, true));
		}, _v$24 = () => {
			return submission.pending ? "Creating..." : "Create Session";
		}, _v$15 = () => {
			return ssrAttribute("value", escape((/* @__PURE__ */ new Date()).getTimezoneOffset(), true) * -1);
		};
		return ssr(_tmpl$3$1, _v$14, ssrAttribute("action", escape(createCareSchedule, true)), _v$15, _v$16, _v$17, _v$18, _v$19, _v$20, ssrStyleProperty("--min-column-size:", "140px"), _v$21, _v$22, ssrStyleProperty("justify-content:", "flex-end"), _v$23, _v$24);
	},
	enumerable: true,
	configurable: true
};
function _P$17(_p52, _p53, _p54, _p55, _p56, _p57, _p58, _p59, _p60, _p61, _p62) {
	this[_m$$2] = _p52;
	this[_m$2$1] = _p53;
	this[_m$3$1] = _p54;
	this[_m$4] = _p55;
	this[_m$5] = _p56;
	this[_m$6] = _p57;
	this[_m$7] = _p58;
	this[_m$8] = _p59;
	this[_m$9] = _p60;
	Object.defineProperty(this, "open", _d$32);
	this.title = _p61;
	this.onClose = _p62;
	Object.defineProperty(this, "children", _d$33);
}
_P$17.prototype = Object.prototype;
var _d$34 = {
	get() {
		const showUnavailabilityPanel = this[_m$$2];
		const view = this[_m$2$1];
		const formatDateHeader = this[_m$3$1];
		const upcomingUnavailabilities = this[_m$4];
		const formatDate = this[_m$5];
		const formatTime = this[_m$6];
		const families = this[_m$7];
		const services = this[_m$8];
		const sessions = this[_m$9];
		const filteredSessions = this[_m$10];
		const list = this[_m$11];
		const unavailabilities = this[_m$12];
		const currentDate = this[_m$13];
		const handleDateClick = this[_m$14];
		const sortedSessions = this[_m$15];
		const showAddSessionModal = this[_m$16];
		const serviceId = this[_m$17];
		const selectedFamily = this[_m$18];
		const selectedFamilyId = this[_m$19];
		const getCurrentDate = this[_m$20];
		const getCurrentTime = this[_m$21];
		const submission = this[_m$22];
		const handleCloseModal = this[_m$23];
		var _v$, _g$, _v$10, _v$11;
		return [
			PageHeader(new _P$$3(showUnavailabilityPanel, "Schedule")),
			(_v$ = ssrHydrationKey(), _g$ = ssrGroup(() => {
				return [
					ssrAttribute("appearance", view() === "month" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "month" ? "brand" : "neutral"),
					ssrAttribute("appearance", view() === "week" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "week" ? "brand" : "neutral"),
					ssrAttribute("appearance", view() === "day" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "day" ? "brand" : "neutral"),
					ssrAttribute("appearance", view() === "list" ? "filled" : "outlined"),
					ssrAttribute("variant", view() === "list" ? "brand" : "neutral")
				];
			}, 8), _v$10 = scope(() => {
				return escape(formatDateHeader());
			}), _v$11 = scope((() => {
				var _c$ = memo(() => {
					return view() === "list";
				});
				return () => {
					var _v$29;
					return _c$() ? (_v$29 = ssrHydrationKey(), ssr(_tmpl$5$1, _v$29)) : void 0;
				};
			})()), ssr(_tmpl$$2, _v$, ssrStyleProperties("margin-top:", "var(--wa-space-m)", "flex-wrap:", "wrap"), _g$, _g$, _g$, _g$, _g$, _g$, _g$, _g$, _v$10, _v$11)),
			Show(new _P$3$1(showUnavailabilityPanel, upcomingUnavailabilities, formatDate, formatTime)),
			ListToolbar(new _P$4$1(families, services, sessions, filteredSessions, list, "Search family, child, service, or status", [{
				param: "status",
				label: "Status",
				options: SESSION_STATUS_OPTIONS
			}], [
				{
					value: "date",
					label: "Date"
				},
				{
					value: "family",
					label: "Family"
				},
				{
					value: "status",
					label: "Status"
				}
			])),
			Show(new _P$11(sessions, unavailabilities, filteredSessions, view, list, currentDate, handleDateClick, sortedSessions)),
			Dialog(new _P$17(showAddSessionModal, services, serviceId, selectedFamily, selectedFamilyId, families, getCurrentDate, getCurrentTime, submission, "Add Care Session", handleCloseModal))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$18(_p63, _p64, _p65, _p66, _p67, _p68, _p69, _p70, _p71, _p72, _p73, _p74, _p75, _p76, _p77, _p78, _p79, _p80, _p81, _p82, _p83, _p84, _p85) {
	this[_m$$2] = _p63;
	this[_m$2$1] = _p64;
	this[_m$3$1] = _p65;
	this[_m$4] = _p66;
	this[_m$5] = _p67;
	this[_m$6] = _p68;
	this[_m$7] = _p69;
	this[_m$8] = _p70;
	this[_m$9] = _p71;
	this[_m$10] = _p72;
	this[_m$11] = _p73;
	this[_m$12] = _p74;
	this[_m$13] = _p75;
	this[_m$14] = _p76;
	this[_m$15] = _p77;
	this[_m$16] = _p78;
	this[_m$17] = _p79;
	this[_m$18] = _p80;
	this[_m$19] = _p81;
	this[_m$20] = _p82;
	this[_m$21] = _p83;
	this[_m$22] = _p84;
	this[_m$23] = _p85;
	Object.defineProperty(this, "children", _d$34);
}
_P$18.prototype = Object.prototype;
var _d$35 = {
	get() {
		return this[_m$$2].status;
	},
	enumerable: true,
	configurable: true
};
function _P$19(_p86) {
	this[_m$$2] = _p86;
	Object.defineProperty(this, "status", _d$35);
}
_P$19.prototype = Object.prototype;
var _d$36 = {
	get() {
		return this[_m$$2].scheduledStart;
	},
	enumerable: true,
	configurable: true
};
function _P$20(_p87) {
	this[_m$$2] = _p87;
	Object.defineProperty(this, "date", _d$36);
}
_P$20.prototype = Object.prototype;
var _d$37 = {
	get() {
		return this[_m$$2].scheduledEnd;
	},
	enumerable: true,
	configurable: true
};
function _P$21(_p88) {
	this[_m$$2] = _p88;
	Object.defineProperty(this, "date", _d$37);
}
_P$21.prototype = Object.prototype;
var _d$38 = {
	get() {
		return this[_m$$2].sessions;
	},
	enumerable: true,
	configurable: true
};
function _P$22(_p89, _p90) {
	this[_m$$2] = _p89;
	Object.defineProperty(this, "each", _d$38);
	this.children = _p90;
}
_P$22.prototype = Object.prototype;
var _d$39 = {
	get() {
		return this[_m$$2].scheduledStart;
	},
	enumerable: true,
	configurable: true
};
function _P$23(_p91) {
	this[_m$$2] = _p91;
	Object.defineProperty(this, "date", _d$39);
}
_P$23.prototype = Object.prototype;
var _d$40 = {
	get() {
		return this[_m$$2].slice(0, 3);
	},
	enumerable: true,
	configurable: true
};
function _P$24(_p92, _p93) {
	this[_m$$2] = _p92;
	Object.defineProperty(this, "each", _d$40);
	this.children = _p93;
}
_P$24.prototype = Object.prototype;
var _d$41 = {
	get() {
		return this[_m$$2].scheduledStart;
	},
	enumerable: true,
	configurable: true
};
function _P$25(_p94) {
	this[_m$$2] = _p94;
	Object.defineProperty(this, "date", _d$41);
}
_P$25.prototype = Object.prototype;
var _d$42 = {
	get() {
		return this[_m$$2].scheduledEnd;
	},
	enumerable: true,
	configurable: true
};
function _P$26(_p95) {
	this[_m$$2] = _p95;
	Object.defineProperty(this, "date", _d$42);
}
_P$26.prototype = Object.prototype;
var route$2 = { info: { ssr: false } };
function ListView(props) {
	const formatDate = (date) => {
		return new Date(date).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric"
		});
	};
	const formatDuration = (start, end) => {
		return `${((end.getTime() - start.getTime()) / 36e5).toFixed(1)}h`;
	};
	var _v$74 = ssrHydrationKey(), _v$75 = escape(For(new _P$22(props, (session) => {
		var _lv$2;
		const startTime = new Date(session.scheduledStart);
		const endTime = new Date(session.scheduledEnd);
		const isPast = endTime < /* @__PURE__ */ new Date();
		var _v$76 = ssrHydrationKey(), _v$77 = () => {
			return escape(_lv$2 = `/families/${session.familyId}/sessions/${session.id}`, true);
		}, _v$78 = () => {
			return ssrLinkClaim({ href: _lv$2 });
		}, _v$79 = escape(SessionStatusBadge(new _P$19(session))), _v$80 = scope((() => {
			var _c$12 = memo(() => {
				return !!session.isConfirmed;
			});
			return () => {
				var _v$88;
				return _c$12() ? (_v$88 = ssrHydrationKey(), ssr(_tmpl$22, _v$88)) : escape(session.isConfirmed);
			};
		})()), _v$81 = scope(() => {
			return escape(session.family?.familyName || "Unknown Family");
		}), _v$82 = scope(() => {
			return escape(session.children?.map((c) => `${c.firstName} ${c.lastName}`).join(", ") || "No children");
		}), _v$83 = scope(() => {
			return escape(formatDate(session.scheduledStart));
		}), _v$84 = escape(ClientTime(new _P$20(session))), _v$85 = escape(ClientTime(new _P$21(session))), _v$86 = scope(() => {
			return escape(formatDuration(startTime, endTime));
		}), _v$87 = scope((() => {
			var _c$13 = memo(() => {
				return !!session.hourlyRate;
			});
			return () => {
				var _v$89, _v$90;
				return _c$13() ? (_v$89 = ssrHydrationKey(), _v$90 = scope(() => {
					return escape(session.hourlyRate);
				}), ssr(_tmpl$23, _v$89, ssrStyleProperties("min-width:", "100px", "text-align:", "right"), ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$90)) : void 0;
			};
		})());
		return ssr(_tmpl$21, _v$76, _v$77, ssrStyleProperties("display:", "block", "padding:", "1rem 1.5rem", "border-bottom:", "1px solid var(--color-border)", "text-decoration:", "none", "color:", "inherit", "transition:", "background-color 0.2s", "opacity:", isPast ? .7 : 1), _v$78, ssrStyleProperties("display:", "flex", "gap:", "1rem", "align-items:", "flex-start", "flex-wrap:", "wrap"), ssrStyleProperties("flex:", "1", "min-width:", "200px"), ssrStyleProperty("margin-bottom:", "0.25rem"), _v$79, _v$80, ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)", "font-size:", "1.125rem"), _v$81, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-top:", "0.25rem"), _v$82, ssrStyleProperty("min-width:", "150px"), ssrStyleProperties("font-weight:", "600", "color:", "var(--color-text)"), _v$83, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem", "margin-top:", "0.25rem"), _v$84, _v$85, ssrStyleProperties("color:", "var(--color-text-muted)", "font-size:", "0.875rem"), _v$86, _v$87);
	})));
	return ssr(_tmpl$20, _v$74, ssrStyleProperties("overflow:", "hidden", "padding:", 0), ssrStyleProperties("max-height:", "70vh", "overflow:", "auto"), ssrStyleProperties("display:", "flex", "flex-direction:", "column"), _v$75);
}
function MonthView(props) {
	const year = props.currentDate.getFullYear();
	const month = props.currentDate.getMonth();
	const firstDay = new Date(year, month, 1);
	new Date(year, month + 1, 0);
	const startDate = new Date(firstDay);
	startDate.setDate(startDate.getDate() - startDate.getDay());
	const days = [];
	const current = new Date(startDate);
	for (let i = 0; i < 42; i++) {
		days.push(new Date(current));
		current.setDate(current.getDate() + 1);
	}
	const isToday = (date) => {
		const today = /* @__PURE__ */ new Date();
		return date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
	};
	const isCurrentMonth = (date) => {
		return date.getMonth() === month;
	};
	const getSessionsForDay = (date) => {
		return props.sessions.filter((session) => {
			return isSameDay(session.scheduledStart, date);
		});
	};
	const getUnavailabilitiesForDay = (date) => {
		return props.unavailabilities.filter((unav) => {
			const unavStart = ensureDate(unav.startDate);
			const unavEnd = ensureDate(unav.endDate);
			const checkDate = new Date(date);
			checkDate.setHours(12, 0, 0, 0);
			return checkDate >= unavStart && checkDate <= unavEnd;
		});
	};
	var _v$91 = ssrHydrationKey(), _v$92 = escape(For({
		each: [
			"Sun",
			"Mon",
			"Tue",
			"Wed",
			"Thu",
			"Fri",
			"Sat"
		],
		children: (day) => {
			var _v$94 = ssrHydrationKey(), _v$95 = escape(day);
			return ssr(_tmpl$6, _v$94, ssrStyleProperties("padding:", "0.75rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)"), _v$95);
		}
	})), _v$93 = escape(For({
		each: days,
		children: (day) => {
			const daySessions = getSessionsForDay(day);
			const dayUnavailabilities = getUnavailabilitiesForDay(day);
			const isCurrentMonthDay = isCurrentMonth(day);
			const isTodayDay = isToday(day);
			var _v$96 = ssrHydrationKey(), _v$97 = () => {
				return ssrStyleProperties("minHeight:", "120px", "border:", "1px solid var(--color-border)", "padding:", "0.5rem", "background-color:", isCurrentMonthDay ? "var(--color-surface)" : "var(--color-surface-muted)", "position:", "relative", "cursor:", props.onDateClick ? "pointer" : "default", "transition:", "background-color 0.2s");
			}, _v$98 = scope(() => {
				return escape(day.getDate());
			}), _v$99 = escape(For({
				each: dayUnavailabilities,
				children: (unav) => {
					var _v$102 = ssrHydrationKey(), _v$103 = () => {
						return ssrAttribute("title", escape(unav.reason || "Unavailable", true));
					}, _v$104 = () => {
						return unav.allDay ? "🚫 Unavailable" : "🚫 Busy";
					};
					return ssr(_tmpl$26, _v$102, ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", "var(--wa-color-danger-fill-normal)", "color:", "#c53030", "border-radius:", "4px", "font-size:", "0.75rem", "font-weight:", "600"), _v$103, _v$104);
				}
			})), _v$100 = escape(For(new _P$24(daySessions, (session) => {
				var _lv$3;
				const statusColors = {
					SCHEDULED: {
						bg: "var(--wa-color-brand-fill-normal)",
						color: "#2c5282"
					},
					IN_PROGRESS: {
						bg: "#feebc8",
						color: "#7c2d12"
					},
					COMPLETED: {
						bg: "#c6f6d5",
						color: "#276749"
					},
					CANCELLED: {
						bg: "var(--wa-color-danger-fill-normal)",
						color: "#c53030"
					}
				}[session.status] || {
					bg: "var(--color-border)",
					color: "var(--color-text)"
				};
				const isConfirmed = session.isConfirmed;
				const isRecurring = !!session.scheduleId;
				var _v$105 = ssrHydrationKey(), _g$4 = ssrGroup(() => {
					return [
						escape(_lv$3 = `/families/${session.familyId}/sessions/${session.id}`, true),
						ssrStyleProperties("padding:", "0.25rem 0.5rem", "background-color:", isConfirmed ? escape(statusColors.bg, true) : "transparent", "color:", escape(statusColors.color, true), "border:", isConfirmed ? `2px solid ${escape(statusColors.color, true)}` : `2px dashed ${escape(statusColors.color, true)}`, "border-radius:", "4px", "font-size:", "0.75rem", "text-decoration:", "none", "display:", "block", "opacity:", isConfirmed ? 1 : .7, "font-weight:", isConfirmed ? "600" : "400"),
						`${escape(session.family.familyName, true)}${isConfirmed ? " ✓ Confirmed" : isRecurring ? " (Planned)" : ""}`,
						ssrLinkClaim({ href: _lv$3 })
					];
				}, 4), _v$110 = isConfirmed && "✓ ", _v$111 = escape(ClientTime(new _P$23(session))), _v$112 = scope(() => {
					return escape(session.family.familyName);
				});
				return ssr(_tmpl$27, _v$105, _g$4, _g$4, _g$4, _g$4, _v$110, _v$111, _v$112);
			}))), _v$101 = scope((() => {
				var _c$14 = memo(() => {
					return daySessions.length > 3;
				});
				return () => {
					var _v$113, _v$114;
					return _c$14() && (_v$113 = ssrHydrationKey(), _v$114 = () => {
						return escape(daySessions.length) - 3;
					}, ssr(_tmpl$28, _v$113, ssrStyleProperties("font-size:", "0.75rem", "color:", "var(--color-text-muted)", "padding:", "0.25rem"), _v$114));
				};
			})());
			return ssr(_tmpl$25, _v$96, _v$97, ssrStyleProperties("font-weight:", isTodayDay ? "700" : "400", "color:", isCurrentMonthDay ? "var(--color-text)" : "var(--color-text-subtle)", "margin-bottom:", "0.25rem", "font-size:", isTodayDay ? "1rem" : "0.875rem"), _v$98, ssrStyleProperties("display:", "flex", "flex-direction:", "column", "gap:", "0.25rem"), _v$99, _v$100, _v$101);
		}
	}));
	return ssr(_tmpl$24, _v$91, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "hidden"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)", "background-color:", "var(--color-surface-muted)", "borderBottom:", "2px solid var(--color-border)"), _v$92, ssrStyleProperties("display:", "grid", "grid-template-columns:", "repeat(7, 1fr)"), _v$93);
}
function WeekView(props) {
	const date = props.currentDate;
	const dayOfWeek = date.getDay();
	const startDate = new Date(date);
	startDate.setDate(date.getDate() - dayOfWeek);
	const days = [];
	for (let i = 0; i < 7; i++) {
		const day = new Date(startDate);
		day.setDate(startDate.getDate() + i);
		days.push(day);
	}
	const hours = Array.from({ length: 24 }, (_, i) => i);
	const getSessionsForDayAndHour = (day, hour) => {
		return props.sessions.filter((session) => {
			if (!isSameDay(session.scheduledStart, day)) return false;
			return ensureDate(session.scheduledStart).getHours() === hour;
		});
	};
	const getUnavailabilitiesForDay = (day) => {
		return props.unavailabilities.filter((unav) => {
			const unavStart = ensureDate(unav.startDate);
			const unavEnd = ensureDate(unav.endDate);
			const checkDate = new Date(day);
			checkDate.setHours(12, 0, 0, 0);
			return checkDate >= unavStart && checkDate <= unavEnd;
		});
	};
	const formatTime = (hour) => {
		const ampm = hour >= 12 ? "PM" : "AM";
		return `${hour % 12 || 12}:00 ${ampm}`;
	};
	var _v$115 = ssrHydrationKey(), _v$116 = escape(For({
		each: days,
		children: (day) => {
			var _v$118 = ssrHydrationKey(), _v$119 = scope(() => {
				return escape(day.toLocaleDateString("en-US", { weekday: "short" }));
			}), _v$120 = scope(() => {
				return escape(day.getDate());
			});
			return ssr(_tmpl$30, _v$118, ssrStyleProperties("padding:", "1rem", "text-align:", "center", "font-weight:", "600", "color:", "var(--color-text)", "borderLeft:", "1px solid var(--color-border)"), _v$119, ssrStyleProperties("font-size:", "1.25rem", "margin-top:", "0.25rem"), _v$120);
		}
	})), _v$117 = escape(For({
		each: hours,
		children: (hour) => {
			var _v$121, _v$122;
			return [(_v$121 = ssrHydrationKey(), _v$122 = scope(() => {
				return escape(formatTime(hour));
			}), ssr(_tmpl$6, _v$121, ssrStyleProperties("padding:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)", "borderTop:", "1px solid var(--color-border)"), _v$122)), For({
				each: days,
				children: (day) => {
					const daySessions = getSessionsForDayAndHour(day, hour);
					const dayUnavailabilities = getUnavailabilitiesForDay(day);
					var _v$123 = ssrHydrationKey(), _v$124 = escape(For({
						each: dayUnavailabilities,
						children: (unav) => {
							if (unav.allDay || unav.startTime && hour >= parseInt(unav.startTime.split(":")[0])) {
								var _v$126 = ssrHydrationKey();
								return ssr(_tmpl$32, _v$126, ssrStyleProperties("position:", "absolute", "top:", 0, "left:", 0, "right:", 0, "bottom:", 0, "background-color:", "var(--wa-color-danger-fill-normal)", "opacity:", .3, "z-index:", 1));
							}
						}
					})), _v$125 = escape(For({
						each: daySessions,
						children: (session) => {
							var _lv$4;
							const statusColors = {
								SCHEDULED: {
									bg: "var(--wa-color-brand-fill-normal)",
									color: "#2c5282"
								},
								IN_PROGRESS: {
									bg: "#feebc8",
									color: "#7c2d12"
								},
								COMPLETED: {
									bg: "#c6f6d5",
									color: "#276749"
								},
								CANCELLED: {
									bg: "var(--wa-color-danger-fill-normal)",
									color: "#c53030"
								}
							}[session.status] || {
								bg: "var(--color-border)",
								color: "var(--color-text)"
							};
							const isConfirmed = session.isConfirmed;
							const isRecurring = !!session.scheduleId;
							var _v$127 = ssrHydrationKey(), _g$5 = ssrGroup(() => {
								return [
									escape(_lv$4 = `/families/${session.familyId}/sessions/${session.id}`, true),
									ssrStyleProperties("display:", "block", "padding:", "0.25rem 0.5rem", "background-color:", isConfirmed ? escape(statusColors.bg, true) : "transparent", "color:", escape(statusColors.color, true), "border:", isConfirmed ? `2px solid ${escape(statusColors.color, true)}` : `2px dashed ${escape(statusColors.color, true)}`, "border-radius:", "4px", "font-size:", "0.75rem", "text-decoration:", "none", "margin-bottom:", "0.25rem", "z-index:", 2, "position:", "relative", "opacity:", isConfirmed ? 1 : .7, "font-weight:", isConfirmed ? "600" : "400"),
									`${escape(session.family.familyName, true)}${isConfirmed ? " ✓ Confirmed" : isRecurring ? " (Planned)" : ""}`,
									ssrLinkClaim({ href: _lv$4 })
								];
							}, 4), _v$132 = isConfirmed && "✓ ", _v$133 = scope(() => {
								return escape(session.family.familyName);
							});
							return ssr(_tmpl$33, _v$127, _g$5, _g$5, _g$5, _g$5, _v$132, _v$133);
						}
					}));
					return ssr(_tmpl$31, _v$123, ssrStyleProperties("minHeight:", "60px", "borderTop:", "1px solid var(--color-border)", "borderLeft:", "1px solid var(--color-border)", "padding:", "0.25rem", "position:", "relative"), _v$124, _v$125);
				}
			})];
		}
	}));
	return ssr(_tmpl$29, _v$115, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "auto"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "80px repeat(7, 1fr)"), ssrStyleProperties("padding:", "1rem", "font-weight:", "600", "color:", "var(--color-text)"), _v$116, _v$117);
}
function DayView(props) {
	const date = props.currentDate;
	const intervals = Array.from({ length: 48 }, (_, i) => i * 30);
	const getSessionsForInterval = (minutes) => {
		const hour = Math.floor(minutes / 60);
		const minute = minutes % 60;
		const intervalStart = new Date(date);
		intervalStart.setHours(hour, minute, 0, 0);
		const intervalEnd = new Date(intervalStart);
		intervalEnd.setMinutes(intervalEnd.getMinutes() + 30);
		return props.sessions.filter((session) => {
			const sessionStart = ensureDate(session.scheduledStart);
			if (!isSameDay(sessionStart, date)) return false;
			return sessionStart >= intervalStart && sessionStart < intervalEnd;
		});
	};
	const getUnavailabilitiesForInterval = (minutes) => {
		const hour = Math.floor(minutes / 60);
		return props.unavailabilities.filter((unav) => {
			if (unav.allDay) return true;
			if (!unav.startTime || !unav.endTime) return false;
			const startHour = parseInt(unav.startTime.split(":")[0]);
			const endHour = parseInt(unav.endTime.split(":")[0]);
			return hour >= startHour && hour < endHour;
		});
	};
	const formatTime = (minutes) => {
		const hour = Math.floor(minutes / 60);
		const minute = minutes % 60;
		const ampm = hour >= 12 ? "PM" : "AM";
		return `${hour % 12 || 12}:${minute.toString().padStart(2, "0")} ${ampm}`;
	};
	var _v$134 = ssrHydrationKey(), _v$135 = scope(() => {
		return escape(date.toLocaleDateString("en-US", {
			weekday: "long",
			month: "long",
			day: "numeric",
			year: "numeric"
		}));
	}), _v$136 = escape(For({
		each: intervals,
		children: (intervalMinutes) => {
			var _v$137, _v$138, _v$139, _v$140, _v$141;
			const intervalSessions = getSessionsForInterval(intervalMinutes);
			const intervalUnavailabilities = getUnavailabilitiesForInterval(intervalMinutes);
			return [(_v$137 = ssrHydrationKey(), _v$138 = scope(() => {
				return escape(formatTime(intervalMinutes));
			}), ssr(_tmpl$6, _v$137, ssrStyleProperties("padding:", "0.5rem", "font-size:", "0.875rem", "color:", "var(--color-text-muted)", "borderTop:", "1px solid var(--color-border)", "min-height:", "60px"), _v$138)), (_v$139 = ssrHydrationKey(), _v$140 = escape(For({
				each: intervalUnavailabilities,
				children: (unav) => {
					var _v$142 = ssrHydrationKey(), _v$143 = () => {
						return ssrAttribute("title", escape(unav.reason || "Unavailable", true));
					};
					return ssr(_tmpl$35, _v$142, ssrStyleProperties("position:", "absolute", "top:", 0, "left:", 0, "right:", 0, "bottom:", 0, "background-color:", "var(--wa-color-danger-fill-normal)", "opacity:", .3, "z-index:", 1), _v$143);
				}
			})), _v$141 = escape(For({
				each: intervalSessions,
				children: (session) => {
					var _lv$5;
					const statusColors = {
						SCHEDULED: {
							bg: "var(--wa-color-brand-fill-normal)",
							color: "#2c5282"
						},
						IN_PROGRESS: {
							bg: "#feebc8",
							color: "#7c2d12"
						},
						COMPLETED: {
							bg: "#c6f6d5",
							color: "#276749"
						},
						CANCELLED: {
							bg: "var(--wa-color-danger-fill-normal)",
							color: "#c53030"
						}
					}[session.status] || {
						bg: "var(--color-border)",
						color: "var(--color-text)"
					};
					const isConfirmed = session.isConfirmed;
					const isRecurring = !!session.scheduleId;
					const startTime = ensureDate(session.scheduledStart);
					const duration = (ensureDate(session.scheduledEnd).getTime() - startTime.getTime()) / 6e4;
					const height = Math.max(60, duration / 30 * 60);
					var _v$144 = ssrHydrationKey(), _g$6 = ssrGroup(() => {
						return [
							escape(_lv$5 = `/families/${session.familyId}/sessions/${session.id}`, true),
							ssrStyleProperties("display:", "block", "padding:", "0.5rem", "background-color:", isConfirmed ? escape(statusColors.bg, true) : "transparent", "color:", escape(statusColors.color, true), "border:", isConfirmed ? `2px solid ${escape(statusColors.color, true)}` : `2px dashed ${escape(statusColors.color, true)}`, "border-radius:", "4px", "font-size:", "0.875rem", "text-decoration:", "none", "margin-bottom:", "0.25rem", "z-index:", 2, "position:", "relative", "min-height:", `${escape(height, true)}px`, "opacity:", isConfirmed ? 1 : .7),
							`${escape(session.family.familyName, true)}${isConfirmed ? " ✓ Confirmed" : isRecurring ? " (Planned Recurring)" : ""}`,
							ssrLinkClaim({ href: _lv$5 })
						];
					}, 4), _v$149 = isConfirmed && "✓ ", _v$150 = scope(() => {
						return escape(session.family.familyName);
					}), _v$151 = !isConfirmed && isRecurring && " (Planned)", _v$152 = escape(ClientTime(new _P$25(session))), _v$153 = escape(ClientTime(new _P$26(session))), _v$154 = scope(() => {
						return escape(session.children.map((c) => c.firstName).join(", "));
					});
					return ssr(_tmpl$36, _v$144, _g$6, _g$6, _g$6, _g$6, ssrStyleProperty("font-weight:", isConfirmed ? "700" : "500"), _v$149, _v$150, _v$151, ssrStyleProperties("font-size:", "0.75rem", "margin-top:", "0.25rem"), _v$152, _v$153, ssrStyleProperties("font-size:", "0.75rem", "margin-top:", "0.25rem"), _v$154);
				}
			})), ssr(_tmpl$31, _v$139, ssrStyleProperties("padding:", "0.5rem", "borderTop:", "1px solid var(--color-border)", "min-height:", "60px", "position:", "relative"), _v$140, _v$141))];
		}
	}));
	return ssr(_tmpl$34, _v$134, ssrStyleProperties("background-color:", "var(--color-surface)", "border-radius:", "8px", "border:", "1px solid var(--color-border)", "overflow:", "auto"), ssrStyleProperties("display:", "grid", "grid-template-columns:", "120px 1fr"), ssrStyleProperties("padding:", "1rem", "font-weight:", "600", "color:", "var(--color-text)", "borderBottom:", "2px solid var(--color-border)"), ssrStyleProperties("padding:", "1rem", "font-weight:", "600", "color:", "var(--color-text)", "borderBottom:", "2px solid var(--color-border)", "text-align:", "center"), _v$135, _v$136);
}
// src/routes/services/index.tsx?pick=route&lang.tsx
var route$1 = { preload() {
	throw serverRedirect("/reports");
} };
// src/lib/unavailability.ts
var serverFunction_1 = registerServerReference("getUnavailabilities-a104bfbe", async (userId) => {
	await requireOwner();
	let queryBuilder = live(db.unavailability);
	if (userId) queryBuilder = queryBuilder.where({ userId });
	return await queryBuilder.orderBy((row) => row.startDate.desc()).all();
});
query(createServerReference(serverFunction_1), "unavailabilities");
var serverFunction_2 = registerServerReference("getUnavailability-a104bfbe", async (id) => {
	await requireOwner();
	const unavailability = await live(db.unavailability).where({ id }).include("user", (user) => user.select("id", "firstName", "lastName", "email")).first();
	if (!unavailability) throw new Error("Unavailability not found");
	return unavailability;
});
var getUnavailability = query(createServerReference(serverFunction_2), "unavailability");
var serverFunction_3 = registerServerReference("createUnavailability-a104bfbe", async (formData) => {
	await requireOwner();
	try {
		const userId = String(formData.get("userId") || "");
		const startDate = String(formData.get("startDate"));
		const endDate = String(formData.get("endDate"));
		const allDay = formData.get("allDay") === "true";
		const startTime = String(formData.get("startTime") || "");
		const endTime = String(formData.get("endTime") || "");
		const reason = String(formData.get("reason") || "");
		const notes = String(formData.get("notes") || "");
		if (!startDate) return /* @__PURE__ */ new Error("Start date is required");
		if (!endDate) return /* @__PURE__ */ new Error("End date is required");
		if (!allDay && (!startTime || !endTime)) return /* @__PURE__ */ new Error("Start and end times are required for specific time blocks");
		const start = parseFormDate(startDate);
		const end = parseFormDate(endDate);
		if (end < start) return /* @__PURE__ */ new Error("End date must be after start date");
		await db.unavailability.create({
			userId: userId || null,
			startDate: start,
			endDate: end,
			allDay,
			startTime: !allDay && startTime ? startTime : null,
			endTime: !allDay && endTime ? endTime : null,
			reason: reason || null,
			notes: notes || null
		});
		return serverRedirect("/schedule");
	} catch (err) {
		console.error("Error creating unavailability:", err);
		return new Error(err instanceof Error ? err.message : "Failed to create unavailability");
	}
});
var createUnavailability = action(createServerReference(serverFunction_3));
var serverFunction_4 = registerServerReference("updateUnavailability-a104bfbe", async (formData) => {
	await requireOwner();
	try {
		const id = String(formData.get("id"));
		const userId = String(formData.get("userId") || "");
		const startDate = String(formData.get("startDate"));
		const endDate = String(formData.get("endDate"));
		const allDay = formData.get("allDay") === "true";
		const startTime = String(formData.get("startTime") || "");
		const endTime = String(formData.get("endTime") || "");
		const reason = String(formData.get("reason") || "");
		const notes = String(formData.get("notes") || "");
		if (!startDate) return /* @__PURE__ */ new Error("Start date is required");
		if (!endDate) return /* @__PURE__ */ new Error("End date is required");
		if (!allDay && (!startTime || !endTime)) return /* @__PURE__ */ new Error("Start and end times are required for specific time blocks");
		const start = parseFormDate(startDate);
		const end = parseFormDate(endDate);
		if (end < start) return /* @__PURE__ */ new Error("End date must be after start date");
		await db.unavailability.where({ id }).updateFirst({
			userId: userId || null,
			startDate: start,
			endDate: end,
			allDay,
			startTime: !allDay && startTime ? startTime : null,
			endTime: !allDay && endTime ? endTime : null,
			reason: reason || null,
			notes: notes || null
		});
		return serverRedirect("/schedule");
	} catch (err) {
		console.error("Error updating unavailability:", err);
		return new Error(err instanceof Error ? err.message : "Failed to update unavailability");
	}
});
var updateUnavailability = action(createServerReference(serverFunction_4));
var serverFunction_5 = registerServerReference("deleteUnavailability-a104bfbe", async (id) => {
	await requireOwner();
	try {
		await softDelete(db.unavailability, id);
		return reload();
	} catch (err) {
		console.error("Error deleting unavailability:", err);
		return new Error(err instanceof Error ? err.message : "Failed to delete unavailability");
	}
});
action(createServerReference(serverFunction_5));
var serverFunction_6 = registerServerReference("checkAvailability-a104bfbe", async (date, startTime, endTime) => {
	await requireOwner();
	const conflicts = await live(db.unavailability).where((row) => row.startDate.lte(date)).where((row) => row.endDate.gte(date)).all();
	if (startTime && endTime && conflicts.length > 0) return conflicts.filter((c) => {
		if (c.allDay) return true;
		if (c.startTime && c.endTime) return !(endTime <= c.startTime || startTime >= c.endTime);
		return false;
	});
	return conflicts;
});
query(createServerReference(serverFunction_6), "check-availability");
var serverFunction_7 = registerServerReference("getUpcomingUnavailabilities-a104bfbe", async (userId) => {
	await requireOwner();
	const today = /* @__PURE__ */ new Date();
	today.setHours(0, 0, 0, 0);
	let queryBuilder = live(db.unavailability).where((row) => row.endDate.gte(today));
	if (userId) queryBuilder = queryBuilder.where({ userId });
	return await queryBuilder.orderBy((row) => row.startDate.asc()).all();
});
var getUpcomingUnavailabilities = query(createServerReference(serverFunction_7), "upcoming-unavailabilities");
// src/routes/unavailability/[id]/edit.tsx?pick=route&lang.tsx
var _tmpl$$1 = ["<wa-button", " href=\"/schedule\" appearance=\"plain\" size=\"small\">&#8592; Back to Schedule</wa-button>"];
var _tmpl$2 = ["<p", " class=\"wa-color-text-quiet\">Loading...</p>"];
var _tmpl$3 = [
	"<wa-card",
	"><form",
	" method=\"post\" class=\"wa-stack wa-gap-l\"><input type=\"hidden\" name=\"id\"",
	"><fieldset class=\"wa-stack wa-gap-m\" style=\"",
	"\"><legend class=\"wa-heading-s\">Time Period</legend><wa-checkbox name=\"allDay\" value=\"true\"",
	">All Day Unavailability</wa-checkbox><div class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Start Date *\" name=\"startDate\" type=\"date\" required",
	"></wa-input><wa-input label=\"End Date *\" name=\"endDate\" type=\"date\" required",
	"></wa-input></div><!--$-->",
	"<!--/--></fieldset><wa-input label=\"Reason\" name=\"reason\"",
	"></wa-input><wa-textarea label=\"Notes\" name=\"notes\" rows=\"4\"",
	"></wa-textarea><!--$-->",
	"<!--/--><div class=\"wa-cluster wa-gap-s\" style=\"",
	"\"><wa-button href=\"/schedule\" appearance=\"outlined\">Cancel</wa-button><wa-button type=\"submit\" variant=\"danger\" appearance=\"filled\"",
	">",
	"</wa-button></div></form></wa-card>"
];
var _tmpl$4 = [
	"<div",
	" class=\"wa-grid wa-gap-m\" style=\"",
	"\"><wa-input label=\"Start Time *\" name=\"startTime\" type=\"time\"",
	"",
	"></wa-input><wa-input label=\"End Time *\" name=\"endTime\" type=\"time\"",
	"",
	"></wa-input></div>"
];
var _tmpl$5 = [
	"<wa-callout",
	" variant=\"danger\">",
	"</wa-callout>"
];
var _m$$1 = Symbol();
var _m$2 = Symbol();
var _m$3 = Symbol();
var _d$$2 = {
	get() {
		return (0, this[_m$$1])();
	},
	enumerable: true,
	configurable: true
};
var _d$2$1 = {
	get() {
		var _v$2 = ssrHydrationKey();
		return ssr(_tmpl$2, _v$2);
	},
	enumerable: true,
	configurable: true
};
function _P$$2(_p, _p2) {
	this[_m$$1] = _p;
	Object.defineProperty(this, "when", _d$$2);
	Object.defineProperty(this, "fallback", _d$2$1);
	this.children = _p2;
}
_P$$2.prototype = Object.prototype;
var _d$3$1 = {
	get() {
		const unavailability = this[_m$$1];
		const allDay = this[_m$2];
		const submission = this[_m$3];
		var _v$;
		return [
			(_v$ = ssrHydrationKey(), ssr(_tmpl$$1, _v$)),
			PageHeader({ title: "Edit Blocked Time" }),
			Show(new _P$$2(unavailability, (item) => {
				var _v$3 = ssrHydrationKey(), _v$5 = () => {
					return ssrAttribute("checked", escape(allDay() || void 0, true));
				}, _g$2 = ssrGroup(() => {
					return [ssrAttribute("value", escape(toDateInput(item().startDate), true)), ssrAttribute("value", escape(toDateInput(item().endDate), true))];
				}, 2), _v$8 = scope((() => {
					var _c$ = memo(() => {
						return !allDay();
					});
					return () => {
						var _v$14, _g$3;
						return _c$() ? (_v$14 = ssrHydrationKey(), _g$3 = ssrGroup(() => {
							return [
								ssrAttribute("required", escape(!allDay() || void 0, true)),
								ssrAttribute("value", escape(item().startTime || "", true)),
								ssrAttribute("required", escape(!allDay() || void 0, true)),
								ssrAttribute("value", escape(item().endTime || "", true))
							];
						}, 4), ssr(_tmpl$4, _v$14, ssrStyleProperty("--min-column-size:", "200px"), _g$3, _g$3, _g$3, _g$3)) : void 0;
					};
				})()), _g$ = ssrGroup(() => {
					return [ssrAttribute("value", escape(item().reason || "", true)), ssrAttribute("value", escape(item().notes || "", true))];
				}, 2), _v$11 = scope((() => {
					var _c$2 = memo(() => {
						return submission.result instanceof Error;
					});
					return () => {
						var _v$19, _v$20;
						return _c$2() ? (_v$19 = ssrHydrationKey(), _v$20 = scope(() => {
							return escape(submission.result.message);
						}), ssr(_tmpl$5, _v$19, _v$20)) : void 0;
					};
				})()), _v$12 = () => {
					return ssrAttribute("disabled", escape(submission.pending || void 0, true));
				}, _v$13 = () => {
					return submission.pending ? "Saving..." : "Save Changes";
				}, _v$4 = () => {
					return ssrAttribute("value", escape(item().id, true));
				};
				return ssr(_tmpl$3, _v$3, ssrAttribute("action", escape(updateUnavailability, true)), _v$4, ssrStyleProperties("border:", "1px solid var(--wa-color-neutral-90)", "border-radius:", "var(--wa-border-radius-m)", "padding:", "var(--wa-space-m)", "margin:", 0), _v$5, ssrStyleProperty("--min-column-size:", "200px"), _g$2, _g$2, _v$8, _g$, _g$, _v$11, ssrStyleProperty("justify-content:", "flex-end"), _v$12, _v$13);
			}))
		];
	},
	enumerable: true,
	configurable: true
};
function _P$2$1(_p3, _p4, _p5) {
	this[_m$$1] = _p3;
	this[_m$2] = _p4;
	this[_m$3] = _p5;
	Object.defineProperty(this, "children", _d$3$1);
}
_P$2$1.prototype = Object.prototype;
var route = { preload({ params }) {
	return getUnavailability(params.id);
} };
function toDateInput(value) {
	return new Date(value).toISOString().split("T")[0];
}
// virtual:file-routes
var route0 = {
	"page": true,
	"$component": {
		"src": "src/routes/[...404].tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/_.404_-DjeKSUpy.js"),
		"import": () => import("./assets/_.404_-DjeKSUpy.js")
	},
	"path": "/*404"
};
var route1 = {
	"page": true,
	"$component": {
		"src": "src/routes/account.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/account-BmrEfSO3.js"),
		"import": () => import("./assets/account-BmrEfSO3.js")
	},
	"$$route": { "require": () => ({ "route": route$24 }) },
	"path": "/account"
};
var route2 = {
	"page": true,
	"$component": {
		"src": "src/routes/children/[id]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/edit-BSCCf1Lp.js"),
		"import": () => import("./assets/edit-BSCCf1Lp.js")
	},
	"$$route": { "require": () => ({ "route": route$23 }) },
	"path": "/children/:id/edit"
};
var route3 = {
	"page": true,
	"$component": {
		"src": "src/routes/children/[id]/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-BVSW9UnM.js"),
		"import": () => import("./assets/index-BVSW9UnM.js")
	},
	"$$route": { "require": () => ({ "route": route$22 }) },
	"path": "/children/:id/"
};
var route4 = {
	"page": true,
	"$component": {
		"src": "src/routes/children/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-BU7WdXry.js"),
		"import": () => import("./assets/index-BU7WdXry.js")
	},
	"$$route": { "require": () => ({ "route": route$21 }) },
	"path": "/children/"
};
var route5 = {
	"page": true,
	"$component": {
		"src": "src/routes/expenses/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-BQszcCqp.js"),
		"import": () => import("./assets/index-BQszcCqp.js")
	},
	"$$route": { "require": () => ({ "route": route$20 }) },
	"path": "/expenses/"
};
var route6 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/children/[childId]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/edit-D1WrYo0x.js"),
		"import": () => import("./assets/edit-D1WrYo0x.js")
	},
	"$$route": { "require": () => ({ "route": route$19 }) },
	"path": "/families/:id/children/:childId/edit"
};
var route7 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/children/[childId]/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-B3kAR6LH.js"),
		"import": () => import("./assets/index-B3kAR6LH.js")
	},
	"$$route": { "require": () => ({ "route": route$18 }) },
	"path": "/families/:id/children/:childId/"
};
var route8 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/children/new.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/new-Q-HIjrhB.js"),
		"import": () => import("./assets/new-Q-HIjrhB.js")
	},
	"path": "/families/:id/children/new"
};
var route9 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/edit-C1rYt0RJ.js"),
		"import": () => import("./assets/edit-C1rYt0RJ.js")
	},
	"$$route": { "require": () => ({ "route": route$17 }) },
	"path": "/families/:id/edit"
};
var route10 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-B3qvnYPM.js"),
		"import": () => import("./assets/index-B3qvnYPM.js")
	},
	"$$route": { "require": () => ({ "route": route$16 }) },
	"path": "/families/:id/"
};
var route11 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/members/[memberId]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/edit-LYIi50wu.js"),
		"import": () => import("./assets/edit-LYIi50wu.js")
	},
	"$$route": { "require": () => ({ "route": route$15 }) },
	"path": "/families/:id/members/:memberId/edit"
};
var route12 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/members/new.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/new-96Vvc89P.js"),
		"import": () => import("./assets/new-96Vvc89P.js")
	},
	"path": "/families/:id/members/new"
};
var route13 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/schedules/new.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/new-B0vRu64G.js"),
		"import": () => import("./assets/new-B0vRu64G.js")
	},
	"path": "/families/:id/schedules/new"
};
var route14 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/sessions/[sessionId]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/edit-D_zpPpbf.js"),
		"import": () => import("./assets/edit-D_zpPpbf.js")
	},
	"$$route": { "require": () => ({ "route": route$14 }) },
	"path": "/families/:id/sessions/:sessionId/edit"
};
var route15 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/sessions/[sessionId]/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-BfAgOR04.js"),
		"import": () => import("./assets/index-BfAgOR04.js")
	},
	"$$route": { "require": () => ({ "route": route$13 }) },
	"path": "/families/:id/sessions/:sessionId/"
};
var route16 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/[id]/sessions/[sessionId]/reports/new.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/new-B0z-7tLJ.js"),
		"import": () => import("./assets/new-B0z-7tLJ.js")
	},
	"path": "/families/:id/sessions/:sessionId/reports/new"
};
var route17 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-BrC_T5-8.js"),
		"import": () => import("./assets/index-BrC_T5-8.js")
	},
	"$$route": { "require": () => ({ "route": route$12 }) },
	"path": "/families/"
};
var route18 = {
	"page": true,
	"$component": {
		"src": "src/routes/families/new.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/new-D3i7oYe3.js"),
		"import": () => import("./assets/new-D3i7oYe3.js")
	},
	"path": "/families/new"
};
var route19 = {
	"page": true,
	"$component": {
		"src": "src/routes/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-BRhJwDH9.js"),
		"import": () => import("./assets/index-BRhJwDH9.js")
	},
	"$$route": { "require": () => ({ "route": route$11 }) },
	"path": "/"
};
var route20 = {
	"page": true,
	"$component": {
		"src": "src/routes/login.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/login-Bp2KFKCT.js"),
		"import": () => import("./assets/login-Bp2KFKCT.js")
	},
	"path": "/login"
};
var route21 = {
	"page": true,
	"$component": {
		"src": "src/routes/payments/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-7sXbBKnN.js"),
		"import": () => import("./assets/index-7sXbBKnN.js")
	},
	"$$route": { "require": () => ({ "route": route$10 }) },
	"path": "/payments/"
};
var route22 = {
	"page": true,
	"$component": {
		"src": "src/routes/portal/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-DHM8q7Ja.js"),
		"import": () => import("./assets/index-DHM8q7Ja.js")
	},
	"$$route": { "require": () => ({ "route": route$9 }) },
	"path": "/portal/"
};
var route23 = {
	"page": true,
	"$component": {
		"src": "src/routes/portal/today.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/today-OHXkhDDP.js"),
		"import": () => import("./assets/today-OHXkhDDP.js")
	},
	"$$route": { "require": () => ({ "route": route$8 }) },
	"path": "/portal/today"
};
var route24 = {
	"page": true,
	"$component": {
		"src": "src/routes/reports/activity.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/activity-DAPAGr1r.js"),
		"import": () => import("./assets/activity-DAPAGr1r.js")
	},
	"$$route": { "require": () => ({ "route": route$7 }) },
	"path": "/reports/activity"
};
var route25 = {
	"page": true,
	"$component": {
		"src": "src/routes/reports/calendar.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/calendar-zY1OmLsd.js"),
		"import": () => import("./assets/calendar-zY1OmLsd.js")
	},
	"$$route": { "require": () => ({ "route": route$6 }) },
	"path": "/reports/calendar"
};
var route26 = {
	"page": true,
	"$component": {
		"src": "src/routes/reports/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-CU4s3xpy.js"),
		"import": () => import("./assets/index-CU4s3xpy.js")
	},
	"$$route": { "require": () => ({ "route": route$5 }) },
	"path": "/reports/"
};
var route27 = {
	"page": true,
	"$component": {
		"src": "src/routes/reports/tax-summary.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/tax-summary-C5XaSKGu.js"),
		"import": () => import("./assets/tax-summary-C5XaSKGu.js")
	},
	"$$route": { "require": () => ({ "route": route$4 }) },
	"path": "/reports/tax-summary"
};
var route28 = {
	"page": true,
	"$component": {
		"src": "src/routes/reports/year-end.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/year-end-BCT3E5yh.js"),
		"import": () => import("./assets/year-end-BCT3E5yh.js")
	},
	"$$route": { "require": () => ({ "route": route$3 }) },
	"path": "/reports/year-end"
};
var route29 = {
	"page": true,
	"$component": {
		"src": "src/routes/schedule/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-DVVxXFvc.js"),
		"import": () => import("./assets/index-DVVxXFvc.js")
	},
	"$$route": { "require": () => ({ "route": route$2 }) },
	"path": "/schedule/"
};
var route30 = {
	"page": true,
	"$component": {
		"src": "src/routes/services/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-DrADs0Hr.js"),
		"import": () => import("./assets/index-DrADs0Hr.js")
	},
	"$$route": { "require": () => ({ "route": route$1 }) },
	"path": "/services/"
};
var route31 = {
	"page": true,
	"$component": {
		"src": "src/routes/unavailability/[id]/edit.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/edit-VKAZxZkn.js"),
		"import": () => import("./assets/edit-VKAZxZkn.js")
	},
	"$$route": { "require": () => ({ "route": route }) },
	"path": "/unavailability/:id/edit"
};
var route32 = {
	"page": true,
	"$component": {
		"src": "src/routes/unavailability/index.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/index-Dr33D2Wa.js"),
		"import": () => import("./assets/index-Dr33D2Wa.js")
	},
	"path": "/unavailability/"
};
var route33 = {
	"page": true,
	"$component": {
		"src": "src/routes/unavailability/new.tsx?pick=default&pick=$css&lang.tsx",
		"build": () => import("./assets/new-DoE2jJ14.js"),
		"import": () => import("./assets/new-DoE2jJ14.js")
	},
	"path": "/unavailability/new"
};
var routes = [
	route0,
	route1,
	route2,
	route3,
	route4,
	route5,
	route6,
	route7,
	route8,
	route9,
	route10,
	route11,
	route12,
	route13,
	route14,
	route15,
	route16,
	route17,
	route18,
	route19,
	route20,
	route21,
	route22,
	route23,
	route24,
	route25,
	route26,
	route27,
	route28,
	route29,
	route30,
	route31,
	route32,
	route33
];
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/fs.js
/**
* Converts the nested page entries of a file-system route manifest into
* route definitions: code-split `$component` refs become `lazy` components
* (their `src` doubles as the `moduleUrl` core resolves assets and islands
* against), eager refs — a manifest delivered with `codeSplitting: false` —
* pass their component through as-is (no `lazy` wrapper; the module is
* already statically imported), and each entry's `route` config export is
* spread into its definition. Pass the result to `createRouter({ routes })`.
*/
function fileRoutes(entries) {
	const components = /* @__PURE__ */ new Map();
	const componentOf = (entry, config) => {
		const ref = entry.$component;
		if ("require" in ref) return ref.require().default;
		let component = components.get(ref.src);
		if (!component) {
			component = lazy(DEV ? () => ref.import().then((mod) => {
				if (isServerFunction(mod.default)) throw new Error(`Route module "${ref.src}" exports a server function as its page, but it was delivered as a client page. Enable \`serverComponents: true\` on the file-routes plugin and make the \`"use server"\` directive the first statement of the inline default export.`);
				return mod;
			}) : ref.import, void 0, ref.src);
			components.set(ref.src, component);
		}
		return component;
	};
	const toRoute = (entry) => {
		const config = entry.$$route?.require().route ?? {};
		return {
			...config,
			path: entry.path,
			component: entry.$component ? componentOf(entry, config) : void 0,
			info: {
				...config.info,
				filesystem: true
			},
			children: entry.children ? entry.children.map(toRoute) : void 0
		};
	};
	return entries.map(toRoute);
}
// src/router.tsx
var Router = createRouter({ routes: fileRoutes([
	{
		...route19,
		id: "/",
		path: "/"
	},
	{
		...route0,
		id: "/*404",
		path: "/*404"
	},
	{
		...route20,
		id: "/login",
		path: "/login"
	},
	{
		...route1,
		id: "/account",
		path: "/account"
	},
	{
		...route22,
		id: "/portal/",
		path: "/portal/"
	},
	{
		...route26,
		id: "/reports/",
		path: "/reports/"
	},
	{
		...route4,
		id: "/children/",
		path: "/children/"
	},
	{
		...route5,
		id: "/expenses/",
		path: "/expenses/"
	},
	{
		...route17,
		id: "/families/",
		path: "/families/"
	},
	{
		...route21,
		id: "/payments/",
		path: "/payments/"
	},
	{
		...route29,
		id: "/schedule/",
		path: "/schedule/"
	},
	{
		...route30,
		id: "/services/",
		path: "/services/"
	},
	{
		...route18,
		id: "/families/new",
		path: "/families/new"
	},
	{
		...route23,
		id: "/portal/today",
		path: "/portal/today"
	},
	{
		...route3,
		id: "/children/:id/",
		path: "/children/:id/"
	},
	{
		...route10,
		id: "/families/:id/",
		path: "/families/:id/"
	},
	{
		...route32,
		id: "/unavailability/",
		path: "/unavailability/"
	},
	{
		...route24,
		id: "/reports/activity",
		path: "/reports/activity"
	},
	{
		...route25,
		id: "/reports/calendar",
		path: "/reports/calendar"
	},
	{
		...route28,
		id: "/reports/year-end",
		path: "/reports/year-end"
	},
	{
		...route2,
		id: "/children/:id/edit",
		path: "/children/:id/edit"
	},
	{
		...route9,
		id: "/families/:id/edit",
		path: "/families/:id/edit"
	},
	{
		...route33,
		id: "/unavailability/new",
		path: "/unavailability/new"
	},
	{
		...route27,
		id: "/reports/tax-summary",
		path: "/reports/tax-summary"
	},
	{
		...route31,
		id: "/unavailability/:id/edit",
		path: "/unavailability/:id/edit"
	},
	{
		...route12,
		id: "/families/:id/members/new",
		path: "/families/:id/members/new"
	},
	{
		...route8,
		id: "/families/:id/children/new",
		path: "/families/:id/children/new"
	},
	{
		...route13,
		id: "/families/:id/schedules/new",
		path: "/families/:id/schedules/new"
	},
	{
		...route7,
		id: "/families/:id/children/:childId/",
		path: "/families/:id/children/:childId/"
	},
	{
		...route15,
		id: "/families/:id/sessions/:sessionId/",
		path: "/families/:id/sessions/:sessionId/"
	},
	{
		...route6,
		id: "/families/:id/children/:childId/edit",
		path: "/families/:id/children/:childId/edit"
	},
	{
		...route11,
		id: "/families/:id/members/:memberId/edit",
		path: "/families/:id/members/:memberId/edit"
	},
	{
		...route14,
		id: "/families/:id/sessions/:sessionId/edit",
		path: "/families/:id/sessions/:sessionId/edit"
	},
	{
		...route16,
		id: "/families/:id/sessions/:sessionId/reports/new",
		path: "/families/:id/sessions/:sessionId/reports/new"
	}
]) });
var { paths } = Router;
// src/app.tsx
var _tmpl$ = ["<div", " class=\"page-loading\">Loading...</div>"];
var _m$ = Symbol();
var _d$$1 = {
	get() {
		var _v$ = ssrHydrationKey();
		return ssr(_tmpl$, _v$);
	},
	enumerable: true,
	configurable: true
};
var _d$2 = {
	get() {
		return this[_m$].children;
	},
	enumerable: true,
	configurable: true
};
function _P$$1(_p) {
	this[_m$] = _p;
	Object.defineProperty(this, "fallback", _d$$1);
	Object.defineProperty(this, "children", _d$2);
}
_P$$1.prototype = Object.prototype;
var _d$3 = {
	get() {
		const props = this[_m$];
		return Loading(new _P$$1(props));
	},
	enumerable: true,
	configurable: true
};
function _P$2(_p2) {
	this[_m$] = _p2;
	Object.defineProperty(this, "children", _d$3);
}
_P$2.prototype = Object.prototype;
var _d$4 = {
	get() {
		return AppErrorBoundary(new _P$2(this[_m$]));
	},
	enumerable: true,
	configurable: true
};
function _P$3(_p3) {
	this[_m$] = _p3;
	Object.defineProperty(this, "children", _d$4);
}
_P$3.prototype = Object.prototype;
var _d$5 = {
	get() {
		return AppShell(new _P$3(this[_m$]));
	},
	enumerable: true,
	configurable: true
};
function _P$4(_p4) {
	this[_m$] = _p4;
	Object.defineProperty(this, "children", _d$5);
}
_P$4.prototype = Object.prototype;
var _d$6 = {
	get() {
		return this[_m$].children;
	},
	enumerable: true,
	configurable: true
};
function _P$5(_p5) {
	this[_m$] = _p5;
	Object.defineProperty(this, "children", _d$6);
}
_P$5.prototype = Object.prototype;
var _d$7 = {
	get() {
		const props = this[_m$];
		return Loading(new _P$5(props));
	},
	enumerable: true,
	configurable: true
};
function _P$6(_p6) {
	this[_m$] = _p6;
	Object.defineProperty(this, "children", _d$7);
}
_P$6.prototype = Object.prototype;
var _d$8 = {
	get() {
		return this[_m$].children;
	},
	enumerable: true,
	configurable: true
};
function _P$7(_p7) {
	this[_m$] = _p7;
	Object.defineProperty(this, "children", _d$8);
}
_P$7.prototype = Object.prototype;
if (typeof document !== "undefined") initTheme();
function isLoginPath(pathname) {
	return pathname === "/login" || pathname.startsWith("/login?");
}
function AppRoot(props) {
	const location = useLocation();
	const onLogin = () => {
		if (isServer) try {
			const url = getRequestEvent()?.request?.url;
			if (url) return isLoginPath(new URL(url).pathname);
		} catch {}
		return isLoginPath(location.pathname);
	};
	return memo(() => {
		return memo(() => {
			return !onLogin();
		})() ? ConfirmProvider(new _P$4(props)) : AppErrorBoundary(new _P$6(props));
	});
}
function App() {
	return Router({ children: (props) => AppRoot(new _P$7(props)) });
}
// src/entry-server.tsx
var _d$ = {
	get() {
		return App({});
	},
	enumerable: true,
	configurable: true
};
function _P$() {
	Object.defineProperty(this, "children", _d$);
}
_P$.prototype = Object.prototype;
function render(request, context) {
	return renderToStream(() => Document(new _P$()), { manifest });
}
// src/middleware/index.ts
async function resolveSessionProfile(userId) {
	const user = await db.user.where({ id: userId }).select("isOwner").include("familyMember", (member) => member.select("familyId")).first();
	if (!user) return null;
	return {
		isOwner: user.isOwner,
		familyId: user.familyMember?.familyId ?? null
	};
}
function redirectResponse(location, request, cookieHeaders = []) {
	const headers = new Headers();
	for (const cookie of cookieHeaders) headers.append("Set-Cookie", cookie);
	return Response.redirect(new URL(location, request.url), 302);
}
async function authMiddleware(event, next) {
	const request = event.request;
	const pathname = new URL(request.url).pathname;
	if (shouldSkipRouteGuard(pathname, request.method)) return next();
	const userId = (await readSessionData(request)).userId;
	if (isPublicRoute(pathname)) {
		if (!userId) return next();
		const profile = await resolveSessionProfile(userId);
		if (profile === null) return redirectResponse("/login", request, [await destroySessionCookie(), await serializeClearRoleCookie()]);
		return redirectResponse(authenticatedHomePath(profile.isOwner, profile.familyId), request, [await serializeRoleCookie(roleCookieValue(profile.isOwner))]);
	}
	if (!userId) return redirectResponse("/login", request);
	const profile = await resolveSessionProfile(userId);
	if (profile === null) return redirectResponse("/login", request, [await destroySessionCookie(), await serializeClearRoleCookie()]);
	const parentHome = authenticatedHomePath(false, profile.familyId);
	if (isOwnerRoute(pathname) && !profile.isOwner) return redirectResponse(parentHome, request);
	if (pathname === "/portal" && profile.isOwner) return redirectResponse("/", request);
	if (isAuthRoute(pathname)) return next();
	if (!isOwnerRoute(pathname) && !isAuthRoute(pathname) && pathname !== "/login") {
		if (!profile.isOwner) return redirectResponse(parentHome, request);
	}
	return next();
}
var middleware_default = [createAPIHandler(routes), authMiddleware];
// node_modules/.pnpm/@solidjs+router@2.0.1_@soli_dbe56f79b6e5aac55d80f56b77441fb7/node_modules/@solidjs/router/dist/server.js
function isRouterInstance(options) {
	return typeof options === "function";
}
/**
* Produces the `collectFlightData` implementation for
* `configureServerFunctionsServer` (or `handleServerFunctionRequest`
* options). Accepts a `createRouter` instance directly — its routes, base,
* and `preload` are the single source of truth — or an options object for
* trees not created through the factory.
*
* Strategy: rerun the route data for the URL the client will show after
* the mutation (the outcome's pre-digested `targetUrl`), collecting each
* `query` result under its cache key, scoped to the outcome's
* `revalidateKeys` when present (routes newly entered via redirect always
* collect fully). The returned payload seeds the client router's cache
* through its registered flight-data consumer.
*/
function createFlightDataCollector(options) {
	const { routes, rootPreload, base = "" } = isRouterInstance(options) ? {
		routes: options.routes,
		rootPreload: options.config.preload,
		base: options.config.base
	} : options;
	if (!routes) throw new Error("createFlightDataCollector requires `routes`");
	let branches;
	let compiledVersion = -1;
	const resolveBranches = () => {
		const version = peekLazySubtrees();
		if (!branches || compiledVersion !== version) {
			branches = createBranches(typeof routes === "function" ? routes() : routes, base);
			compiledVersion = version;
		}
		return branches;
	};
	return async (sourceEvent, outcome) => {
		const { targetUrl, revalidateKeys } = outcome;
		if (!targetUrl) return void 0;
		const previousUrl = outcome.request.headers.get("referer");
		const event = { ...sourceEvent };
		event.request = new Request(targetUrl, { headers: outcome.foldedHeaders });
		event.router = {
			dataOnly: !revalidateKeys?.includes("*") && revalidateKeys || true,
			previousUrl,
			data: {}
		};
		return provideRequestEvent(event, async () => {
			try {
				await resolveLazyMatches(resolveBranches, targetUrl, previousUrl);
				runPreloads(event, resolveBranches(), targetUrl, previousUrl, rootPreload);
			} catch (error) {
				console.error(error);
			}
			const data = event.router.data;
			if (!data) return void 0;
			let containsKey = false;
			for (const key in data) if (data[key] === void 0) delete data[key];
			else containsKey = true;
			return containsKey ? data : void 0;
		});
	};
}
async function resolveLazyMatches(resolveBranches, url, previousUrl) {
	for (;;) {
		const branches = resolveBranches();
		const target = new URL(url);
		const pending = [...getRouteMatches(branches, target.pathname), ...getRouteMatches(branches, new URL(previousUrl, target).pathname)].filter((m) => m.route.lazy && !m.route.lazy.resolved);
		if (!pending.length) return;
		await Promise.all(pending.map((m) => resolveLazySubtree(m.route.lazy)));
	}
}
function runPreloads(event, branches, url, previousUrl, rootPreload) {
	const target = new URL(url);
	const prevMatches = getRouteMatches(branches, new URL(previousUrl, target).pathname);
	const matches = getRouteMatches(branches, target.pathname);
	const location = {
		pathname: target.pathname,
		search: target.search,
		hash: target.hash,
		query: extractSearchParams(target),
		state: null,
		key: ""
	};
	rootPreload && rootPreload({
		params: mergeParams(matches),
		location,
		intent: "initial"
	});
	for (let match = 0; match < matches.length; match++) {
		if (!prevMatches[match] || matches[match].route !== prevMatches[match].route) event.router.dataOnly = true;
		const { route, params } = matches[match];
		const server = serverRouteOf(route.component);
		server && server.call(serverRouteArgs(route, params, location.query));
		route.preload && route.preload({
			params,
			location,
			intent: "preload"
		});
	}
}
// src/server-config.ts
configureServerFunctionsServer$1({ collectFlightData: createFlightDataCollector(Router) });
// virtual:solid-server-function-handler
globalThis.__SOLID_SECRET__ ??= "becbd62eac704ca7eec3a8305e5bbc4287b43e29e07f37ced561ef87b9b413f8";
configureServerFunctionsServer({
	provideEvent: provideRequestEvent,
	endpoint: "/_server",
	buildId: "53974de4cda7fea0"
});
function handleServerFunctionRequest(request, options) {
	const { event: eventInit, ...rest } = options || {};
	return handleServerFunctionRequest$1(request, {
		provideEvent: provideRequestEvent,
		...eventInit ? { createEvent: (req) => ({
			request: req,
			locals: {},
			...eventInit
		}) } : {},
		...rest
	});
}
// virtual:solid-ssr-handler
function joinAssetPath(base, file) {
	if (typeof base !== "string" || !base) base = "/";
	if (base[base.length - 1] !== "/") base += "/";
	return base + (file[0] === "/" ? file.slice(1) : file);
}
var clientEntryUrl;
function resolveClientEntry() {
	if (clientEntryUrl !== void 0) return clientEntryUrl;
	clientEntryUrl = null;
	const stamped = manifest._entry && manifest[manifest._entry];
	if (stamped && stamped.file) return clientEntryUrl = joinAssetPath(manifest._base, stamped.file);
	for (const key in manifest) {
		const chunk = manifest[key];
		if (chunk && chunk.isEntry && chunk.file) {
			clientEntryUrl = joinAssetPath(manifest._base, chunk.file);
			break;
		}
	}
	return clientEntryUrl;
}
var middlewares = Array.isArray(middleware_default) ? middleware_default : [middleware_default];
for (const mw of middlewares) if (typeof mw !== "function") throw new Error("[@solidjs/vite-plugin] start.middleware must default-export a function or an array of functions: C:\\Websites\\new-lil-sprouts\\src\\middleware\\index.ts");
function runMiddleware(event, last) {
	let index = -1;
	function dispatch(i) {
		if (i <= index) return Promise.reject(/* @__PURE__ */ new Error("[@solidjs/vite-plugin] next() called multiple times in start.middleware"));
		index = i;
		if (i === middlewares.length) return Promise.resolve(last());
		return Promise.resolve(middlewares[i](event, function next() {
			if (arguments.length && arguments[0] !== void 0) return Promise.reject(/* @__PURE__ */ new TypeError("[@solidjs/vite-plugin] start.middleware: next() takes no arguments. Middleware receives the request event — (event, next) — so to substitute the request, assign event.request = newRequest before calling next()."));
			return dispatch(i + 1);
		}));
	}
	return dispatch(0);
}
function assertRenderMode(mode, source) {
	if (mode !== "stream" && mode !== "async") throw new Error("[@solidjs/vite-plugin] " + source + " must be 'stream' or 'async', got " + JSON.stringify(mode));
	return mode;
}
function assertNonce(nonce, source) {
	if (nonce == null || typeof nonce === "string") return nonce || void 0;
	const prototype = typeof nonce === "object" ? Object.getPrototypeOf(nonce) : void 0;
	const destination = (value) => value === false || typeof value === "string" && value !== "";
	if ((prototype === Object.prototype || prototype === null) && Object.keys(nonce).every((key) => key === "script" || key === "style") && destination(nonce.script) && destination(nonce.style)) return nonce;
	const got = Array.isArray(nonce) ? "an array" : prototype ? "an object with keys " + JSON.stringify(Object.keys(nonce)) : typeof nonce;
	throw new Error("[@solidjs/vite-plugin] " + source + " must be a string, a { script, style } object (each a non-empty string or false), or undefined; got " + got);
}
function assertHostOptions(options) {
	if (options.renderMode !== void 0) assertRenderMode(options.renderMode, "handleRequest options.renderMode");
	assertNonce(options.nonce, "handleRequest options.nonce");
}
function escapeAttribute(value) {
	return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
function nonceAttribute(value) {
	return value ? " nonce=\"" + escapeAttribute(value) + "\"" : "";
}
function destinationNonce(nonce, destination) {
	const value = typeof nonce === "string" ? nonce : nonce && nonce[destination];
	return typeof value === "string" && value ? value : void 0;
}
function createHtmlChunkTransform(clientEntry, extraHead, nonce) {
	nonceAttribute(destinationNonce(nonce, "script"));
	const styleAttr = nonceAttribute(destinationNonce(nonce, "style"));
	let first = true;
	let injected = false;
	return (chunk) => {
		if (clientEntry && chunk.includes("/src/entry-client.tsx")) chunk = chunk.split("/src/entry-client.tsx").join(clientEntry);
		if (!injected && chunk.includes("</head>")) {
			injected = true;
			chunk = chunk.replace("</head>", (styleAttr ? "<meta property=\"csp-nonce\"" + styleAttr + ">" : "") + "</head>");
		}
		if (first) {
			first = false;
			chunk = "<!DOCTYPE html>" + chunk;
		}
		return chunk;
	};
}
async function dispatchRequest(event, options, consumed) {
	const request = event.request;
	const requestPath = new URL(request.url).pathname;
	if (requestPath === "/_server" || requestPath.startsWith("/_server/")) return handleServerFunctionRequest(request, {
		createEvent: () => event,
		...options.serverFunctions
	});
	const clientEntry = options.clientEntry || resolveClientEntry();
	if (options.renderMode !== void 0) event.renderMode = options.renderMode;
	if (options.nonce !== void 0) event.nonce = options.nonce;
	const renderMode = event.renderMode === void 0 || event.renderMode === null ? "stream" : assertRenderMode(event.renderMode, "event.renderMode");
	const nonce = assertNonce(event.nonce, "event.nonce");
	consumed.rendered = true;
	consumed.nonce = event.nonce;
	consumed.renderMode = event.renderMode;
	const renderContext = {
		clientEntry,
		...options.context
	};
	if (nonce !== void 0) renderContext.nonce = nonce;
	let result = render(request, renderContext);
	if (result && typeof result.pipe !== "function" && typeof result.then === "function") result = await result;
	if (renderMode === "async" && result && typeof result.then === "function") result = await result;
	if (result instanceof Response) return result;
	return createSSRResponse(result, event, {
		responseInit: options.responseInit,
		nonce: destinationNonce(nonce, "script") || null,
		transformChunk: createHtmlChunkTransform(clientEntry, options.devHead, nonce)
	});
}
function containFailure(error, event) {
	try {
		const thrown = isResponseEnvelope(error) ? error.response : error;
		if (thrown instanceof Response && thrown.status !== 0) return thrown;
	} catch {}
	reportRequestFailure(error, event);
	return new Response(null, { status: 500 });
}
async function handleRequest(request, options = {}) {
	assertHostOptions(options);
	const event = createRequestEvent(request, options.event);
	if (options.nonce !== void 0) event.nonce = options.nonce;
	if (options.renderMode !== void 0) event.renderMode = options.renderMode;
	const consumed = { rendered: false };
	const response = await provideRequestEvent(event, async () => {
		try {
			return await runMiddleware(event, () => dispatchRequest(event, options, consumed));
		} catch (error) {
			return containFailure(error, event);
		}
	});
	return commitEventResponse(response, event);
}
var virtual_solid_ssr_handler_default = { fetch(request) {
	return handleRequest(request);
} };
export { EXPENSE_CATEGORY_OPTIONS as $, getUser as $t, getUnavailabilitiesForRange as A, formatDateTimeLocal as At, createService as B, EmptyState as Bt, getRecentReports as C, getExpenses as Ct, getCareSession as D, updateStandaloneExpense as Dt, editCareSessionFull as E, updateExpense as Et, generateSessionsFromSchedule as F, formatParentNames as Ft, createFamilyMember as G, updateChild as Gt, getService as H, getAllChildren as Ht, getCareSchedules as I, getFamilies as It, updateFamilyMember as J, setSetting as Jt, getFamilyMember as K, getDefaultHourlyRate as Kt, recordDropOff as L, getFamily as Lt, updateCareSession as M, isSameDay as Mt, createCareSchedule as N, utcToDatetimeLocal as Nt, getCareSessionsForRange as O, ensureDate as Ot, deleteCareSchedule as P, createFamily as Pt, SessionStatusBadge as Q, Dialog as Qt, recordPickUp as R, updateFamily as Rt, createSessionReport as S, deleteExpense as St, getSessionReports as T, getSessionExpenses as Tt, getServices as U, getChild as Ut, getAllServices as V, createChild as Vt, updateService as W, getChildren as Wt, ReportSeverityBadge as X, PageHeader as Xt, PaymentStatusBadge as Y, PageContent as Yt, ReportTypeBadge as Z, useConfirm as Zt, getUnpaidQueue as _, moneyDisplay as _t, ClientTime as a, useNavigate as an, compareStatus as at, getStatsForPeriod as b, createExpense as bt, getAnnualTaxSummary as c, matchesQuery as ct, getMyChildReports as d, virtual_solid_ssr_handler_default as default, parseDateParam as dt, loginOrRegister as en, REPORT_SEVERITY_OPTIONS as et, getMyDailyDigest as f, paymentSearchParts as ft, getPayments as g, hoursDisplay as gt, createPayment as h, handleRequest, formatMoneyDisplay as ht, updateUnavailability as i, useAction as in, compareSort as it, getUpcomingSessions as j, formatTimeLocal as jt, getSessionsForDay as k, formatDateLocal as kt, getYearEndFamilyReport as l, moneyNumber as lt, getMyUpcomingSessions as m, sessionSearchParts as mt, getUnavailability as n, updateUser as nn, SESSION_STATUS_OPTIONS as nt, getAllFamiliesForReports as o, useParams as on, formatDateInput as ot, getMyFamily as p, reportSearchParts as pt, getFamilyMembers as q, getDefaultPianoLessonRate as qt, getUpcomingUnavailabilities as r, useSubmission as rn, SESSION_STATUS_ORDER as rt, getAllYearEndReports as s, useSearchParams as sn, inDateRange as st, createUnavailability as t, updatePassword as tn, REPORT_TYPE_OPTIONS as tt, confirmMySession as u, optionLabel as ut, getUnpaidSessions as v, allergyLabel as vt, getReportLog as w, getSessionExpenseTotal as wt, getWeeklyStats as x, createStandaloneExpense as xt, getDashboardStats as y, formatCaregiverName as yt, updateCareSchedule as z, ListToolbar as zt };
