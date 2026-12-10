import { Pos } from "./map2D";

export function iterate(map: string[], callback: (value: string, row: number, col: number, brk: () => {}) => void): void
export function iterate<T>(map: T[][], callback: (value: T, row: number, col: number, brk: () => {}) => void): void
export function iterate<T>(map: T[][] | string[], callback: (value: T | string, row: number, col: number, brk: () => {}) => void): void
export function iterate<T = string>(map: T[][] | string[], callback: (value: T | string, row: number, col: number, brk: () => {}) => void) {
    let doBreak = false;

    const breakCb = () => doBreak = true;

    for (let r = 0; r < map.length; r++) {
        const row = map[r];
        for (let c = 0; c < row.length; c++) {
            callback(row[c], r, c, breakCb);
            if (doBreak)
                break;
        }
    }
}

export function tileOrNull<T>(map: string[], pos: Pos): string | null
export function tileOrNull<T>(map: T[][], pos: Pos): T | null
export function tileOrNull<T>(map: T[][] | string[], pos: Pos): string | T | null {
    if (pos[0] < 0 || pos[1] < 0 || pos[0] >= map.length - 1 || pos[1] >= map[pos[0]].length - 1)
        return null;

    if (map[pos[0]] === undefined)
        return null

    if (map[pos[0]][pos[1]] === undefined)
        return null;

    return map[pos[0]][pos[1]];
}