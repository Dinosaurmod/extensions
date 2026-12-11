import React from 'react';

import IntlMenuBar from '../components/menu-bar/menu-bar.jsx';

class MenuBar extends React.Component {
    render () {
        const {
            ...props
        } = this.props;
        return (
            <IntlMenuBar
                {...props}
            />
        );
    }
}

export default MenuBar;
