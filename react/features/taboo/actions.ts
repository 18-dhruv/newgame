// @ts-expect-error
import VideoLayout from '../../../modules/UI/videolayout/VideoLayout';
import { IStore } from '../app/types';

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


/**
 * Toggles the taboo panel.
 *
 * @returns {Function}
 */
export function toggleTabooPanel() {
    return (dispatch: IStore['dispatch'], getState: IStore['getState']) => {
        const { isOpen } = getState()['features/taboo'];

        dispatch(isOpen ? closeTabooPanel() : openTabooPanel());
        VideoLayout.onResize();
    };
}
