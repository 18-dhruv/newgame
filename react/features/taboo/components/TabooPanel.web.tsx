import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyles } from 'tss-react/mui';

import { IReduxState } from '../../app/types';
import { isMobileBrowser } from '../../base/environment/utils';
import { IconCloseLarge } from '../../base/icons/svg';
import ClickableIcon from '../../base/ui/components/web/ClickableIcon';
import Drawer from '../../toolbox/components/web/Drawer';
import { closeTabooPanel } from '../actions';

const useStyles = makeStyles()(theme => {
    return {
        tabooPanel: {
            backgroundColor: theme.palette.participantsPaneBackground,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
            height: '100%',
            position: 'relative',
            width: '315px',
            zIndex: 1
        },

        drawerPanel: {
            minHeight: '30dvh'
        },

        header: {
            alignItems: 'center',
            boxSizing: 'border-box',
            display: 'flex',
            height: '60px',
            justifyContent: 'space-between',
            padding: theme.spacing(0, 4)
        },

        title: {
            color: theme.palette.text01,
            fontSize: '16px',
            fontWeight: 600
        },

        content: {
            color: theme.palette.text01,
            padding: theme.spacing(0, 4, 4)
        }
    };
});

/**
 * Web taboo panel component.
 *
 * @returns {React.ReactElement | null}
 */
function TabooPanel() {
    const dispatch = useDispatch();
    const isOpen = useSelector((state: IReduxState) => state['features/taboo'].isOpen);
    const { classes } = useStyles();

    const onClose = useCallback(() => {
        dispatch(closeTabooPanel());
    }, [ dispatch ]);

    if (!isOpen) {
        return null;
    }

    const panelContent = (
        <>
            <div className = { classes.header }>
                <span className = { classes.title }>
                    Taboo
                </span>
                <ClickableIcon
                    accessibilityLabel = 'Close Taboo'
                    icon = { IconCloseLarge }
                    onClick = { onClose } />
            </div>
            <div className = { classes.content }>
                Taboo panel
            </div>
        </>
    );

    if (isMobileBrowser()) {
        return (
            <Drawer
                className = { classes.drawerPanel }
                isOpen = { isOpen }
                onClose = { onClose }>
                { panelContent }
            </Drawer>
        );
    }

    return (
        <div
            className = { classes.tabooPanel }
            id = 'taboo-panel'>
            { panelContent }
        </div>
    );
}

export default TabooPanel;
