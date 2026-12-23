import { ot as useSearchParams } from "./auth-CBj-FR_V.js";
//#region src/lib/use-list-query.ts
var FILTER_NAMES = [
	"q",
	"status",
	"family",
	"service",
	"category",
	"from",
	"to",
	"queue",
	"severity"
];
function first(value) {
	if (Array.isArray(value)) return value[0] ?? "";
	return value ?? "";
}
function useListQuery(options) {
	const [searchParams, setSearchParams] = useSearchParams();
	const prefix = options?.prefix ?? "";
	const defaultSort = options?.sort ?? "";
	const defaultDir = options?.dir ?? "asc";
	const defaultView = options?.view ?? "";
	const key = (name) => prefix ? `${prefix}_${name}` : name;
	const read = (name) => first(searchParams[name]);
	const write = (patch) => {
		setSearchParams(patch, {
			replace: true,
			scroll: false
		});
	};
	const patch = (values) => {
		const out = {};
		for (const [name, value] of Object.entries(values)) {
			const storageKey = name === "familyId" ? "familyId" : key(name);
			out[storageKey] = value || void 0;
		}
		write(out);
	};
	const sort = () => read(key("sort")) || defaultSort;
	const dir = () => {
		const raw = read(key("dir"));
		return raw === "asc" || raw === "desc" ? raw : defaultDir;
	};
	return {
		q: () => read(key("q")),
		setQ: (value) => patch({ q: value }),
		status: () => read(key("status")),
		family: () => read(key("family")) || (prefix ? "" : read("familyId")),
		setFamily: (value) => patch({
			family: value,
			familyId: void 0
		}),
		service: () => read(key("service")),
		setService: (value) => patch({ service: value }),
		category: () => read(key("category")),
		from: () => read(key("from")),
		setFrom: (value) => patch({ from: value }),
		to: () => read(key("to")),
		setTo: (value) => patch({ to: value }),
		view: () => read(key("view")) || defaultView,
		setView: (value) => patch({ view: value === defaultView ? void 0 : value }),
		sort,
		dir,
		setSortField: (field) => patch({ sort: field === defaultSort ? void 0 : field }),
		toggleDir: () => {
			const next = dir() === "asc" ? "desc" : "asc";
			patch({ dir: next === defaultDir ? void 0 : next });
		},
		toggleSort: (field) => {
			if (sort() === field) {
				const next = dir() === "asc" ? "desc" : "asc";
				patch({
					sort: field === defaultSort ? void 0 : field,
					dir: next === defaultDir ? void 0 : next
				});
				return;
			}
			patch({
				sort: field === defaultSort ? void 0 : field,
				dir: defaultDir === "asc" ? void 0 : "asc"
			});
		},
		queue: () => read(key("queue")),
		year: () => read(key("year")),
		setYear: (value) => patch({ year: value }),
		date: () => read(key("date")),
		setDate: (value) => patch({ date: value }),
		param: (name) => read(key(name)),
		toggle: (name, value) => {
			patch({ [name]: read(key(name)) === value ? void 0 : value });
		},
		setParam: (name, value) => patch({ [name]: value }),
		hasFilters: () => {
			if (FILTER_NAMES.some((name) => !!read(key(name)))) return true;
			return !prefix && !!read("familyId");
		},
		clearFilters: () => {
			const out = {};
			for (const name of FILTER_NAMES) out[key(name)] = void 0;
			if (!prefix) out.familyId = void 0;
			write(out);
		},
		patch
	};
}
//#endregion
export { useListQuery as t };
