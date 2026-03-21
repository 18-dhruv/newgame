import {
    CLOSE_TABOO_PANEL,
    ICloseTabooPanelAction,
    IOpenTabooPanelAction,
    OPEN_TABOO_PANEL
} from './types';

/**
 * Opens the taboo panel.
 *
 * @returns {IOpenTabooPanelAction}
 */
export function openTabooPanel(): IOpenTabooPanelAction {
    return {
        type: OPEN_TABOO_PANEL
    };
}

/**
 * Closes the taboo panel.
 *
 * @returns {ICloseTabooPanelAction}
 */
export function closeTabooPanel(): ICloseTabooPanelAction {
    return {
        type: CLOSE_TABOO_PANEL
    };
}
