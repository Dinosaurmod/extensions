import PropTypes from 'prop-types';
import React from 'react';
import {injectIntl} from 'react-intl';

import GUIComponent from '../components/gui/gui.jsx';

class GUI extends React.Component {
    render () {
        const {
            intl,
            ...props
        } = this.props;
        return (
            <GUIComponent
                intl={intl}
                {...props}
            />
        );
    }
}

GUI.propTypes = {
    intl: PropTypes.object
};

export default injectIntl(GUI);
