import type { ComponentPropsWithoutRef } from 'react';

export function IconButton(props: ComponentPropsWithoutRef<'button'>) {
    return (
        <button type="button" className="ui-icon-button" {...props} />
    );
}