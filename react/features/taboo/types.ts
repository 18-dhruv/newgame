export const OPEN_TABOO_PANEL = 'OPEN_TABOO_PANEL';
export const CLOSE_TABOO_PANEL = 'CLOSE_TABOO_PANEL';

/**
 * The state of the taboo feature.
 */
export interface ITabooState {

    /**
     * Whether the taboo panel is currently open.
     */
    isOpen: boolean;
}

/**
 * Action for opening the taboo panel.
 */
export interface IOpenTabooPanelAction {
    type: typeof OPEN_TABOO_PANEL;
}

/**
 * Action for closing the taboo panel.
 */
export interface ICloseTabooPanelAction {
    type: typeof CLOSE_TABOO_PANEL;
}

/**
 * Union of taboo feature actions.
 */
export type TabooAction = IOpenTabooPanelAction | ICloseTabooPanelAction;
