import log from '../../log'
import { colors } from '../../types'
import * as g from '../../global';
import { DIR_DIAG, Pos } from '../../helpers/map/map2D';
import z from 'zod';

export default async function peacefulparlor() {
    log('Day 9: Peaceful Parlor');

    await g.run('2026/09_Peaceful_Parlor', [
        ['Part 1 test 1', part1, 'sampleData1.txt', 290521],
        ['Part 1 test 2', part1, 'sampleData2.txt', 50104],
        ['Part 1 test 3', part1, 'sampleData3.txt', 1853455],
        ['Part 1', part1, 'input.txt', 7983854902],
        false,
        ['Part 2 test 1', part2, 'sampleData1.txt', 0],
        ['Part 2', part2, 'input.txt', null],
    ], parseData);
}

enum TRACE {
    WALL = '#',
    DAMAGED = '.',
    VERTICAL = '|',
    HORIZONTAL = '-'
}
enum NEIGHBOUR_STATE {
    UNKNOWN,
    OBSTRUCTED,
    TOWARDS
}
type NEIGHBOURS = [NEIGHBOUR_STATE, NEIGHBOUR_STATE, NEIGHBOUR_STATE, NEIGHBOUR_STATE];

type Data = ReturnType<typeof parseData>;
function parseData(_data: string[]) {
    return z.array(z.array(z.nativeEnum(DIR_DIAG).or(z.nativeEnum(TRACE))))
        .parse(_data.map(l => l.split("")));
}

async function part1(data: Data): Promise<number> {
    while (true) {
        // render(data);

        let changes = 0;
        for (let r = 0; r < data.length; r++) {
            const row = data[r];
            for (let c = 0; c < row.length; c++) {
                if (row[c] != TRACE.DAMAGED)
                    continue;

                const newTrace = tryToFillIn(data, [r, c], getNeighbors(data, [r, c]));
                if (newTrace) {
                    data[r][c] = newTrace;
                    changes++;
                }
            }
        }

        if (changes == 0)
            break;
    }

    return getPrintTimeData(data);
}

async function part2(data: Data): Promise<number> {
    return -Infinity;
}

function getNeighbors(data: Data, [r, c]: Pos): NEIGHBOURS {
    const neighbours = []; // LEFT, TOP, RIGHT, DOWN 

    // LEFT
    if (
        c == 0 ||
        data[r][c - 1] == TRACE.WALL ||
        data[r][c - 1] == TRACE.VERTICAL ||
        data[r][c - 1] == DIR_DIAG.DOWN_LEFT ||
        data[r][c - 1] == DIR_DIAG.UP_LEFT
    )
        neighbours.push(NEIGHBOUR_STATE.OBSTRUCTED);
    else
        if (data[r][c - 1] == TRACE.DAMAGED)
            neighbours.push(NEIGHBOUR_STATE.UNKNOWN);
        else
            neighbours.push(NEIGHBOUR_STATE.TOWARDS);

    // TOP
    if (
        r == 0 ||
        data[r - 1][c] == TRACE.WALL ||
        data[r - 1][c] == TRACE.HORIZONTAL ||
        data[r - 1][c] == DIR_DIAG.DOWN_LEFT ||
        data[r - 1][c] == DIR_DIAG.DOWN_RIGHT
    )
        neighbours.push(NEIGHBOUR_STATE.OBSTRUCTED);
    else
        if (data[r - 1][c] == TRACE.DAMAGED)
            neighbours.push(NEIGHBOUR_STATE.UNKNOWN);
        else
            neighbours.push(NEIGHBOUR_STATE.TOWARDS);

    // RIGHT
    if (
        c >= data[r].length - 1 ||
        data[r][c + 1] == TRACE.WALL ||
        data[r][c + 1] == TRACE.VERTICAL ||
        data[r][c + 1] == DIR_DIAG.DOWN_RIGHT ||
        data[r][c + 1] == DIR_DIAG.UP_RIGHT
    )
        neighbours.push(NEIGHBOUR_STATE.OBSTRUCTED);
    else
        if (data[r][c + 1] == TRACE.DAMAGED)
            neighbours.push(NEIGHBOUR_STATE.UNKNOWN);
        else
            neighbours.push(NEIGHBOUR_STATE.TOWARDS);

    // BOTTOM
    if (
        r >= data.length - 1 ||
        data[r + 1][c] == TRACE.WALL ||
        data[r + 1][c] == TRACE.HORIZONTAL ||
        data[r + 1][c] == DIR_DIAG.UP_RIGHT ||
        data[r + 1][c] == DIR_DIAG.UP_LEFT
    )
        neighbours.push(NEIGHBOUR_STATE.OBSTRUCTED);
    else
        if (data[r + 1][c] == TRACE.DAMAGED)
            neighbours.push(NEIGHBOUR_STATE.UNKNOWN);
        else
            neighbours.push(NEIGHBOUR_STATE.TOWARDS);

    return neighbours as NEIGHBOURS;
}

