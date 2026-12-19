import {
	App,
	FuzzySuggestModal,
	ItemView,
	Modal,
	Notice,
	Plugin,
	PluginSettingTab,
	Setting,
	TFile,
	WorkspaceLeaf,
	normalizePath,
	setIcon,
} from "obsidian";

// ─── i18n LOCALIZATION ENGINE (Zero LocalStorage, 100% Obsidian Safe) ───
const USER_LOCALE = (
	typeof window !== "undefined" &&
	((window as unknown as { moment?: { locale?: () => string } }).moment?.locale?.() ||
		(typeof navigator !== "undefined" && navigator.language) ||
		"en")
)
	.toString()
	.toLowerCase();

const CURRENT_LANG: "es" | "en" = USER_LOCALE.startsWith("es") ? "es" : "en";

const TRANSLATIONS: Record<"en" | "es", Record<string, string>> = {
	en: {
		pluginTitle: "Creator Studio",
		openStudio: "Open Creator Studio",
		searchPlaceholder: "Search ideas, hooks, titles...",
		allFormats: "All",
		newIdea: "+ New Idea",
		importKanban: "Import Kanban MD",
		undoDelete: "Undo delete",
		activeVideos: "active",
		addCard: "+ Add card",
		cardTitlePlaceholder: "Video idea or task title...",
		save: "Save",
		cancel: "Cancel",
		deleteCard: "Delete card",
		deletedNotice: "Card deleted",
		restoredNotice: "Card restored",
		moveLeft: "Move to previous column",
		moveRight: "Move to next column",
		emptyColumn: "Drop cards here",
		modalTitle: "Production Card",
		fieldTitle: "Title",
		fieldColumn: "Stage",
		fieldFormat: "Format",
		fieldPriority: "Priority",
		fieldDate: "Target Date",
		fieldHook: "Title / Hook Ideas",
		fieldHookPlaceholder: "Write 2-3 high-CTR hooks or angle ideas...",
		fieldThumb: "Thumbnail & Visual Notes",
		fieldThumbPlaceholder: "Composition, focal point, colors, text overlay...",
		checklistTitle: "Packaging & Production Checklist",
		openOrCreateScript: "Open / Create Script Note",
		scriptLinked: "Script linked",
		scriptCreatedNotice: "Script note created and linked",
		importModalPlaceholder: "Select a Kanban Markdown note to import...",
		importSuccess: "Imported {count} cards from {file}",
		importNone: "No Kanban cards found in {file}",
		priorityHigh: "High",
		priorityMedium: "Medium",
		priorityLow: "Low",
		checkHook: "Hook",
		checkScript: "Script",
		checkRecorded: "Recorded",
		checkEdited: "Edited",
		checkThumbnail: "Thumbnail",
		checkCtrTitle: "CTR Title",
		settingsHeading: "Creator Studio Settings",
		settingsFolderName: "Scripts folder",
		settingsFolderDesc: "Folder inside your vault where linked script notes will be created.",
		settingsColumnsName: "Kanban Columns",
		settingsColumnsDesc: "Manage your production stages. Cards in removed columns move to the first column.",
		settingsAddColumn: "Add column",
		settingsNewColPlaceholder: "New column name...",
		settingsColRemoved: "Column removed",
		colScript: "SCRIPT",
		colRecord: "RECORD",
		colEdit: "EDIT",
		colPackage: "PACKAGE",
		colDesign: "DESIGN",
		colPhotoEdit: "EDIT",
		colIdea: "IDEA",
		colOutline: "OUTLINE",
		colLive: "LIVE",
		colClips: "CLIPS",
		formatPhotos: "Photos",
		formatStreams: "Streams",
		settingsTemplateName: "Default template",
		settingsTemplateDesc: "Restore the default boards and columns (YouTube, Short, Carousel/Post, Photos, Streams) without deleting your cards.",
		settingsApplyDefaultTemplate: "Apply default template",
		settingsTemplateApplied: "Default template applied",
		settingsBoardsHeading: "Kanban Boards & Columns",
		settingsBoardsDesc: "Create custom formats/boards, edit titles, and configure independent columns for each board.",
		settingsAddBoard: "Add board",
		settingsNewBoardPlaceholder: "New board / format title...",
		settingsBoardTitlePlaceholder: "Board title...",
		settingsBoardRemoved: "Delete board",
		settingsBoardAdded: "Board created",
		scriptTemplateHook: "Hook (0-15s)",
		scriptTemplateBody: "Core Value / Structure",
		scriptTemplateCta: "Call to Action",
		scriptTemplatePackaging: "Packaging (Title & Thumbnail)",
		tabKanban: "Kanban",
		tabPlanning: "Planning",
		tabTables: "Tables",
		dayMon: "MONDAY",
		dayTue: "TUESDAY",
		dayWed: "WEDNESDAY",
		dayThu: "THURSDAY",
		dayFri: "FRIDAY",
		daySat: "SATURDAY",
		daySun: "SUNDAY",
		addPlanItem: "+ Add",
		planNotePlaceholder: "Optional note (e.g. 6pm)...",
		emptyDay: "Drop formats here",
		markComplete: "Mark completed",
		completeModalTitle: "Complete & Send to Tables",
		completeModalSubtitle: "Choose the destination channel for:",
		completeNewChannelPlaceholder: "Or create a new channel...",
		completeCreateAndSelect: "+ Create",
		completeNoChannelNotice: "Select or create a channel first",
		completedNotice: "Completed & sent to {channel}",
		channelsTitle: "Channels",
		addChannelPlaceholder: "New channel name...",
		addChannelBtn: "Add",
		allChannels: "All Channels",
		publishedTitle: "Uploaded History",
		publishedEmpty: "No completed uploads yet. Mark a card as completed in Kanban!",
		uploadedLabel: "Uploaded",
		lastUploadToday: "Uploaded today",
		lastUploadOneDay: "1 day since last upload",
		lastUploadDays: "{days} days since last upload",
		lastUploadNever: "No uploads yet",
		viewsPlaceholder: "Views",
		likesPlaceholder: "Likes",
		commentsPlaceholder: "Comments",
		deleteEntry: "Delete entry",
		deleteChannel: "Delete channel",
		confirmCompleteBtn: "Complete & Upload",
		tabStats: "Stats",
		statsTotalFollowers: "Total followers",
		statsAllChannelsDesc: "Combined audience across all brands",
		statsDistribution: "Audience distribution",
		statsDistributionEmpty: "Enter your followers below to see the distribution",
		statsGrowthTitle: "Follower growth",
		statsFilterTotal: "Total",
		statsRange30d: "30D",
		statsRange90d: "90D",
		statsRangeAll: "All",
		statsAddSocial: "+ Add network",
		statsLogDate: "+ Log date",
		statsFollowersPlaceholder: "0",
		statsUpdatedLabel: "Updated",
		statsNoDateYet: "No history yet",
		statsChartEmpty: "Update followers or log a date to start tracking growth",
		statsChartSinglePoint: "1 record saved — update on another day or use '+ Log date' to draw your growth curve",
		statsNoChannels: "Create a channel on the left (or in Tables) to track its social networks and followers.",
		statsDeleteSocial: "Remove network",
		statsSocialHistory: "Follower history",
		statsClickToFilter: "Click card to filter chart",
		statsFilteringChart: "Showing in chart",
		statsClearFilter: "Show total",
		statsActiveNetworks: "networks",
		addSocialTitle: "Add Social Network",
		addSocialPresets: "Quick presets",
		addSocialName: "Network name",
		addSocialNamePlaceholder: "e.g. TikTok, Twitch, Newsletter...",
		addSocialColor: "Accent color",
		addSocialInitial: "Current followers",
		addSocialSubmit: "Add network",
		addSocialNameRequired: "Enter a network name",
		addSocialInvalidCount: "Enter a valid number (e.g. 12500 or 12.5k)",
		statsSocialAdded: "Added {name}",
		historyModalTitle: "Follower History",
		historySelectNetwork: "Network",
		historyDate: "Date",
		historyCount: "Followers",
		historySaveBtn: "Save record",
		historyEmpty: "No records yet for this network.",
		historyDeleteEntry: "Delete record",
		statsHistorySaved: "History updated",
	},
	es: {
		pluginTitle: "Creator Studio",
		openStudio: "Abrir Creator Studio",
		searchPlaceholder: "Buscar ideas, hooks, títulos...",
		allFormats: "Todos",
		newIdea: "+ Nueva Idea",
		importKanban: "Importar Kanban MD",
		undoDelete: "Deshacer",
		activeVideos: "activos",
		addCard: "+ Añadir tarjeta",
		cardTitlePlaceholder: "Título del video o tarea...",
		save: "Guardar",
		cancel: "Cancelar",
		deleteCard: "Eliminar tarjeta",
		deletedNotice: "Tarjeta eliminada",
		restoredNotice: "Tarjeta restaurada",
		moveLeft: "Mover a la columna anterior",
		moveRight: "Mover a la columna siguiente",
		emptyColumn: "Suelta tarjetas aquí",
		modalTitle: "Ficha de Producción",
		fieldTitle: "Título",
		fieldColumn: "Fase",
		fieldFormat: "Formato",
		fieldPriority: "Prioridad",
		fieldDate: "Fecha Objetivo",
		fieldHook: "Ideas de Título / Hook",
		fieldHookPlaceholder: "Escribe 2-3 ganchos o ángulos de alto CTR...",
		fieldThumb: "Notas de Miniatura y Visuales",
		fieldThumbPlaceholder: "Composición, punto focal, colores, texto máximo...",
		checklistTitle: "Checklist de Producción & Packaging",
		openOrCreateScript: "Abrir / Crear Guion",
		scriptLinked: "Guion vinculado",
		scriptCreatedNotice: "Nota de guion creada y vinculada",
		importModalPlaceholder: "Elige una nota Markdown de Kanban para importar...",
		importSuccess: "Se importaron {count} tarjetas desde {file}",
		importNone: "No se encontraron tarjetas Kanban en {file}",
		priorityHigh: "Alta",
		priorityMedium: "Media",
		priorityLow: "Baja",
		checkHook: "Hook",
		checkScript: "Guion",
		checkRecorded: "Grabado",
		checkEdited: "Editado",
		checkThumbnail: "Miniatura",
		checkCtrTitle: "Título CTR",
		settingsHeading: "Configuración de Creator Studio",
		settingsFolderName: "Carpeta de guiones",
		settingsFolderDesc: "Carpeta dentro de la bóveda donde se crearán las notas de guion vinculadas.",
		settingsColumnsName: "Columnas del Kanban",
		settingsColumnsDesc: "Administra tus fases de producción. Las tarjetas de columnas eliminadas pasan a la primera columna.",
		settingsAddColumn: "Añadir columna",
		settingsNewColPlaceholder: "Nombre de nueva columna...",
		settingsColRemoved: "Columna eliminada",
		colScript: "SCRIPT",
		colRecord: "GRABAR",
		colEdit: "EDIT",
		colPackage: "PACKAGE",
		colDesign: "DISEÑAR",
		colPhotoEdit: "EDICIÓN",
		colIdea: "IDEA",
		colOutline: "GUION / ESCALETA",
		colLive: "EN VIVO",
		colClips: "CLIPS",
		formatPhotos: "Fotos",
		formatStreams: "Streams",
		settingsTemplateName: "Plantilla por defecto",
		settingsTemplateDesc: "Carga o restaura los tableros y columnas por defecto (YouTube, Short, Carousel/Post, Fotos, Streams) sin borrar tus tarjetas.",
		settingsApplyDefaultTemplate: "Usar plantilla por defecto",
		settingsTemplateApplied: "Plantilla por defecto aplicada",
		settingsBoardsHeading: "Tableros y Columnas del Kanban",
		settingsBoardsDesc: "Crea tus propios formatos/tableros, edita sus títulos y personaliza las columnas independientes de cada uno.",
		settingsAddBoard: "Añadir tablero",
		settingsNewBoardPlaceholder: "Título del nuevo tablero / formato...",
		settingsBoardTitlePlaceholder: "Título del tablero...",
		settingsBoardRemoved: "Eliminar tablero",
		settingsBoardAdded: "Tablero creado",
		scriptTemplateHook: "Hook (0-15s)",
		scriptTemplateBody: "Desarrollo / Estructura",
		scriptTemplateCta: "Llamado a la Acción (CTA)",
		scriptTemplatePackaging: "Packaging (Título y Miniatura)",
		tabKanban: "Kanban",
		tabPlanning: "Planificación",
		tabTables: "Tablas",
		dayMon: "LUNES",
		dayTue: "MARTES",
		dayWed: "MIÉRCOLES",
		dayThu: "JUEVES",
		dayFri: "VIERNES",
		daySat: "SÁBADO",
		daySun: "DOMINGO",
		addPlanItem: "+ Añadir",
		planNotePlaceholder: "Nota opcional (ej: 6pm)...",
		emptyDay: "Suelta formatos aquí",
		markComplete: "Marcar completado",
		completeModalTitle: "Completar y Enviar a Tablas",
		completeModalSubtitle: "¿Hacia qué canal va esta idea?",
		completeNewChannelPlaceholder: "O crea un canal nuevo...",
		completeCreateAndSelect: "+ Crear",
		completeNoChannelNotice: "Elige o crea un canal primero",
		completedNotice: "Completado y enviado a {channel}",
		channelsTitle: "Canales",
		addChannelPlaceholder: "Nombre del canal...",
		addChannelBtn: "Añadir",
		allChannels: "Todos los canales",
		publishedTitle: "Historial Subido",
		publishedEmpty: "Aún no hay ideas completadas. ¡Marca una tarjeta como completada en el Kanban!",
		uploadedLabel: "Subido",
		lastUploadToday: "Subido hoy",
		lastUploadOneDay: "Ha pasado 1 día sin subirse nada",
		lastUploadDays: "Han pasado {days} días sin subirse nada",
		lastUploadNever: "Sin subidas aún",
		viewsPlaceholder: "Views",
		likesPlaceholder: "Likes",
		commentsPlaceholder: "Coments",
		deleteEntry: "Eliminar registro",
		deleteChannel: "Eliminar canal",
		confirmCompleteBtn: "Completar",
		tabStats: "Stats",
		statsTotalFollowers: "Seguidores totales",
		statsAllChannelsDesc: "Audiencia combinada de todos tus canales",
		statsDistribution: "Distribución de audiencia",
		statsDistributionEmpty: "Ingresa tus seguidores abajo para ver la distribución",
		statsGrowthTitle: "Crecimiento de seguidores",
		statsFilterTotal: "Total",
		statsRange30d: "30D",
		statsRange90d: "90D",
		statsRangeAll: "Todo",
		statsAddSocial: "+ Añadir red",
		statsLogDate: "+ Registrar fecha",
		statsFollowersPlaceholder: "0",
		statsUpdatedLabel: "Actualizado",
		statsNoDateYet: "Sin historial",
		statsChartEmpty: "Actualiza seguidores o registra una fecha para empezar a ver tu crecimiento",
		statsChartSinglePoint: "1 registro guardado — actualiza otro día o usa '+ Registrar fecha' para trazar tu curva",
		statsNoChannels: "Crea un canal a la izquierda (o en Tablas) para llevar sus redes sociales y seguidores.",
		statsDeleteSocial: "Eliminar red",
		statsSocialHistory: "Historial de seguidores",
		statsClickToFilter: "Clic para filtrar gráfico",
		statsFilteringChart: "Mostrando en gráfico",
		statsClearFilter: "Ver total",
		statsActiveNetworks: "redes",
		addSocialTitle: "Añadir Red Social",
		addSocialPresets: "Sugerencias rápidas",
		addSocialName: "Nombre de la red",
		addSocialNamePlaceholder: "ej. TikTok, Twitch, Newsletter...",
		addSocialColor: "Color identificador",
		addSocialInitial: "Seguidores actuales",
		addSocialSubmit: "Añadir red",
		addSocialNameRequired: "Escribe el nombre de la red",
		addSocialInvalidCount: "Ingresa un número válido (ej. 12500 o 12.5k)",
		statsSocialAdded: "Red añadida: {name}",
		historyModalTitle: "Historial de Seguidores",
		historySelectNetwork: "Red social",
		historyDate: "Fecha",
		historyCount: "Seguidores",
		historySaveBtn: "Guardar registro",
		historyEmpty: "Aún no hay registros para esta red.",
		historyDeleteEntry: "Eliminar registro",
		statsHistorySaved: "Historial actualizado",
	},
};

function t(key: string, vars?: Record<string, string | number>): string {
	let str = TRANSLATIONS[CURRENT_LANG]?.[key] || TRANSLATIONS.en[key] || key;
	if (vars) {
		for (const [k, v] of Object.entries(vars)) {
			str = str.replace(`{${k}}`, String(v));
		}
	}
	return str;
}

// ─── DATA MODELS ───
export type ContentFormat = string;
export type CardPriority = "High" | "Medium" | "Low";
export type StudioSection = "kanban" | "planning" | "tables" | "stats";
export type StatsRange = "30d" | "90d" | "all";
export type WeekdayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

