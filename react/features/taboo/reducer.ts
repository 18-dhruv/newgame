import ReducerRegistry from '../base/redux/ReducerRegistry';

import { CLOSE_TABOO_PANEL, ITabooState, OPEN_TABOO_PANEL, TabooAction } from './types';

export type { ITabooState };

const DEFAULT_STATE: ITabooState = {
    isOpen: false
};

ReducerRegistry.register<ITabooState>('features/taboo', (state = DEFAULT_STATE, action: TabooAction): ITabooState => {
    switch (action.type) {
    case OPEN_TABOO_PANEL:
        return {
            ...state,
            isOpen: true
        };

    case CLOSE_TABOO_PANEL:
        return {
            ...state,
            isOpen: false
        };

    default:
        return state;
    }
});
