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
		viewsPlaceholder: "Views",
		likesPlaceholder: "Likes",
		commentsPlaceholder: "Comments",
		deleteEntry: "Delete entry",
		deleteChannel: "Delete channel",
		confirmCompleteBtn: "Complete & Upload",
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
		viewsPlaceholder: "Views",
		likesPlaceholder: "Likes",
		commentsPlaceholder: "Coments",
		deleteEntry: "Eliminar registro",
		deleteChannel: "Eliminar canal",
		confirmCompleteBtn: "Completar",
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
export type StudioSection = "kanban" | "planning" | "tables";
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

export interface CreatorChannel {
	id: string;
	name: string;
	color: string;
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

	// ─── SUB-SECTION: TABLAS (CANALES + HISTORIAL ENUMERADO) ───
	private renderTables(board: HTMLElement): void {
		const layout = board.createDiv({ cls: "cs-tables-layout" });

		// Left: Channels panel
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
			};
			this.plugin.settings.channels.push(newCh);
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
		const allBtn = chList.createDiv({
			cls: `cs-channel-item ${this.selectedChannelId === "all" ? "cs-active" : ""}`,
		});
		allBtn.createSpan({ text: t("allChannels"), cls: "cs-channel-name" });
		allBtn.createSpan({
			text: String(this.plugin.settings.publishedItems.length),
			cls: "cs-column-count",
		});
		allBtn.addEventListener("click", () => {
			this.selectedChannelId = "all";
			this.renderBoard();
		});

		for (const ch of this.plugin.settings.channels) {
			const chCount = this.plugin.settings.publishedItems.filter((p) => p.channelId === ch.id).length;
			const row = chList.createDiv({
				cls: `cs-channel-item ${this.selectedChannelId === ch.id ? "cs-active" : ""}`,
			});
			const left = row.createDiv({ cls: "cs-channel-item-left" });
			const dot = left.createSpan({ cls: "cs-channel-dot" });
			dot.style.backgroundColor = ch.color;
			left.createSpan({ text: ch.name, cls: "cs-channel-name" });

			const right = row.createDiv({ cls: "cs-channel-item-right" });
			right.createSpan({ text: String(chCount), cls: "cs-column-count" });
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
				}
				void this.plugin.saveSettings().then(() => this.renderBoard());
			});

			row.addEventListener("click", () => {
				this.selectedChannelId = ch.id;
				this.renderBoard();
			});
		}

		// Right: Numbered list of uploaded/completed items
		const pubPanel = layout.createDiv({ cls: "cs-published-panel" });
		const pubHeader = pubPanel.createDiv({ cls: "cs-published-header" });
		const activeChannel =
			this.selectedChannelId === "all"
				? null
				: this.plugin.settings.channels.find((c) => c.id === this.selectedChannelId);
		pubHeader.createEl("h3", {
			text: activeChannel ? `${t("publishedTitle")} · ${activeChannel.name}` : t("publishedTitle"),
			cls: "cs-panel-title",
		});

		const filtered = this.plugin.settings.publishedItems
			.filter((item) => this.selectedChannelId === "all" || item.channelId === this.selectedChannelId)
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
			const newCh: CreatorChannel = { id: generateId("ch"), name, color };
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