const WEEKDAYS: Array<{ key: WeekdayKey; labelKey: string }> = [
	{ key: "mon", labelKey: "dayMon" },
	{ key: "tue", labelKey: "dayTue" },
	{ key: "wed", labelKey: "dayWed" },
	{ key: "thu", labelKey: "dayThu" },
	{ key: "fri", labelKey: "dayFri" },
	{ key: "sat", labelKey: "daySat" },
	{ key: "sun", labelKey: "daySun" },
];

const CHANNEL_COLORS = [
	"#ef4444",
	"#8b5cf6",
	"#3b82f6",
	"#10b981",
	"#f59e0b",
	"#ec4899",
	"#06b6d4",
];

export interface WeeklyPlanItem {
	id: string;
	day: WeekdayKey;
	format: ContentFormat;
	note: string;
}

export interface FollowerHistoryEntry {
	date: string;
	count: number;
}

export interface SocialAccount {
	id: string;
	platformKey: string;
	name: string;
	color: string;
	followers: number;
	history: FollowerHistoryEntry[];
	isDefault?: boolean;
}

export interface CreatorChannel {
	id: string;
	name: string;
	color: string;
	socials?: SocialAccount[];
}

const DEFAULT_SOCIAL_PLATFORMS: Array<{ platformKey: string; name: string; color: string }> = [
	{ platformKey: "youtube", name: "YouTube", color: "#ef4444" },
	{ platformKey: "instagram", name: "Instagram", color: "#ec4899" },
	{ platformKey: "threads", name: "Threads", color: "#a855f7" },
	{ platformKey: "facebook", name: "Facebook", color: "#3b82f6" },
	{ platformKey: "x", name: "X", color: "#38bdf8" },
];

const CUSTOM_SOCIAL_PRESETS: Array<{ name: string; color: string }> = [
	{ name: "TikTok", color: "#14b8a6" },
	{ name: "Twitch", color: "#8b5cf6" },
	{ name: "Kick", color: "#22c55e" },
	{ name: "LinkedIn", color: "#0ea5e9" },
	{ name: "Substack", color: "#f97316" },
	{ name: "Bluesky", color: "#38bdf8" },
];

const SOCIAL_COLOR_SWATCHES = [
	"#ef4444",
	"#ec4899",
	"#a855f7",
	"#3b82f6",
	"#38bdf8",
	"#10b981",
	"#f59e0b",
	"#f97316",
];

function createDefaultSocials(): SocialAccount[] {
	return DEFAULT_SOCIAL_PLATFORMS.map((p) => ({
		id: generateId("soc"),
		platformKey: p.platformKey,
		name: p.name,
		color: p.color,
		followers: 0,
		history: [],
		isDefault: true,
	}));
}

function getTodayDateKey(): string {
	const d = new Date();
	const y = d.getFullYear();
	const m = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${y}-${m}-${day}`;
}

function ensureChannelSocials(ch: CreatorChannel): boolean {
	if (!Array.isArray(ch.socials)) {
		ch.socials = createDefaultSocials();
		return true;
	}
	let changed = false;
	for (const soc of ch.socials) {
		if (!soc.id) {
			soc.id = generateId("soc");
			changed = true;
		}
		if (!soc.platformKey) {
			soc.platformKey = "custom";
			changed = true;
		}
		if (!soc.color) {
			soc.color = SOCIAL_COLOR_SWATCHES[0];
			changed = true;
		}
		if (!Number.isFinite(soc.followers) || soc.followers < 0) {
			soc.followers = 0;
			changed = true;
		} else {
			const rounded = Math.round(soc.followers);
			if (rounded !== soc.followers) {
				soc.followers = rounded;
				changed = true;
			}
		}
		if (!Array.isArray(soc.history)) {
			soc.history = [];
			changed = true;
		} else {
			const clean: FollowerHistoryEntry[] = [];
			const seen = new Map<string, number>();
			for (const entry of soc.history) {
				if (
					entry &&
					typeof entry.date === "string" &&
					/^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
					Number.isFinite(entry.count) &&
					entry.count >= 0
				) {
					seen.set(entry.date, Math.round(entry.count));
				} else {
					changed = true;
				}
			}
			for (const [date, count] of Array.from(seen.entries()).sort((a, b) => a[0].localeCompare(b[0]))) {
				clean.push({ date, count });
			}
			if (clean.length !== soc.history.length) {
				changed = true;
			}
			soc.history = clean;
		}
	}
	return changed;
}

function parseFollowerInput(raw: string): number | null {
	const cleaned = raw.trim().toLowerCase().replace(/\s+/g, "");
	if (!cleaned) return null;

	const suffixMatch = cleaned.match(/^([\d.,]+)([km])?$/);
	if (!suffixMatch) return null;

	let numPart = suffixMatch[1];
	const suffix = suffixMatch[2];

	if (suffix) {
		numPart = numPart.replace(",", ".");
		const val = Number.parseFloat(numPart);
		if (!Number.isFinite(val) || val < 0) return null;
		const mult = suffix === "m" ? 1_000_000 : 1_000;
		return Math.round(val * mult);
	}

	// Plain integer/formatted number like "12,500" or "12.500" or "12500"
	const digitsOnly = numPart.replace(/[.,]/g, "");
	if (!/^\d+$/.test(digitsOnly)) return null;
	const parsed = Number.parseInt(digitsOnly, 10);
	return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function formatFullNumber(n: number): string {
	return Math.round(Math.max(0, n)).toLocaleString(CURRENT_LANG === "es" ? "es-ES" : "en-US");
}

function formatCompactNumber(n: number): string {
	const val = Math.max(0, n);
	if (val >= 1_000_000) {
		const m = val / 1_000_000;
		return `${m >= 10 ? Math.round(m) : Number(m.toFixed(1))}M`;
	}
	if (val >= 1_000) {
		const k = val / 1_000;
		return `${k >= 100 ? Math.round(k) : Number(k.toFixed(1))}K`;
	}
	return String(Math.round(val));
}

function formatShortDate(dateKey: string): string {
	const parts = dateKey.split("-");
	if (parts.length !== 3) return dateKey;
	const y = Number(parts[0]);
	const m = Number(parts[1]) - 1;
	const d = Number(parts[2]);
	const dateObj = new Date(y, m, d);
	if (Number.isNaN(dateObj.getTime())) return dateKey;
	return dateObj.toLocaleDateString(CURRENT_LANG === "es" ? "es-ES" : "en-US", {
		day: "numeric",
		month: "short",
	});
}

function upsertFollowerHistory(social: SocialAccount, dateKey: string, count: number): void {
	const safeCount = Math.max(0, Math.round(count));
	if (!Array.isArray(social.history)) {
		social.history = [];
	}
	const existing = social.history.find((h) => h.date === dateKey);
	if (existing) {
		existing.count = safeCount;
	} else {
		social.history.push({ date: dateKey, count: safeCount });
	}
	social.history.sort((a, b) => a.date.localeCompare(b.date));
	const latest = social.history[social.history.length - 1];
	social.followers = latest ? latest.count : safeCount;
}

function removeFollowerHistory(social: SocialAccount, dateKey: string): void {
	social.history = (social.history || []).filter((h) => h.date !== dateKey);
	social.history.sort((a, b) => a.date.localeCompare(b.date));
	const latest = social.history[social.history.length - 1];
	social.followers = latest ? latest.count : 0;
}

function getChannelTotalFollowers(ch: CreatorChannel): number {
	return (ch.socials || []).reduce((sum, s) => sum + (Number.isFinite(s.followers) ? s.followers : 0), 0);
}

function buildAggregatedSeries(socials: SocialAccount[], range: StatsRange): FollowerHistoryEntry[] {
	const dateSet = new Set<string>();
	for (const soc of socials) {
		for (const h of soc.history || []) {
			dateSet.add(h.date);
		}
	}
	const allDates = Array.from(dateSet).sort((a, b) => a.localeCompare(b));
	if (allDates.length === 0) return [];

	const fullSeries: FollowerHistoryEntry[] = allDates.map((date) => {
		let sum = 0;
		for (const soc of socials) {
			const hist = soc.history || [];
			let latestVal = 0;
			for (const h of hist) {
				if (h.date <= date) {
					latestVal = h.count;
				} else {
					break;
				}
			}
			sum += latestVal;
		}
		return { date, count: sum };
	});

	if (range === "all") return fullSeries;

	const days = range === "30d" ? 30 : 90;
	const cutoff = new Date();
	cutoff.setDate(cutoff.getDate() - days);
	const cutoffKey = `${cutoff.getFullYear()}-${String(cutoff.getMonth() + 1).padStart(2, "0")}-${String(
		cutoff.getDate()
	).padStart(2, "0")}`;

	const filtered = fullSeries.filter((pt) => pt.date >= cutoffKey);
	if (filtered.length > 0) return filtered;
	return [fullSeries[fullSeries.length - 1]];
}

const SVG_NS = "http://www.w3.org/2000/svg";

function renderSocialPlatformIcon(container: HTMLElement, platformKey: string): void {
	container.empty();
	if (
		platformKey !== "youtube" &&
		platformKey !== "instagram" &&
		platformKey !== "threads" &&
		platformKey !== "facebook" &&
		platformKey !== "x"
	) {
		setIcon(container, "globe");
		return;
	}

	const svg = document.createElementNS(SVG_NS, "svg");
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("width", "16");
	svg.setAttribute("height", "16");
	svg.setAttribute("fill", "none");
	svg.setAttribute("stroke", "currentColor");
	svg.setAttribute("stroke-width", "1.9");
	svg.setAttribute("stroke-linecap", "round");
	svg.setAttribute("stroke-linejoin", "round");

	if (platformKey === "youtube") {
		const rect = document.createElementNS(SVG_NS, "rect");
		rect.setAttribute("x", "2.5");
		rect.setAttribute("y", "5");
		rect.setAttribute("width", "19");
		rect.setAttribute("height", "14");
		rect.setAttribute("rx", "4");
		const play = document.createElementNS(SVG_NS, "polygon");
		play.setAttribute("points", "10 9.5 15.5 12 10 14.5");
		play.setAttribute("fill", "currentColor");
		play.setAttribute("stroke", "none");
		svg.appendChild(rect);
		svg.appendChild(play);
	} else if (platformKey === "instagram") {
		const rect = document.createElementNS(SVG_NS, "rect");
		rect.setAttribute("x", "3");
		rect.setAttribute("y", "3");
		rect.setAttribute("width", "18");
		rect.setAttribute("height", "18");
		rect.setAttribute("rx", "5");
		const circle = document.createElementNS(SVG_NS, "circle");
		circle.setAttribute("cx", "12");
		circle.setAttribute("cy", "12");
		circle.setAttribute("r", "4");
		const dot = document.createElementNS(SVG_NS, "circle");
		dot.setAttribute("cx", "17.3");
		dot.setAttribute("cy", "6.7");
		dot.setAttribute("r", "1");
		dot.setAttribute("fill", "currentColor");
		dot.setAttribute("stroke", "none");
		svg.appendChild(rect);
		svg.appendChild(circle);
		svg.appendChild(dot);
	} else if (platformKey === "threads") {
		const path = document.createElementNS(SVG_NS, "path");
		path.setAttribute(
			"d",
			"M15.8 11.4c-.2-3.1-1.9-4.7-4.5-4.7-2.4 0-4.2 1.6-4.2 4.1 0 2.3 1.5 3.6 3.7 3.6 1.7 0 3-.9 3.2-2.4.1-1.2-.8-2.2-2.2-2.2-1.1 0-1.9.7-1.9 1.6 0 .8.6 1.4 1.5 1.4m4.4-1.4c0 4.2-2.2 6.8-5.7 6.8-3.6 0-6.1-2.5-6.1-6.2 0-3.9 2.7-6.6 6.4-6.6 3.3 0 5.4 2.1 5.4 5.4 0 2-.9 3.1-2.2 3.1-1 0-1.7-.7-1.7-1.8"
		);
		svg.appendChild(path);
	} else if (platformKey === "facebook") {
		const path = document.createElementNS(SVG_NS, "path");
		path.setAttribute("d", "M15.5 3.5h-2.7c-2.2 0-3.6 1.4-3.6 3.6v2.4H6.8v3.4h2.4v7.6h3.5v-7.6h2.7l.6-3.4h-3.3V7.3c0-.8.4-1.2 1.2-1.2h1.6V3.5z");
		svg.appendChild(path);
	} else if (platformKey === "x") {
		const p1 = document.createElementNS(SVG_NS, "path");
		p1.setAttribute("d", "M4 4l16 16");
		const p2 = document.createElementNS(SVG_NS, "path");
		p2.setAttribute("d", "M20 4L4 20");
		svg.appendChild(p1);
		svg.appendChild(p2);
	}

	container.appendChild(svg);
}

export interface PublishedItem {
	id: string;
	channelId: string;
	title: string;
	format: ContentFormat;
	completedAt: number;
	views: string;
	likes: string;
	comments: string;
}

export interface CreatorBoard {
	id: string;
	title: string;
	color: string;
	columns: CreatorColumn[];
}

function createDefaultBoards(): CreatorBoard[] {
	return [
		{
			id: "YouTube",
			title: "YouTube",
			color: "#ef4444",
			columns: [
				{ id: "col-script", title: t("colScript") },
				{ id: "col-record", title: t("colRecord") },
				{ id: "col-edit", title: t("colEdit") },
				{ id: "col-package", title: t("colPackage") },
			],
		},
		{
			id: "Short",
			title: "Short",
			color: "#8b5cf6",
			columns: [
				{ id: "col-script", title: t("colScript") },
				{ id: "col-record", title: t("colRecord") },
				{ id: "col-edit", title: t("colEdit") },
				{ id: "col-package", title: t("colPackage") },
			],
		},
		{
			id: "Carousel/Post",
			title: "Carousel/Post",
			color: "#3b82f6",
			columns: [
				{ id: "col-design", title: t("colDesign") },
				{ id: "col-package", title: t("colPackage") },
			],
		},
		{
			id: "Fotos",
			title: t("formatPhotos"),
			color: "#10b981",
			columns: [
				{ id: "col-design", title: t("colDesign") },
				{ id: "col-package", title: t("colPackage") },
				{ id: "col-photo-edit", title: t("colPhotoEdit") },
			],
		},
		{
			id: "Streams",
			title: t("formatStreams"),
			color: "#ec4899",
			columns: [
				{ id: "col-idea", title: t("colIdea") },
				{ id: "col-outline", title: t("colOutline") },
				{ id: "col-live", title: t("colLive") },
				{ id: "col-clips", title: t("colClips") },
			],
		},
	];
}

function getKnownBadgeClass(formatId: string): string {
	switch (formatId) {
		case "YouTube":
			return "cs-badge-youtube";
		case "Short":
			return "cs-badge-short";
		case "Carousel/Post":
			return "cs-badge-carousel-post";
		case "Fotos":
			return "cs-badge-fotos";
		case "Streams":
			return "cs-badge-streams";
		default:
			return "cs-badge-dynamic";
	}
}

function applyBadgeStyle(el: HTMLElement, plugin: CreatorStudioPlugin, formatId: string): void {
	const cls = getKnownBadgeClass(formatId);
	el.addClass("cs-badge");
	el.addClass(cls);
	if (cls === "cs-badge-dynamic") {
		el.setCssProps({ "--cs-badge-color": plugin.getFormatColor(formatId) });
	}
}

function normalizeFormat(rawFormat: unknown, validBoardIds?: string[]): ContentFormat {
	const raw = typeof rawFormat === "string" ? rawFormat.trim() : "";
	if (raw === "Carousel" || raw === "Post" || raw === "Carousel/Post") {
		return "Carousel/Post";
	}
	if (raw === "Short") {
		return "Short";
	}
	if (raw === "Fotos" || raw === "Photos") {
		return "Fotos";
	}
	if (raw === "Streams" || raw === "Stream") {
		return "Streams";
	}
	if (raw && (!validBoardIds || validBoardIds.includes(raw))) {
		return raw;
	}
	return validBoardIds?.[0] || "YouTube";
}

export interface PackagingChecklist {
	hook: boolean;
	script: boolean;
	recorded: boolean;
	edited: boolean;
	thumbnail: boolean;
	ctrTitle: boolean;
}

export interface CreatorColumn {
	id: string;
	title: string;
}

export interface CreatorCard {
	id: string;
	columnId: string;
	title: string;
	format: ContentFormat;
	priority: CardPriority;
	targetDate: string;
	hookIdeas: string;
	thumbnailNotes: string;
	scriptPath: string;
	checklist: PackagingChecklist;
	createdAt: number;
}

export interface CreatorStudioSettings {
	scriptsFolder: string;
	boards: CreatorBoard[];
	columns: CreatorColumn[];
	cards: CreatorCard[];
	weeklyPlan: WeeklyPlanItem[];
	channels: CreatorChannel[];
	publishedItems: PublishedItem[];
}

const DEFAULT_COLUMNS: CreatorColumn[] = [
	{ id: "col-script", title: t("colScript") },
	{ id: "col-record", title: t("colRecord") },
	{ id: "col-edit", title: t("colEdit") },
	{ id: "col-package", title: t("colPackage") },
];

const DEFAULT_SETTINGS: CreatorStudioSettings = {
	scriptsFolder: "Scripts",
	boards: [],
	columns: DEFAULT_COLUMNS,
	cards: [],
	weeklyPlan: [],
	channels: [],
	publishedItems: [],
};

const VIEW_TYPE_CREATOR_STUDIO = "creator-studio-view";

function createDefaultChecklist(): PackagingChecklist {
	return {
		hook: false,
		script: false,
		recorded: false,
		edited: false,
		thumbnail: false,
		ctrTitle: false,
	};
}

function generateId(prefix: string): string {
	return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function getChecklistStats(cl: PackagingChecklist): { done: number; total: number; pct: number } {
	const values = [cl.hook, cl.script, cl.recorded, cl.edited, cl.thumbnail, cl.ctrTitle];
	const done = values.filter(Boolean).length;
	const total = values.length;
	return { done, total, pct: Math.round((done / total) * 100) };
}

function getCardAgeDays(createdAt: number): number {
	if (!Number.isFinite(createdAt) || createdAt <= 0) return 0;
	return Math.max(0, Math.floor((Date.now() - createdAt) / 86_400_000));
}

function getDaysSinceLastUpload(items: PublishedItem[]): number | null {
	let latest = 0;
	for (const item of items) {
		if (Number.isFinite(item.completedAt) && item.completedAt > latest) {
			latest = item.completedAt;
		}
	}
	if (latest <= 0) return null;
	const now = new Date();
	const up = new Date(latest);
	const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
	const upMid = new Date(up.getFullYear(), up.getMonth(), up.getDate()).getTime();
	return Math.max(0, Math.round((todayMid - upMid) / 86_400_000));
}

function sanitizeFileName(name: string): string {
	return name.replace(/[\\/:*?"<>|]/g, "-").trim() || "Untitled Script";
}

// ─── MAIN PLUGIN ───
export default class CreatorStudioPlugin extends Plugin {
	settings: CreatorStudioSettings;

	async onload(): Promise<void> {
		await this.loadSettings();

		this.registerView(VIEW_TYPE_CREATOR_STUDIO, (leaf) => new CreatorStudioView(leaf, this));

		this.addRibbonIcon("clapperboard", t("openStudio"), () => {
			void this.activateView();
		});

		this.addCommand({
			id: "open-board",
			name: t("openStudio"),
			callback: () => {
				void this.activateView();
			},
		});

		this.addSettingTab(new CreatorStudioSettingTab(this.app, this));
	}

	getBoards(): CreatorBoard[] {
		if (!Array.isArray(this.settings.boards) || this.settings.boards.length === 0) {
			this.settings.boards = createDefaultBoards();
		}
		return this.settings.boards;
	}

	getBoard(formatId: ContentFormat): CreatorBoard | undefined {
		return this.getBoards().find((b) => b.id === formatId);
	}

	getFormatLabel(formatId: ContentFormat): string {
		const board = this.getBoard(formatId);
		if (board) return board.title;
		if (formatId === "Fotos") return t("formatPhotos");
		if (formatId === "Streams") return t("formatStreams");
		return formatId;
	}

	getFormatColor(formatId: ContentFormat): string {
		const board = this.getBoard(formatId);
		if (board?.color) return board.color;
		return CHANNEL_COLORS[0];
	}

	getColumnsForFormat(formatId: ContentFormat): CreatorColumn[] {
		const board = this.getBoard(formatId) ?? this.getBoards()[0];
		return board && board.columns.length > 0 ? board.columns : DEFAULT_COLUMNS;
	}

	remapOrphanedCards(): boolean {
		const boards = this.getBoards();
		const boardIds = boards.map((b) => b.id);
		let changed = false;
		for (const card of this.settings.cards) {
			const normalizedFormat = normalizeFormat(card.format, boardIds);
			if (card.format !== normalizedFormat) {
				card.format = normalizedFormat;
				changed = true;
			}
			const validCols = this.getColumnsForFormat(card.format);
			if (!validCols.some((c) => c.id === card.columnId) && validCols.length > 0) {
				card.columnId = validCols[0].id;
				changed = true;
			}
		}
		return changed;
	}

	async loadSettings(): Promise<void> {
		const loaded = (await this.loadData()) as Partial<CreatorStudioSettings> | null;
		this.settings = Object.assign({}, DEFAULT_SETTINGS, loaded ?? {});
		let migrated = false;
		if (!Array.isArray(this.settings.boards) || this.settings.boards.length === 0) {
			this.settings.boards = createDefaultBoards();
			migrated = true;
		} else {
			for (const b of this.settings.boards) {
				if (!Array.isArray(b.columns) || b.columns.length === 0) {
					b.columns = DEFAULT_COLUMNS.map((c) => ({ ...c }));
					migrated = true;
				}
				if (!b.color) {
					b.color = CHANNEL_COLORS[0];
					migrated = true;
				}
			}
		}
		if (!Array.isArray(this.settings.columns) || this.settings.columns.length === 0) {
			this.settings.columns = DEFAULT_COLUMNS.map((c) => ({ ...c }));
		}
		if (!Array.isArray(this.settings.cards)) {
			this.settings.cards = [];
		}
		if (!Array.isArray(this.settings.weeklyPlan)) {
			this.settings.weeklyPlan = [];
		}
		if (!Array.isArray(this.settings.channels)) {
			this.settings.channels = [];
		} else {
			for (const ch of this.settings.channels) {
				if (ensureChannelSocials(ch)) {
					migrated = true;
				}
			}
		}
		if (!Array.isArray(this.settings.publishedItems)) {
			this.settings.publishedItems = [];
		}
		if (this.remapOrphanedCards()) {
			migrated = true;
		}
		if (migrated) {
			await this.saveSettings();
		}
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}

	async activateView(): Promise<void> {
		const { workspace } = this.app;
		let leaf: WorkspaceLeaf | null = null;
		const leaves = workspace.getLeavesOfType(VIEW_TYPE_CREATOR_STUDIO);

		if (leaves.length > 0) {
			leaf = leaves[0];
		} else {
			leaf = workspace.getLeaf("tab");
			await leaf.setViewState({
				type: VIEW_TYPE_CREATOR_STUDIO,
				active: true,
			});
		}

		await workspace.revealLeaf(leaf);
	}

	refreshAllViews(): void {
		const leaves = this.app.workspace.getLeavesOfType(VIEW_TYPE_CREATOR_STUDIO);
		for (const leaf of leaves) {
			if (leaf.view instanceof CreatorStudioView) {
				leaf.view.renderBoard();
			}
		}
	}

	async openOrCreateScriptNote(card: CreatorCard): Promise<void> {
		let targetFile: TFile | null = null;

		if (card.scriptPath) {
			const existing = this.app.vault.getAbstractFileByPath(normalizePath(card.scriptPath));
			if (existing instanceof TFile) {
				targetFile = existing;
			}
		}

		if (!targetFile) {
			const folder = normalizePath(this.settings.scriptsFolder.trim() || "Scripts");
			if (!(await this.app.vault.adapter.exists(folder))) {
				await this.app.vault.createFolder(folder);
			}
			const safeTitle = sanitizeFileName(card.title);
			let candidatePath = normalizePath(`${folder}/${safeTitle}.md`);
			let counter = 1;
			while (await this.app.vault.adapter.exists(candidatePath)) {
				const existing = this.app.vault.getAbstractFileByPath(candidatePath);
				if (existing instanceof TFile && !card.scriptPath) {
					targetFile = existing;
					break;
				}
				candidatePath = normalizePath(`${folder}/${safeTitle} (${counter++}).md`);
			}

			if (!targetFile) {
				const content = [
					"---",
					`format: ${card.format}`,
					`priority: ${card.priority}`,
					`target_date: ${card.targetDate || ""}`,
					"---",
					"",
					`# ${card.title}`,
					"",
					`## ${t("scriptTemplateHook")}`,
					card.hookIdeas ? card.hookIdeas : "- ",
					"",
					`## ${t("scriptTemplateBody")}`,
					"- ",
					"",
					`## ${t("scriptTemplateCta")}`,
					"- ",
					"",
					`## ${t("scriptTemplatePackaging")}`,
					card.thumbnailNotes ? card.thumbnailNotes : "- ",
					"",
				].join("\n");

				targetFile = await this.app.vault.create(candidatePath, content);
				new Notice(t("scriptCreatedNotice"));
			}

			card.scriptPath = targetFile.path;
			await this.saveSettings();
			this.refreshAllViews();
		}

		const leaf = this.app.workspace.getLeaf("tab");
		await leaf.openFile(targetFile);
	}

	async importFromKanbanMarkdown(file: TFile): Promise<number> {
		const raw = await this.app.vault.read(file);
		const lines = raw.split(/\r?\n/);

		let currentColId: string | null = null;
		let importedCount = 0;

		for (const line of lines) {
			const headingMatch = line.match(/^##\s+(.+?)\s*$/);
			if (headingMatch) {
				const headingName = headingMatch[1].trim();
				const defaultBoard = this.getBoards()[0];
				const targetCols = defaultBoard ? defaultBoard.columns : this.settings.columns;
				let col = targetCols.find(
					(c) => c.title.toLowerCase() === headingName.toLowerCase()
				);
				if (!col) {
					col = { id: generateId("col"), title: headingName };
					targetCols.push(col);
				}
				currentColId = col.id;
				continue;
			}

			const taskMatch = line.match(/^-\s+\[([ xX])\]\s+(.+?)\s*$/);
			if (taskMatch && currentColId) {
				const isDone = taskMatch[1].toLowerCase() === "x";
				const rawTitle = taskMatch[2].trim();
				if (!rawTitle) continue;

				const alreadyExists = this.settings.cards.some(
					(c) => c.columnId === currentColId && c.title.toLowerCase() === rawTitle.toLowerCase()
				);
				if (alreadyExists) continue;

				const checklist = createDefaultChecklist();
				if (isDone) {
					checklist.hook = true;
					checklist.script = true;
					checklist.recorded = true;
					checklist.edited = true;
					checklist.thumbnail = true;
					checklist.ctrTitle = true;
				}

				this.settings.cards.push({
					id: generateId("card"),
					columnId: currentColId,
					title: rawTitle,
					format: this.getBoards()[0]?.id || "YouTube",
					priority: "Medium",
					targetDate: "",
					hookIdeas: "",
					thumbnailNotes: "",
					scriptPath: "",
					checklist,
					createdAt: Date.now(),
				});
				importedCount++;
			}
		}

		if (importedCount > 0) {
			await this.saveSettings();
			this.refreshAllViews();
		}
		return importedCount;
	}
}

