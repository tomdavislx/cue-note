interface ToolbarProps {
    buttonPosition?: 'left' | 'right';
    onTriggerDisconnect?: () => void;
    onTriggerExportNotes?: () => void;
    title: string;
}

const TitleBar = ({
    buttonPosition = 'left',
    onTriggerDisconnect,
    onTriggerExportNotes,
    title,
}: ToolbarProps) => {
    const buttonStyle =
        'inline-flex items-center px-2 text-sm text-neutral-500 hover:text-neutral-200 app-region-no-drag';

    const buttons = (
        <>
            {onTriggerExportNotes && (
                <button
                    type='button'
                    className={buttonStyle}
                    onClick={() => onTriggerExportNotes()}
                >
                    Export CSV
                </button>
            )}
            {onTriggerDisconnect && (
                <button
                    type='button'
                    className={buttonStyle}
                    onClick={() => onTriggerDisconnect()}
                >
                    Disconnect
                </button>
            )}
        </>
    );

    return (
        <nav className='flex items-center justify-between mx-auto h-full app-region-drag px-2'>
            <div className='grow shrink-0 basis-40'>
                {buttonPosition === 'left' && buttons}
            </div>
            <span className='text-center whitespace-nowrap truncate'>
                {title}
            </span>
            <span className='grow shrink-0 basis-40 inline-flex justify-end'>
                {buttonPosition === 'right' && buttons}
            </span>
        </nav>
    );
};

export default TitleBar;
