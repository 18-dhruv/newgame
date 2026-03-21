import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyles } from 'tss-react/mui';

import { IReduxState } from '../../app/types';
import { IconCloseLarge } from '../../base/icons/svg';
import ClickableIcon from '../../base/ui/components/web/ClickableIcon';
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

            '@media (max-width: 580px)': {
                height: '100dvh',
                left: 0,
                position: 'fixed',
                right: 0,
                top: 0,
                width: '100%'
            }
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
 * Placeholder taboo panel.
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

    return (
        <div
            className = { classes.tabooPanel }
            id = 'taboo-panel'>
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
        </div>
    );
}

export default TabooPanel;