// ─── KANBAN BOARD VIEW ───
class CreatorStudioView extends ItemView {
	plugin: CreatorStudioPlugin;
	activeSection: StudioSection = "kanban";
	selectedChannelId = "all";
	selectedStatsSocialId: string | null = null;
	statsRange: StatsRange = "all";
	searchQuery = "";
	formatFilter: "All" | ContentFormat = "All";
	activeInlineKey: string | null = null;
	activePlanDay: WeekdayKey | null = null;
	draggedCardId: string | null = null;
	draggedPlanId: string | null = null;
	lastDeleted: { card: CreatorCard; index: number } | null = null;
	undoTimer: number | null = null;
	private boardHostEl: HTMLElement | null = null;
	private metricsHostEl: HTMLElement | null = null;
	private filterGroupEl: HTMLElement | null = null;
	private undoBtnEl: HTMLButtonElement | null = null;

	constructor(leaf: WorkspaceLeaf, plugin: CreatorStudioPlugin) {
		super(leaf);
		this.plugin = plugin;
	}

	getViewType(): string {
		return VIEW_TYPE_CREATOR_STUDIO;
	}

	getDisplayText(): string {
		return t("pluginTitle");
	}

	getIcon(): string {
		return "clapperboard";
	}

	async onOpen(): Promise<void> {
		this.renderShell();
		this.renderBoard();
	}

	async onClose(): Promise<void> {
		if (this.undoTimer !== null) {
			window.clearTimeout(this.undoTimer);
		}
	}

	private renderShell(): void {
		const root = this.contentEl;
		root.empty();
		root.addClass("cs-root");

		const header = root.createDiv({ cls: "cs-header" });

		const titleRow = header.createDiv({ cls: "cs-title-row" });
		const brandGroup = titleRow.createDiv({ cls: "cs-brand-group" });
		const iconEl = brandGroup.createSpan({ cls: "cs-brand-icon" });
		setIcon(iconEl, "clapperboard");
		brandGroup.createEl("h2", { text: t("pluginTitle"), cls: "cs-title" });
		this.metricsHostEl = brandGroup.createDiv({ cls: "cs-metrics" });

		const actionGroup = titleRow.createDiv({ cls: "cs-actions-group" });

		this.undoBtnEl = actionGroup.createEl("button", {
			text: t("undoDelete"),
			cls: "cs-btn cs-btn-undo cs-hidden",
		});
		this.undoBtnEl.addEventListener("click", () => void this.undoLastDelete());

		const importBtn = actionGroup.createEl("button", {
			text: t("importKanban"),
			cls: "cs-btn cs-btn-ghost",
		});
		importBtn.addEventListener("click", () => {
			new KanbanImportModal(this.app, this.plugin).open();
		});

		const newBtn = actionGroup.createEl("button", {
			text: t("newIdea"),
			cls: "cs-btn cs-btn-primary",
		});
		newBtn.addEventListener("click", () => {
			const boards = this.plugin.getBoards();
			const initialFormat: ContentFormat =
				this.formatFilter === "All" ? (boards[0]?.id || "YouTube") : this.formatFilter;
			const firstCol = this.plugin.getColumnsForFormat(initialFormat)[0];
			if (!firstCol) return;
			const newCard: CreatorCard = {
				id: generateId("card"),
				columnId: firstCol.id,
				title: "",
				format: initialFormat,
				priority: "Medium",
				targetDate: "",
				hookIdeas: "",
				thumbnailNotes: "",
				scriptPath: "",
				checklist: createDefaultChecklist(),
				createdAt: Date.now(),
			};
			new CardDetailModal(this.app, this.plugin, newCard, true).open();
		});

		const toolbar = header.createDiv({ cls: "cs-toolbar" });
		const searchWrap = toolbar.createDiv({ cls: "cs-search-wrap" });
		const searchIcon = searchWrap.createSpan({ cls: "cs-search-icon" });
		setIcon(searchIcon, "search");
		const searchInput = searchWrap.createEl("input", {
			type: "text",
			placeholder: t("searchPlaceholder"),
			cls: "cs-search-input",
		});
		searchInput.value = this.searchQuery;
		searchInput.addEventListener("input", () => {
			this.searchQuery = searchInput.value.trim().toLowerCase();
			this.renderBoard();
		});

		const sectionTabs = toolbar.createDiv({ cls: "cs-section-tabs" });
		const sections: Array<{ key: StudioSection; label: string; icon: string }> = [
			{ key: "kanban", label: t("tabKanban"), icon: "kanban" },
			{ key: "planning", label: t("tabPlanning"), icon: "calendar-days" },
			{ key: "tables", label: t("tabTables"), icon: "table-2" },
			{ key: "stats", label: t("tabStats"), icon: "trending-up" },
		];
		for (const sec of sections) {
			const tabBtn = sectionTabs.createEl("button", {
				cls: `cs-section-tab ${this.activeSection === sec.key ? "cs-active" : ""}`,
			});
			const tabIcon = tabBtn.createSpan({ cls: "cs-section-tab-icon" });
			setIcon(tabIcon, sec.icon);
			tabBtn.createSpan({ text: sec.label });
			tabBtn.addEventListener("click", () => {
				this.activeSection = sec.key;
				this.activeInlineKey = null;
				this.activePlanDay = null;
				this.selectedStatsSocialId = null;
				sectionTabs.querySelectorAll(".cs-section-tab").forEach((el) => el.removeClass("cs-active"));
				tabBtn.addClass("cs-active");
				if (this.filterGroupEl) {
					if (sec.key === "kanban") {
						this.filterGroupEl.removeClass("cs-hidden");
					} else {
						this.filterGroupEl.addClass("cs-hidden");
					}
				}
				this.renderBoard();
			});
		}

		const filterGroup = toolbar.createDiv({
			cls: `cs-filter-group ${this.activeSection !== "kanban" ? "cs-hidden" : ""}`,
		});
		this.filterGroupEl = filterGroup;
		this.renderFilterChips();

		this.boardHostEl = root.createDiv({ cls: "cs-board" });
	}

