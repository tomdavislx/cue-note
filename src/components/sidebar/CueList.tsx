import { Cue, TargetNumber } from 'eos-console';
import { useEffect, useRef, useState } from 'react';
import CueListItem from './CueListItem';

interface CueListProps {
    activeCueNumber?: TargetNumber | null;
    cues: Cue[];
    editingCueNumber?: TargetNumber | null;
    focusCueNumber?: TargetNumber | null;
    showParts?: boolean;
    onTriggerClearCue?: (cueNumber: TargetNumber) => void;
    onTriggerEditCue?: (cueNumber: TargetNumber) => void;
    onTriggerGoToCue?: (cueNumber: TargetNumber) => void;
}

function CueList({
    activeCueNumber,
    cues,
    editingCueNumber,
    focusCueNumber,
    showParts = false,
    onTriggerClearCue,
    onTriggerEditCue,
    onTriggerGoToCue,
}: CueListProps) {
    const [notedOnly, setNotedOnly] = useState(false);

    if (!showParts) {
        cues = cues.filter((cue) => cue.cuePartIndex === null);
    }

    const notedCount = cues.filter((cue) => !!cue.notes?.trim()).length;

    if (notedOnly) {
        // Keep the cue being edited visible even if its note is empty
        cues = cues.filter(
            (cue) =>
                !!cue.notes?.trim() ||
                (!!editingCueNumber && cue.targetNumber === editingCueNumber),
        );
    }

    const containerRef = useRef<HTMLDivElement>(null);

    // Tracks the filter state at the last scroll, so toggling it jumps
    // straight to the focused cue instead of animating across the list
    const lastNotedOnlyRef = useRef(notedOnly);

    const scrollToCue = (cueNumber: TargetNumber, instant = false) => {
        if (!containerRef.current) {
            return;
        }

        const cueIndex = cues.findIndex((cue) => cue.targetNumber === cueNumber);

        if (cueIndex === -1) {
            return;
        }

        const el = containerRef.current?.children[cueIndex] as HTMLElement;

        if (!el) {
            return;
        }

        const top =
            el.offsetTop -
            containerRef.current.offsetTop -
            containerRef.current.clientHeight / 4;

        containerRef.current?.scrollTo({
            top,
            behavior: instant ? 'auto' : 'smooth',
        });
    };

    useEffect(() => {
        const filterToggled = lastNotedOnlyRef.current !== notedOnly;
        lastNotedOnlyRef.current = notedOnly;

        if (focusCueNumber) {
            scrollToCue(focusCueNumber, filterToggled);
        }
    }, [focusCueNumber, cues, notedOnly]);

    const cueComponents = cues.map((cue, i) => (
        <CueListItem
            key={i}
            cue={cue}
            active={!!activeCueNumber && cue.targetNumber === activeCueNumber}
            editing={!!editingCueNumber && cue.targetNumber === editingCueNumber}
            onTriggerClear={
                onTriggerClearCue && (() => onTriggerClearCue(cue.targetNumber))
            }
            onTriggerEdit={
                onTriggerEditCue && (() => onTriggerEditCue(cue.targetNumber))
            }
            onTriggerGoTo={
                onTriggerGoToCue && (() => onTriggerGoToCue(cue.targetNumber))
            }
        />
    ));

    return (
        <div className='flex max-h-full min-w-full max-w-full flex-col gap-2'>
            <button
                className={`shrink-0 px-3 py-1 text-sm ${
                    notedOnly ? 'bg-neutral-600' : 'bg-neutral-900'
                }`}
                aria-pressed={notedOnly}
                onClick={() => setNotedOnly(!notedOnly)}
            >
                Show Notes Only ({notedCount})
            </button>
            <div
                className='scrollbar-hidden min-h-0 grow overflow-y-scroll'
                ref={containerRef}
            >
                {cueComponents}
            </div>
        </div>
    );
}

export default CueList;
