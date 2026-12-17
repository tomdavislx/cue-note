import { Cue } from 'eos-console';

const escapeCsvField = (value: string) =>
    /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;

const formatCueNumber = (cue: Cue) =>
    cue.cuePartIndex !== null
        ? `${cue.targetNumber} P${cue.cuePartIndex}`
        : `${cue.targetNumber}`;

/** Builds a CSV of cues that have notes: Cue Number, Cue Label, Note */
export const buildNotesCsv = (cues: Cue[]) => {
    const rows = [['Cue Number', 'Cue Label', 'Note']];

    for (const cue of cues) {
        if (cue.notes?.trim()) {
            rows.push([formatCueNumber(cue), cue.label ?? '', cue.notes]);
        }
    }

    // RFC 4180 uses CRLF line endings
    return rows.map((row) => row.map(escapeCsvField).join(',')).join('\r\n');
};