	private renderFilterChips(): void {
		const filterGroup = this.filterGroupEl;
		if (!filterGroup) return;
		filterGroup.empty();
		const boards = this.plugin.getBoards();
		if (this.formatFilter !== "All" && !boards.some((b) => b.id === this.formatFilter)) {
			this.formatFilter = "All";
		}
		const formats: Array<"All" | ContentFormat> = ["All", ...boards.map((b) => b.id)];
		for (const fmt of formats) {
			const chip = filterGroup.createEl("button", {
				text: fmt === "All" ? t("allFormats") : this.plugin.getFormatLabel(fmt),
				cls: `cs-filter-chip ${this.formatFilter === fmt ? "cs-active" : ""}`,
			});
			chip.addEventListener("click", () => {
				this.formatFilter = fmt;
				this.activeInlineKey = null;
				filterGroup.querySelectorAll(".cs-filter-chip").forEach((el) => el.removeClass("cs-active"));
				chip.addClass("cs-active");
				this.renderBoard();
			});
		}
	}

	renderBoard(): void {
		if (!this.boardHostEl || !this.metricsHostEl) return;
		this.renderFilterChips();

		this.metricsHostEl.empty();
		this.metricsHostEl.createSpan({
			text: `${this.plugin.settings.cards.length} ${t("activeVideos")}`,
			cls: "cs-metric-pill",
		});

		const board = this.boardHostEl;
		board.empty();
		board.removeClass("cs-board-all");
		board.removeClass("cs-board-planning");
		board.removeClass("cs-board-tables");
		board.removeClass("cs-board-stats");

		if (this.activeSection === "planning") {
			board.addClass("cs-board-planning");
			this.renderPlanning(board);
			return;
		}
		if (this.activeSection === "tables") {
			board.addClass("cs-board-tables");
			this.renderTables(board);
			return;
		}
		if (this.activeSection === "stats") {
			board.addClass("cs-board-stats");
			this.renderStats(board);
			return;
		}

		if (this.formatFilter === "All") {
			board.addClass("cs-board-all");
			for (const b of this.plugin.getBoards()) {
				const format = b.id;
				const formatCards = this.plugin.settings.cards.filter((c) => c.format === format);
				const sectionEl = board.createDiv({ cls: "cs-format-section" });
				const sectionHeader = sectionEl.createDiv({ cls: "cs-format-section-header" });
				const secBadge = sectionHeader.createSpan({ text: b.title });
				applyBadgeStyle(secBadge, this.plugin, format);
				sectionHeader.createSpan({
					text: String(formatCards.length),
					cls: "cs-column-count",
				});
				const rowEl = sectionEl.createDiv({ cls: "cs-format-kanban-row" });
				this.renderKanbanColumns(rowEl, format, this.plugin.getColumnsForFormat(format));
			}
		} else {
			board.removeClass("cs-board-all");
			this.renderKanbanColumns(board, this.formatFilter, this.plugin.getColumnsForFormat(this.formatFilter));
		}
	}

	private renderKanbanColumns(containerEl: HTMLElement, format: ContentFormat, columns: CreatorColumn[]): void {
		const board = this.boardHostEl;

		columns.forEach((col, colIdx) => {
			const formatColCards = this.plugin.settings.cards.filter(
				(c) => c.format === format && c.columnId === col.id
			);
			const visibleCards = formatColCards.filter((c) => {
				return (
					!this.searchQuery ||
					c.title.toLowerCase().includes(this.searchQuery) ||
					c.hookIdeas.toLowerCase().includes(this.searchQuery)
				);
			});

			const colEl = containerEl.createDiv({ cls: "cs-column" });
			colEl.dataset.columnId = col.id;
			colEl.dataset.format = format;

			const colHeader = colEl.createDiv({ cls: "cs-column-header" });
			const colTitleWrap = colHeader.createDiv({ cls: "cs-column-title-wrap" });
			colTitleWrap.createSpan({ text: col.title, cls: "cs-column-title" });
			colTitleWrap.createSpan({ text: String(formatColCards.length), cls: "cs-column-count" });

			const cardListEl = colEl.createDiv({ cls: "cs-column-body" });

			// Column-level Drag & Drop targets
			colEl.addEventListener("dragover", (e) => {
				e.preventDefault();
				if (e.dataTransfer) {
					e.dataTransfer.dropEffect = "move";
				}
				colEl.addClass("cs-drag-over");
			});

			colEl.addEventListener("dragleave", (e) => {
				const related = e.relatedTarget as Node | null;
				if (!related || !colEl.contains(related)) {
					colEl.removeClass("cs-drag-over");
				}
			});

			colEl.addEventListener("drop", (e) => {
				e.preventDefault();
				colEl.removeClass("cs-drag-over");
				const cardId = e.dataTransfer?.getData("text/plain") || this.draggedCardId;
				if (!cardId) return;
				void this.moveCardToColumn(cardId, col.id, format);
			});

			if (visibleCards.length === 0) {
				cardListEl.createDiv({ text: t("emptyColumn"), cls: "cs-empty-slot" });
			}

			visibleCards.forEach((card) => {
				const ageDays = getCardAgeDays(card.createdAt);
				const ageClass =
					ageDays >= 3 ? " cs-card-age-urgent" : ageDays >= 2 ? " cs-card-age-warn" : "";
				const cardEl = cardListEl.createDiv({ cls: `cs-card${ageClass}` });
				cardEl.setAttribute("draggable", "true");
				cardEl.dataset.cardId = card.id;

				cardEl.addEventListener("dragstart", (e) => {
					this.draggedCardId = card.id;
					cardEl.addClass("cs-dragging");
					if (e.dataTransfer) {
						e.dataTransfer.effectAllowed = "move";
						e.dataTransfer.setData("text/plain", card.id);
					}
				});

				cardEl.addEventListener("dragend", () => {
					this.draggedCardId = null;
					cardEl.removeClass("cs-dragging");
					board?.querySelectorAll(".cs-drag-over").forEach((el) => el.removeClass("cs-drag-over"));
					board?.querySelectorAll(".cs-drop-before").forEach((el) => el.removeClass("cs-drop-before"));
				});

				cardEl.addEventListener("dragover", (e) => {
					e.preventDefault();
					e.stopPropagation();
					if (e.dataTransfer) {
						e.dataTransfer.dropEffect = "move";
					}
					colEl.addClass("cs-drag-over");
					if (this.draggedCardId && this.draggedCardId !== card.id) {
						cardEl.addClass("cs-drop-before");
					}
				});

				cardEl.addEventListener("dragleave", () => {
					cardEl.removeClass("cs-drop-before");
				});

				cardEl.addEventListener("drop", (e) => {
					e.preventDefault();
					e.stopPropagation();
					colEl.removeClass("cs-drag-over");
					cardEl.removeClass("cs-drop-before");
					const draggedId = e.dataTransfer?.getData("text/plain") || this.draggedCardId;
					if (!draggedId || draggedId === card.id) return;
					void this.moveCardToColumn(draggedId, col.id, format, card.id);
				});

				// Card Header (Format badge + Priority + Quick Actions)
				const topRow = cardEl.createDiv({ cls: "cs-card-top" });
				const badges = topRow.createDiv({ cls: "cs-card-badges" });
				const cardBadge = badges.createSpan({ text: this.plugin.getFormatLabel(card.format) });
				applyBadgeStyle(cardBadge, this.plugin, card.format);
				badges.createSpan({
					text: t(`priority${card.priority}`),
					cls: `cs-priority cs-priority-${card.priority.toLowerCase()}`,
				});
				if (ageDays >= 2) {
					badges.createSpan({
						text: `${ageDays}d`,
						cls: `cs-age-badge ${ageDays >= 3 ? "cs-age-urgent" : "cs-age-warn"}`,
					});
				}

				const quickBtns = topRow.createDiv({ cls: "cs-card-quick-actions" });
				if (colIdx > 0) {
					const leftBtn = quickBtns.createEl("button", {
						cls: "cs-icon-btn",
						attr: { "aria-label": t("moveLeft"), title: t("moveLeft") },
					});
					setIcon(leftBtn, "arrow-left");
					leftBtn.addEventListener("click", (e) => {
						e.stopPropagation();
						void this.moveCardToColumn(card.id, columns[colIdx - 1].id, format);
					});
				}
				if (colIdx < columns.length - 1) {
					const rightBtn = quickBtns.createEl("button", {
						cls: "cs-icon-btn",
						attr: { "aria-label": t("moveRight"), title: t("moveRight") },
					});
					setIcon(rightBtn, "arrow-right");
					rightBtn.addEventListener("click", (e) => {
						e.stopPropagation();
						void this.moveCardToColumn(card.id, columns[colIdx + 1].id, format);
					});
				}

				const completeBtn = quickBtns.createEl("button", {
					cls: "cs-icon-btn cs-icon-btn-complete",
					attr: { "aria-label": t("markComplete"), title: t("markComplete") },
				});
				setIcon(completeBtn, "check-circle");
				completeBtn.addEventListener("click", (e) => {
					e.stopPropagation();
					new CompleteCardModal(this.app, this.plugin, card).open();
				});

				const delBtn = quickBtns.createEl("button", {
					cls: "cs-icon-btn cs-icon-btn-danger",
					attr: { "aria-label": t("deleteCard"), title: t("deleteCard") },
				});
				setIcon(delBtn, "trash-2");
				delBtn.addEventListener("click", (e) => {
					e.stopPropagation();
					void this.deleteCard(card.id);
				});

				// Card Title
				cardEl.createDiv({ text: card.title, cls: "cs-card-title" });

				// Card Footer (Checklist progress + Script indicator + Target Date)
				const stats = getChecklistStats(card.checklist);
				const footer = cardEl.createDiv({ cls: "cs-card-footer" });

				const progressWrap = footer.createDiv({ cls: "cs-progress-wrap" });
				const progressBar = progressWrap.createDiv({ cls: "cs-progress-bar" });
				const progressFill = progressBar.createDiv({ cls: "cs-progress-fill" });
				progressFill.style.width = `${stats.pct}%`;
				progressWrap.createSpan({
					text: `${stats.done}/${stats.total}`,
					cls: "cs-progress-label",
				});

				const metaIcons = footer.createDiv({ cls: "cs-card-meta" });
				if (card.scriptPath) {
					const scriptBadge = metaIcons.createSpan({
						cls: "cs-script-pill",
						attr: { title: card.scriptPath },
					});
					setIcon(scriptBadge, "file-text");
				}
				if (card.targetDate) {
					metaIcons.createSpan({ text: card.targetDate, cls: "cs-date-pill" });
				}

				// Click card to open detail modal
				cardEl.addEventListener("click", () => {
					new CardDetailModal(this.app, this.plugin, card, false).open();
				});
			});

			// Inline "+ Add card" form or trigger
			const inlineKey = `${format}::${col.id}`;
			const colFooter = colEl.createDiv({ cls: "cs-column-footer" });
			if (this.activeInlineKey === inlineKey) {
				const form = colFooter.createDiv({ cls: "cs-inline-form" });
				const input = form.createEl("input", {
					type: "text",
					placeholder: t("cardTitlePlaceholder"),
					cls: "cs-inline-input",
				});
				const formBtns = form.createDiv({ cls: "cs-inline-btns" });
				const saveBtn = formBtns.createEl("button", {
					text: t("save"),
					cls: "cs-btn cs-btn-primary cs-btn-sm",
				});
				const cancelBtn = formBtns.createEl("button", {
					text: t("cancel"),
					cls: "cs-btn cs-btn-ghost cs-btn-sm",
				});

				const submitInline = async () => {
					const title = input.value.trim();
					if (!title) return;
					this.plugin.settings.cards.push({
						id: generateId("card"),
						columnId: col.id,
						title,
						format,
						priority: "Medium",
						targetDate: "",
						hookIdeas: "",
						thumbnailNotes: "",
						scriptPath: "",
						checklist: createDefaultChecklist(),
						createdAt: Date.now(),
					});
					this.activeInlineKey = null;
					await this.plugin.saveSettings();
					this.renderBoard();
				};

				saveBtn.addEventListener("click", () => void submitInline());
				cancelBtn.addEventListener("click", () => {
					this.activeInlineKey = null;
					this.renderBoard();
				});
				input.addEventListener("keydown", (e) => {
					if (e.key === "Enter") {
						e.preventDefault();
						void submitInline();
					} else if (e.key === "Escape") {
						this.activeInlineKey = null;
						this.renderBoard();
					}
				});

				window.setTimeout(() => input.focus(), 10);
			} else {
				const addBtn = colFooter.createEl("button", {
					text: t("addCard"),
					cls: "cs-add-card-btn",
				});
				addBtn.addEventListener("click", () => {
					this.activeInlineKey = inlineKey;
					this.renderBoard();
				});
			}
		});
	}

	async moveCardToColumn(
		cardId: string,
		targetColumnId: string,
		targetFormat?: ContentFormat,
		beforeCardId?: string
	): Promise<void> {
		const cards = this.plugin.settings.cards;
		const currentIndex = cards.findIndex((c) => c.id === cardId);
		if (currentIndex === -1) return;

		const [movedCard] = cards.splice(currentIndex, 1);
		movedCard.columnId = targetColumnId;
		if (targetFormat) {
			movedCard.format = targetFormat;
		}

		if (beforeCardId) {
			const targetIndex = cards.findIndex((c) => c.id === beforeCardId);
			if (targetIndex !== -1) {
				cards.splice(targetIndex, 0, movedCard);
			} else {
				cards.push(movedCard);
			}
		} else {
			cards.push(movedCard);
		}

		await this.plugin.saveSettings();
		this.renderBoard();
	}

	async deleteCard(cardId: string): Promise<void> {
		const idx = this.plugin.settings.cards.findIndex((c) => c.id === cardId);
		if (idx === -1) return;

		const [removed] = this.plugin.settings.cards.splice(idx, 1);
		this.lastDeleted = { card: removed, index: idx };

		await this.plugin.saveSettings();
		this.renderBoard();
		new Notice(`${t("deletedNotice")}: ${removed.title}`);

		if (this.undoBtnEl) {
			this.undoBtnEl.removeClass("cs-hidden");
			if (this.undoTimer !== null) {
				window.clearTimeout(this.undoTimer);
			}
			this.undoTimer = window.setTimeout(() => {
				this.lastDeleted = null;
				this.undoBtnEl?.addClass("cs-hidden");
			}, 6000);
		}
	}

	async undoLastDelete(): Promise<void> {
		if (!this.lastDeleted) return;
		const { card, index } = this.lastDeleted;
		const insertAt = Math.min(index, this.plugin.settings.cards.length);
		this.plugin.settings.cards.splice(insertAt, 0, card);
		this.lastDeleted = null;
		this.undoBtnEl?.addClass("cs-hidden");
		await this.plugin.saveSettings();
		this.renderBoard();
		new Notice(t("restoredNotice"));
	}

