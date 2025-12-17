import React from 'react';

export type WithThemeProps = {
    theme: 'light' | 'dark';
};

export function WithTheme<P extends WithThemeProps> (
    Component: React.ComponentType<P>): React.FC<Omit<P, 'theme'>> {
        const WrappedComponent: React.FC<Omit<P, 'theme'>> = (props) => {
            const { theme, ...otherProps } = props as P;
            return <Component theme={theme} {...otherProps} />;
        }
        WrappedComponent.displayName = `withTheme(${Component.displayName || Component.name || 'Component'})`;
    return WrappedComponent;
    }