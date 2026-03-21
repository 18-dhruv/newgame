import { connect } from 'react-redux';

import { IReduxState } from '../../app/types';
import { translate } from '../../base/i18n/functions';
import { IconDotsHorizontal } from '../../base/icons/svg';
import AbstractButton, { IProps as AbstractButtonProps } from '../../base/toolbox/components/AbstractButton';
import { closeOverflowMenuIfOpen } from '../../toolbox/actions.web';
import { closeTabooPanel, openTabooPanel } from '../actions';

interface IProps extends AbstractButtonProps {
    _isOpen: boolean;
}

/**
 * Toolbar button that toggles the taboo panel.
 */
class TabooButton extends AbstractButton<IProps> {
    override accessibilityLabel = 'Taboo';
    override toggledAccessibilityLabel = 'Hide Taboo';
    override icon = IconDotsHorizontal;
    override label = 'Taboo';
    override toggledLabel = 'Taboo';
    override tooltip = 'Taboo';
    override toggledTooltip = 'Hide Taboo';

    /**
     * Indicates whether this button is toggled.
     *
     * @returns {boolean}
     */
    override _isToggled() {
        return this.props._isOpen;
    }

    /**
     * Handles clicking the button.
     *
     * @returns {void}
     */
    override _handleClick() {
        const { dispatch } = this.props;

        dispatch(closeOverflowMenuIfOpen());
        dispatch(this.props._isOpen ? closeTabooPanel() : openTabooPanel());
    }
}

function mapStateToProps(state: IReduxState) {
    return {
        _isOpen: state['features/taboo'].isOpen
    };
}

export default translate(connect(mapStateToProps)(TabooButton));