	// ─── SUB-SECTION: PLANIFICACIÓN SEMANAL (7 DÍAS DRAG & DROP) ───
	private renderPlanning(board: HTMLElement): void {
		const grid = board.createDiv({ cls: "cs-planning-grid" });

		for (const dayObj of WEEKDAYS) {
			const dayKey = dayObj.key;
			const dayItems = this.plugin.settings.weeklyPlan.filter((p) => p.day === dayKey);

			const colEl = grid.createDiv({ cls: "cs-plan-column" });
			colEl.dataset.day = dayKey;

			const colHeader = colEl.createDiv({ cls: "cs-column-header" });
			const colTitleWrap = colHeader.createDiv({ cls: "cs-column-title-wrap" });
			colTitleWrap.createSpan({ text: t(dayObj.labelKey), cls: "cs-column-title" });
			colTitleWrap.createSpan({ text: String(dayItems.length), cls: "cs-column-count" });

			const bodyEl = colEl.createDiv({ cls: "cs-column-body" });

			colEl.addEventListener("dragover", (e) => {
				e.preventDefault();
				if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
				colEl.addClass("cs-drag-over");
			});
			colEl.addEventListener("dragleave", (e) => {
				const related = e.relatedTarget as Node | null;
				if (!related || !colEl.contains(related)) {
					colEl.removeClass("cs-drag-over");
				}
			});
			colEl.addEventListener("drop", (e) => {
				e.preventDefault();
				colEl.removeClass("cs-drag-over");
				const planId = e.dataTransfer?.getData("text/plain") || this.draggedPlanId;
				if (!planId) return;
				void this.movePlanItem(planId, dayKey);
			});

			if (dayItems.length === 0) {
				bodyEl.createDiv({ text: t("emptyDay"), cls: "cs-empty-slot" });
			}

			for (const item of dayItems) {
				const pCard = bodyEl.createDiv({ cls: "cs-plan-card" });
				pCard.setAttribute("draggable", "true");

				pCard.addEventListener("dragstart", (e) => {
					this.draggedPlanId = item.id;
					pCard.addClass("cs-dragging");
					if (e.dataTransfer) {
						e.dataTransfer.effectAllowed = "move";
						e.dataTransfer.setData("text/plain", item.id);
					}
				});
				pCard.addEventListener("dragend", () => {
					this.draggedPlanId = null;
					pCard.removeClass("cs-dragging");
					grid.querySelectorAll(".cs-drag-over").forEach((el) => el.removeClass("cs-drag-over"));
					grid.querySelectorAll(".cs-drop-before").forEach((el) => el.removeClass("cs-drop-before"));
				});
				pCard.addEventListener("dragover", (e) => {
					e.preventDefault();
					e.stopPropagation();
					colEl.addClass("cs-drag-over");
					if (this.draggedPlanId && this.draggedPlanId !== item.id) {
						pCard.addClass("cs-drop-before");
					}
				});
				pCard.addEventListener("dragleave", () => pCard.removeClass("cs-drop-before"));
				pCard.addEventListener("drop", (e) => {
					e.preventDefault();
					e.stopPropagation();
					colEl.removeClass("cs-drag-over");
					pCard.removeClass("cs-drop-before");
					const draggedId = e.dataTransfer?.getData("text/plain") || this.draggedPlanId;
					if (!draggedId || draggedId === item.id) return;
					void this.movePlanItem(draggedId, dayKey, item.id);
				});

				const rowTop = pCard.createDiv({ cls: "cs-plan-card-top" });
				const planBadge = rowTop.createSpan({ text: this.plugin.getFormatLabel(item.format) });
				applyBadgeStyle(planBadge, this.plugin, item.format);
				const rmBtn = rowTop.createEl("button", {
					cls: "cs-icon-btn cs-icon-btn-danger",
					attr: { "aria-label": t("deleteCard"), title: t("deleteCard") },
				});
				setIcon(rmBtn, "x");
				rmBtn.addEventListener("click", (e) => {
					e.stopPropagation();
					this.plugin.settings.weeklyPlan = this.plugin.settings.weeklyPlan.filter((p) => p.id !== item.id);
					void this.plugin.saveSettings().then(() => this.renderBoard());
				});

				if (item.note) {
					pCard.createDiv({ text: item.note, cls: "cs-plan-note" });
				}
			}

			const footerEl = colEl.createDiv({ cls: "cs-column-footer" });
			if (this.activePlanDay === dayKey) {
				const form = footerEl.createDiv({ cls: "cs-plan-inline-form" });
				const boards = this.plugin.getBoards();
				let selectedFmt: ContentFormat = boards[0]?.id || "YouTube";
				const fmtRow = form.createDiv({ cls: "cs-plan-fmt-pills" });
				for (const b of boards) {
					const fmt = b.id;
					const pill = fmtRow.createEl("button", {
						text: b.title,
						cls: `cs-plan-fmt-btn ${selectedFmt === fmt ? "cs-selected" : ""}`,
					});
					applyBadgeStyle(pill, this.plugin, fmt);
					pill.addEventListener("click", () => {
						selectedFmt = fmt;
						fmtRow.querySelectorAll(".cs-plan-fmt-btn").forEach((el) => el.removeClass("cs-selected"));
						pill.addClass("cs-selected");
					});
				}
				const noteInput = form.createEl("input", {
					type: "text",
					placeholder: t("planNotePlaceholder"),
					cls: "cs-inline-input",
				});
				const btns = form.createDiv({ cls: "cs-inline-btns" });
				const saveBtn = btns.createEl("button", {
					text: t("save"),
					cls: "cs-btn cs-btn-primary cs-btn-sm",
				});
				const cancelBtn = btns.createEl("button", {
					text: t("cancel"),
					cls: "cs-btn cs-btn-ghost cs-btn-sm",
				});
				const submitPlan = async () => {
					this.plugin.settings.weeklyPlan.push({
						id: generateId("plan"),
						day: dayKey,
						format: selectedFmt,
						note: noteInput.value.trim(),
					});
					this.activePlanDay = null;
					await this.plugin.saveSettings();
					this.renderBoard();
				};
				saveBtn.addEventListener("click", () => void submitPlan());
				cancelBtn.addEventListener("click", () => {
					this.activePlanDay = null;
					this.renderBoard();
				});
				noteInput.addEventListener("keydown", (e) => {
					if (e.key === "Enter") {
						e.preventDefault();
						void submitPlan();
					} else if (e.key === "Escape") {
						this.activePlanDay = null;
						this.renderBoard();
					}
				});
			} else {
				const addBtn = footerEl.createEl("button", {
					text: t("addPlanItem"),
					cls: "cs-add-card-btn",
				});
				addBtn.addEventListener("click", () => {
					this.activePlanDay = dayKey;
					this.renderBoard();
				});
			}
		}
	}

	private async movePlanItem(planId: string, targetDay: WeekdayKey, beforePlanId?: string): Promise<void> {
		const list = this.plugin.settings.weeklyPlan;
		const idx = list.findIndex((p) => p.id === planId);
		if (idx === -1) return;
		const [moved] = list.splice(idx, 1);
		moved.day = targetDay;
		if (beforePlanId) {
			const targetIdx = list.findIndex((p) => p.id === beforePlanId);
			if (targetIdx !== -1) {
				list.splice(targetIdx, 0, moved);
			} else {
				list.push(moved);
			}
		} else {
			list.push(moved);
		}
		await this.plugin.saveSettings();
		this.renderBoard();
	}

	// ─── SHARED CHANNELS SIDEBAR (TABLAS & STATS) ───
	private renderChannelsPanel(layout: HTMLElement, mode: "tables" | "stats"): void {
		const channelsPanel = layout.createDiv({ cls: "cs-channels-panel" });
		channelsPanel.createEl("h3", { text: t("channelsTitle"), cls: "cs-panel-title" });

		const addChannelForm = channelsPanel.createDiv({ cls: "cs-channel-add-row" });
		const chInput = addChannelForm.createEl("input", {
			type: "text",
			placeholder: t("addChannelPlaceholder"),
			cls: "cs-inline-input",
		});
		const chAddBtn = addChannelForm.createEl("button", {
			text: t("addChannelBtn"),
			cls: "cs-btn cs-btn-primary cs-btn-sm",
		});
		const submitChannel = async () => {
			const name = chInput.value.trim();
			if (!name) return;
			const color = CHANNEL_COLORS[this.plugin.settings.channels.length % CHANNEL_COLORS.length];
			const newCh: CreatorChannel = {
				id: generateId("ch"),
				name,
				color,
				socials: createDefaultSocials(),
			};
			this.plugin.settings.channels.push(newCh);
			if (mode === "stats") {
				this.selectedChannelId = newCh.id;
				this.selectedStatsSocialId = null;
			}
			await this.plugin.saveSettings();
			this.renderBoard();
		};
		chAddBtn.addEventListener("click", () => void submitChannel());
		chInput.addEventListener("keydown", (e) => {
			if (e.key === "Enter") {
				e.preventDefault();
				void submitChannel();
			}
		});

		const chList = channelsPanel.createDiv({ cls: "cs-channel-list" });
		const globalTotal =
			mode === "tables"
				? String(this.plugin.settings.publishedItems.length)
				: formatCompactNumber(
						this.plugin.settings.channels.reduce((sum, ch) => sum + getChannelTotalFollowers(ch), 0)
					);

		const allBtn = chList.createDiv({
			cls: `cs-channel-item ${this.selectedChannelId === "all" ? "cs-active" : ""}`,
		});
		allBtn.createSpan({ text: t("allChannels"), cls: "cs-channel-name" });
		allBtn.createSpan({
			text: globalTotal,
			cls: "cs-column-count",
		});
		allBtn.addEventListener("click", () => {
			this.selectedChannelId = "all";
			this.selectedStatsSocialId = null;
			this.renderBoard();
		});

		for (const ch of this.plugin.settings.channels) {
			const countLabel =
				mode === "tables"
					? String(this.plugin.settings.publishedItems.filter((p) => p.channelId === ch.id).length)
					: formatCompactNumber(getChannelTotalFollowers(ch));

			const row = chList.createDiv({
				cls: `cs-channel-item ${this.selectedChannelId === ch.id ? "cs-active" : ""}`,
			});
			const left = row.createDiv({ cls: "cs-channel-item-left" });
			const dot = left.createSpan({ cls: "cs-channel-dot" });
			dot.style.backgroundColor = ch.color;
			left.createSpan({ text: ch.name, cls: "cs-channel-name" });

			const right = row.createDiv({ cls: "cs-channel-item-right" });
			right.createSpan({ text: countLabel, cls: "cs-column-count" });
			const delChBtn = right.createEl("button", {
				cls: "cs-icon-btn cs-icon-btn-danger",
				attr: { "aria-label": t("deleteChannel"), title: t("deleteChannel") },
			});
			setIcon(delChBtn, "trash-2");
			delChBtn.addEventListener("click", (e) => {
				e.stopPropagation();
				this.plugin.settings.channels = this.plugin.settings.channels.filter((c) => c.id !== ch.id);
				if (this.selectedChannelId === ch.id) {
					this.selectedChannelId = "all";
					this.selectedStatsSocialId = null;
				}
				void this.plugin.saveSettings().then(() => this.renderBoard());
			});

			row.addEventListener("click", () => {
				this.selectedChannelId = ch.id;
				this.selectedStatsSocialId = null;
				this.renderBoard();
			});
		}
	}

	// ─── SUB-SECTION: TABLAS (CANALES + HISTORIAL ENUMERADO) ───
	private renderTables(board: HTMLElement): void {
		const layout = board.createDiv({ cls: "cs-tables-layout" });
		this.renderChannelsPanel(layout, "tables");

		// Right: Numbered list of uploaded/completed items
		const pubPanel = layout.createDiv({ cls: "cs-published-panel" });
		const pubHeader = pubPanel.createDiv({ cls: "cs-published-header" });
		const activeChannel =
			this.selectedChannelId === "all"
				? null
				: this.plugin.settings.channels.find((c) => c.id === this.selectedChannelId);
		const channelItems = this.plugin.settings.publishedItems.filter(
			(item) => this.selectedChannelId === "all" || item.channelId === this.selectedChannelId
		);
		const titleGroup = pubHeader.createDiv({ cls: "cs-published-title-group" });
		titleGroup.createEl("h3", {
			text: activeChannel ? `${t("publishedTitle")} · ${activeChannel.name}` : t("publishedTitle"),
			cls: "cs-panel-title",
		});

		const daysSince = getDaysSinceLastUpload(channelItems);
		let lastUploadText = t("lastUploadNever");
		let lastUploadCls = "cs-last-upload-urgent";
		if (daysSince === 0) {
			lastUploadText = t("lastUploadToday");
			lastUploadCls = "cs-last-upload-ok";
		} else if (daysSince === 1) {
			lastUploadText = t("lastUploadOneDay");
			lastUploadCls = "cs-last-upload-warn";
		} else if (daysSince !== null) {
			lastUploadText = t("lastUploadDays").replace("{days}", String(daysSince));
			lastUploadCls = daysSince >= 4 ? "cs-last-upload-urgent" : "cs-last-upload-warn";
		}
		const lastUploadBadge = titleGroup.createSpan({
			text: lastUploadText,
			cls: `cs-last-upload-badge ${lastUploadCls}`,
		});
		lastUploadBadge.title = lastUploadText;

		const filtered = channelItems
			.filter((item) => !this.searchQuery || item.title.toLowerCase().includes(this.searchQuery))
			.sort((a, b) => b.completedAt - a.completedAt);

		pubHeader.createSpan({
			text: String(filtered.length),
			cls: "cs-column-count",
		});

		const listWrap = pubPanel.createDiv({ cls: "cs-published-list" });
		if (filtered.length === 0) {
			listWrap.createDiv({ text: t("publishedEmpty"), cls: "cs-empty-slot" });
			return;
		}

		filtered.forEach((item, idx) => {
			const row = listWrap.createDiv({ cls: "cs-published-row" });
			row.createSpan({ text: `${idx + 1}.`, cls: "cs-published-index" });

			const ch = this.plugin.settings.channels.find((c) => c.id === item.channelId);
			const chBadge = row.createSpan({
				text: ch ? ch.name : "—",
				cls: "cs-published-channel-badge",
			});
			if (ch) {
				chBadge.style.borderColor = `${ch.color}66`;
				chBadge.style.color = ch.color;
			}

			const tblBadge = row.createSpan({ text: this.plugin.getFormatLabel(item.format) });
			applyBadgeStyle(tblBadge, this.plugin, item.format);

			const mainCol = row.createDiv({ cls: "cs-published-main" });
			mainCol.createDiv({ text: item.title, cls: "cs-published-title" });
			const d = new Date(item.completedAt);
			const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
			mainCol.createDiv({
				text: `${t("uploadedLabel")} ${dateStr}`,
				cls: "cs-published-date",
			});

			const metricsWrap = row.createDiv({ cls: "cs-published-metrics" });
			const makeMetricInput = (
				iconName: string,
				placeholder: string,
				value: string,
				onCommit: (val: string) => void
			) => {
				const field = metricsWrap.createDiv({ cls: "cs-metric-field" });
				const ic = field.createSpan({ cls: "cs-metric-icon" });
				setIcon(ic, iconName);
				const inp = field.createEl("input", {
					type: "text",
					placeholder,
					cls: "cs-metric-input",
				});
				inp.value = value || "";
				inp.addEventListener("change", () => {
					onCommit(inp.value.trim());
					void this.plugin.saveSettings();
				});
			};

			makeMetricInput("eye", t("viewsPlaceholder"), item.views, (v) => {
				item.views = v;
			});
			makeMetricInput("heart", t("likesPlaceholder"), item.likes, (v) => {
				item.likes = v;
			});
			makeMetricInput("message-circle", t("commentsPlaceholder"), item.comments, (v) => {
				item.comments = v;
			});

			const delRowBtn = row.createEl("button", {
				cls: "cs-icon-btn cs-icon-btn-danger",
				attr: { "aria-label": t("deleteEntry"), title: t("deleteEntry") },
			});
			setIcon(delRowBtn, "trash-2");
			delRowBtn.addEventListener("click", () => {
				this.plugin.settings.publishedItems = this.plugin.settings.publishedItems.filter(
					(p) => p.id !== item.id
				);
				void this.plugin.saveSettings().then(() => this.renderBoard());
			});
		});
	}