function tryToFillIn(data: Data, [r, c]: Pos, neighbours: NEIGHBOURS): false | TRACE | DIR_DIAG {
    if (neighbours.filter(n => n == NEIGHBOUR_STATE.OBSTRUCTED).length == 2) {
        if (neighbours[0] === NEIGHBOUR_STATE.OBSTRUCTED) {
            if (neighbours[1] === NEIGHBOUR_STATE.OBSTRUCTED)
                return DIR_DIAG.UP_RIGHT;

            if (neighbours[2] === NEIGHBOUR_STATE.OBSTRUCTED)
                return TRACE.VERTICAL;

            if (neighbours[3] === NEIGHBOUR_STATE.OBSTRUCTED)
                return DIR_DIAG.DOWN_RIGHT;
        }

        if (neighbours[1] === NEIGHBOUR_STATE.OBSTRUCTED) {
            if (neighbours[2] === NEIGHBOUR_STATE.OBSTRUCTED)
                return DIR_DIAG.UP_LEFT;

            if (neighbours[3] === NEIGHBOUR_STATE.OBSTRUCTED)
                return TRACE.HORIZONTAL;
        }

        return DIR_DIAG.DOWN_LEFT;
    }

    if (neighbours.filter(n => n == NEIGHBOUR_STATE.TOWARDS).length == 2) {
        if (neighbours[0] === NEIGHBOUR_STATE.TOWARDS) {
            if (neighbours[1] === NEIGHBOUR_STATE.TOWARDS)
                return DIR_DIAG.DOWN_LEFT;

            if (neighbours[2] === NEIGHBOUR_STATE.TOWARDS)
                return TRACE.HORIZONTAL;

            if (neighbours[3] === NEIGHBOUR_STATE.TOWARDS)
                return DIR_DIAG.UP_LEFT;
        }

        if (neighbours[1] === NEIGHBOUR_STATE.TOWARDS) {
            if (neighbours[2] === NEIGHBOUR_STATE.TOWARDS)
                return DIR_DIAG.DOWN_RIGHT;

            if (neighbours[3] === NEIGHBOUR_STATE.TOWARDS)
                return TRACE.VERTICAL;
        }

        return DIR_DIAG.UP_RIGHT;
    }

    return false;
}

function render(data: Data) {
    console.log(" ");
    for (let r = 0; r < data.length; r++)
        console.log(r.toString().padEnd(3, ' '), data[r].join(""));
}

function getPrintTimeData(data: Data) {
    let printTime = 0;

    for (let r = 0; r < data.length; r++)
        for (let c = 0; c < data[r].length; c++)
            printTime += getPrintTime([r, c], data[r][c])

    return printTime;
}

function getPrintTime([r, c]: Pos, trace: TRACE | DIR_DIAG) {
    let pf = 1 + r + c * 1000;

    switch (trace) {
        case TRACE.VERTICAL:
            return pf * 2;
        case TRACE.HORIZONTAL:
            return pf * 3;
        case DIR_DIAG.UP_RIGHT:
            return pf * 5;
        case DIR_DIAG.UP_LEFT:
            return pf * 7;
        case DIR_DIAG.DOWN_RIGHT:
            return pf * 11;
        case DIR_DIAG.DOWN_LEFT:
            return pf * 13;
    }

    return 0;
}