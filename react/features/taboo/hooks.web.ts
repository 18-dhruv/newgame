import TabooButton from './components/TabooButton';

const taboo = {
    key: 'taboo',
    Content: TabooButton,
    group: 2
};

/**
 * A hook that returns the taboo button.
 *
 * @returns {Object}
 */
export function useTabooButton() {
    return taboo;
}