	// ─── SUB-SECTION: STATS (AUDIENCIA, REDES Y CRECIMIENTO) ───
	private renderStats(board: HTMLElement): void {
		const layout = board.createDiv({ cls: "cs-stats-layout" });
		this.renderChannelsPanel(layout, "stats");

		const panel = layout.createDiv({ cls: "cs-stats-panel" });
		const channels = this.plugin.settings.channels;
		if (channels.length === 0) {
			const emptyWrap = panel.createDiv({ cls: "cs-stats-empty-state" });
			const emptyIcon = emptyWrap.createSpan({ cls: "cs-stats-empty-icon" });
			setIcon(emptyIcon, "trending-up");
			emptyWrap.createEl("p", { text: t("statsNoChannels"), cls: "cs-stats-empty-text" });
			return;
		}

		let activeChannel: CreatorChannel | null =
			this.selectedChannelId === "all"
				? null
				: channels.find((c) => c.id === this.selectedChannelId) ?? null;

		if (this.selectedChannelId !== "all" && !activeChannel) {
			this.selectedChannelId = "all";
			this.selectedStatsSocialId = null;
			activeChannel = null;
		}

		if (activeChannel && ensureChannelSocials(activeChannel)) {
			void this.plugin.saveSettings();
		}

		const channelSocials = activeChannel ? activeChannel.socials || [] : [];
		const selectedSocial =
			activeChannel && this.selectedStatsSocialId
				? channelSocials.find((s) => s.id === this.selectedStatsSocialId) ?? null
				: null;
		if (this.selectedStatsSocialId && !selectedSocial) {
			this.selectedStatsSocialId = null;
		}

		// Header row
		const header = panel.createDiv({ cls: "cs-stats-header" });
		const headerLeft = header.createDiv({ cls: "cs-stats-header-left" });
		if (activeChannel) {
			const dot = headerLeft.createSpan({ cls: "cs-channel-dot cs-channel-dot-lg" });
			dot.style.backgroundColor = activeChannel.color;
		}
		const titleWrap = headerLeft.createDiv({ cls: "cs-stats-title-wrap" });
		titleWrap.createEl("h3", {
			text: activeChannel ? activeChannel.name : t("allChannels"),
			cls: "cs-panel-title",
		});
		titleWrap.createDiv({
			text: activeChannel
				? `${channelSocials.length} ${t("statsActiveNetworks")}`
				: t("statsAllChannelsDesc"),
			cls: "cs-stats-subtitle",
		});

		if (activeChannel) {
			const actions = header.createDiv({ cls: "cs-stats-header-actions" });
			const logBtn = actions.createEl("button", {
				text: t("statsLogDate"),
				cls: "cs-btn cs-btn-ghost cs-btn-sm",
			});
			logBtn.addEventListener("click", () => {
				if (!activeChannel) return;
				new SocialHistoryModal(
					this.app,
					this.plugin,
					activeChannel,
					selectedSocial?.id
				).open();
			});

			const addSocBtn = actions.createEl("button", {
				text: t("statsAddSocial"),
				cls: "cs-btn cs-btn-primary cs-btn-sm",
			});
			addSocBtn.addEventListener("click", () => {
				if (!activeChannel) return;
				new AddSocialModal(this.app, this.plugin, activeChannel).open();
			});
		}

		// Hero KPI + Proportional Distribution Bar
		const allScopeSocials = activeChannel
			? channelSocials
			: channels.flatMap((c) => c.socials || []);
		const totalFollowers = activeChannel
			? getChannelTotalFollowers(activeChannel)
			: channels.reduce((sum, ch) => sum + getChannelTotalFollowers(ch), 0);
		const heroSeries = buildAggregatedSeries(allScopeSocials, this.statsRange);

		const heroCard = panel.createDiv({ cls: "cs-stats-hero" });
		const heroTop = heroCard.createDiv({ cls: "cs-stats-hero-top" });
		const kpiGroup = heroTop.createDiv({ cls: "cs-stats-kpi-group" });
		kpiGroup.createDiv({ text: t("statsTotalFollowers"), cls: "cs-stats-hero-label" });
		const valueRow = kpiGroup.createDiv({ cls: "cs-stats-hero-value-row" });
		valueRow.createSpan({ text: formatFullNumber(totalFollowers), cls: "cs-stats-hero-value" });

		if (heroSeries.length >= 2) {
			const delta = heroSeries[heroSeries.length - 1].count - heroSeries[0].count;
			if (delta !== 0) {
				const sign = delta > 0 ? "+" : "";
				valueRow.createSpan({
					text: `${sign}${formatCompactNumber(delta)}`,
					cls: `cs-delta-pill ${delta > 0 ? "cs-delta-up" : "cs-delta-down"}`,
				});
			}
		}

		const distSegments: Array<{
			id: string;
			name: string;
			color: string;
			value: number;
			onClick: () => void;
		}> = [];

		if (activeChannel) {
			for (const soc of channelSocials) {
				if (soc.followers > 0) {
					distSegments.push({
						id: soc.id,
						name: soc.name,
						color: soc.color,
						value: soc.followers,
						onClick: () => {
							this.selectedStatsSocialId = this.selectedStatsSocialId === soc.id ? null : soc.id;
							this.renderBoard();
						},
					});
				}
			}
		} else {
			for (const ch of channels) {
				const chTotal = getChannelTotalFollowers(ch);
				if (chTotal > 0) {
					distSegments.push({
						id: ch.id,
						name: ch.name,
						color: ch.color,
						value: chTotal,
						onClick: () => {
							this.selectedChannelId = ch.id;
							this.selectedStatsSocialId = null;
							this.renderBoard();
						},
					});
				}
			}
		}

		const distWrap = heroCard.createDiv({ cls: "cs-dist-section" });
		if (distSegments.length === 0 || totalFollowers <= 0) {
			distWrap.createDiv({ text: t("statsDistributionEmpty"), cls: "cs-dist-empty" });
		} else {
			const bar = distWrap.createDiv({ cls: "cs-dist-bar" });
			const legend = distWrap.createDiv({ cls: "cs-dist-legend" });

			for (const seg of distSegments) {
				const pct = (seg.value / totalFollowers) * 100;
				const pctLabel = pct >= 1 ? `${Math.round(pct)}%` : "<1%";
				const isDimmed = Boolean(selectedSocial && selectedSocial.id !== seg.id);

				const segEl = bar.createDiv({
					cls: `cs-dist-seg ${isDimmed ? "cs-dist-dimmed" : ""}`,
					attr: { title: `${seg.name}: ${formatFullNumber(seg.value)} (${pctLabel})` },
				});
				segEl.style.width = `${Math.max(pct, 1.5)}%`;
				segEl.style.backgroundColor = seg.color;
				segEl.addEventListener("click", seg.onClick);

				const legItem = legend.createDiv({
					cls: `cs-dist-legend-item ${isDimmed ? "cs-dist-dimmed" : ""}`,
				});
				const legDot = legItem.createSpan({ cls: "cs-channel-dot" });
				legDot.style.backgroundColor = seg.color;
				legItem.createSpan({ text: seg.name, cls: "cs-dist-legend-name" });
				legItem.createSpan({ text: pctLabel, cls: "cs-dist-legend-pct" });
				legItem.addEventListener("click", seg.onClick);
			}
		}

		// Middle Grid: Channel summary cards (All) OR Social network cards (Channel)
		if (!activeChannel) {
			const brandGrid = panel.createDiv({ cls: "cs-stats-brands-grid" });
			const visibleChannels = channels.filter(
				(ch) => !this.searchQuery || ch.name.toLowerCase().includes(this.searchQuery)
			);
			for (const ch of visibleChannels) {
				const chTotal = getChannelTotalFollowers(ch);
				const activeSocs = (ch.socials || []).filter((s) => s.followers > 0);
				const card = brandGrid.createDiv({ cls: "cs-stats-brand-card" });

				const cardTop = card.createDiv({ cls: "cs-stats-brand-top" });
				const dot = cardTop.createSpan({ cls: "cs-channel-dot" });
				dot.style.backgroundColor = ch.color;
				cardTop.createSpan({ text: ch.name, cls: "cs-stats-brand-name" });

				card.createDiv({
					text: formatFullNumber(chTotal),
					cls: "cs-stats-brand-total",
				});

				const cardBottom = card.createDiv({ cls: "cs-stats-brand-footer" });
				cardBottom.createSpan({
					text: `${activeSocs.length} ${t("statsActiveNetworks")}`,
					cls: "cs-stats-brand-meta",
				});
				const dotsWrap = cardBottom.createDiv({ cls: "cs-stats-brand-dots" });
				for (const s of activeSocs.slice(0, 6)) {
					const sd = dotsWrap.createSpan({
						cls: "cs-mini-dot",
						attr: { title: `${s.name}: ${formatFullNumber(s.followers)}` },
					});
					sd.style.backgroundColor = s.color;
				}

				card.addEventListener("click", () => {
					this.selectedChannelId = ch.id;
					this.selectedStatsSocialId = null;
					this.renderBoard();
				});
			}
		} else {
			const socialsGrid = panel.createDiv({ cls: "cs-socials-grid" });
			const visibleSocials = channelSocials.filter(
				(s) => !this.searchQuery || s.name.toLowerCase().includes(this.searchQuery)
			);

			for (const soc of visibleSocials) {
				const isSelected = selectedSocial?.id === soc.id;
				const card = socialsGrid.createDiv({
					cls: `cs-social-card ${isSelected ? "cs-social-card-selected" : ""}`,
					attr: { title: t("statsClickToFilter") },
				});
				card.setCssProps({ "--cs-social-color": soc.color });

				// Card Header
				const cardTop = card.createDiv({ cls: "cs-social-card-top" });
				const idGroup = cardTop.createDiv({ cls: "cs-social-identity" });
				const iconBox = idGroup.createSpan({ cls: "cs-social-icon-wrap" });
				iconBox.style.color = soc.color;
				iconBox.style.backgroundColor = `${soc.color}22`;
				renderSocialPlatformIcon(iconBox, soc.platformKey);
				idGroup.createSpan({ text: soc.name, cls: "cs-social-name" });

				const cardBtns = cardTop.createDiv({ cls: "cs-social-actions" });
				const histBtn = cardBtns.createEl("button", {
					cls: "cs-icon-btn",
					attr: { "aria-label": t("statsSocialHistory"), title: t("statsSocialHistory") },
				});
				setIcon(histBtn, "calendar-clock");
				histBtn.addEventListener("click", (e) => {
					e.stopPropagation();
					if (!activeChannel) return;
					new SocialHistoryModal(this.app, this.plugin, activeChannel, soc.id).open();
				});

				const delBtn = cardBtns.createEl("button", {
					cls: "cs-icon-btn cs-icon-btn-danger",
					attr: { "aria-label": t("statsDeleteSocial"), title: t("statsDeleteSocial") },
				});
				setIcon(delBtn, "trash-2");
				delBtn.addEventListener("click", (e) => {
					e.stopPropagation();
					if (!activeChannel) return;
					activeChannel.socials = (activeChannel.socials || []).filter((item) => item.id !== soc.id);
					if (this.selectedStatsSocialId === soc.id) {
						this.selectedStatsSocialId = null;
					}
					void this.plugin.saveSettings().then(() => this.renderBoard());
				});

				// Editable Followers Input
				const inputWrap = card.createDiv({ cls: "cs-social-input-wrap" });
				const countInput = inputWrap.createEl("input", {
					type: "text",
					placeholder: t("statsFollowersPlaceholder"),
					cls: "cs-social-count-input",
				});
				countInput.value = soc.followers > 0 ? formatFullNumber(soc.followers) : "";

				countInput.addEventListener("click", (e) => e.stopPropagation());
				countInput.addEventListener("focus", () => {
					countInput.value = soc.followers > 0 ? String(soc.followers) : "";
					countInput.select();
				});
				countInput.addEventListener("keydown", (e) => {
					if (e.key === "Enter") {
						e.preventDefault();
						countInput.blur();
					} else if (e.key === "Escape") {
						countInput.value = soc.followers > 0 ? formatFullNumber(soc.followers) : "";
						countInput.blur();
					}
				});
				countInput.addEventListener("blur", () => {
					const raw = countInput.value.trim();
					if (!raw) {
						if (soc.followers === 0) {
							countInput.value = "";
							return;
						}
						upsertFollowerHistory(soc, getTodayDateKey(), 0);
						void this.plugin.saveSettings().then(() => this.renderBoard());
						return;
					}
					const parsed = parseFollowerInput(raw);
					if (parsed === null) {
						new Notice(t("addSocialInvalidCount"));
						countInput.value = soc.followers > 0 ? formatFullNumber(soc.followers) : "";
						return;
					}
					const todayKey = getTodayDateKey();
					const hasToday = (soc.history || []).some((h) => h.date === todayKey && h.count === parsed);
					if (parsed === soc.followers && (hasToday || parsed === 0)) {
						countInput.value = soc.followers > 0 ? formatFullNumber(soc.followers) : "";
						return;
					}
					upsertFollowerHistory(soc, todayKey, parsed);
					void this.plugin.saveSettings().then(() => this.renderBoard());
				});

				// Card Footer (Share %, Delta, Mini Sparkline, Updated date)
				const cardBottom = card.createDiv({ cls: "cs-social-card-footer" });
				const leftMeta = cardBottom.createDiv({ cls: "cs-social-meta-left" });
				if (totalFollowers > 0 && soc.followers > 0) {
					const share = Math.round((soc.followers / totalFollowers) * 100);
					leftMeta.createSpan({ text: `${share}%`, cls: "cs-social-share-pill" });
				}
				const hist = soc.history || [];
				if (hist.length >= 2) {
					const diff = hist[hist.length - 1].count - hist[hist.length - 2].count;
					if (diff !== 0) {
						const sign = diff > 0 ? "+" : "";
						leftMeta.createSpan({
							text: `${sign}${formatCompactNumber(diff)}`,
							cls: `cs-delta-pill cs-delta-sm ${diff > 0 ? "cs-delta-up" : "cs-delta-down"}`,
						});
					}
				}
				const lastEntry = hist[hist.length - 1];
				leftMeta.createSpan({
					text: lastEntry ? formatShortDate(lastEntry.date) : t("statsNoDateYet"),
					cls: "cs-social-updated",
				});

				if (hist.length >= 2) {
					const sparkWrap = cardBottom.createDiv({ cls: "cs-social-sparkline" });
					this.renderMiniSparkline(sparkWrap, hist.slice(-10), soc.color);
				}

				card.addEventListener("click", () => {
					this.selectedStatsSocialId = isSelected ? null : soc.id;
					this.renderBoard();
				});
			}

			// "+ Añadir red" card
			const addCard = socialsGrid.createEl("button", { cls: "cs-social-add-card" });
			const plusIcon = addCard.createSpan({ cls: "cs-social-add-icon" });
			setIcon(plusIcon, "plus");
			addCard.createSpan({ text: t("statsAddSocial") });
			addCard.addEventListener("click", () => {
				if (!activeChannel) return;
				new AddSocialModal(this.app, this.plugin, activeChannel).open();
			});
		}

		// Growth Curve Chart Card
		const chartCard = panel.createDiv({ cls: "cs-chart-card" });
		const chartHeader = chartCard.createDiv({ cls: "cs-chart-header" });
		const chartTitleGroup = chartHeader.createDiv({ cls: "cs-chart-title-group" });
		chartTitleGroup.createEl("h4", { text: t("statsGrowthTitle"), cls: "cs-chart-title" });

		if (selectedSocial) {
			const filterPill = chartTitleGroup.createEl("button", {
				cls: "cs-chart-filter-pill",
				attr: { title: t("statsClearFilter") },
			});
			const pillDot = filterPill.createSpan({ cls: "cs-channel-dot" });
			pillDot.style.backgroundColor = selectedSocial.color;
			filterPill.createSpan({ text: selectedSocial.name });
			const clearX = filterPill.createSpan({ cls: "cs-chart-filter-clear" });
			setIcon(clearX, "x");
			filterPill.addEventListener("click", () => {
				this.selectedStatsSocialId = null;
				this.renderBoard();
			});
		} else {
			chartTitleGroup.createSpan({
				text: t("statsFilterTotal"),
				cls: "cs-metric-pill",
			});
		}

		const rangeGroup = chartHeader.createDiv({ cls: "cs-chart-range-group" });
		const ranges: Array<{ key: StatsRange; label: string }> = [
			{ key: "30d", label: t("statsRange30d") },
			{ key: "90d", label: t("statsRange90d") },
			{ key: "all", label: t("statsRangeAll") },
		];
		for (const r of ranges) {
			const btn = rangeGroup.createEl("button", {
				text: r.label,
				cls: `cs-chart-range-btn ${this.statsRange === r.key ? "cs-active" : ""}`,
			});
			btn.addEventListener("click", () => {
				this.statsRange = r.key;
				this.renderBoard();
			});
		}

		const chartTargetSocials = selectedSocial ? [selectedSocial] : allScopeSocials;
		const chartSeries = buildAggregatedSeries(chartTargetSocials, this.statsRange);
		const chartAccent = selectedSocial
			? selectedSocial.color
			: activeChannel
				? activeChannel.color
				: "#8b5cf6";

		const chartBody = chartCard.createDiv({ cls: "cs-chart-wrap" });
		this.renderGrowthChartSvg(chartBody, chartSeries, chartAccent);
	}

	private renderMiniSparkline(container: HTMLElement, points: FollowerHistoryEntry[], color: string): void {
		if (points.length < 2) return;
		const w = 52;
		const h = 18;
		const pad = 2;
		const values = points.map((p) => p.count);
		const minV = Math.min(...values);
		const maxV = Math.max(...values);
		const span = maxV - minV || 1;

		const coords = points.map((p, idx) => {
			const x = pad + (idx / (points.length - 1)) * (w - pad * 2);
			const y = h - pad - ((p.count - minV) / span) * (h - pad * 2);
			return `${x.toFixed(1)},${y.toFixed(1)}`;
		});

		const svg = document.createElementNS(SVG_NS, "svg");
		svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
		svg.setAttribute("width", String(w));
		svg.setAttribute("height", String(h));

		const poly = document.createElementNS(SVG_NS, "polyline");
		poly.setAttribute("fill", "none");
		poly.setAttribute("stroke", color);
		poly.setAttribute("stroke-width", "1.75");
		poly.setAttribute("stroke-linecap", "round");
		poly.setAttribute("stroke-linejoin", "round");
		poly.setAttribute("points", coords.join(" "));
		svg.appendChild(poly);
		container.appendChild(svg);
	}

	private renderGrowthChartSvg(
		container: HTMLElement,
		series: FollowerHistoryEntry[],
		accentColor: string
	): void {
		if (series.length === 0) {
			container.createDiv({ text: t("statsChartEmpty"), cls: "cs-chart-empty" });
			return;
		}

		const width = 720;
		const height = 210;
		const padL = 54;
		const padR = 20;
		const padT = 18;
		const padB = 30;
		const plotW = width - padL - padR;
		const plotH = height - padT - padB;

		const values = series.map((p) => p.count);
		const rawMin = Math.min(...values);
		const rawMax = Math.max(...values);
		let minY = rawMin;
		let maxY = rawMax;
		if (maxY === minY) {
			const padVal = Math.max(10, Math.round(maxY * 0.15));
			minY = Math.max(0, minY - padVal);
			maxY = maxY + padVal;
		} else {
			const margin = (maxY - minY) * 0.12;
			minY = Math.max(0, Math.floor(minY - margin));
			maxY = Math.ceil(maxY + margin);
		}
		const ySpan = maxY - minY || 1;

		const coords = series.map((pt, idx) => {
			const x =
				series.length === 1
					? padL + plotW / 2
					: padL + (idx / (series.length - 1)) * plotW;
			const y = padT + plotH - ((pt.count - minY) / ySpan) * plotH;
			return { x, y, pt };
		});

		const svg = document.createElementNS(SVG_NS, "svg");
		svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
		svg.classList.add("cs-chart-svg");

		const gradId = `cs-grad-${Math.random().toString(36).slice(2, 8)}`;
		const defs = document.createElementNS(SVG_NS, "defs");
		const grad = document.createElementNS(SVG_NS, "linearGradient");
		grad.setAttribute("id", gradId);
		grad.setAttribute("x1", "0");
		grad.setAttribute("y1", "0");
		grad.setAttribute("x2", "0");
		grad.setAttribute("y2", "1");
		const stop1 = document.createElementNS(SVG_NS, "stop");
		stop1.setAttribute("offset", "0%");
		stop1.setAttribute("stop-color", accentColor);
		stop1.setAttribute("stop-opacity", "0.28");
		const stop2 = document.createElementNS(SVG_NS, "stop");
		stop2.setAttribute("offset", "100%");
		stop2.setAttribute("stop-color", accentColor);
		stop2.setAttribute("stop-opacity", "0.0");
		grad.appendChild(stop1);
		grad.appendChild(stop2);
		defs.appendChild(grad);
		svg.appendChild(defs);

		// Horizontal gridlines & Y labels
		const ticks = 4;
		for (let i = 0; i <= ticks; i++) {
			const ratio = i / ticks;
			const y = padT + plotH - ratio * plotH;
			const val = Math.round(minY + ratio * ySpan);

			const line = document.createElementNS(SVG_NS, "line");
			line.setAttribute("x1", String(padL));
			line.setAttribute("y1", y.toFixed(1));
			line.setAttribute("x2", String(width - padR));
			line.setAttribute("y2", y.toFixed(1));
			line.classList.add("cs-chart-gridline");
			svg.appendChild(line);

			const lbl = document.createElementNS(SVG_NS, "text");
			lbl.setAttribute("x", String(padL - 8));
			lbl.setAttribute("y", (y + 3.5).toFixed(1));
			lbl.setAttribute("text-anchor", "end");
			lbl.classList.add("cs-chart-axis-label");
			lbl.textContent = formatCompactNumber(val);
			svg.appendChild(lbl);
		}

		// Monotone cubic Hermite spline path so the curve never overshoots
		if (coords.length >= 2) {
			const n = coords.length;
			const slopes: number[] = [];
			for (let i = 0; i < n - 1; i++) {
				const dx = coords[i + 1].x - coords[i].x || 1;
				slopes.push((coords[i + 1].y - coords[i].y) / dx);
			}
			const tangents: number[] = [slopes[0]];
			for (let i = 1; i < n - 1; i++) {
				if (slopes[i - 1] * slopes[i] <= 0) {
					tangents.push(0);
				} else {
					tangents.push((slopes[i - 1] + slopes[i]) / 2);
				}
			}
			tangents.push(slopes[n - 2]);

			let linePath = `M ${coords[0].x.toFixed(2)} ${coords[0].y.toFixed(2)}`;
			for (let i = 0; i < n - 1; i++) {
				const p0 = coords[i];
				const p1 = coords[i + 1];
				const dx = (p1.x - p0.x) / 3;
				const cp1x = p0.x + dx;
				const cp1y = Math.min(padT + plotH, Math.max(padT, p0.y + tangents[i] * dx));
				const cp2x = p1.x - dx;
				const cp2y = Math.min(padT + plotH, Math.max(padT, p1.y - tangents[i + 1] * dx));
				linePath += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(
					2
				)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
			}

			const areaPath = `${linePath} L ${coords[n - 1].x.toFixed(2)} ${(padT + plotH).toFixed(
				2
			)} L ${coords[0].x.toFixed(2)} ${(padT + plotH).toFixed(2)} Z`;

			const areaEl = document.createElementNS(SVG_NS, "path");
			areaEl.setAttribute("d", areaPath);
			areaEl.setAttribute("fill", `url(#${gradId})`);
			svg.appendChild(areaEl);

			const strokeEl = document.createElementNS(SVG_NS, "path");
			strokeEl.setAttribute("d", linePath);
			strokeEl.setAttribute("fill", "none");
			strokeEl.setAttribute("stroke", accentColor);
			strokeEl.setAttribute("stroke-width", "2.5");
			strokeEl.setAttribute("stroke-linecap", "round");
			strokeEl.setAttribute("stroke-linejoin", "round");
			svg.appendChild(strokeEl);
		}

		// X-axis labels (up to 6 evenly spaced)
		const maxXLabels = Math.min(6, coords.length);
		const labelIndices = new Set<number>();
		if (coords.length <= maxXLabels) {
			coords.forEach((_, idx) => labelIndices.add(idx));
		} else {
			for (let i = 0; i < maxXLabels; i++) {
				labelIndices.add(Math.round((i / (maxXLabels - 1)) * (coords.length - 1)));
			}
		}
		for (const idx of labelIndices) {
			const c = coords[idx];
			const xLbl = document.createElementNS(SVG_NS, "text");
			xLbl.setAttribute("x", c.x.toFixed(1));
			xLbl.setAttribute("y", String(height - 8));
			xLbl.setAttribute("text-anchor", "middle");
			xLbl.classList.add("cs-chart-axis-label");
			xLbl.textContent = formatShortDate(c.pt.date);
			svg.appendChild(xLbl);
		}

		// Crosshair & Tooltip
		const crosshair = document.createElementNS(SVG_NS, "line");
		crosshair.setAttribute("y1", String(padT));
		crosshair.setAttribute("y2", String(padT + plotH));
		crosshair.classList.add("cs-chart-crosshair", "cs-hidden");
		svg.appendChild(crosshair);

		const tooltip = container.createDiv({ cls: "cs-chart-tooltip cs-hidden" });

		coords.forEach((c, idx) => {
			const dot = document.createElementNS(SVG_NS, "circle");
			dot.setAttribute("cx", c.x.toFixed(1));
			dot.setAttribute("cy", c.y.toFixed(1));
			dot.setAttribute("r", coords.length === 1 ? "6" : "3.5");
			dot.setAttribute("fill", accentColor);
			dot.classList.add("cs-chart-point");
			svg.appendChild(dot);

			const hit = document.createElementNS(SVG_NS, "circle");
			hit.setAttribute("cx", c.x.toFixed(1));
			hit.setAttribute("cy", c.y.toFixed(1));
			hit.setAttribute("r", "15");
			hit.setAttribute("fill", "transparent");
			hit.classList.add("cs-chart-hit");

			hit.addEventListener("mouseenter", () => {
				dot.setAttribute("r", "6");
				crosshair.setAttribute("x1", c.x.toFixed(1));
				crosshair.setAttribute("x2", c.x.toFixed(1));
				crosshair.classList.remove("cs-hidden");

				tooltip.empty();
				tooltip.createDiv({ text: formatShortDate(c.pt.date), cls: "cs-chart-tooltip-date" });
				tooltip.createDiv({ text: formatFullNumber(c.pt.count), cls: "cs-chart-tooltip-val" });
				if (idx > 0) {
					const diff = c.pt.count - coords[idx - 1].pt.count;
					if (diff !== 0) {
						const sign = diff > 0 ? "+" : "";
						tooltip.createDiv({
							text: `${sign}${formatFullNumber(diff)}`,
							cls: `cs-chart-tooltip-delta ${diff > 0 ? "cs-delta-up" : "cs-delta-down"}`,
						});
					}
				}

				const pctX = (c.x / width) * 100;
				const pctY = (c.y / height) * 100;
				tooltip.style.left = `${Math.min(82, Math.max(18, pctX))}%`;
				tooltip.style.top = `${Math.max(8, pctY - 12)}%`;
				tooltip.removeClass("cs-hidden");
			});

			hit.addEventListener("mouseleave", () => {
				dot.setAttribute("r", coords.length === 1 ? "6" : "3.5");
				crosshair.classList.add("cs-hidden");
				tooltip.addClass("cs-hidden");
			});

			svg.appendChild(hit);
		});

		container.appendChild(svg);
		if (series.length === 1) {
			container.createDiv({ text: t("statsChartSinglePoint"), cls: "cs-chart-hint" });
		}
	}
}

// ─── COMPLETE CARD MODAL (PICK CHANNEL -> TABLAS) ───
class CompleteCardModal extends Modal {
	plugin: CreatorStudioPlugin;
	card: CreatorCard;
	selectedChannelId: string | null = null;

	constructor(app: App, plugin: CreatorStudioPlugin, card: CreatorCard) {
		super(app);
		this.plugin = plugin;
		this.card = card;
		if (this.plugin.settings.channels.length > 0) {
			this.selectedChannelId = this.plugin.settings.channels[0].id;
		}
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass("cs-modal");
		contentEl.addClass("cs-complete-modal");

		contentEl.createEl("h2", { text: t("completeModalTitle"), cls: "cs-modal-title" });

		const preview = contentEl.createDiv({ cls: "cs-complete-preview" });
		const modalBadge = preview.createSpan({ text: this.plugin.getFormatLabel(this.card.format) });
		applyBadgeStyle(modalBadge, this.plugin, this.card.format);
		preview.createSpan({ text: this.card.title, cls: "cs-complete-preview-title" });

		contentEl.createEl("p", {
			text: t("completeModalSubtitle"),
			cls: "cs-complete-subtitle",
		});

		const pillsHost = contentEl.createDiv({ cls: "cs-complete-channels" });
		const renderPills = () => {
			pillsHost.empty();
			for (const ch of this.plugin.settings.channels) {
				const isSel = this.selectedChannelId === ch.id;
				const pill = pillsHost.createEl("button", {
					cls: `cs-channel-pick-pill ${isSel ? "cs-selected" : ""}`,
				});
				const dot = pill.createSpan({ cls: "cs-channel-dot" });
				dot.style.backgroundColor = ch.color;
				pill.createSpan({ text: ch.name });
				pill.addEventListener("click", () => {
					this.selectedChannelId = ch.id;
					renderPills();
				});
			}
		};
		renderPills();

		const quickAddRow = contentEl.createDiv({ cls: "cs-complete-quick-add" });
		const newChInput = quickAddRow.createEl("input", {
			type: "text",
			placeholder: t("completeNewChannelPlaceholder"),
			cls: "cs-inline-input",
		});
		const createChBtn = quickAddRow.createEl("button", {
			text: t("completeCreateAndSelect"),
			cls: "cs-btn cs-btn-ghost cs-btn-sm",
		});
		const createAndPick = async () => {
			const name = newChInput.value.trim();
			if (!name) return null;
			const color = CHANNEL_COLORS[this.plugin.settings.channels.length % CHANNEL_COLORS.length];
			const newCh: CreatorChannel = {
				id: generateId("ch"),
				name,
				color,
				socials: createDefaultSocials(),
			};
			this.plugin.settings.channels.push(newCh);
			this.selectedChannelId = newCh.id;
			newChInput.value = "";
			await this.plugin.saveSettings();
			renderPills();
			return newCh;
		};
		createChBtn.addEventListener("click", () => void createAndPick());

		const footer = contentEl.createDiv({ cls: "cs-modal-footer" });
		footer.createDiv();
		const right = footer.createDiv({ cls: "cs-modal-footer-right" });
		const cancelBtn = right.createEl("button", {
			text: t("cancel"),
			cls: "cs-btn cs-btn-ghost",
		});
		cancelBtn.addEventListener("click", () => this.close());

		const confirmBtn = right.createEl("button", {
			text: t("confirmCompleteBtn"),
			cls: "cs-btn cs-btn-primary",
		});
		confirmBtn.addEventListener("click", () => {
			void (async () => {
				if (!this.selectedChannelId && newChInput.value.trim()) {
					await createAndPick();
				}
				const ch = this.plugin.settings.channels.find((c) => c.id === this.selectedChannelId);
				if (!ch) {
					new Notice(t("completeNoChannelNotice"));
					return;
				}
				this.plugin.settings.cards = this.plugin.settings.cards.filter((c) => c.id !== this.card.id);
				this.plugin.settings.publishedItems.unshift({
					id: generateId("pub"),
					channelId: ch.id,
					title: this.card.title,
					format: this.card.format,
					completedAt: Date.now(),
					views: "",
					likes: "",
					comments: "",
				});
				await this.plugin.saveSettings();
				this.plugin.refreshAllViews();
				new Notice(t("completedNotice", { channel: ch.name }));
				this.close();
			})();
		});
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

// ─── CARD DETAIL MODAL ───
class CardDetailModal extends Modal {
	plugin: CreatorStudioPlugin;
	card: CreatorCard;
	isNew: boolean;
	private draft: CreatorCard;

	constructor(app: App, plugin: CreatorStudioPlugin, card: CreatorCard, isNew: boolean) {
		super(app);
		this.plugin = plugin;
		this.card = card;
		this.isNew = isNew;
		this.draft = {
			...card,
			checklist: { ...card.checklist },
		};
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass("cs-modal");

		contentEl.createEl("h2", { text: t("modalTitle"), cls: "cs-modal-title" });

		new Setting(contentEl).setName(t("fieldTitle")).addText((text) =>
			text
				.setPlaceholder(t("cardTitlePlaceholder"))
				.setValue(this.draft.title)
				.onChange((val) => {
					this.draft.title = val;
				})
		);

		let stageSelectEl: HTMLSelectElement | null = null;
		const rebuildStageOptions = (format: ContentFormat) => {
			if (!stageSelectEl) return;
			const cols = this.plugin.getColumnsForFormat(format);
			stageSelectEl.empty();
			for (const col of cols) {
				stageSelectEl.createEl("option", { value: col.id, text: col.title });
			}
			if (!cols.some((c) => c.id === this.draft.columnId) && cols.length > 0) {
				this.draft.columnId = cols[0].id;
			}
			stageSelectEl.value = this.draft.columnId;
		};

		new Setting(contentEl).setName(t("fieldFormat")).addDropdown((dd) => {
			for (const b of this.plugin.getBoards()) {
				dd.addOption(b.id, b.title);
			}
			dd.setValue(this.draft.format);
			dd.onChange((val) => {
				this.draft.format = val;
				rebuildStageOptions(this.draft.format);
			});
		});

		new Setting(contentEl).setName(t("fieldColumn")).addDropdown((dd) => {
			stageSelectEl = dd.selectEl;
			rebuildStageOptions(this.draft.format);
			dd.onChange((val) => {
				this.draft.columnId = val;
			});
		});

		new Setting(contentEl).setName(t("fieldPriority")).addDropdown((dd) => {
			dd.addOption("High", t("priorityHigh"));
			dd.addOption("Medium", t("priorityMedium"));
			dd.addOption("Low", t("priorityLow"));
			dd.setValue(this.draft.priority);
			dd.onChange((val) => {
				this.draft.priority = val as CardPriority;
			});
		});

		new Setting(contentEl).setName(t("fieldDate")).addText((text) => {
			text.inputEl.type = "date";
			text.setValue(this.draft.targetDate);
			text.onChange((val) => {
				this.draft.targetDate = val;
			});
		});

		new Setting(contentEl).setName(t("fieldHook")).addTextArea((area) => {
			area.setPlaceholder(t("fieldHookPlaceholder"));
			area.setValue(this.draft.hookIdeas);
			area.inputEl.rows = 3;
			area.onChange((val) => {
				this.draft.hookIdeas = val;
			});
		});

		new Setting(contentEl).setName(t("fieldThumb")).addTextArea((area) => {
			area.setPlaceholder(t("fieldThumbPlaceholder"));
			area.setValue(this.draft.thumbnailNotes);
			area.inputEl.rows = 3;
			area.onChange((val) => {
				this.draft.thumbnailNotes = val;
			});
		});

		// Checklist Section
		const clSection = contentEl.createDiv({ cls: "cs-modal-checklist" });
		clSection.createEl("h4", { text: t("checklistTitle") });
		const clGrid = clSection.createDiv({ cls: "cs-checklist-grid" });

		const checkItems: Array<{ key: keyof PackagingChecklist; label: string }> = [
			{ key: "hook", label: t("checkHook") },
			{ key: "script", label: t("checkScript") },
			{ key: "recorded", label: t("checkRecorded") },
			{ key: "edited", label: t("checkEdited") },
			{ key: "thumbnail", label: t("checkThumbnail") },
			{ key: "ctrTitle", label: t("checkCtrTitle") },
		];

		for (const item of checkItems) {
			const row = clGrid.createEl("label", { cls: "cs-check-item" });
			const cb = row.createEl("input", { type: "checkbox" });
			cb.checked = this.draft.checklist[item.key];
			cb.addEventListener("change", () => {
				this.draft.checklist[item.key] = cb.checked;
			});
			row.createSpan({ text: item.label });
		}

		// Footer Buttons
		const footer = contentEl.createDiv({ cls: "cs-modal-footer" });

		const scriptBtn = footer.createEl("button", {
			text: this.draft.scriptPath ? `${t("openOrCreateScript")} (${t("scriptLinked")})` : t("openOrCreateScript"),
			cls: "cs-btn cs-btn-ghost",
		});
		scriptBtn.addEventListener("click", () => {
			void (async () => {
				const saved = await this.commitDraft();
				if (saved) {
					this.close();
					await this.plugin.openOrCreateScriptNote(saved);
				}
			})();
		});

		const rightBtns = footer.createDiv({ cls: "cs-modal-footer-right" });
		if (!this.isNew) {
			const deleteBtn = rightBtns.createEl("button", {
				text: t("deleteCard"),
				cls: "cs-btn cs-btn-danger",
			});
			deleteBtn.addEventListener("click", () => {
				void (async () => {
					this.plugin.settings.cards = this.plugin.settings.cards.filter((c) => c.id !== this.card.id);
					await this.plugin.saveSettings();
					this.plugin.refreshAllViews();
					new Notice(t("deletedNotice"));
					this.close();
				})();
			});
		}

		const saveBtn = rightBtns.createEl("button", {
			text: t("save"),
			cls: "cs-btn cs-btn-primary",
		});
		saveBtn.addEventListener("click", () => {
			void (async () => {
				const saved = await this.commitDraft();
				if (saved) {
					this.close();
				}
			})();
		});
	}

	private async commitDraft(): Promise<CreatorCard | null> {
		const title = this.draft.title.trim();
		if (!title) return null;

		if (this.isNew) {
			const created: CreatorCard = { ...this.draft, title };
			this.plugin.settings.cards.push(created);
			await this.plugin.saveSettings();
			this.plugin.refreshAllViews();
			return created;
		} else {
			Object.assign(this.card, { ...this.draft, title });
			await this.plugin.saveSettings();
			this.plugin.refreshAllViews();
			return this.card;
		}
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

// ─── KANBAN MARKDOWN IMPORT MODAL ───
class KanbanImportModal extends FuzzySuggestModal<TFile> {
	plugin: CreatorStudioPlugin;

	constructor(app: App, plugin: CreatorStudioPlugin) {
		super(app);
		this.plugin = plugin;
		this.setPlaceholder(t("importModalPlaceholder"));
	}

	getItems(): TFile[] {
		return this.app.vault.getMarkdownFiles();
	}

	getItemText(file: TFile): string {
		return file.path;
	}

	onChooseItem(file: TFile): void {
		void this.plugin.importFromKanbanMarkdown(file).then((count) => {
			if (count > 0) {
				new Notice(t("importSuccess", { count, file: file.basename }));
			} else {
				new Notice(t("importNone", { file: file.basename }));
			}
		});
	}
}

// ─── SETTINGS TAB ───
class CreatorStudioSettingTab extends PluginSettingTab {
	plugin: CreatorStudioPlugin;

	constructor(app: App, plugin: CreatorStudioPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl).setName(t("settingsHeading")).setHeading();

		new Setting(containerEl)
			.setName(t("settingsFolderName"))
			.setDesc(t("settingsFolderDesc"))
			.addText((text) =>
				text
					.setPlaceholder("Scripts")
					.setValue(this.plugin.settings.scriptsFolder)
					.onChange((value) => {
						void (async () => {
							this.plugin.settings.scriptsFolder = value.trim() || "Scripts";
							await this.plugin.saveSettings();
						})();
					})
			);

		new Setting(containerEl)
			.setName(t("settingsTemplateName"))
			.setDesc(t("settingsTemplateDesc"))
			.addButton((btn) =>
				btn.setButtonText(t("settingsApplyDefaultTemplate")).onClick(() => {
					void (async () => {
						this.plugin.settings.boards = createDefaultBoards();
						this.plugin.remapOrphanedCards();
						await this.plugin.saveSettings();
						this.plugin.refreshAllViews();
						new Notice(t("settingsTemplateApplied"));
						this.display();
					})();
				})
			);

		new Setting(containerEl)
			.setName(t("settingsBoardsHeading"))
			.setDesc(t("settingsBoardsDesc"))
			.setHeading();

		const boards = this.plugin.getBoards();
		boards.forEach((board, bIndex) => {
			const card = containerEl.createDiv({ cls: "cs-settings-board-card" });

			const boardHeader = new Setting(card)
				.setName(`#${bIndex + 1}`)
				.addText((text) =>
					text
						.setPlaceholder(t("settingsBoardTitlePlaceholder"))
						.setValue(board.title)
						.onChange((val) => {
							void (async () => {
								board.title = val.trim() || board.title;
								await this.plugin.saveSettings();
								this.plugin.refreshAllViews();
							})();
						})
				);

			if (boards.length > 1) {
				boardHeader.addExtraButton((btn) =>
					btn
						.setIcon("trash")
						.setTooltip(t("settingsBoardRemoved"))
						.onClick(() => {
							void (async () => {
								const fallbackBoard = boards.find((b) => b.id !== board.id);
								if (fallbackBoard) {
									const fallbackColId = fallbackBoard.columns[0]?.id;
									this.plugin.settings.cards.forEach((c) => {
										if (c.format === board.id) {
											c.format = fallbackBoard.id;
											if (fallbackColId) c.columnId = fallbackColId;
										}
									});
								}
								boards.splice(bIndex, 1);
								await this.plugin.saveSettings();
								this.plugin.refreshAllViews();
								this.display();
							})();
						})
				);
			}

			board.columns.forEach((col, cIndex) => {
				const colSetting = new Setting(card).setName(`  ${cIndex + 1}.`);
				colSetting.addText((text) =>
					text.setValue(col.title).onChange((val) => {
						void (async () => {
							col.title = val.trim() || col.title;
							await this.plugin.saveSettings();
							this.plugin.refreshAllViews();
						})();
					})
				);

				if (board.columns.length > 1) {
					colSetting.addExtraButton((btn) =>
						btn
							.setIcon("trash")
							.setTooltip(t("settingsColRemoved"))
							.onClick(() => {
								void (async () => {
									const fallbackId = board.columns.find((c) => c.id !== col.id)?.id;
									if (fallbackId) {
										this.plugin.settings.cards.forEach((c) => {
											if (c.format === board.id && c.columnId === col.id) {
												c.columnId = fallbackId;
											}
										});
									}
									board.columns.splice(cIndex, 1);
									await this.plugin.saveSettings();
									this.plugin.refreshAllViews();
									this.display();
								})();
							})
					);
				}
			});

			let newColTitle = "";
			new Setting(card)
				.setName(t("settingsAddColumn"))
				.addText((text) =>
					text.setPlaceholder(t("settingsNewColPlaceholder")).onChange((val) => {
						newColTitle = val;
					})
				)
				.addButton((btn) =>
					btn.setButtonText(t("settingsAddColumn")).onClick(() => {
						void (async () => {
							const trimmed = newColTitle.trim();
							if (!trimmed) return;
							board.columns.push({
								id: generateId("col"),
								title: trimmed,
							});
							await this.plugin.saveSettings();
							this.plugin.refreshAllViews();
							this.display();
						})();
					})
				);
		});

		let newBoardTitle = "";
		new Setting(containerEl)
			.setName(t("settingsAddBoard"))
			.addText((text) =>
				text.setPlaceholder(t("settingsNewBoardPlaceholder")).onChange((val) => {
					newBoardTitle = val;
				})
			)
			.addButton((btn) =>
				btn
					.setButtonText(t("settingsAddBoard"))
					.setCta()
					.onClick(() => {
						void (async () => {
							const trimmed = newBoardTitle.trim();
							if (!trimmed) return;
							const newId = generateId("board");
							const color = CHANNEL_COLORS[boards.length % CHANNEL_COLORS.length];
							boards.push({
								id: newId,
								title: trimmed,
								color,
								columns: [
									{ id: generateId("col"), title: t("colScript") },
									{ id: generateId("col"), title: t("colEdit") },
									{ id: generateId("col"), title: t("colPackage") },
								],
							});
							await this.plugin.saveSettings();
							this.plugin.refreshAllViews();
							new Notice(t("settingsBoardAdded"));
							this.display();
						})();
					})
			);
	}
}

// ─── ADD SOCIAL NETWORK MODAL (STATS) ───
class AddSocialModal extends Modal {
	plugin: CreatorStudioPlugin;
	channel: CreatorChannel;
	private nameValue = "";
	private selectedColor = SOCIAL_COLOR_SWATCHES[0];
	private initialFollowersRaw = "";

	constructor(app: App, plugin: CreatorStudioPlugin, channel: CreatorChannel) {
		super(app);
		this.plugin = plugin;
		this.channel = channel;
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass("cs-modal");

		contentEl.createEl("h2", { text: t("addSocialTitle"), cls: "cs-modal-title" });

		// Quick presets
		const presetsWrap = contentEl.createDiv({ cls: "cs-modal-presets-wrap" });
		presetsWrap.createDiv({ text: t("addSocialPresets"), cls: "cs-modal-sublabel" });
		const presetRow = presetsWrap.createDiv({ cls: "cs-preset-chips" });

		let nameInputEl: HTMLInputElement | null = null;
		const swatchEls: HTMLElement[] = [];

		const highlightSwatch = (color: string) => {
			this.selectedColor = color;
			swatchEls.forEach((el) => {
				if (el.dataset.color === color) {
					el.addClass("cs-selected");
				} else {
					el.removeClass("cs-selected");
				}
			});
		};

		for (const preset of CUSTOM_SOCIAL_PRESETS) {
			const chip = presetRow.createEl("button", {
				text: preset.name,
				cls: "cs-filter-chip",
			});
			chip.addEventListener("click", () => {
				this.nameValue = preset.name;
				if (nameInputEl) {
					nameInputEl.value = preset.name;
				}
				highlightSwatch(preset.color);
			});
		}

		new Setting(contentEl).setName(t("addSocialName")).addText((text) => {
			nameInputEl = text.inputEl;
			text
				.setPlaceholder(t("addSocialNamePlaceholder"))
				.setValue(this.nameValue)
				.onChange((val) => {
					this.nameValue = val;
				});
		});

		const colorSetting = new Setting(contentEl).setName(t("addSocialColor"));
		const swatchesWrap = colorSetting.controlEl.createDiv({ cls: "cs-color-swatches" });
		for (const color of SOCIAL_COLOR_SWATCHES) {
			const sw = swatchesWrap.createEl("button", {
				cls: `cs-color-swatch ${this.selectedColor === color ? "cs-selected" : ""}`,
				attr: { "aria-label": color },
			});
			sw.dataset.color = color;
			sw.style.backgroundColor = color;
			sw.addEventListener("click", () => highlightSwatch(color));
			swatchEls.push(sw);
		}

		new Setting(contentEl).setName(t("addSocialInitial")).addText((text) =>
			text
				.setPlaceholder("0")
				.setValue(this.initialFollowersRaw)
				.onChange((val) => {
					this.initialFollowersRaw = val;
				})
		);

		const footer = contentEl.createDiv({ cls: "cs-modal-footer" });
		footer.createDiv();
		const right = footer.createDiv({ cls: "cs-modal-footer-right" });
		const cancelBtn = right.createEl("button", {
			text: t("cancel"),
			cls: "cs-btn cs-btn-ghost",
		});
		cancelBtn.addEventListener("click", () => this.close());

		const saveBtn = right.createEl("button", {
			text: t("addSocialSubmit"),
			cls: "cs-btn cs-btn-primary",
		});
		saveBtn.addEventListener("click", () => {
			void (async () => {
				const name = this.nameValue.trim();
				if (!name) {
					new Notice(t("addSocialNameRequired"));
					return;
				}
				let initialCount = 0;
				if (this.initialFollowersRaw.trim()) {
					const parsed = parseFollowerInput(this.initialFollowersRaw);
					if (parsed === null) {
						new Notice(t("addSocialInvalidCount"));
						return;
					}
					initialCount = parsed;
				}
				ensureChannelSocials(this.channel);
				const newSoc: SocialAccount = {
					id: generateId("soc"),
					platformKey: "custom",
					name,
					color: this.selectedColor,
					followers: initialCount,
					history: initialCount > 0 ? [{ date: getTodayDateKey(), count: initialCount }] : [],
					isDefault: false,
				};
				this.channel.socials!.push(newSoc);
				await this.plugin.saveSettings();
				this.plugin.refreshAllViews();
				new Notice(t("statsSocialAdded", { name }));
				this.close();
			})();
		});
	}

	onClose(): void {
		this.contentEl.empty();
	}
}

// ─── SOCIAL FOLLOWER HISTORY MODAL (STATS) ───
class SocialHistoryModal extends Modal {
	plugin: CreatorStudioPlugin;
	channel: CreatorChannel;
	selectedSocialId: string;
	private listHostEl: HTMLElement | null = null;

	constructor(
		app: App,
		plugin: CreatorStudioPlugin,
		channel: CreatorChannel,
		initialSocialId?: string
	) {
		super(app);
		this.plugin = plugin;
		this.channel = channel;
		ensureChannelSocials(channel);
		const socials = channel.socials || [];
		this.selectedSocialId =
			initialSocialId && socials.some((s) => s.id === initialSocialId)
				? initialSocialId
				: socials[0]?.id || "";
	}

	onOpen(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass("cs-modal");
		contentEl.addClass("cs-history-modal");

		contentEl.createEl("h2", {
			text: `${t("historyModalTitle")} · ${this.channel.name}`,
			cls: "cs-modal-title",
		});

		const socials = this.channel.socials || [];
		if (socials.length === 0) {
			contentEl.createDiv({ text: t("historyEmpty"), cls: "cs-empty-slot" });
			return;
		}

		new Setting(contentEl).setName(t("historySelectNetwork")).addDropdown((dd) => {
			for (const s of socials) {
				dd.addOption(s.id, s.name);
			}
			dd.setValue(this.selectedSocialId);
			dd.onChange((val) => {
				this.selectedSocialId = val;
				this.renderHistoryList();
			});
		});

		// Add / update date entry row
		const formCard = contentEl.createDiv({ cls: "cs-history-form" });
		const dateInput = formCard.createEl("input", {
			type: "date",
			cls: "cs-inline-input cs-history-date-input",
		});
		dateInput.value = getTodayDateKey();

		const countInput = formCard.createEl("input", {
			type: "text",
			placeholder: t("historyCount"),
			cls: "cs-inline-input",
		});

		const saveBtn = formCard.createEl("button", {
			text: t("historySaveBtn"),
			cls: "cs-btn cs-btn-primary cs-btn-sm",
		});

		const submitEntry = async () => {
			const soc = (this.channel.socials || []).find((s) => s.id === this.selectedSocialId);
			if (!soc) return;
			const dateVal = dateInput.value.trim();
			if (!/^\d{4}-\d{2}-\d{2}$/.test(dateVal)) return;
			const parsed = parseFollowerInput(countInput.value);
			if (parsed === null) {
				new Notice(t("addSocialInvalidCount"));
				return;
			}
			upsertFollowerHistory(soc, dateVal, parsed);
			countInput.value = "";
			await this.plugin.saveSettings();
			this.plugin.refreshAllViews();
			this.renderHistoryList();
			new Notice(t("statsHistorySaved"));
		};

		saveBtn.addEventListener("click", () => void submitEntry());
		countInput.addEventListener("keydown", (e) => {
			if (e.key === "Enter") {
				e.preventDefault();
				void submitEntry();
			}
		});

		this.listHostEl = contentEl.createDiv({ cls: "cs-history-list" });
		this.renderHistoryList();
	}

	private renderHistoryList(): void {
		const host = this.listHostEl;
		if (!host) return;
		host.empty();

		const soc = (this.channel.socials || []).find((s) => s.id === this.selectedSocialId);
		const hist = [...(soc?.history || [])].sort((a, b) => a.date.localeCompare(b.date));
		if (!soc || hist.length === 0) {
			host.createDiv({ text: t("historyEmpty"), cls: "cs-empty-slot" });
			return;
		}

		// Show newest first while computing delta against chronological predecessor
		for (let i = hist.length - 1; i >= 0; i--) {
			const entry = hist[i];
			const prev = i > 0 ? hist[i - 1] : null;
			const row = host.createDiv({ cls: "cs-history-row" });

			row.createSpan({ text: formatShortDate(entry.date), cls: "cs-history-row-date" });
			row.createSpan({ text: entry.date, cls: "cs-history-row-iso" });
			row.createSpan({ text: formatFullNumber(entry.count), cls: "cs-history-row-count" });

			if (prev) {
				const diff = entry.count - prev.count;
				if (diff !== 0) {
					const sign = diff > 0 ? "+" : "";
					row.createSpan({
						text: `${sign}${formatCompactNumber(diff)}`,
						cls: `cs-delta-pill cs-delta-sm ${diff > 0 ? "cs-delta-up" : "cs-delta-down"}`,
					});
				}
			}

			const delBtn = row.createEl("button", {
				cls: "cs-icon-btn cs-icon-btn-danger",
				attr: { "aria-label": t("historyDeleteEntry"), title: t("historyDeleteEntry") },
			});
			setIcon(delBtn, "trash-2");
			delBtn.addEventListener("click", () => {
				void (async () => {
					removeFollowerHistory(soc, entry.date);
					await this.plugin.saveSettings();
					this.plugin.refreshAllViews();
					this.renderHistoryList();
				})();
			});
		}
	}

	onClose(): void {
		this.contentEl.empty();
	}
}
